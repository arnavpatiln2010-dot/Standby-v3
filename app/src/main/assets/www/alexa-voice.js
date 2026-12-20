(function (SB) {
    'use strict';

    SB.AudioOutput = { isBluetooth: false, isEchoDot: false, deviceName: 'Phone Speaker' };
    SB.LastAlexaCommand = '';
    let alexaWs = null;
    let wsReconnectTimer = null;

    SB.isAlexaEnabled = function () {
        return !(SB.State.alexa && SB.State.alexa.enabled === false);
    };

    SB.setAlexaEnabled = function (enabled) {
        if (!SB.State.alexa) SB.State.alexa = {};
        SB.State.alexa.enabled = !!enabled;
        if (window.AndroidBridge && window.AndroidBridge.setAlexaIntegrationEnabled) {
            window.AndroidBridge.setAlexaIntegrationEnabled(!!enabled);
        }
        if (!enabled) {
            SB.LastAlexaCommand = '';
            if (alexaWs) { try { alexaWs.close(); } catch (e) {} alexaWs = null; }
            clearTimeout(wsReconnectTimer);
            SB.AudioOutput = { isBluetooth: false, isEchoDot: false, deviceName: 'Phone Speaker' };
        } else {
            SB.pollAudioOutput();
            SB.connectAlexaWebSocket();
        }
        SB.saveState();
        if (SB.applyWorkspaceLayout) SB.applyWorkspaceLayout();
        if (SB.renderMiniPlayer) SB.renderMiniPlayer();
    };

    SB.pollAudioOutput = function () {
        if (!SB.isAlexaEnabled()) {
            SB.AudioOutput = { isBluetooth: false, isEchoDot: false, deviceName: 'Phone Speaker' };
            return;
        }
        if (window.AndroidBridge && window.AndroidBridge.getConnectedAudioOutputJson) {
            try {
                SB.AudioOutput = JSON.parse(window.AndroidBridge.getConnectedAudioOutputJson());
            } catch (e) {}
        }
        if (SB.refreshDynamicCapsule) SB.refreshDynamicCapsule();
        if (SB.renderMiniPlayer) SB.renderMiniPlayer();
    };

    SB.connectAlexaWebSocket = function () {
        clearTimeout(wsReconnectTimer);
        if (!SB.isAlexaEnabled()) return;
        const cfg = SB.State.alexa || {};
        const rawUrl = (cfg.wsUrl || '').trim();
        if (!rawUrl || !navigator.onLine) return;

        let url = rawUrl;
        if (url.startsWith('https://')) url = 'wss://' + url.slice(8);
        else if (url.startsWith('http://')) url = 'ws://' + url.slice(7);
        if (!url.includes('room=')) {
            url += (url.includes('?') ? '&' : '?') + 'room=' + encodeURIComponent((cfg.roomCode || 'standby').trim());
        }

        if (alexaWs) { try { alexaWs.close(); } catch (e) {} }
        try {
            alexaWs = new WebSocket(url);
            alexaWs.onmessage = (ev) => {
                try {
                    const msg = JSON.parse(ev.data);
                    if (msg && msg.command) window.onAlexaCommand(msg.command, 'websocket');
                } catch (e) {}
            };
            alexaWs.onclose = () => {
                alexaWs = null;
                if (SB.isAlexaEnabled()) {
                    wsReconnectTimer = setTimeout(SB.connectAlexaWebSocket, 5000);
                }
            };
            alexaWs.onerror = () => { try { alexaWs && alexaWs.close(); } catch (e) {} };
        } catch (e) {}
    };

    window.onAlexaCommand = function (rawCommand) {
        if (!SB.isAlexaEnabled()) return;
        const cmd = String(rawCommand || '').trim();
        if (!cmd) return;
        SB.LastAlexaCommand = cmd;
        SB.haptic('LIGHT');
        if (SB.refreshDynamicCapsule) SB.refreshDynamicCapsule();
        SB.executeVoiceCommand(cmd);
    };

    SB.addCurrentTrackToPlaylistByName = async function (targetName) {
        if (!SB.State.spotify.accessToken) {
            SB.showToast('Authorize Spotify in Settings first', true);
            return;
        }
        const q = String(targetName || '').replace(/\b(my|the|playlist)\b/gi, '').trim().toLowerCase();
        if (!q) { SB.showToast('Say a playlist name', true); return; }

        let trackUri = SB.Playback.trackUri || '';
        let trackTitle = SB.Playback.title || 'Track';

        if (!trackUri || SB.Playback.offlineMode) {
            const cur = await SB.spotifyFetch('/me/player/currently-playing');
            if (cur && cur.item && cur.item.uri) {
                trackUri = cur.item.uri;
                trackTitle = cur.item.name;
            } else if (SB.Playback.title && SB.Playback.title !== 'StandBy Spatial Audio') {
                const s = await SB.spotifyFetch(`/search?q=${encodeURIComponent(SB.Playback.title + ' ' + (SB.Playback.artist || ''))}&type=track&limit=1`);
                const hit = s && s.tracks && s.tracks.items && s.tracks.items[0];
                if (hit) { trackUri = hit.uri; trackTitle = hit.name; }
            }
        }
        if (!trackUri) { SB.showToast('No active song found to add', true); return; }

        const pls = await SB.spotifyFetch('/me/playlists?limit=50');
        const list = (pls && pls.items) || [];
        const match = list.find(p => p.name.toLowerCase() === q)
            || list.find(p => p.name.toLowerCase().startsWith(q))
            || list.find(p => p.name.toLowerCase().includes(q));

        if (!match) { SB.showToast(`Playlist "${targetName}" not found`, true); return; }

        const res = await SB.spotifyFetch(`/playlists/${match.id}/tracks`, {
            method: 'POST',
            body: JSON.stringify({ uris: [trackUri] })
        });
        if (res) {
            SB.showToast(`Added "${trackTitle}" to ${match.name} ✓`, true);
        } else {
            SB.showToast('Re-authorize Spotify to enable playlist edits', true);
        }
    };

    async function transferSpotifyDeviceByKeyword(keyword) {
        if (!SB.State.spotify.accessToken) return false;
        const dv = await SB.spotifyFetch('/me/player/devices');
        const devices = (dv && dv.devices) || [];
        const k = keyword.toLowerCase();
        const hit = devices.find(d => d.name.toLowerCase().includes(k) || (k === 'echo' && d.type === 'Speaker') || (k === 'phone' && d.type === 'Smartphone'));
        if (!hit) { SB.showToast(`No ${keyword} device active on Spotify`, true); return false; }
        await SB.spotifyFetch('/me/player', { method: 'PUT', body: JSON.stringify({ device_ids: [hit.id], play: true }) });
        SB.showToast(`Switched audio to ${hit.name} ✓`, true);
        setTimeout(SB.pollSpotify, 500);
        return true;
    }

    async function voicePlaySearch(query, deviceHint) {
        if (!SB.State.spotify.accessToken) { SB.showToast('Connect Spotify to play by search', true); return; }
        if (deviceHint) await transferSpotifyDeviceByKeyword(deviceHint);
        const res = await SB.spotifyFetch(`/search?q=${encodeURIComponent(query)}&type=track,playlist,album,artist&limit=1`);
        if (!res) return;
        const track = res.tracks && res.tracks.items && res.tracks.items[0];
        const pl = res.playlists && res.playlists.items && res.playlists.items[0];
        const al = res.albums && res.albums.items && res.albums.items[0];
        if (track) {
            await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris: [track.uri] }) });
            SB.showToast(`Playing ${track.name} ✓`, true);
        } else if (pl || al) {
            const target = pl || al;
            await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ context_uri: target.uri }) });
            SB.showToast(`Playing ${target.name} ✓`, true);
        } else {
            SB.showToast(`Nothing found for "${query}"`, true);
        }
        setTimeout(SB.pollSpotify, 450);
    }

    SB.executeVoiceCommand = async function (raw) {
        const c = String(raw || '').trim().toLowerCase().replace(/[?.!]+$/g, '');
        if (!c) return;

        // 1. Add current song to playlist
        const addMatch = c.match(/^(?:add|save)\s+(?:this|current)?\s*(?:song|track|music)?\s*(?:to|into)\s+(.+)$/i);
        if (addMatch) {
            await SB.addCurrentTrackToPlaylistByName(addMatch[1]);
            return;
        }

        // 2. Like / Unlike
        if (c === 'like' || c.includes('like this song') || c.includes('save this song') || c.includes('heart this')) {
            await SB.handleMusicCommand('like');
            SB.showToast(SB.Playback.liked ? 'Saved to Liked Songs ♥' : 'Removed from Liked Songs', true);
            return;
        }

        // 3. Switch device / Echo Dot
        if (c.includes('echo dot') && (c.includes('switch') || c.includes('transfer') || c.includes('play on') || c.includes('connect'))) {
            await transferSpotifyDeviceByKeyword('echo');
            return;
        }
        if ((c.includes('phone') || c.includes('tablet')) && (c.includes('switch') || c.includes('transfer') || c.includes('play on'))) {
            await transferSpotifyDeviceByKeyword('phone');
            return;
        }

        // 4. Switch Workspace Layout (all 16)
        const layMatch = c.match(/(?:switch|change|set|use)?\s*(?:workspace\s*)?(?:layout|mode)\s*(?:to)?\s+(.+)$/i);
        if (layMatch && !c.includes('music layout') && !c.includes('clock layout')) {
            const laid = SB.setWorkspaceLayout && SB.setWorkspaceLayout(layMatch[1]);
            if (laid) { SB.showToast(`Layout: ${laid.name}`, true); return; }
        }
        if (c.includes('swap pip')) {
            SB.State.workspace.pipPrimary = SB.State.workspace.pipPrimary === 'left' ? 'right' : 'left';
            SB.applyWorkspaceLayout(); SB.saveState();
            SB.showToast('Swapped PiP view', true); return;
        }

        // 5. Materials & Backgrounds & Scenes
        const matMatch = c.match(/(?:change|set|use)?\s*material\s*(?:to)?\s+(.+)$/i);
        if (matMatch) {
            const q = matMatch[1].trim();
            const m = SB.MATERIAL_STYLES.find(x => x.name.toLowerCase().includes(q) || x.id.toLowerCase().replace(/_/g, ' ').includes(q));
            if (m) {
                Object.assign(SB.State.material, { styleId: m.id, alpha: m.alpha, blur: m.blur, borderAlpha: m.border, specular: m.spec, shadow: m.shadow });
                SB.applyVisualStyles(); SB.saveState(); SB.showToast(`Material: ${m.name}`, true); return;
            }
        }
        const bgMatch = c.match(/(?:change|set|use)?\s*(?:background|texture)\s*(?:to)?\s+(.+)$/i);
        if (bgMatch) {
            const q = bgMatch[1].trim();
            const b = SB.BACKGROUND_STYLES.find(x => x.name.toLowerCase().includes(q) || x.id.toLowerCase().replace(/_/g, ' ').includes(q));
            if (b) { SB.State.music.backgroundStyle = b.id; SB.applyVisualStyles(); SB.saveState(); SB.showToast(`Background: ${b.name}`, true); return; }
        }

        // 6. Brightness & Display
        const brMatch = c.match(/brightness\s*(?:to)?\s*(\d+)/i);
        if (brMatch) {
            const pct = Math.max(5, Math.min(100, parseInt(brMatch[1], 10)));
            SB.State.display.brightness = pct / 100; SB.applyVisualStyles(); SB.saveState();
            SB.showToast(`Brightness ${pct}%`, true); return;
        }
        if (c === 'dim on' || c === 'dim screen' || c === 'night mode') { SB.State.display.aodMode = true; SB.applyVisualStyles(); SB.saveState(); SB.showToast('Dim OLED On', true); return; }
        if (c === 'dim off' || c === 'wake screen' || c === 'normal brightness') { SB.State.display.aodMode = false; SB.State.display.brightness = -1; SB.applyVisualStyles(); SB.saveState(); SB.showToast('Display Normal', true); return; }
        if (c === 'landscape' || c === 'portrait' || c === 'auto rotate') {
            SB.State.display.orientation = c === 'landscape' ? 'LANDSCAPE' : (c === 'portrait' ? 'PORTRAIT' : 'AUTO');
            SB.applyVisualStyles(); SB.saveState(); SB.showToast(`Orientation: ${SB.State.display.orientation}`, true); return;
        }

        // 7. Volume
        const volMatch = c.match(/volume\s*(?:to)?\s*(\d+)/i);
        if (volMatch || c === 'volume up' || c === 'volume down' || c === 'mute') {
            let pct = (window.AndroidBridge && window.AndroidBridge.getMediaVolumePercent) ? window.AndroidBridge.getMediaVolumePercent() : 50;
            if (volMatch) pct = Math.max(0, Math.min(100, parseInt(volMatch[1], 10)));
            else if (c === 'volume up') pct = Math.min(100, pct + 15);
            else if (c === 'volume down') pct = Math.max(0, pct - 15);
            else if (c === 'mute') pct = 0;
            if (window.AndroidBridge && window.AndroidBridge.setMediaVolumePercent) window.AndroidBridge.setMediaVolumePercent(pct);
            if (navigator.onLine && SB.State.spotify.accessToken) SB.spotifyFetch(`/me/player/volume?volume_percent=${pct}`, { method: 'PUT' });
            SB.showToast(`Volume ${pct}%`, true); return;
        }

        // 8. Stopwatch
        if (c.includes('stopwatch') || c === 'lap' || c === 'start timer' || c === 'reset timer') {
            SB.switchNavigation('right', c.includes('history') ? 3 : 2);
            let act = '';
            if (c.includes('start') || c.includes('resume')) act = 'START';
            else if (c.includes('pause') || c.includes('stop')) act = 'PAUSE';
            else if (c.includes('lap')) act = 'LAP';
            else if (c.includes('reset')) act = 'RESET';
            if (act && window.AndroidBridge && window.AndroidBridge.stopwatchAction) {
                window.AndroidBridge.stopwatchAction(act);
                if (SB.renderStopwatchStage) SB.renderStopwatchStage(true);
            }
            SB.showToast(`Stopwatch ${act || 'opened'}`, true); return;
        }

        // 9. Navigation & UI Controls
        if (c === 'open settings' || c === 'settings') { SB.openSettings('appearance'); return; }
        if (c === 'close settings') { document.getElementById('settings-centre-modal').classList.add('hidden'); return; }
        if (c === 'show clock' || c === 'open clock' || c === 'focus clock') { SB.switchNavigation('right', 1); return; }
        if (c === 'show lyrics' || c === 'hide lyrics') {
            SB.State.music.showLyrics = c.includes('show');
            if (SB.State.music.showLyrics) SB.fetchSyncedLyrics(SB.Playback.title, SB.Playback.artist);
            SB.renderMusicPlayer(); SB.saveState(); return;
        }
        if (c === 'pure art' || c === 'pure art mode') { SB.State.music.hideTemplate = !SB.State.music.hideTemplate; SB.renderMusicPlayer(); SB.saveState(); return; }
        if (c === 'open spotify' || c === 'open home' || c === 'open search' || c === 'open library' || c === 'open devices') {
            SB.switchNavigation('left', 2);
            if (c.includes('search')) SB.setSpotifyTab && SB.setSpotifyTab('search');
            else if (c.includes('library')) SB.setSpotifyTab && SB.setSpotifyTab('library');
            else if (c.includes('home')) SB.setSpotifyTab && SB.setSpotifyTab('home');
            else if (c.includes('devices')) SB.openDevicesSheet && SB.openDevicesSheet();
            return;
        }
        if (c === 'next music layout') { SB.cycleMusicLayout(1); return; }

        // 10. Transport & Search-Play fallback
        if (c === 'play' || c === 'resume' || c === 'pause' || c === 'stop music') {
            const wantPlay = (c === 'play' || c === 'resume');
            if (SB.Playback.isPlaying !== wantPlay) await SB.handleMusicCommand('playpause');
            SB.showToast(wantPlay ? 'Playing' : 'Paused', true); return;
        }
        if (c === 'next' || c === 'next song' || c === 'skip') { await SB.handleMusicCommand('next'); SB.showToast('Next track', true); return; }
        if (c === 'previous' || c === 'previous song' || c === 'prev') { await SB.handleMusicCommand('prev'); SB.showToast('Previous track', true); return; }
        if (c.includes('shuffle')) { await SB.handleMusicCommand('shuffle'); SB.showToast(`Shuffle ${SB.Playback.shuffle ? 'On' : 'Off'}`, true); return; }
        if (c.includes('repeat')) { await SB.handleMusicCommand('repeat'); SB.showToast(`Repeat: ${SB.Playback.repeatMode}`, true); return; }

        const playQ = c.match(/^play\s+(.+?)(?:\s+on\s+(echo dot|phone))?$/i);
        if (playQ) {
            await voicePlaySearch(playQ[1], playQ[2] ? (playQ[2].includes('echo') ? 'echo' : 'phone') : '');
            return;
        }

        SB.showToast(`Alexa: "${raw}"`, true);
    };

    SB.initAlexaSuite = function () {
        if (!SB.State.alexa) SB.State.alexa = { enabled: true, wsUrl: '', roomCode: 'standby' };
        if (window.AndroidBridge && window.AndroidBridge.setAlexaIntegrationEnabled) {
            window.AndroidBridge.setAlexaIntegrationEnabled(SB.isAlexaEnabled());
        }
        SB.pollAudioOutput();
        if (SB.isAlexaEnabled()) SB.connectAlexaWebSocket();
    };
})(window.SB = window.SB || {});
