(function (SB) {
    'use strict';

    SB.WORKSPACE_LAYOUTS = [
        { id: 'ORIGINAL', name: 'Original StandBy', desc: 'Classic dual-panel desk view' },
        { id: 'SPATIAL_BENTO', name: 'Spatial Bento + Capsule', desc: 'Dynamic top capsule & auto-hiding dock' },
        { id: 'TACTILE_CONSOLE', name: 'Tactile Desk Console', desc: 'Hardware grid, LED tags & sharp bevels' },
        { id: 'COCKPIT_COMMAND', name: 'Cockpit Command Center', desc: 'Permanent slim left icon rail' },
        { id: 'AMOLED_STEALTH', name: 'AMOLED Stealth', desc: 'Pure black OLED night-room aesthetic' },
        { id: 'CINEMA_AMBIENT', name: 'Cinema Ambient Stage', desc: 'Full-bleed player & corner floating clock' },
        { id: 'BENTO_QUAD', name: '2×2 Bento Quad Matrix', desc: '4 live tiles · double-tap any tile to expand' },
        { id: 'DESKTOP_OS_DOCK', name: 'Desktop OS Dock', desc: 'Top menu bar & bottom glass icon dock' },
        { id: 'MASTHEAD_THREE_COL', name: 'Top Masthead + 3-Col', desc: 'Top status ribbon & 3 vertical stages' },
        { id: 'HORIZONTAL_CINEMA', name: '3-Band Cinema Ribbon', desc: 'Top bar, wide stage & floating dock' },
        { id: 'RADIAL_ORBITAL', name: 'Radial Orbital Hub', desc: 'Curved pods & orbital navigation dock' },
        { id: 'FULLSCREEN_PIP', name: 'Full-Screen + PiP Card', desc: '100% primary view + corner mini card' },
        { id: 'SWISS_EDITORIAL', name: 'Swiss Editorial Grid', desc: 'Sharp hairline poster grid & masthead' },
        { id: 'TAB_SINGLE_STAGE', name: 'Tab-First Single Stage', desc: 'Top segmented tabs · 100% focused view' },
        { id: 'L_SHAPED_FRAME', name: 'L-Shaped Frame', desc: 'Top bar + right utility rail + big stage' },
        { id: 'VERTICAL_TOWER', name: 'Vertical Command Tower', desc: '4-tier portrait stack for tall docks' }
    ];

    let dockFadeTimer = null;
    let toastTimer = null;

    SB.showToast = function (msg, isAlexa = false) {
        const el = document.getElementById('standby-toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.remove('hidden');
        if (isAlexa && SB.isAlexaEnabled && SB.isAlexaEnabled()) {
            const rim = document.getElementById('alexa-rim');
            if (rim) {
                rim.classList.remove('pulse');
                void rim.offsetWidth;
                rim.classList.add('pulse');
            }
        }
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
    };

    function bumpDockActivity() {
        const dock = document.getElementById('layout-bottom-dock');
        if (!dock || dock.classList.contains('hidden')) return;
        dock.classList.remove('idle-fade');
        clearTimeout(dockFadeTimer);
        dockFadeTimer = setTimeout(() => dock.classList.add('idle-fade'), 4500);
    }

    function getNavTargetKey() {
        const n = SB.State.navigation;
        if (n.activePanel === 'left') return n.leftSlide === 2 ? 'spotify' : 'music';
        if (n.rightSlide === 2) return 'stopwatch';
        if (n.rightSlide === 3) return 'history';
        return 'clock';
    }

    function navigateByKey(key) {
        if (key === 'music') SB.switchNavigation('left', 1);
        else if (key === 'spotify') SB.switchNavigation('left', 2);
        else if (key === 'clock') SB.switchNavigation('right', 1);
        else if (key === 'stopwatch') SB.switchNavigation('right', 2);
        else if (key === 'history') SB.switchNavigation('right', 3);
        else if (key === 'devices') {
            SB.switchNavigation('left', 2);
            if (SB.openDevicesSheet) SB.openDevicesSheet();
        } else if (key === 'dim') {
            SB.State.display.aodMode = !SB.State.display.aodMode;
            SB.applyVisualStyles();
            SB.saveState();
        } else if (key === 'settings') SB.openSettings('appearance');
        else if (key === 'swap_pip') {
            SB.State.workspace.pipPrimary = SB.State.workspace.pipPrimary === 'left' ? 'right' : 'left';
            SB.applyWorkspaceLayout();
            SB.saveState();
        }
    }

    SB.refreshDynamicCapsule = function () {
        const cap = document.getElementById('dynamic-capsule');
        if (!cap) return;
        const lid = (SB.State.workspace && SB.State.workspace.layoutId) || 'ORIGINAL';
        const alexaOn = SB.isAlexaEnabled ? SB.isAlexaEnabled() : false;
        const audio = SB.AudioOutput || {};
        const showForLayout = ['SPATIAL_BENTO', 'BENTO_QUAD', 'RADIAL_ORBITAL', 'VERTICAL_TOWER'].includes(lid);
        const showForEcho = alexaOn && (audio.isEchoDot || audio.isBluetooth || SB.LastAlexaCommand);

        if (!showForLayout && !showForEcho) {
            cap.classList.add('hidden');
            return;
        }

        cap.classList.remove('hidden');
        cap.classList.toggle('alexa-active', alexaOn && (audio.isEchoDot || !!SB.LastAlexaCommand));

        const parts = [];
        if (alexaOn && SB.LastAlexaCommand) {
            parts.push(`<span class="alexa-dot"></span><span>${SB.escapeHtml(SB.LastAlexaCommand)}</span>`);
        } else if (alexaOn && audio.isEchoDot) {
            parts.push(`<span class="alexa-dot"></span><span>${SB.escapeHtml(audio.deviceName)}</span>`);
        } else if (alexaOn && audio.isBluetooth) {
            parts.push(`<span class="alexa-dot"></span><span>${SB.escapeHtml(audio.deviceName)}</span>`);
        }

        if (SB.Playback && SB.Playback.isPlaying) {
            parts.push(`<span style="color:var(--accent-primary);">♫ ${SB.escapeHtml(SB.Playback.title)}</span>`);
        } else {
            parts.push(`<span style="color:var(--color-secondary);">STANDBY</span>`);
        }

        cap.innerHTML = parts.join('<span style="opacity:0.3;">·</span>');
        cap.onclick = () => {
            if (SB.openDevicesSheet && SB.State.spotify.accessToken) SB.openDevicesSheet();
            else if (window.AndroidBridge && window.AndroidBridge.openBluetoothSettings) window.AndroidBridge.openBluetoothSettings();
        };
    };

    SB.applyWorkspaceLayout = function () {
        const ws = SB.State.workspace || { layoutId: 'ORIGINAL', pipPrimary: 'left' };
        const lid = ws.layoutId || 'ORIGINAL';
        SB.WORKSPACE_LAYOUTS.forEach(l => document.body.classList.remove('layout-' + l.id));
        document.body.classList.add('layout-' + lid);

        const topBar = document.getElementById('layout-top-bar');
        const leftRail = document.getElementById('layout-left-rail');
        const rightRail = document.getElementById('layout-right-rail');
        const bottomDock = document.getElementById('layout-bottom-dock');
        const lp = document.getElementById('left-panel');
        const rp = document.getElementById('right-panel');

        [topBar, leftRail, rightRail, bottomDock].forEach(el => { if (el) el.classList.add('hidden'); });
        if (lp) lp.classList.remove('pip-primary', 'pip-mini');
        if (rp) rp.classList.remove('pip-primary', 'pip-mini');
        document.querySelectorAll('.panel-slide.quad-expanded').forEach(s => s.classList.remove('quad-expanded'));

        const cur = getNavTargetKey();
        const alexaOn = SB.isAlexaEnabled ? SB.isAlexaEnabled() : false;
        const echoLabel = alexaOn ? ((SB.AudioOutput && SB.AudioOutput.isEchoDot) ? SB.AudioOutput.deviceName : 'Echo Ready') : 'Audio';
        const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        if (['TACTILE_CONSOLE', 'DESKTOP_OS_DOCK', 'MASTHEAD_THREE_COL', 'HORIZONTAL_CINEMA', 'FULLSCREEN_PIP', 'SWISS_EDITORIAL', 'TAB_SINGLE_STAGE', 'L_SHAPED_FRAME'].includes(lid) && topBar) {
            topBar.classList.remove('hidden');
            const segs = lid === 'TAB_SINGLE_STAGE'
                ? `<div style="display:flex;gap:4px;">${[['music','Music'],['spotify','Spotify'],['clock','Clock'],['stopwatch','Timer']].map(([k,lbl]) => `<button class="dock-pill-btn ${cur===k?'active':''}" data-lnav="${k}">${lbl}</button>`).join('')}</div>`
                : `<span style="letter-spacing:0.16em;font-size:10.5px;color:var(--accent-primary);">${lid.replace(/_/g, ' ')}</span>`;
            const pipBtn = lid === 'FULLSCREEN_PIP' ? `<button class="dock-pill-btn active" data-lnav="swap_pip">Swap PiP</button>` : '';
            topBar.innerHTML = `<div style="display:flex;align-items:center;gap:10px;"><strong>${nowStr}</strong>${alexaOn ? `<span style="color:var(--alexa-cyan);font-size:11px;">● ${SB.escapeHtml(echoLabel)}</span>` : ''}</div>${segs}<div style="display:flex;align-items:center;gap:6px;">${pipBtn}<button class="dock-pill-btn" data-lnav="settings">Studio</button></div>`;
        }

        if (lid === 'COCKPIT_COMMAND' && leftRail) {
            leftRail.classList.remove('hidden');
            leftRail.innerHTML = `
                <div style="display:flex;flex-direction:column;gap:8px;">
                    <button class="rail-btn ${cur==='music'?'active':''}" data-lnav="music" title="Music">${SB.SVG.music}</button>
                    <button class="rail-btn ${cur==='spotify'?'active':''}" data-lnav="spotify" title="Spotify">${SB.SVG.queue}</button>
                    <button class="rail-btn ${cur==='clock'?'active':''}" data-lnav="clock" title="Clock">${SB.SVG.clock}</button>
                    <button class="rail-btn ${cur==='stopwatch'?'active':''}" data-lnav="stopwatch" title="Stopwatch">${SB.SVG.timers}</button>
                    ${alexaOn ? `<button class="rail-btn" data-lnav="devices" title="Echo Dot">${SB.SVG.vol}</button>` : ''}
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                    <button class="rail-btn" data-lnav="dim" title="Dim">${SB.SVG.display}</button>
                    <button class="rail-btn" data-lnav="settings" title="Settings">${SB.SVG.settings}</button>
                </div>`;
        }

        if (lid === 'L_SHAPED_FRAME' && rightRail) {
            rightRail.classList.remove('hidden');
            rightRail.innerHTML = `
                <div style="text-align:center;font-size:11px;color:var(--accent-primary);">QUICK RAIL</div>
                <div style="display:flex;flex-direction:column;gap:8px;width:100%;">
                    <button class="dock-pill-btn ${cur==='music'?'active':''}" data-lnav="music">Player</button>
                    <button class="dock-pill-btn ${cur==='spotify'?'active':''}" data-lnav="spotify">Spotify</button>
                    <button class="dock-pill-btn ${cur==='clock'?'active':''}" data-lnav="clock">Clock</button>
                    <button class="dock-pill-btn ${cur==='stopwatch'?'active':''}" data-lnav="stopwatch">Timer</button>
                    ${alexaOn ? `<button class="dock-pill-btn" data-lnav="devices">Echo Dot</button>` : ''}
                </div>
                <button class="dock-pill-btn" data-lnav="dim">Dim OLED</button>`;
        }

        if (['SPATIAL_BENTO', 'AMOLED_STEALTH', 'CINEMA_AMBIENT', 'DESKTOP_OS_DOCK', 'HORIZONTAL_CINEMA', 'RADIAL_ORBITAL', 'TAB_SINGLE_STAGE', 'VERTICAL_TOWER'].includes(lid) && bottomDock) {
            bottomDock.classList.remove('hidden');
            bottomDock.innerHTML = `
                <button class="dock-pill-btn ${cur==='music'?'active':''}" data-lnav="music">Player</button>
                <button class="dock-pill-btn ${cur==='spotify'?'active':''}" data-lnav="spotify">Spotify</button>
                <button class="dock-pill-btn ${cur==='clock'?'active':''}" data-lnav="clock">Clock</button>
                <button class="dock-pill-btn ${cur==='stopwatch'?'active':''}" data-lnav="stopwatch">Timer</button>
                ${alexaOn ? `<button class="dock-pill-btn" data-lnav="devices">Echo</button>` : ''}
                <button class="dock-pill-btn" data-lnav="settings">Studio</button>`;
            bumpDockActivity();
        }

        if (lid === 'FULLSCREEN_PIP' && lp && rp) {
            const primLeft = ws.pipPrimary !== 'right';
            lp.classList.add(primLeft ? 'pip-primary' : 'pip-mini');
            rp.classList.add(primLeft ? 'pip-mini' : 'pip-primary');
        }

        document.querySelectorAll('[data-lnav]').forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();
                SB.haptic();
                bumpDockActivity();
                navigateByKey(btn.dataset.lnav);
            };
        });

        SB.refreshDynamicCapsule();
    };

    SB.setWorkspaceLayout = function (query) {
        const q = String(query || '').trim().toLowerCase();
        let found = SB.WORKSPACE_LAYOUTS.find(l => l.id.toLowerCase() === q || l.name.toLowerCase() === q);
        if (!found) found = SB.WORKSPACE_LAYOUTS.find(l => l.name.toLowerCase().includes(q) || l.id.toLowerCase().replace(/_/g, ' ').includes(q));
        if (!found) {
            const num = parseInt(q, 10);
            if (!isNaN(num) && SB.WORKSPACE_LAYOUTS[num]) found = SB.WORKSPACE_LAYOUTS[num];
        }
        if (!found) return null;
        SB.State.workspace.layoutId = found.id;
        SB.applyWorkspaceLayout();
        SB.saveState();
        return found;
    };

    SB.initWorkspaceLayouts = function () {
        if (!SB.State.workspace) SB.State.workspace = { layoutId: 'ORIGINAL', pipPrimary: 'left' };
        document.querySelectorAll('#workspace-container .panel-slide').forEach(slide => {
            slide.addEventListener('dblclick', () => {
                if ((SB.State.workspace && SB.State.workspace.layoutId) === 'BENTO_QUAD') {
                    slide.classList.toggle('quad-expanded');
                    SB.haptic();
                }
            });
        });
        document.addEventListener('touchstart', bumpDockActivity, { passive: true });
        document.addEventListener('mousedown', bumpDockActivity, { passive: true });
        SB.applyWorkspaceLayout();
    };
})(window.SB = window.SB || {});
