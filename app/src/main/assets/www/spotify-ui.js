(function (SB) {
    'use strict';

    let bTab = 'home';
    let homeChip = 'all';
    let libFilter = 'playlists';
    let libSort = 'recents';
    let libGridMode = true;
    let libSearchOpen = false;
    let libQuery = '';
    let searchMode = 'landing';
    let searchQuery = '';
    let searchFilter = 'all';
    let searchTimer = null;
    let detailView = null;
    let detailSort = 'default';
    let detailEditMode = false;
    let statsRange = 'short_term';
    let currentUser = null;
    let smartShuffleActive = false;
    let activeSnapshotTimer = null;
    let lastKnownSnapshots = {};
    let optimisticAdds = {};
    let optimisticRemovals = {};

    const ICONS = {
        home: `<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`,
        search: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
        library: `<svg viewBox="0 0 24 24"><path d="M4 19V5M9 19V5M14 5l6 14"/></svg>`,
        create: `<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
        dots: `<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/></svg>`,
        speaker: `<svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="14" r="3"/><circle cx="12" cy="7" r="1" fill="currentColor" stroke="none"/></svg>`,
        check: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#1ED760" stroke="none"/><polyline points="8 12.5 11 15.5 16.5 9.5" stroke="#08120B" stroke-width="2.2" fill="none"/></svg>`,
        sparkle: `<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><circle cx="19" cy="5" r="1.2" fill="currentColor" stroke="none"/></svg>`,
        sort: `<svg viewBox="0 0 24 24"><path d="M7 4v16M7 4l-3 3M7 4l3 3M17 20V4M17 20l-3-3M17 20l3-3"/></svg>`,
        grid: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
        list: `<svg viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/></svg>`,
        pin: `<svg viewBox="0 0 24 24"><path d="M12 17v5M9 3h6l-1 7 3 3v2H7v-2l3-3-1-7z"/></svg>`
    };

    function getPins() { try { return JSON.parse(localStorage.getItem('STANDBY_SP_PINS') || '[]'); } catch (e) { return []; } }
    function togglePin(id) {
        let pins = getPins();
        if (pins.includes(id)) pins = pins.filter(x => x !== id);
        else { if (pins.length >= 4) pins.pop(); pins.unshift(id); }
        localStorage.setItem('STANDBY_SP_PINS', JSON.stringify(pins));
    }
    function getRecents() { try { return JSON.parse(localStorage.getItem('STANDBY_SP_RECENTS') || '[]'); } catch (e) { return []; } }
    function pushRecent(item) {
        if (!item || !item.title) return;
        const list = getRecents().filter(x => x.id !== item.id);
        list.unshift(item);
        localStorage.setItem('STANDBY_SP_RECENTS', JSON.stringify(list.slice(0, 15)));
    }
    function removeRecent(id) { localStorage.setItem('STANDBY_SP_RECENTS', JSON.stringify(getRecents().filter(x => x.id !== id))); }

    async function ensureUser() {
        if (currentUser) return currentUser;
        if (SB.State.spotify.accessToken) currentUser = await SB.spotifyFetch('/me');
        return currentUser;
    }

    function avatarHTML() {
        const name = (currentUser && currentUser.display_name) || 'S';
        const img = currentUser && currentUser.images && currentUser.images[0] && currentUser.images[0].url;
        return img
            ? `<img src="${SB.escapeHtml(img)}" class="sp-avatar" style="object-fit:cover;"/>`
            : `<div class="sp-avatar">${SB.escapeHtml(name.charAt(0).toUpperCase())}</div>`;
    }

    function playlistCount(p) { return (p && ((p.items && p.items.total) || (p.tracks && p.tracks.total))) || 0; }
    function formatLongDur(ms) {
        const mins = Math.floor((ms || 0) / 60000), h = Math.floor(mins / 60), m = mins % 60;
        return h > 0 ? `${h}h ${m}min` : `${m}min`;
    }
    function closeSheet() { const bd = document.getElementById('sp-sheet-backdrop'); if (bd) bd.classList.add('hidden'); }
    function greetingByTime() {
        const h = new Date().getHours();
        if (h < 12) return 'Good morning';
        if (h < 17) return 'Good afternoon';
        if (h < 22) return 'Good evening';
        return 'Late night flow';
    }

    // Full paginated playlist fetcher (ensures songs added to 50+/100+ song playlists always appear)
    async function fetchPlaylistItemsApi(playlistId) {
        const all = [];
        let offset = 0;
        let useTracksFallback = false;
        for (let page = 0; page < 6; page++) {
            const ep = useTracksFallback
                ? `/playlists/${playlistId}/tracks?limit=100&offset=${offset}&additional_types=track,episode`
                : `/playlists/${playlistId}/items?limit=100&offset=${offset}&additional_types=track,episode`;
            let res = await SB.spotifyFetch(ep);
            if ((!res || !Array.isArray(res.items)) && page === 0 && !useTracksFallback) {
                useTracksFallback = true;
                res = await SB.spotifyFetch(`/playlists/${playlistId}/tracks?limit=100&offset=0&additional_types=track,episode`);
            }
            if (!res || !Array.isArray(res.items)) break;
            all.push(...res.items);
            if (res.items.length < 100 || !res.next) break;
            offset += 100;
        }
        return all;
    }
    SB.fetchPlaylistItemsApi = fetchPlaylistItemsApi;

    async function addTrackToPlaylistApi(playlistId, trackObjOrUri) {
        const trackUri = typeof trackObjOrUri === 'string' ? trackObjOrUri : (trackObjOrUri && trackObjOrUri.uri);
        if (!trackUri) return false;
        let res = await SB.spotifyFetch(`/playlists/${playlistId}/items`, {
            method: 'POST', body: JSON.stringify({ uris: [trackUri] })
        });
        if (!res) {
            res = await SB.spotifyFetch(`/playlists/${playlistId}/tracks`, {
                method: 'POST', body: JSON.stringify({ uris: [trackUri] })
            });
        }
        const ok = !!(res && (res.snapshot_id || res.ok !== false));
        if (ok) {
            if (res.snapshot_id) lastKnownSnapshots[playlistId] = res.snapshot_id;
            if (typeof trackObjOrUri === 'object' && trackObjOrUri.name) {
                if (!optimisticAdds[playlistId]) optimisticAdds[playlistId] = [];
                optimisticAdds[playlistId] = optimisticAdds[playlistId].filter(x => x.uri !== trackUri);
                optimisticAdds[playlistId].push({ ...trackObjOrUri, _ts: Date.now() });
            }
            if (optimisticRemovals[playlistId]) optimisticRemovals[playlistId].delete(trackUri);
            if (SB.Playback.contextUri === `spotify:playlist:${playlistId}` && SB.Playback.contextTrackUris) {
                SB.Playback.contextTrackUris.add(trackUri);
                if (typeof trackObjOrUri === 'object' && trackObjOrUri.name) {
                    SB.Playback.contextTracks.push(trackObjOrUri);
                }
                SB.Playback.isSmartRec = false;
                if (SB.renderMusicPlayer) SB.renderMusicPlayer();
            }
        }
        return ok;
    }
    SB.addTrackToPlaylistDirect = addTrackToPlaylistApi;

    async function removeTrackFromPlaylistApi(playlistId, trackUri) {
        let res = await SB.spotifyFetch(`/playlists/${playlistId}/items`, {
            method: 'DELETE', body: JSON.stringify({ items: [{ uri: trackUri }] })
        });
        if (!res) {
            res = await SB.spotifyFetch(`/playlists/${playlistId}/tracks`, {
                method: 'DELETE', body: JSON.stringify({ tracks: [{ uri: trackUri }] })
            });
        }
        const ok = !!res;
        if (ok) {
            if (res.snapshot_id) lastKnownSnapshots[playlistId] = res.snapshot_id;
            if (!optimisticRemovals[playlistId]) optimisticRemovals[playlistId] = new Set();
            optimisticRemovals[playlistId].add(trackUri);
            if (optimisticAdds[playlistId]) optimisticAdds[playlistId] = optimisticAdds[playlistId].filter(x => x.uri !== trackUri);
        }
        return ok;
    }

    async function reorderPlaylistItemApi(playlistId, fromIdx, toIdx) {
        let res = await SB.spotifyFetch(`/playlists/${playlistId}/items`, {
            method: 'PUT', body: JSON.stringify({ range_start: fromIdx, insert_before: toIdx, range_length: 1 })
        });
        if (!res) {
            res = await SB.spotifyFetch(`/playlists/${playlistId}/tracks`, {
                method: 'PUT', body: JSON.stringify({ range_start: fromIdx, insert_before: toIdx, range_length: 1 })
            });
        }
        return !!res;
    }

    async function saveTrackToLibraryApi(track) {
        if (!track || !track.id) return false;
        let res = await SB.spotifyFetch(`/me/tracks?ids=${track.id}`, { method: 'PUT' });
        if (!res && track.uri) res = await SB.spotifyFetch(`/me/library?uris=${encodeURIComponent(track.uri)}`, { method: 'PUT' });
        return !!res;
    }

    SB.setActivePlaybackContext = function (ctxUri, ctxName, tracks) {
        SB.Playback.contextUri = ctxUri || '';
        SB.Playback.contextName = ctxName || '';
        SB.Playback.contextTracks = Array.isArray(tracks) ? tracks.slice() : [];
        SB.Playback.contextTrackUris = new Set((tracks || []).map(t => t && t.uri).filter(Boolean));
        SB.Playback.smartAddedUris = new Set();
        SB.Playback.isSmartRec = false;
    };

    SB.openPlaylistById = function (plId) {
        if (!plId) return;
        detailView = { type: 'playlist', id: plId };
        detailSort = 'default'; detailEditMode = false;
        SB.switchNavigation('left', 2);
        SB.renderSpotifyBrowser();
    };
    SB.openLikedSongs = function () {
        detailView = { type: 'liked' };
        detailSort = 'default'; detailEditMode = false;
        SB.switchNavigation('left', 2);
        SB.renderSpotifyBrowser();
    };

    SB.isSmartShuffleActive = () => smartShuffleActive;
    SB.setSmartShuffleActive = (v) => { smartShuffleActive = !!v; };

    // Playlist-Scoped Smart Shuffle ✨ (ONLY uses active playlist's songs + recommendations matching that playlist)
    SB.runSmartShuffle = async function (tracksOverride, keepCurrentPlaying = false) {
        let baseTracks = (tracksOverride && tracksOverride.length) ? tracksOverride : (SB.Playback.contextTracks || []);

        // If we have a contextUri (like a playlist) but tracks haven't been loaded yet, fetch them now
        if ((!baseTracks || !baseTracks.length) && SB.Playback.contextUri) {
            const parts = SB.Playback.contextUri.split(':');
            if (parts[1] === 'playlist' && parts[2]) {
                const raw = await fetchPlaylistItemsApi(parts[2]);
                baseTracks = raw.map(r => (r && (r.item || r.track || r))).filter(t => t && t.uri && t.name);
                SB.Playback.contextTracks = baseTracks;
                SB.Playback.contextTrackUris = new Set(baseTracks.map(t => t.uri));
            } else if (parts[1] === 'collection') {
                const lk = await SB.spotifyFetch('/me/tracks?limit=50');
                baseTracks = ((lk && lk.items) || []).map(x => x.track || x.item).filter(t => t && t.uri);
                SB.Playback.contextTracks = baseTracks;
                SB.Playback.contextTrackUris = new Set(baseTracks.map(t => t.uri));
            }
        }

        if (!baseTracks || !baseTracks.length) {
            smartShuffleActive = false;
            SB.Playback.smartShuffle = false;
            if (SB.renderMusicPlayer) SB.renderMusicPlayer();
            SB.showToast('Play a playlist to use Smart Shuffle ✨');
            return false;
        }

        SB.showToast('Smart Shuffle ✨ for this playlist...');
        const existingUris = new Set(baseTracks.map(t => t.uri));
        const artistIds = [];
        baseTracks.forEach(t => {
            const aid = t.artists && t.artists[0] && t.artists[0].id;
            if (aid && !artistIds.includes(aid)) artistIds.push(aid);
        });

        // Fetch related recommendations from the playlist's own artists
        const recPool = [];
        const seeds = artistIds.slice(0, 4);
        const topCalls = await Promise.all(seeds.map(id => SB.spotifyFetch(`/artists/${id}/top-tracks`)));
        topCalls.forEach(res => {
            ((res && res.tracks) || []).forEach(t => {
                if (t && t.uri && !existingUris.has(t.uri) && !recPool.some(x => x.uri === t.uri)) {
                    recPool.push(t);
                }
            });
        });

        const curUri = SB.Playback.trackUri;
        const shuffledBase = baseTracks.filter(t => !keepCurrentPlaying || t.uri !== curUri).sort(() => Math.random() - 0.5);
        const shuffledRecs = recPool.sort(() => Math.random() - 0.5);

        const combinedUris = [];
        const addedSet = new Set();
        if (keepCurrentPlaying && curUri) combinedUris.push(curUri);

        let rIdx = 0;
        shuffledBase.forEach((t, i) => {
            combinedUris.push(t.uri);
            if ((i + 1) % 2 === 0 && rIdx < shuffledRecs.length) {
                const rec = shuffledRecs[rIdx++];
                combinedUris.push(rec.uri);
                addedSet.add(rec.uri);
            }
        });

        smartShuffleActive = true;
        SB.Playback.shuffle = true;
        SB.Playback.smartShuffle = true;
        SB.Playback.smartAddedUris = addedSet;
        if (SB.renderMusicPlayer) SB.renderMusicPlayer();

        // Turn off Spotify's internal shuffle so our exact playlist + Smart Rec interleaved sequence plays cleanly
        await SB.spotifyFetch('/me/player/shuffle?state=false', { method: 'PUT' });
        const playPayload = { uris: combinedUris.slice(0, 80) };
        if (keepCurrentPlaying && curUri && SB.Playback.progressMs > 1000) {
            playPayload.position_ms = SB.Playback.progressMs;
        }
        await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify(playPayload) });
        SB.showToast(`Smart Shuffle ✨ (${addedSet.size} tracks blended)`);
        setTimeout(SB.pollSpotify, 450);
        if (bTab && document.getElementById('spotify-browser-content')) SB.renderSpotifyBrowser();
        return true;
    };

    SB.setSpotifyTab = function (tab) {
        bTab = tab; detailView = null;
        if (tab === 'search') { searchMode = 'landing'; searchQuery = ''; }
        document.querySelectorAll('.sp-nav-pill .b-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.bview === tab));
        SB.renderSpotifyBrowser();
    };

    SB.initBrowserTabs = function () {
        const map = { home: ICONS.home, search: ICONS.search, library: ICONS.library, create: ICONS.create };
        document.querySelectorAll('.sp-nav-pill .b-nav-btn').forEach(btn => {
            const key = btn.dataset.bview;
            const label = key === 'library' ? 'Your Library' : (key.charAt(0).toUpperCase() + key.slice(1));
            btn.innerHTML = `${map[key] || ''}<span>${label}</span>`;
            btn.addEventListener('click', () => {
                SB.haptic();
                if (key === 'create') { SB.openCreatePlaylistModal(); return; }
                SB.setSpotifyTab(key);
            });
        });
        const bd = document.getElementById('sp-sheet-backdrop');
        if (bd) bd.addEventListener('click', (e) => { if (e.target === bd) closeSheet(); });

        // Live 4-second snapshot_id & count sync while viewing playlists or library
        clearInterval(activeSnapshotTimer);
        activeSnapshotTimer = setInterval(async () => {
            if (!navigator.onLine || !SB.State.spotify.accessToken) return;
            if (SB.State.navigation.leftSlide !== 2 || !detailView || detailView.type !== 'playlist') return;
            const meta = await SB.spotifyFetch(`/playlists/${detailView.id}?fields=snapshot_id`);
            if (meta && meta.snapshot_id && lastKnownSnapshots[detailView.id] && meta.snapshot_id !== lastKnownSnapshots[detailView.id]) {
                lastKnownSnapshots[detailView.id] = meta.snapshot_id;
                optimisticAdds[detailView.id] = [];
                optimisticRemovals[detailView.id] = new Set();
                SB.renderSpotifyBrowser();
            }
        }, 4000);
    };

    SB.renderMiniPlayer = function () {
        const bar = document.getElementById('spotify-mini-player');
        if (!bar) return;
        const p = SB.Playback;
        if (!p.connected && !p.offlineMode && p.title === 'StandBy Spatial Audio') { bar.classList.add('hidden'); return; }
        bar.classList.remove('hidden');
        const devLabel = p.isSmartRec ? '✦ Smart Shuffle' : (p.deviceName && p.deviceName !== 'No Active Device' ? p.deviceName : 'This Device');
        const pct = p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0;

        bar.innerHTML = `
            <img src="${p.artworkUrl || 'standby_logo.png'}" style="width:36px;height:36px;border-radius:6px;object-fit:cover;flex-shrink:0;"/>
            <div style="flex:1;min-width:0;">
                <div style="font-size:11.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#FFF;">${SB.escapeHtml(p.title)} · <span style="font-weight:400;color:rgba(255,255,255,0.72);">${SB.escapeHtml(p.artist)}</span></div>
                <div style="font-size:10px;color:#1ED760;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(devLabel)}</div>
            </div>
            <button class="lux-icon-btn" id="mini-dev-btn" style="width:28px;height:28px;border:none;background:transparent;color:#1ED760;" title="Devices">${ICONS.speaker}</button>
            <button class="lux-icon-btn" id="mini-lk-btn" style="width:28px;height:28px;border:none;background:transparent;" title="Save / Add to Playlist">${p.liked ? ICONS.check : SB.SVG.plus}</button>
            <button class="lux-icon-btn" id="mini-pp-btn" style="width:30px;height:30px;border:none;background:transparent;">${p.isPlaying ? SB.SVG.pause : SB.SVG.play}</button>
            <div class="sp-mini-progress"><div style="width:${pct.toFixed(1)}%;"></div></div>`;
        bar.onclick = () => SB.switchNavigation('left', 1);
        let msx = 0;
        bar.ontouchstart = (e) => { if (e.touches[0]) msx = e.touches[0].clientX; };
        bar.ontouchend = (e) => {
            if (!e.changedTouches[0]) return;
            const dx = e.changedTouches[0].clientX - msx;
            if (Math.abs(dx) > 48) { e.stopPropagation(); SB.haptic(); SB.handleMusicCommand(dx < 0 ? 'next' : 'prev'); }
        };
        document.getElementById('mini-dev-btn').onclick = (e) => { e.stopPropagation(); SB.haptic(); SB.openDevicesSheet(); };
        document.getElementById('mini-lk-btn').onclick = (e) => {
            e.stopPropagation(); SB.haptic();
            if (!SB.Playback.liked) { SB.handleMusicCommand('like'); return; }
            if (SB.Playback.trackUri) SB.openAddToPlaylistPicker({ id: SB.Playback.trackId, uri: SB.Playback.trackUri, name: SB.Playback.title, artist: SB.Playback.artist, image: SB.Playback.artworkUrl });
            else SB.handleMusicCommand('like');
        };
        document.getElementById('mini-pp-btn').onclick = (e) => { e.stopPropagation(); SB.haptic(); SB.handleMusicCommand('playpause'); };
    };

    SB.openDevicesSheet = async function () {
        const bd = document.getElementById('sp-sheet-backdrop'), card = document.getElementById('sp-sheet-card');
        if (!bd || !card) return;
        bd.classList.remove('hidden');
        card.innerHTML = `<div class="sp-sheet-head"><strong>Connect to a device</strong></div><div class="sp-sheet-list"><p style="padding:12px;font-size:13px;color:var(--color-secondary);">Scanning Spotify Connect...</p></div>`;
        const dv = SB.State.spotify.accessToken ? await SB.spotifyFetch('/me/player/devices') : null;
        const devices = (dv && dv.devices) || [];
        const rows = devices.map(d => `<button class="sp-sheet-item" data-dev-id="${SB.escapeHtml(d.id)}">${ICONS.speaker}<div style="flex:1;"><div style="font-weight:600;color:${d.is_active ? '#1ED760' : '#FFF'};">${SB.escapeHtml(d.name)}</div><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml(d.type)}${d.volume_percent != null ? ' · ' + d.volume_percent + '%' : ''}</div></div><span style="font-size:11px;color:${d.is_active ? '#1ED760' : 'var(--accent-primary)'};">${d.is_active ? 'Listening' : 'Switch'}</span></button>`).join('') || `<p style="padding:14px;font-size:13px;color:var(--color-secondary);">Open Spotify on any device to transfer playback.</p>`;
        card.innerHTML = `<div class="sp-sheet-head" style="justify-content:space-between;"><strong>Current device</strong><button class="lux-icon-btn" id="sh-close" style="width:28px;height:28px;">✕</button></div><div class="sp-sheet-list">${rows}</div>`;
        document.getElementById('sh-close').onclick = closeSheet;
        card.querySelectorAll('[data-dev-id]').forEach(b => b.onclick = async () => {
            SB.haptic();
            await SB.spotifyFetch('/me/player', { method: 'PUT', body: JSON.stringify({ device_ids: [b.dataset.devId], play: true }) });
            closeSheet(); SB.showToast('Playback transferred ✓'); setTimeout(SB.pollSpotify, 450);
        });
    };

    SB.openCreatePlaylistModal = async function (trackToAdd = null) {
        if (!SB.State.spotify.accessToken) { SB.showToast('Authorize Spotify first'); return; }
        const bd = document.getElementById('sp-sheet-backdrop'), card = document.getElementById('sp-sheet-card');
        bd.classList.remove('hidden');
        card.innerHTML = `
            <div class="sp-sheet-head" style="justify-content:space-between;"><strong>New Playlist</strong><button class="lux-icon-btn" id="cp-close" style="width:28px;height:28px;">✕</button></div>
            <div style="padding:16px;display:flex;flex-direction:column;gap:10px;">
                <input id="cp-name" class="glass-input" placeholder="Playlist name"/>
                <input id="cp-desc" class="glass-input" placeholder="Description (optional)"/>
                <button id="cp-go" class="lux-btn lux-btn-accent">${trackToAdd ? 'Create & Add Song' : 'Create'}</button>
            </div>`;
        document.getElementById('cp-close').onclick = closeSheet;
        document.getElementById('cp-go').onclick = async () => {
            const name = document.getElementById('cp-name').value.trim();
            if (!name) return;
            const desc = document.getElementById('cp-desc').value.trim();
            let created = await SB.spotifyFetch('/me/playlists', {
                method: 'POST', body: JSON.stringify({ name, description: desc, public: false })
            });
            if (!created || !created.id) {
                const me = await ensureUser();
                if (me) created = await SB.spotifyFetch(`/users/${me.id}/playlists`, { method: 'POST', body: JSON.stringify({ name, description: desc, public: false }) });
            }
            if (created && created.id) {
                if (trackToAdd && trackToAdd.uri) {
                    await addTrackToPlaylistApi(created.id, trackToAdd);
                    SB.showToast(`Added to "${created.name}" ✓`);
                } else {
                    SB.showToast(`Created "${created.name}" ✓`);
                    detailView = { type: 'playlist', id: created.id };
                }
                closeSheet();
                SB.renderSpotifyBrowser();
            } else {
                SB.showToast('Re-authorize Spotify to create playlists');
            }
        };
    };

    SB.openAddToPlaylistPicker = async function (track) {
        if (!track || !track.uri) return;
        const bd = document.getElementById('sp-sheet-backdrop'), card = document.getElementById('sp-sheet-card');
        if (!bd || !card) return;
        const img = (track.album && track.album.images && track.album.images[0] && track.album.images[0].url) || track.image || 'standby_logo.png';
        const artistStr = (track.artists || []).map(a => a.name).join(', ') || track.artist || '';

        bd.classList.remove('hidden');
        card.innerHTML = `<div class="sp-sheet-head"><img src="${SB.escapeHtml(img)}" style="width:38px;height:38px;border-radius:6px;object-fit:cover;"/><div style="flex:1;min-width:0;"><div style="font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Add to playlist</div><div style="font-size:11px;color:var(--color-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(track.name)} · ${SB.escapeHtml(artistStr)}</div></div><button class="lux-icon-btn" id="ap-x" style="width:28px;height:28px;">✕</button></div><div class="sp-sheet-list"><p style="padding:12px;font-size:12px;color:var(--color-secondary);">Loading your playlists...</p></div>`;
        document.getElementById('ap-x').onclick = closeSheet;

        const [me, pls] = await Promise.all([ensureUser(), SB.spotifyFetch('/me/playlists?limit=50')]);
        const owned = ((pls && pls.items) || []).filter(p => !me || (p.owner && p.owner.id === me.id) || p.collaborative);

        card.innerHTML = `
            <div class="sp-sheet-head">
                <img src="${SB.escapeHtml(img)}" style="width:38px;height:38px;border-radius:6px;object-fit:cover;"/>
                <div style="flex:1;min-width:0;">
                    <div style="font-size:13.5px;font-weight:600;">Add to playlist</div>
                    <div style="font-size:11px;color:var(--color-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(track.name)}</div>
                </div>
                <button class="lux-icon-btn" id="ap-x" style="width:28px;height:28px;">✕</button>
            </div>
            <div class="sp-sheet-list">
                <button class="sp-sheet-item" id="ap-new" style="color:var(--accent-primary);">
                    <div style="width:36px;height:36px;border-radius:8px;background:rgba(199,167,255,0.16);display:flex;align-items:center;justify-content:center;font-size:18px;">+</div>
                    <span style="font-weight:600;">New playlist</span>
                </button>
                <button class="sp-sheet-item" id="ap-liked">
                    <div style="width:36px;height:36px;border-radius:8px;background:linear-gradient(135deg,#450af5,#c4efd9);display:flex;align-items:center;justify-content:center;font-size:14px;">♥</div>
                    <div style="flex:1;"><div>Liked Songs</div></div>
                </button>
                ${owned.map(p => `
                    <button class="sp-sheet-item" data-pick-pl="${SB.escapeHtml(p.id)}" data-pick-name="${SB.escapeHtml(p.name)}">
                        <img src="${((p.images || [])[0] || {}).url || 'standby_logo.png'}" style="width:36px;height:36px;border-radius:6px;object-fit:cover;flex-shrink:0;"/>
                        <div style="flex:1;min-width:0;">
                            <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(p.name)}</div>
                            <div style="font-size:11px;color:var(--color-secondary);">${playlistCount(p)} songs</div>
                        </div>
                    </button>`).join('')}
            </div>`;
        document.getElementById('ap-x').onclick = closeSheet;
        document.getElementById('ap-new').onclick = () => SB.openCreatePlaylistModal(track);
        document.getElementById('ap-liked').onclick = async () => {
            await saveTrackToLibraryApi(track);
            closeSheet(); SB.showToast('Saved to Liked Songs ♥');
        };
        card.querySelectorAll('[data-pick-pl]').forEach(pb => pb.onclick = async () => {
            SB.haptic();
            const plId = pb.dataset.pickPl, plName = pb.dataset.pickName;
            const curItems = await fetchPlaylistItemsApi(plId);
            const alreadyIn = curItems.some(r => ((r && (r.item || r.track)) || {}).uri === track.uri);
            if (alreadyIn && !pb.dataset.confirmed) {
                pb.dataset.confirmed = '1';
                pb.querySelector('div div:last-child').innerHTML = `<span style="color:#E8D3A6;">Already in playlist · Tap again to add anyway</span>`;
                return;
            }
            const ok = await addTrackToPlaylistApi(plId, track);
            closeSheet();
            SB.showToast(ok ? `Added to ${plName} ✓` : 'Could not update playlist (check Spotify permissions)');
            if (ok) {
                if (detailView && detailView.type === 'playlist' && detailView.id === plId) {
                    SB.renderSpotifyBrowser();
                    setTimeout(() => SB.renderSpotifyBrowser(), 950);
                } else if (bTab === 'library') {
                    SB.renderSpotifyBrowser();
                }
            }
        });
    };

    SB.openTrackActionSheet = async function (track, ownerPlaylistId = '') {
        if (!track) return;
        const bd = document.getElementById('sp-sheet-backdrop'), card = document.getElementById('sp-sheet-card');
        const img = (track.album && track.album.images && track.album.images[0] && track.album.images[0].url) || track.image || 'standby_logo.png';
        const artistStr = (track.artists || []).map(a => a.name).join(', ') || track.artist || '';
        const albumName = (track.album && track.album.name) || '';
        const albumId = (track.album && track.album.id) || '';
        const artistId = (track.artists && track.artists[0] && track.artists[0].id) || '';

        bd.classList.remove('hidden');
        card.innerHTML = `
            <div class="sp-sheet-head">
                <img src="${SB.escapeHtml(img)}" style="width:42px;height:42px;border-radius:6px;object-fit:cover;"/>
                <div style="flex:1;min-width:0;">
                    <div style="font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(track.name)}</div>
                    <div style="font-size:11.5px;color:var(--color-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(artistStr)}${albumName ? ' · ' + SB.escapeHtml(albumName) : ''}</div>
                </div>
                <button class="lux-icon-btn" id="sh-x" style="width:28px;height:28px;">✕</button>
            </div>
            <div class="sp-sheet-list">
                <button class="sp-sheet-item" data-act="add_pl">${SB.SVG.plus}<span>Add to playlist</span></button>
                ${ownerPlaylistId ? `<button class="sp-sheet-item" data-act="rm_pl">${SB.SVG.eyeOff}<span>Remove from this playlist</span></button>` : ''}
                <button class="sp-sheet-item" data-act="add_q">${SB.SVG.queue}<span>Add to Queue</span></button>
                <button class="sp-sheet-item" data-act="go_q">${SB.SVG.queue}<span>Go to Queue</span></button>
                ${albumId ? `<button class="sp-sheet-item" data-act="go_al">${SB.SVG.photo}<span>View album</span></button>` : ''}
                ${artistId ? `<button class="sp-sheet-item" data-act="go_ar">${SB.SVG.music}<span>View artist</span></button>` : ''}
                <button class="sp-sheet-item" data-act="like">${SB.SVG.heart}<span>Save to Liked Songs</span></button>
                <button class="sp-sheet-item" data-act="radio">${SB.SVG.scenes}<span>Go to song radio</span></button>
                <button class="sp-sheet-item" data-act="sleep15">${SB.SVG.clock}<span>Sleep timer (15 min)</span></button>
                <button class="sp-sheet-item" data-act="share">${SB.SVG.display}<span>Copy Spotify link</span></button>
            </div>`;
        document.getElementById('sh-x').onclick = closeSheet;

        card.querySelectorAll('[data-act]').forEach(btn => btn.onclick = async () => {
            const act = btn.dataset.act; SB.haptic();
            if (act === 'add_pl') SB.openAddToPlaylistPicker(track);
            else if (act === 'rm_pl' && ownerPlaylistId) {
                await removeTrackFromPlaylistApi(ownerPlaylistId, track.uri);
                closeSheet(); SB.showToast('Removed from playlist'); SB.renderSpotifyBrowser();
                setTimeout(() => SB.renderSpotifyBrowser(), 850);
            } else if (act === 'add_q') {
                await SB.spotifyFetch(`/me/player/queue?uri=${encodeURIComponent(track.uri)}`, { method: 'POST' });
                closeSheet(); SB.showToast('Added to Queue ✓');
            } else if (act === 'go_q') { closeSheet(); SB.handleMusicCommand('queue'); }
            else if (act === 'go_al' && albumId) { closeSheet(); detailView = { type: 'album', id: albumId }; SB.renderSpotifyBrowser(); }
            else if (act === 'go_ar' && artistId) { closeSheet(); detailView = { type: 'artist', id: artistId }; SB.renderSpotifyBrowser(); }
            else if (act === 'like') { await saveTrackToLibraryApi(track); closeSheet(); SB.showToast('Saved to Liked Songs ♥'); }
            else if (act === 'radio') { closeSheet(); detailView = { type: 'radio', track }; SB.renderSpotifyBrowser(); }
            else if (act === 'sleep15') { closeSheet(); if (SB.setSleepTimer) SB.setSleepTimer(15); }
            else if (act === 'share') {
                const link = (track.external_urls && track.external_urls.spotify) || `https://open.spotify.com/track/${track.id || ''}`;
                try { await navigator.clipboard.writeText(link); } catch (e) {}
                closeSheet(); SB.showToast('Spotify link copied ✓');
            }
        });
    };

    function bindTrackRows(rootEl, tracksMap, ownerPlaylistId = '', contextName = '', contextTrackList = null) {
        rootEl.querySelectorAll('[data-open-pl]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'playlist', id: el.dataset.openPl }; detailSort = 'default'; detailEditMode = false; SB.haptic(); SB.renderSpotifyBrowser(); }));
        rootEl.querySelectorAll('[data-open-al]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'album', id: el.dataset.openAl }; detailSort = 'default'; detailEditMode = false; SB.haptic(); SB.renderSpotifyBrowser(); }));
        rootEl.querySelectorAll('[data-open-ar]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'artist', id: el.dataset.openAr }; detailSort = 'default'; detailEditMode = false; SB.haptic(); SB.renderSpotifyBrowser(); }));
        rootEl.querySelectorAll('[data-open-sh]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'show', id: el.dataset.openSh }; detailSort = 'default'; detailEditMode = false; SB.haptic(); SB.renderSpotifyBrowser(); }));
        rootEl.querySelectorAll('[data-open-liked]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'liked' }; detailSort = 'default'; detailEditMode = false; SB.haptic(); SB.renderSpotifyBrowser(); }));
        rootEl.querySelectorAll('[data-open-stats]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'stats' }; SB.haptic(); SB.renderSpotifyBrowser(); }));

        rootEl.querySelectorAll('[data-puri]').forEach(el => {
            let rsx = 0;
            el.addEventListener('touchstart', (e) => { if (e.touches[0]) rsx = e.touches[0].clientX; }, { passive: true });
            el.addEventListener('touchend', async (e) => {
                if (!e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - rsx;
                if (dx > 65) {
                    e.stopPropagation(); SB.haptic();
                    await SB.spotifyFetch(`/me/player/queue?uri=${encodeURIComponent(el.dataset.puri)}`, { method: 'POST' });
                    SB.showToast('Added to Queue ✓');
                }
            }, { passive: true });
            el.addEventListener('click', async () => {
                SB.haptic(); smartShuffleActive = false;
                const ctxUri = el.dataset.ctx, uri = el.dataset.puri;
                const tObj = tracksMap && tracksMap[uri];
                if (tObj) pushRecent({ id: tObj.id || uri, type: 'track', title: tObj.name, sub: `Song · ${(tObj.artists || []).map(a => a.name).join(', ')}`, uri, image: ((tObj.album && tObj.album.images && tObj.album.images[0]) || {}).url || '' });

                if (ctxUri || contextTrackList) {
                    SB.setActivePlaybackContext(ctxUri, contextName, contextTrackList || Object.values(tracksMap || {}));
                }
                if (ctxUri) {
                    await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ context_uri: ctxUri, offset: { uri } }) });
                } else if (contextTrackList && contextTrackList.length) {
                    const startIdx = Math.max(0, contextTrackList.findIndex(x => x.uri === uri));
                    const rotated = contextTrackList.slice(startIdx).concat(contextTrackList.slice(0, startIdx)).map(x => x.uri);
                    await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris: rotated.slice(0, 60) }) });
                } else {
                    await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris: [uri] }) });
                }
                setTimeout(SB.pollSpotify, 380);
            });
        });

        rootEl.querySelectorAll('[data-dots-uri]').forEach(btn => btn.addEventListener('click', (e) => {
            e.stopPropagation(); SB.haptic();
            const t = tracksMap && tracksMap[btn.dataset.dotsUri];
            if (t) SB.openTrackActionSheet(t, ownerPlaylistId);
        }));

        rootEl.querySelectorAll('[data-addpl-uri]').forEach(btn => btn.addEventListener('click', (e) => {
            e.stopPropagation(); SB.haptic();
            const t = tracksMap && tracksMap[btn.dataset.addplUri];
            if (t) SB.openAddToPlaylistPicker(t);
        }));

        rootEl.querySelectorAll('[data-rm-uri]').forEach(btn => btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            if (!ownerPlaylistId) return;
            await removeTrackFromPlaylistApi(ownerPlaylistId, btn.dataset.rmUri);
            SB.showToast('Removed track'); SB.renderSpotifyBrowser();
            setTimeout(() => SB.renderSpotifyBrowser(), 850);
        }));

        rootEl.querySelectorAll('[data-mv-up]').forEach(btn => btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const idx = parseInt(btn.dataset.mvUp, 10);
            if (ownerPlaylistId && idx > 0) { await reorderPlaylistItemApi(ownerPlaylistId, idx, idx - 1); SB.renderSpotifyBrowser(); }
        }));
        rootEl.querySelectorAll('[data-mv-dn]').forEach(btn => btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const idx = parseInt(btn.dataset.mvDn, 10);
            if (ownerPlaylistId) { await reorderPlaylistItemApi(ownerPlaylistId, idx, idx + 2); SB.renderSpotifyBrowser(); }
        }));
    }

    function trackRowHTML(t, i, heroImg, contextUri, ownerId) {
        const isCurrent = !!(SB.Playback.trackUri && SB.Playback.trackUri === t.uri);
        const eq = isCurrent ? `<span class="eq-bars ${SB.Playback.isPlaying ? 'playing' : ''}" style="height:12px;margin-right:6px;"><span class="eq-bar" style="background:#1ED760;"></span><span class="eq-bar" style="background:#1ED760;"></span><span class="eq-bar" style="background:#1ED760;"></span></span>` : '';
        return `
            <div class="track-list-row ${isCurrent ? 'sp-active-row' : ''}" data-puri="${SB.escapeHtml(t.uri)}" data-ctx="${SB.escapeHtml(contextUri)}">
                <img class="track-thumb" src="${((t.album && t.album.images && t.album.images[0]) || {}).url || heroImg}"/>
                <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;font-size:13.5px;font-weight:${isCurrent ? '700' : '500'};color:${isCurrent ? '#1ED760' : '#FFF'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${eq}<span style="overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(t.name)}</span></div>
                    <div style="font-size:11.5px;color:var(--color-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.explicit ? '<span class="sp-explicit">E</span>' : ''}${SB.escapeHtml((t.artists || []).map(a => a.name).join(', '))} · ${SB.formatTimeMs(t.duration_ms)}</div>
                </div>
                ${detailEditMode && ownerId ? `
                    <button class="lux-icon-btn" style="width:26px;height:26px;" data-mv-up="${i}" title="Move Up">↑</button>
                    <button class="lux-icon-btn" style="width:26px;height:26px;" data-mv-dn="${i}" title="Move Down">↓</button>
                    <button class="lux-icon-btn" style="width:26px;height:26px;color:#FF9D91;" data-rm-uri="${SB.escapeHtml(t.uri)}">−</button>
                ` : `
                    <button class="lux-icon-btn" style="width:28px;height:28px;border:none;background:transparent;" data-addpl-uri="${SB.escapeHtml(t.uri)}">${SB.SVG.plus}</button>
                    <button class="lux-icon-btn" style="width:28px;height:28px;border:none;background:transparent;" data-dots-uri="${SB.escapeHtml(t.uri)}">${ICONS.dots}</button>
                `}
            </div>`;
    }

    async function renderDetailView(box) {
        box.innerHTML = `<p style="font-size:12px;color:var(--color-secondary);padding:16px;">Loading...</p>`;
        const me = await ensureUser();
        let heroImg = 'standby_logo.png', title = '', subtitle = '', contextUri = '', tracks = [], isOwner = false, ownerId = '', plDesc = '';

        if (detailView.type === 'stats') {
            const [tTracks, tArts] = await Promise.all([
                SB.spotifyFetch(`/me/top/tracks?time_range=${statsRange}&limit=15`),
                SB.spotifyFetch(`/me/top/artists?time_range=${statsRange}&limit=10`)
            ]);
            const trs = (tTracks && tTracks.items) || [];
            const ars = (tArts && tArts.items) || [];
            const tMap = {}; trs.forEach(t => { if (t.uri) tMap[t.uri] = t; });
            box.innerHTML = `
                <div class="sp-top-bar"><button class="lux-icon-btn" id="d-bk" style="width:32px;height:32px;">${SB.SVG.back}</button><strong>Your Top Stats</strong><span style="width:32px;"></span></div>
                <div class="sp-filter-row" style="margin-bottom:10px;">
                    <button class="sp-chip ${statsRange === 'short_term' ? 'active' : ''}" data-sr="short_term">4 Weeks</button>
                    <button class="sp-chip ${statsRange === 'medium_term' ? 'active' : ''}" data-sr="medium_term">6 Months</button>
                    <button class="sp-chip ${statsRange === 'long_term' ? 'active' : ''}" data-sr="long_term">All Time</button>
                </div>
                <h4 style="font-size:14px;margin:8px 0;">Top Artists</h4>
                <div class="sp-shelf">${ars.map(a => `<div class="media-card artist-card" data-open-ar="${SB.escapeHtml(a.id)}"><img src="${((a.images || [])[0] || {}).url || ''}"/><div class="media-card-title" style="text-align:center;">${SB.escapeHtml(a.name)}</div></div>`).join('')}</div>
                <h4 style="font-size:14px;margin:10px 0 6px;">Top Songs</h4>
                <div>${trs.map((t, i) => trackRowHTML(t, i, heroImg, '', '')).join('')}</div>`;
            document.getElementById('d-bk').onclick = () => { detailView = null; SB.renderSpotifyBrowser(); };
            box.querySelectorAll('[data-sr]').forEach(b => b.onclick = () => { statsRange = b.dataset.sr; SB.renderSpotifyBrowser(); });
            bindTrackRows(box, tMap, '', 'Your Top Songs', trs); return;
        }

        if (detailView.type === 'show') {
            const [sh, eps] = await Promise.all([SB.spotifyFetch(`/shows/${detailView.id}`), SB.spotifyFetch(`/shows/${detailView.id}/episodes?limit=25`)]);
            if (!sh) { detailView = null; SB.renderSpotifyBrowser(); return; }
            heroImg = ((sh.images || [])[0] || {}).url || heroImg;
            const epList = (eps && eps.items) || [];
            box.innerHTML = `<div class="sp-top-bar"><button class="lux-icon-btn" id="d-bk" style="width:32px;height:32px;">${SB.SVG.back}</button><span style="font-size:11px;color:var(--accent-primary);">PODCAST</span></div><div class="detail-hero" style="background:linear-gradient(180deg,var(--art-glow),transparent);"><img src="${SB.escapeHtml(heroImg)}"/><h3>${SB.escapeHtml(sh.name)}</h3><div style="font-size:12px;color:var(--color-secondary);margin-top:4px;">${SB.escapeHtml(sh.publisher || '')}</div></div><div>${epList.map(ep => `<div class="track-list-row" data-ep-uri="${SB.escapeHtml(ep.uri)}"><img class="track-thumb" src="${((ep.images || [])[0] || {}).url || heroImg}"/><div style="flex:1;min-width:0;"><div style="font-size:13.5px;color:#FFF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(ep.name)}</div><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml(ep.release_date || '')} · ${formatLongDur(ep.duration_ms)}</div></div></div>`).join('')}</div>`;
            document.getElementById('d-bk').onclick = () => { detailView = null; SB.renderSpotifyBrowser(); };
            box.querySelectorAll('[data-ep-uri]').forEach(r => r.onclick = async () => { await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris: [r.dataset.epUri] }) }); setTimeout(SB.pollSpotify, 450); });
            return;
        }

        if (detailView.type === 'playlist') {
            const [pl, rawItems] = await Promise.all([
                SB.spotifyFetch(`/playlists/${detailView.id}?additional_types=track,episode`),
                fetchPlaylistItemsApi(detailView.id)
            ]);
            if (!pl) { detailView = null; SB.renderSpotifyBrowser(); return; }
            if (pl.snapshot_id) lastKnownSnapshots[pl.id] = pl.snapshot_id;
            heroImg = ((pl.images || [])[0] || {}).url || heroImg;
            title = pl.name || 'Playlist'; plDesc = pl.description || ''; contextUri = pl.uri || `spotify:playlist:${pl.id}`;
            isOwner = !!(me && pl.owner && pl.owner.id === me.id) || !!pl.collaborative;
            ownerId = isOwner ? pl.id : '';
            const raw = rawItems.length ? rawItems : ((pl.items && pl.items.items) || (pl.tracks && pl.tracks.items) || []);
            tracks = raw.map(r => (r && (r.item || r.track || r))).filter(t => t && t.uri && t.name);

            // Apply optimistic local edits immediately if Spotify CDN hasn't caught up yet
            const remSet = optimisticRemovals[pl.id];
            if (remSet && remSet.size) tracks = tracks.filter(t => !remSet.has(t.uri));
            const optAdds = (optimisticAdds[pl.id] || []).filter(x => Date.now() - (x._ts || 0) < 15000);
            optAdds.forEach(a => { if (!tracks.some(t => t.uri === a.uri)) tracks.push(a); });

            const totalMs = tracks.reduce((a, t) => a + (t.duration_ms || 0), 0);
            subtitle = `${(pl.owner && pl.owner.display_name) || 'Playlist'} · ${tracks.length} songs · ${formatLongDur(totalMs)}`;
        } else if (detailView.type === 'album') {
            const al = await SB.spotifyFetch(`/albums/${detailView.id}`);
            if (!al) { detailView = null; SB.renderSpotifyBrowser(); return; }
            heroImg = ((al.images || [])[0] || {}).url || heroImg; title = al.name; contextUri = al.uri || '';
            tracks = ((al.tracks && al.tracks.items) || []).map(t => ({ ...t, album: { id: al.id, name: al.name, images: al.images } }));
            subtitle = `${(al.artists || []).map(a => a.name).join(', ')} · ${(al.release_date || '').slice(0, 4)}`;
        } else if (detailView.type === 'artist') {
            const [ar, top, albs] = await Promise.all([SB.spotifyFetch(`/artists/${detailView.id}`), SB.spotifyFetch(`/artists/${detailView.id}/top-tracks`), SB.spotifyFetch(`/artists/${detailView.id}/albums?limit=10`)]);
            if (!ar) { detailView = null; SB.renderSpotifyBrowser(); return; }
            heroImg = ((ar.images || [])[0] || {}).url || heroImg; title = ar.name;
            subtitle = `${ar.followers && ar.followers.total ? ar.followers.total.toLocaleString() + ' followers' : 'Verified Artist'}`;
            tracks = (top && top.tracks) || [];
            const tMap = {}; tracks.forEach(t => { if (t.uri) tMap[t.uri] = t; });
            box.innerHTML = `<div class="sp-top-bar sp-sticky-hdr"><button class="lux-icon-btn" id="d-bk">${SB.SVG.back}</button><span style="font-size:12px;font-weight:700;">${SB.escapeHtml(title)}</span><span style="width:32px;"></span></div><div class="detail-hero artist-hero" style="background:linear-gradient(180deg,var(--art-glow),transparent);"><img src="${heroImg}"/><h3 style="font-size:26px;">${SB.escapeHtml(title)}</h3><div style="font-size:12px;color:var(--color-secondary);margin-top:4px;">${SB.escapeHtml(subtitle)}</div></div><div class="detail-actions"><div></div><div style="display:flex;gap:8px;"><button class="lux-icon-btn" id="d-shuf" title="Shuffle">${SB.SVG.shuffle}</button><button class="lux-icon-btn ${smartShuffleActive ? 'active-state' : ''}" id="d-smart" title="Smart Shuffle">${ICONS.sparkle}</button><button class="lux-btn lux-btn-accent sp-green-play" id="d-play">${SB.SVG.play} Play</button></div></div><h4 style="font-size:14px;margin:8px 0;">Popular</h4><div>${tracks.map((t, i) => trackRowHTML(t, i, heroImg, '', '')).join('')}</div><h4 style="font-size:14px;margin:16px 0 8px;">Releases</h4><div class="sp-shelf">${((albs && albs.items) || []).map(x => `<div class="media-card" data-open-al="${SB.escapeHtml(x.id)}"><img src="${((x.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(x.name)}</div><div class="media-card-sub">${(x.release_date || '').slice(0, 4)}</div></div>`).join('')}</div>`;
            document.getElementById('d-bk').onclick = () => { detailView = null; SB.renderSpotifyBrowser(); };
            const playList = async (shuf) => {
                smartShuffleActive = false;
                SB.setActivePlaybackContext('', title, tracks);
                await SB.spotifyFetch(`/me/player/shuffle?state=${shuf}`, { method: 'PUT' });
                const uris = shuf ? tracks.slice().sort(() => Math.random() - 0.5).map(t => t.uri) : tracks.map(t => t.uri);
                await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris }) });
                setTimeout(SB.pollSpotify, 450);
            };
            document.getElementById('d-play').onclick = () => playList(false);
            document.getElementById('d-shuf').onclick = () => playList(true);
            document.getElementById('d-smart').onclick = () => { SB.setActivePlaybackContext('', title, tracks); SB.runSmartShuffle(tracks); };
            bindTrackRows(box, tMap, '', title, tracks); return;
        } else if (detailView.type === 'liked') {
            const [lk1, lk2] = await Promise.all([SB.spotifyFetch('/me/tracks?limit=50&offset=0'), SB.spotifyFetch('/me/tracks?limit=50&offset=50')]);
            title = 'Liked Songs';
            contextUri = currentUser && currentUser.id ? `spotify:user:${currentUser.id}:collection` : '';
            const rawLk = ((lk1 && lk1.items) || []).concat((lk2 && lk2.items) || []);
            tracks = rawLk.map(x => x.track || x.item).filter(Boolean);
            subtitle = `${(lk1 && lk1.total) || tracks.length} songs`;
        } else if (detailView.type === 'radio') {
            const src = detailView.track; title = `${src.name} Radio`;
            heroImg = (src.album && src.album.images && src.album.images[0] && src.album.images[0].url) || heroImg;
            const aid = src.artists && src.artists[0] && src.artists[0].id;
            const top = aid ? await SB.spotifyFetch(`/artists/${aid}/top-tracks`) : null;
            const rel = await SB.spotifyFetch(`/search?q=${encodeURIComponent((src.artists && src.artists[0] && src.artists[0].name) || src.name)}&type=track&limit=15`);
            tracks = ((top && top.tracks) || []).concat((rel && rel.tracks && rel.tracks.items) || []).filter((t, i, arr) => t && arr.findIndex(x => x.id === t.id) === i);
            subtitle = `Spotify Radio · ${tracks.length} songs`;
        }

        let sortedTracks = tracks.slice();
        if (detailSort === 'title') sortedTracks.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
        else if (detailSort === 'artist') sortedTracks.sort((a, b) => ((a.artists && a.artists[0] && a.artists[0].name) || '').localeCompare((b.artists && b.artists[0] && b.artists[0].name) || ''));

        const tMap = {}; sortedTracks.forEach(t => { if (t.uri) tMap[t.uri] = t; });
        const ownerChips = isOwner ? `<div class="sp-filter-row" style="margin-bottom:8px;"><button class="sp-chip" id="pl-add-btn">+ Add</button><button class="sp-chip ${detailEditMode ? 'active' : ''}" id="pl-edit-btn">Edit &amp; Reorder</button><button class="sp-chip" id="pl-rename-btn">Name &amp; details</button><button class="sp-chip" id="pl-sort-btn">Sort: ${detailSort}</button></div>` : '';

        let recHtml = '';
        if (isOwner && detailView.type === 'playlist') {
            const seedArtist = tracks[0] && tracks[0].artists && tracks[0].artists[0];
            if (seedArtist && seedArtist.id) {
                const top = await SB.spotifyFetch(`/artists/${seedArtist.id}/top-tracks`);
                const existing = new Set(tracks.map(t => t.uri));
                const recs = ((top && top.tracks) || []).filter(t => t && t.uri && !existing.has(t.uri)).slice(0, 5);
                if (recs.length) {
                    recs.forEach(r => { if (r.uri) tMap[r.uri] = r; });
                    recHtml = `<div style="margin-top:18px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.08);"><h4 style="font-size:14px;margin-bottom:8px;">Recommended Songs</h4>${recs.map(r => `<div class="track-list-row"><img class="track-thumb" src="${((r.album && r.album.images && r.album.images[0]) || {}).url || heroImg}"/><div style="flex:1;min-width:0;"><div style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(r.name)}</div><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml((r.artists || []).map(a => a.name).join(', '))}</div></div><button class="sp-chip" data-qadd-uri="${SB.escapeHtml(r.uri)}">Add</button></div>`).join('')}</div>`;
                }
            }
        }

        const isPinned = detailView.type === 'playlist' && getPins().includes(detailView.id);

        box.innerHTML = `
            <div class="sp-top-bar sp-sticky-hdr"><button class="lux-icon-btn" id="d-bk" style="width:32px;height:32px;">${SB.SVG.back}</button><input id="in-pl-filter" class="glass-input" style="flex:1;max-width:220px;padding:6px 12px;" placeholder="Find in ${detailView.type}..."/><button class="lux-icon-btn" id="d-ref" style="width:32px;height:32px;" title="Sync latest">↻</button></div>
            <div class="detail-hero" style="background:linear-gradient(180deg,var(--art-glow),transparent);">${detailView.type === 'liked' ? `<div style="width:140px;height:140px;border-radius:12px;background:linear-gradient(135deg,#450af5,#c4efd9);display:flex;align-items:center;justify-content:center;font-size:48px;margin-bottom:12px;">♥</div>` : `<img src="${SB.escapeHtml(heroImg)}"/>`}<h3 style="font-size:22px;">${SB.escapeHtml(title)}</h3><div style="font-size:12px;color:var(--color-secondary);margin-top:4px;">${SB.escapeHtml(subtitle)}</div></div>
            <div class="detail-actions"><div style="display:flex;gap:8px;">${detailView.type === 'playlist' ? `<button class="lux-icon-btn ${isPinned ? 'active-state' : ''}" id="d-pin" title="Pin Playlist">${ICONS.pin}</button>` : ''}</div><div style="display:flex;gap:8px;align-items:center;"><button class="lux-icon-btn" id="d-shuf" title="Shuffle">${SB.SVG.shuffle}</button><button class="lux-icon-btn ${smartShuffleActive ? 'active-state' : ''}" id="d-smart" title="Smart Shuffle">${ICONS.sparkle}</button><button class="lux-btn lux-btn-accent sp-green-play" id="d-play">${SB.SVG.play} Play</button></div></div>
            ${ownerChips}
            <div id="d-rows"></div>
            ${recHtml}`;

        const renderRows = (list) => list.map((t, idx) => trackRowHTML(t, idx, heroImg, contextUri, ownerId)).join('') || `<p style="font-size:12px;color:var(--color-secondary);padding:12px;">No songs found.</p>`;
        const rowsEl = document.getElementById('d-rows');
        rowsEl.innerHTML = renderRows(sortedTracks);
        bindTrackRows(rowsEl, tMap, ownerId, title, sortedTracks);

        document.getElementById('d-bk').onclick = () => { detailView = null; detailEditMode = false; SB.renderSpotifyBrowser(); };
        document.getElementById('d-ref').onclick = () => { SB.haptic(); if (detailView.id) { optimisticAdds[detailView.id] = []; optimisticRemovals[detailView.id] = new Set(); } SB.renderSpotifyBrowser(); SB.showToast('Synced with Spotify'); };
        const pinBtn = document.getElementById('d-pin');
        if (pinBtn) pinBtn.onclick = () => { togglePin(detailView.id); SB.haptic(); SB.renderSpotifyBrowser(); };
        const playCol = async (shuf) => {
            smartShuffleActive = false;
            SB.setActivePlaybackContext(contextUri, title, sortedTracks);
            await SB.spotifyFetch(`/me/player/shuffle?state=${shuf}`, { method: 'PUT' });
            await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify(contextUri ? { context_uri: contextUri } : { uris: sortedTracks.slice(0, 60).map(t => t.uri) }) });
            setTimeout(SB.pollSpotify, 450);
        };
        document.getElementById('d-play').onclick = () => playCol(false);
        document.getElementById('d-shuf').onclick = () => playCol(true);
        document.getElementById('d-smart').onclick = () => { SB.setActivePlaybackContext(contextUri, title, sortedTracks); SB.runSmartShuffle(sortedTracks); };
        document.getElementById('in-pl-filter').oninput = (e) => {
            const q = e.target.value.toLowerCase();
            rowsEl.innerHTML = renderRows(sortedTracks.filter(t => (t.name || '').toLowerCase().includes(q) || (t.artists || []).some(a => a.name.toLowerCase().includes(q))));
            bindTrackRows(rowsEl, tMap, ownerId, title, sortedTracks);
        };
        box.querySelectorAll('[data-qadd-uri]').forEach(btn => btn.onclick = async () => {
            SB.haptic();
            const rObj = tMap[btn.dataset.qaddUri] || btn.dataset.qaddUri;
            const ok = await addTrackToPlaylistApi(ownerId, rObj);
            SB.showToast(ok ? 'Added to playlist ✓' : 'Failed to add');
            if (ok) {
                SB.renderSpotifyBrowser();
                setTimeout(() => SB.renderSpotifyBrowser(), 950);
            }
        });
        if (isOwner) {
            document.getElementById('pl-add-btn').onclick = () => SB.setSpotifyTab('search');
            document.getElementById('pl-edit-btn').onclick = () => { detailEditMode = !detailEditMode; SB.renderSpotifyBrowser(); };
            document.getElementById('pl-sort-btn').onclick = () => { detailSort = detailSort === 'default' ? 'title' : (detailSort === 'title' ? 'artist' : 'default'); SB.renderSpotifyBrowser(); };
            document.getElementById('pl-rename-btn').onclick = () => {
                const bd = document.getElementById('sp-sheet-backdrop'), card = document.getElementById('sp-sheet-card');
                bd.classList.remove('hidden');
                card.innerHTML = `<div class="sp-sheet-head" style="justify-content:space-between;"><strong>Edit Playlist Details</strong><button class="lux-icon-btn" id="rn-x" style="width:28px;height:28px;">✕</button></div><div style="padding:16px;display:flex;flex-direction:column;gap:10px;"><input id="rn-name" class="glass-input" value="${SB.escapeHtml(title)}"/><input id="rn-desc" class="glass-input" placeholder="Description" value="${SB.escapeHtml(plDesc)}"/><button id="rn-save" class="lux-btn lux-btn-accent">Save</button></div>`;
                document.getElementById('rn-x').onclick = closeSheet;
                document.getElementById('rn-save').onclick = async () => {
                    await SB.spotifyFetch(`/playlists/${ownerId}`, { method: 'PUT', body: JSON.stringify({ name: document.getElementById('rn-name').value.trim() || title, description: document.getElementById('rn-desc').value.trim() }) });
                    closeSheet(); SB.showToast('Playlist updated ✓'); SB.renderSpotifyBrowser();
                };
            };
        }
    }

    async function renderSearchResults(container, q) {
        if (!q) {
            const recs = getRecents();
            container.innerHTML = `<h4 style="font-size:14px;margin:6px 0 10px;">Recent searches</h4>` +
                (recs.length ? recs.map(r => `<div class="track-list-row" data-rec-uri="${SB.escapeHtml(r.uri || '')}" data-rec-id="${SB.escapeHtml(r.id || '')}"><img class="track-thumb" src="${SB.escapeHtml(r.image || 'standby_logo.png')}"/><div style="flex:1;min-width:0;"><div style="font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(r.title)}</div><div style="font-size:11.5px;color:var(--color-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(r.sub || '')}</div></div><button class="lux-icon-btn" style="width:28px;height:28px;border:none;background:transparent;" data-rm-rec="${SB.escapeHtml(r.id)}">✕</button></div>`).join('') : `<p style="font-size:12.5px;color:var(--color-secondary);">Search songs, artists, albums, playlists, or podcasts.</p>`);
            container.querySelectorAll('[data-rm-rec]').forEach(b => b.onclick = (e) => { e.stopPropagation(); removeRecent(b.dataset.rmRec); renderSearchResults(container, ''); });
            container.querySelectorAll('[data-rec-uri]').forEach(row => row.onclick = async () => {
                if (row.dataset.recUri) { SB.setActivePlaybackContext('', 'Search', []); await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris: [row.dataset.recUri] }) }); setTimeout(SB.pollSpotify, 450); }
            });
            return;
        }
        const filterChips = [['all', 'All'], ['tracks', 'Songs'], ['artists', 'Artists'], ['albums', 'Albums'], ['playlists', 'Playlists'], ['shows', 'Podcasts']];
        const d = await SB.spotifyFetch(`/search?q=${encodeURIComponent(q)}&type=track,album,artist,playlist,show&limit=8`);
        const tracks = (d && d.tracks && d.tracks.items) || [];
        const pls = ((d && d.playlists && d.playlists.items) || []).filter(Boolean);
        const albs = (d && d.albums && d.albums.items) || [];
        const arts = (d && d.artists && d.artists.items) || [];
        const shows = ((d && d.shows && d.shows.items) || []).filter(Boolean);
        const tMap = {}; tracks.forEach(t => { if (t.uri) tMap[t.uri] = t; });

        const showT = searchFilter === 'all' || searchFilter === 'tracks';
        const showP = searchFilter === 'all' || searchFilter === 'playlists';
        const showAl = searchFilter === 'all' || searchFilter === 'albums';
        const showAr = searchFilter === 'all' || searchFilter === 'artists';
        const showSh = searchFilter === 'all' || searchFilter === 'shows';

        container.innerHTML = `
            <div class="sp-filter-row" style="margin-bottom:8px;">${filterChips.map(([k, lbl]) => `<button class="sp-chip ${searchFilter === k ? 'active' : ''}" data-sf="${k}">${lbl}</button>`).join('')}</div>
            ${showT ? tracks.map((t, i) => trackRowHTML(t, i, 'standby_logo.png', '', '')).join('') : ''}
            ${showP ? pls.slice(0, searchFilter === 'playlists' ? 8 : 3).map(p => `<div class="track-list-row" data-open-pl="${SB.escapeHtml(p.id)}"><img class="track-thumb" src="${((p.images || [])[0] || {}).url || ''}"/><div style="flex:1;min-width:0;"><div style="font-size:13.5px;">${SB.escapeHtml(p.name)}</div><div style="font-size:11.5px;color:var(--color-secondary);">Playlist · ${SB.escapeHtml((p.owner && p.owner.display_name) || 'Spotify')}</div></div></div>`).join('') : ''}
            ${showAl ? albs.slice(0, searchFilter === 'albums' ? 8 : 3).map(a => `<div class="track-list-row" data-open-al="${SB.escapeHtml(a.id)}"><img class="track-thumb" src="${((a.images || [])[0] || {}).url || ''}"/><div style="flex:1;min-width:0;"><div style="font-size:13.5px;">${SB.escapeHtml(a.name)}</div><div style="font-size:11.5px;color:var(--color-secondary);">Album · ${SB.escapeHtml((a.artists || []).map(x => x.name).join(', '))}</div></div></div>`).join('') : ''}
            ${showAr ? arts.slice(0, searchFilter === 'artists' ? 8 : 3).map(a => `<div class="track-list-row" data-open-ar="${SB.escapeHtml(a.id)}"><img class="track-thumb" style="border-radius:50%;" src="${((a.images || [])[0] || {}).url || ''}"/><div style="flex:1;min-width:0;"><div style="font-size:13.5px;">${SB.escapeHtml(a.name)}</div><div style="font-size:11.5px;color:var(--color-secondary);">Artist</div></div></div>`).join('') : ''}
            ${showSh ? shows.slice(0, 4).map(s => `<div class="track-list-row" data-open-sh="${SB.escapeHtml(s.id)}"><img class="track-thumb" src="${((s.images || [])[0] || {}).url || ''}"/><div style="flex:1;min-width:0;"><div style="font-size:13.5px;">${SB.escapeHtml(s.name)}</div><div style="font-size:11.5px;color:var(--color-secondary);">Podcast · ${SB.escapeHtml(s.publisher || '')}</div></div></div>`).join('') : ''}`;

        container.querySelectorAll('[data-sf]').forEach(c => c.onclick = () => { searchFilter = c.dataset.sf; renderSearchResults(container, q); });
        bindTrackRows(container, tMap);
    }

    SB.renderSpotifyBrowser = async function () {
        const box = document.getElementById('spotify-browser-content');
        if (!box) return;
        SB.renderMiniPlayer();
        if (!navigator.onLine) {
            box.innerHTML = `<div class="control-group" style="text-align:center;padding:26px;"><h3>Offline Mode</h3><p style="font-size:13px;color:var(--color-secondary);margin-top:8px;">Playing offline via Android MediaSession.</p></div>`;
            return;
        }
        if (!SB.State.spotify.accessToken) {
            box.innerHTML = `<div class="control-group" style="text-align:center;padding:24px;"><h3>Connect Spotify</h3><p style="font-size:12.5px;color:var(--color-secondary);margin:8px 0 14px;">Enter your Spotify Client ID (Redirect URI: <code>standby://spotify-callback</code>).</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;"><input id="q-sp-cid" class="glass-input" style="min-width:210px;" placeholder="Client ID" value="${SB.escapeHtml(SB.State.spotify.clientId)}"/><button id="q-sp-btn" class="lux-btn lux-btn-accent">Authorize</button></div></div>`;
            document.getElementById('q-sp-btn').onclick = () => { SB.State.spotify.clientId = document.getElementById('q-sp-cid').value.trim(); SB.saveState(); SB.startSpotifyPKCE(); };
            return;
        }
        await ensureUser();
        if (detailView) { await renderDetailView(box); return; }

        if (bTab === 'home') {
            const [pls, albs, rec, topArts, shows] = await Promise.all([
                SB.spotifyFetch('/me/playlists?limit=12'),
                SB.spotifyFetch('/me/albums?limit=10'),
                SB.spotifyFetch('/me/player/recently-played?limit=12'),
                SB.spotifyFetch('/me/top/artists?limit=8'),
                SB.spotifyFetch('/me/shows?limit=8')
            ]);
            const quickItems = [];
            ((pls && pls.items) || []).forEach(p => quickItems.push({ kind: 'pl', id: p.id, name: p.name, img: ((p.images || [])[0] || {}).url || '' }));
            ((albs && albs.items) || []).forEach(a => quickItems.push({ kind: 'al', id: a.album.id, name: a.album.name, img: ((a.album.images || [])[0] || {}).url || '' }));

            const radioPalette = ['#8CC0B0', '#FF7868', '#FFD859', '#FFA8C5', '#D6F556', '#9BB5FF'];
            const stations = ((topArts && topArts.items) || []).slice(0, 6);
            const recItems = ((rec && rec.items) || []).filter(r => r && r.track);
            const showItems = ((shows && shows.items) || []).map(x => x.show).filter(Boolean);
            const chips = [['all', 'All'], ['music', 'Music'], ['podcasts', 'Podcasts'], ['mixes', 'Your Stats']];

            box.innerHTML = `
                <div class="sp-top-bar" style="justify-content:space-between;gap:10px;">
                    <div style="display:flex;align-items:center;gap:10px;min-width:0;">${avatarHTML()}<strong style="font-size:15px;white-space:nowrap;">${greetingByTime()}</strong></div>
                    <button class="sp-chip" data-open-stats="1" style="font-size:11px;">Top Stats ↗</button>
                </div>
                <div class="sp-filter-row">${chips.map(([k, l]) => `<button class="sp-chip ${homeChip === k ? 'active' : ''}" data-hc="${k}">${l}</button>`).join('')}</div>
                ${homeChip === 'podcasts' ? `
                    <h4 style="font-size:15px;font-weight:700;margin:8px 0 10px;">Your Podcasts</h4>
                    <div class="media-grid">${showItems.map(s => `<div class="media-card" data-open-sh="${SB.escapeHtml(s.id)}"><img src="${((s.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(s.name)}</div><div class="media-card-sub">${SB.escapeHtml(s.publisher || '')}</div></div>`).join('') || `<p style="font-size:12px;color:var(--color-secondary);">No saved podcasts yet.</p>`}</div>
                ` : `
                    <div class="sp-quick-grid">${quickItems.slice(0, 8).map(q => `<div class="sp-quick-card" data-open-${q.kind}="${SB.escapeHtml(q.id)}"><img src="${SB.escapeHtml(q.img || 'standby_logo.png')}"/><div class="title">${SB.escapeHtml(q.name)}</div></div>`).join('')}</div>
                    ${stations.length ? `<h4 style="font-size:15px;font-weight:700;margin:8px 0 10px;">Recommended Stations</h4><div class="sp-shelf">${stations.map((a, i) => `<div class="sp-radio-card" style="background:${radioPalette[i % radioPalette.length]};" data-open-ar="${SB.escapeHtml(a.id)}"><div style="display:flex;justify-content:space-between;font-size:9px;font-weight:800;letter-spacing:0.12em;"><span>●</span><span>RADIO</span></div><div class="sp-radio-imgs"><img src="${((a.images || [])[0] || {}).url || ''}"/></div><div style="font-size:14px;font-weight:800;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(a.name)}</div></div>`).join('')}</div>` : ''}
                    ${recItems.length ? `<h4 style="font-size:15px;font-weight:700;margin:14px 0 10px;">Jump Back In</h4><div class="sp-shelf">${recItems.map(r => `<div class="media-card" data-puri="${SB.escapeHtml(r.track.uri)}"><img src="${((r.track.album && r.track.album.images && r.track.album.images[0]) || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(r.track.name)}</div><div class="media-card-sub">${SB.escapeHtml((r.track.artists || []).map(a => a.name).join(', '))}</div></div>`).join('')}</div>` : ''}
                    ${(pls && pls.items && pls.items.length) ? `<h4 style="font-size:15px;font-weight:700;margin:14px 0 10px;">Your Playlists</h4><div class="sp-shelf">${pls.items.map(p => `<div class="media-card" data-open-pl="${SB.escapeHtml(p.id)}"><img src="${((p.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(p.name)}</div><div class="media-card-sub">${playlistCount(p)} songs</div></div>`).join('')}</div>` : ''}
                `}`;
            box.querySelectorAll('[data-hc]').forEach(c => c.onclick = () => {
                if (c.dataset.hc === 'mixes') { detailView = { type: 'stats' }; SB.renderSpotifyBrowser(); return; }
                homeChip = c.dataset.hc; SB.renderSpotifyBrowser();
            });
            const tMap = {}; recItems.forEach(r => { if (r.track && r.track.uri) tMap[r.track.uri] = r.track; });
            bindTrackRows(box, tMap);
        } else if (bTab === 'search') {
            if (searchMode === 'focused' || searchMode === 'results') {
                box.innerHTML = `<div class="sp-top-bar" style="gap:8px;"><button class="lux-icon-btn" id="s-back" style="width:32px;height:32px;">${SB.SVG.back}</button><input id="sp-live-q" class="glass-input" style="flex:1;background:rgba(255,255,255,0.1);" placeholder="What do you want to listen to?" value="${SB.escapeHtml(searchQuery)}"/><button class="lux-icon-btn" id="s-clr" style="width:32px;height:32px;">✕</button></div><div id="sp-live-res"></div>`;
                const inp = document.getElementById('sp-live-q'), resBox = document.getElementById('sp-live-res');
                inp.focus();
                document.getElementById('s-back').onclick = () => { searchMode = 'landing'; searchQuery = ''; SB.renderSpotifyBrowser(); };
                document.getElementById('s-clr').onclick = () => { searchQuery = ''; inp.value = ''; renderSearchResults(resBox, ''); };
                inp.oninput = () => {
                    searchQuery = inp.value.trim();
                    clearTimeout(searchTimer);
                    searchTimer = setTimeout(() => renderSearchResults(resBox, searchQuery), 350);
                };
                renderSearchResults(resBox, searchQuery);
            } else {
                const [cats, pls] = await Promise.all([SB.spotifyFetch('/browse/categories?limit=12'), SB.spotifyFetch('/me/playlists?limit=8')]);
                const fallbackCats = ['Music', 'Pop', 'Lo-Fi', 'Hip-Hop', 'Workout', 'Chill', 'Bollywood', 'Indie'];
                const catList = ((cats && cats.categories && cats.categories.items) || []).length
                    ? cats.categories.items.map(c => ({ name: c.name, img: ((c.icons || [])[0] || {}).url || '' }))
                    : fallbackCats.map(name => ({ name, img: '' }));
                const colors = ['#E13300', '#148A08', '#4B28D2', '#8D18D2', '#1E3264', '#8C67AB', '#BA5D07', '#E8115B'];

                box.innerHTML = `
                    <div class="sp-top-bar"><div style="display:flex;align-items:center;gap:10px;">${avatarHTML()}<h3 style="font-size:20px;">Search</h3></div></div>
                    <div id="s-trigger" class="glass-input" style="background:#FFF;color:#111;font-weight:600;display:flex;align-items:center;gap:10px;margin-bottom:14px;cursor:pointer;">${ICONS.search}<span>What do you want to listen to?</span></div>
                    <div class="sp-browse-grid">${catList.map((c, i) => `<div class="cat-card" data-cat-q="${SB.escapeHtml(c.name)}" style="background:${colors[i % colors.length]};"><span style="color:#FFF;">${SB.escapeHtml(c.name)}</span>${c.img ? `<img src="${SB.escapeHtml(c.img)}"/>` : ''}</div>`).join('')}</div>
                    <h4 style="font-size:14px;font-weight:700;margin:8px 0 10px;">From Your Library</h4>
                    <div class="sp-shelf">${((pls && pls.items) || []).map(p => `<div class="media-card" data-open-pl="${SB.escapeHtml(p.id)}"><img src="${((p.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(p.name)}</div></div>`).join('')}</div>`;
                document.getElementById('s-trigger').onclick = () => { searchMode = 'focused'; SB.renderSpotifyBrowser(); };
                box.querySelectorAll('[data-cat-q]').forEach(c => c.onclick = () => { searchQuery = c.dataset.catQ; searchMode = 'results'; SB.renderSpotifyBrowser(); });
                bindTrackRows(box, {});
            }
        } else if (bTab === 'library') {
            const [pls, albs, arts, shows] = await Promise.all([
                SB.spotifyFetch('/me/playlists?limit=50'),
                SB.spotifyFetch('/me/albums?limit=30'),
                SB.spotifyFetch('/me/following?type=artist&limit=30'),
                SB.spotifyFetch('/me/shows?limit=25')
            ]);
            const pins = getPins();
            let pItems = ((pls && pls.items) || []).slice();
            let aItems = ((albs && albs.items) || []).map(x => x.album).filter(Boolean);
            let arItems = (arts && arts.artists && arts.artists.items) || [];
            let shItems = ((shows && shows.items) || []).map(x => x.show).filter(Boolean);
            if (libQuery) {
                const lq = libQuery.toLowerCase();
                pItems = pItems.filter(p => p.name.toLowerCase().includes(lq));
                aItems = aItems.filter(a => a.name.toLowerCase().includes(lq));
                arItems = arItems.filter(a => a.name.toLowerCase().includes(lq));
                shItems = shItems.filter(s => s.name.toLowerCase().includes(lq));
            }
            if (libSort === 'alpha') {
                pItems.sort((a, b) => a.name.localeCompare(b.name));
                aItems.sort((a, b) => a.name.localeCompare(b.name));
                arItems.sort((a, b) => a.name.localeCompare(b.name));
                shItems.sort((a, b) => a.name.localeCompare(b.name));
            } else {
                pItems.sort((a, b) => (pins.includes(b.id) ? 1 : 0) - (pins.includes(a.id) ? 1 : 0));
            }

            box.innerHTML = `
                <div class="sp-top-bar">
                    <div style="display:flex;align-items:center;gap:10px;">${avatarHTML()}<h3 style="font-size:20px;">Your Library</h3></div>
                    <div style="display:flex;gap:8px;"><button class="lux-icon-btn" id="lib-s-btn" style="width:32px;height:32px;">${ICONS.search}</button><button class="lux-icon-btn" id="lib-add-btn" style="width:32px;height:32px;">${ICONS.create}</button></div>
                </div>
                ${libSearchOpen ? `<input id="lib-q-inp" class="glass-input" style="width:100%;margin-bottom:10px;" placeholder="Filter your library..." value="${SB.escapeHtml(libQuery)}"/>` : ''}
                <div class="sp-filter-row">
                    <button class="sp-chip ${libFilter === 'playlists' ? 'active' : ''}" data-lf="playlists">Playlists</button>
                    <button class="sp-chip ${libFilter === 'albums' ? 'active' : ''}" data-lf="albums">Albums</button>
                    <button class="sp-chip ${libFilter === 'artists' ? 'active' : ''}" data-lf="artists">Artists</button>
                    <button class="sp-chip ${libFilter === 'shows' ? 'active' : ''}" data-lf="shows">Podcasts</button>
                    <button class="sp-chip" data-open-stats="1">Top Stats</button>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <button class="sp-chip" id="lib-sort-btn" style="display:inline-flex;align-items:center;gap:6px;background:transparent;border:none;padding:4px 0;">${ICONS.sort}<span>${libSort === 'alpha' ? 'Alphabetical' : 'Recents'}</span></button>
                    <button class="lux-icon-btn" id="lib-view-btn" style="width:30px;height:30px;border:none;background:transparent;">${libGridMode ? ICONS.list : ICONS.grid}</button>
                </div>
                <div class="${libGridMode ? 'media-grid' : ''}">
                    ${libFilter === 'playlists' ? `<div class="${libGridMode ? 'media-card' : 'track-list-row'}" data-open-liked="1">${libGridMode ? `<div style="width:100%;aspect-ratio:1/1;border-radius:10px;background:linear-gradient(135deg,#450af5,#c4efd9);display:flex;align-items:center;justify-content:center;font-size:32px;margin-bottom:6px;">♥</div>` : `<div class="track-thumb" style="background:linear-gradient(135deg,#450af5,#c4efd9);display:flex;align-items:center;justify-content:center;">♥</div>`}<div style="min-width:0;"><div class="media-card-title">Liked Songs</div><div class="media-card-sub" style="color:#1ED760;">Pinned · Playlist</div></div></div>` : ''}
                    ${libFilter === 'playlists' ? pItems.map(p => `<div class="${libGridMode ? 'media-card' : 'track-list-row'}" data-open-pl="${SB.escapeHtml(p.id)}"><img class="${libGridMode ? '' : 'track-thumb'}" src="${((p.images || [])[0] || {}).url || 'standby_logo.png'}"/><div style="min-width:0;"><div class="media-card-title">${SB.escapeHtml(p.name)}</div><div class="media-card-sub">${pins.includes(p.id) ? '<span style="color:#1ED760;">● Pinned · </span>' : ''}Playlist · ${playlistCount(p)} songs</div></div></div>`).join('') : ''}
                    ${libFilter === 'albums' ? aItems.map(a => `<div class="${libGridMode ? 'media-card' : 'track-list-row'}" data-open-al="${SB.escapeHtml(a.id)}"><img class="${libGridMode ? '' : 'track-thumb'}" src="${((a.images || [])[0] || {}).url || ''}"/><div style="min-width:0;"><div class="media-card-title">${SB.escapeHtml(a.name)}</div><div class="media-card-sub">Album</div></div></div>`).join('') : ''}
                    ${libFilter === 'artists' ? arItems.map(a => `<div class="${libGridMode ? 'media-card artist-card' : 'track-list-row'}" data-open-ar="${SB.escapeHtml(a.id)}"><img class="${libGridMode ? '' : 'track-thumb'}" src="${((a.images || [])[0] || {}).url || ''}"/><div style="min-width:0;"><div class="media-card-title">${SB.escapeHtml(a.name)}</div><div class="media-card-sub">Artist</div></div></div>`).join('') : ''}
                    ${libFilter === 'shows' ? shItems.map(s => `<div class="${libGridMode ? 'media-card' : 'track-list-row'}" data-open-sh="${SB.escapeHtml(s.id)}"><img class="${libGridMode ? '' : 'track-thumb'}" src="${((s.images || [])[0] || {}).url || ''}"/><div style="min-width:0;"><div class="media-card-title">${SB.escapeHtml(s.name)}</div><div class="media-card-sub">Podcast</div></div></div>`).join('') : ''}
                    ${libFilter === 'playlists' && libGridMode ? `<div class="media-card" id="lib-create-tile"><div style="width:100%;aspect-ratio:1/1;border-radius:10px;background:rgba(255,255,255,0.06);border:1px dashed rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:28px;color:var(--color-secondary);margin-bottom:6px;">+</div><div class="media-card-title">Create playlist</div></div>` : ''}
                </div>`;
            document.getElementById('lib-s-btn').onclick = () => { libSearchOpen = !libSearchOpen; SB.renderSpotifyBrowser(); };
            document.getElementById('lib-add-btn').onclick = () => SB.openCreatePlaylistModal(null);
            const ct = document.getElementById('lib-create-tile'); if (ct) ct.onclick = () => SB.openCreatePlaylistModal(null);
            const qi = document.getElementById('lib-q-inp'); if (qi) { qi.focus(); qi.oninput = () => { libQuery = qi.value; SB.renderSpotifyBrowser(); }; }
            document.getElementById('lib-sort-btn').onclick = () => { libSort = libSort === 'recents' ? 'alpha' : 'recents'; SB.renderSpotifyBrowser(); };
            document.getElementById('lib-view-btn').onclick = () => { libGridMode = !libGridMode; SB.renderSpotifyBrowser(); };
            box.querySelectorAll('[data-lf]').forEach(c => c.onclick = () => { libFilter = c.dataset.lf; SB.renderSpotifyBrowser(); });
            bindTrackRows(box, {});
        }
    };
})(window.SB = window.SB || {});
