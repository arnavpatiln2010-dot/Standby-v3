(function (SB) {
    'use strict';

    SB.WORKSPACE_LAYOUTS = [
        { id: 'ORIGINAL', name: 'Original StandBy', desc: 'Classic dual-panel desk view' },
        { id: 'SPATIAL_BENTO', name: 'Spatial Bento + Dock', desc: 'Asymmetric split & disappearing bottom dock' },
        { id: 'TACTILE_CONSOLE', name: 'Tactile Desk Console', desc: 'Matte hardware deck, orange rims & LED tags' },
        { id: 'COCKPIT_COMMAND', name: 'Cockpit Command Center', desc: 'Permanent slim left icon rail' },
        { id: 'AMOLED_STEALTH', name: 'AMOLED Stealth', desc: 'Pure black OLED night-room aesthetic' },
        { id: 'CINEMA_AMBIENT', name: 'Cinema Ambient Stage', desc: 'Full-bleed player & optimized corner widget' },
        { id: 'BENTO_QUAD', name: '2×2 Bento Quad Matrix', desc: '4 live tiles · double-tap any tile to expand' },
        { id: 'DESKTOP_OS_DOCK', name: 'Desktop OS + App Dock', desc: 'Top menu bar, equal windows & OS icon dock' },
        { id: 'MASTHEAD_THREE_COL', name: 'Top Masthead + 3-Col', desc: 'Top status ribbon & 3 vertical stages' },
        { id: 'HORIZONTAL_CINEMA', name: 'Horizontal Cinema Bands', desc: 'Clock panorama top + full-width player below' },
        { id: 'RADIAL_ORBITAL', name: 'Radial Orbital Hub', desc: 'Twin circular frosted cores & orbital dock' },
        { id: 'FULLSCREEN_PIP', name: 'Full-Screen + PiP Card', desc: '100% primary view + optimized mini card' },
        { id: 'SWISS_EDITORIAL', name: 'Swiss Editorial Grid', desc: 'Sharp hairline equal poster grid & masthead' },
        { id: 'TAB_SINGLE_STAGE', name: 'Tab-First Single Stage', desc: 'Top segmented tabs · 100% focused view' },
        { id: 'L_SHAPED_FRAME', name: 'L-Shaped Studio Frame', desc: 'Top bar + right telemetry rail + 100% stage' },
        { id: 'VERTICAL_TOWER', name: 'Vertical Command Tower', desc: 'Full-width vertical stack for tall docks' }
    ];

    let dockHideTimer = null;
    let toastTimer = null;
    let transitionTimer = null;

    SB.showToast = function (msg) {
        const el = document.getElementById('standby-toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
    };

    // Smooth 3D spatial glide animation when switching layouts (Remote & In-App)
    SB.animateLayoutTransition = function (switchFn, label) {
        const ws = document.getElementById('workspace-container');
        if (!ws || (SB.State.display && SB.State.display.reducedMotion)) {
            if (switchFn) switchFn();
            if (label) SB.showToast('Layout: ' + label);
            return;
        }
        clearTimeout(transitionTimer);
        ws.classList.remove('ws-glide-in');
        ws.classList.add('ws-glide-out');
        transitionTimer = setTimeout(() => {
            if (switchFn) switchFn();
            ws.classList.remove('ws-glide-out');
            ws.classList.add('ws-glide-in');
            if (label) SB.showToast('Layout: ' + label);
            setTimeout(() => ws.classList.remove('ws-glide-in'), 480);
        }, 180);
    };

    function showDockAndResetTimer() {
        const dock = document.getElementById('layout-bottom-dock');
        if (!dock || dock.classList.contains('hidden')) return;
        dock.classList.remove('dock-hidden');
        document.body.classList.remove('dock-auto-hidden');
        clearTimeout(dockHideTimer);
        dockHideTimer = setTimeout(() => {
            dock.classList.add('dock-hidden');
            document.body.classList.add('dock-auto-hidden');
        }, 4200);
    }

    function getNavTargetKey() {
        const n = SB.State.navigation;
        if (n.activePanel === 'left') return n.leftSlide === 2 ? 'spotify' : 'music';
        if (n.rightSlide === 2) return 'stopwatch';
        if (n.rightSlide === 3) return 'pomodoro';
        if (n.rightSlide === 4) return 'history';
        return 'clock';
    }

    function navigateByKey(key) {
        if (key === 'music') SB.switchNavigation('left', 1);
        else if (key === 'spotify') SB.switchNavigation('left', 2);
        else if (key === 'clock') SB.switchNavigation('right', 1);
        else if (key === 'stopwatch') SB.switchNavigation('right', 2);
        else if (key === 'pomodoro') SB.switchNavigation('right', 3);
        else if (key === 'history') SB.switchNavigation('right', 4);
        else if (key === 'settings') SB.openSettings('appearance');
        else if (key === 'swap_pip') {
            SB.State.workspace.pipPrimary = SB.State.workspace.pipPrimary === 'left' ? 'right' : 'left';
            SB.applyWorkspaceLayout();
            SB.saveState();
        }
    }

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
        document.body.classList.remove('has-bottom-dock', 'dock-auto-hidden');
        if (lp) lp.classList.remove('pip-primary', 'pip-mini');
        if (rp) rp.classList.remove('pip-primary', 'pip-mini');
        document.querySelectorAll('.panel-slide.quad-expanded').forEach(s => s.classList.remove('quad-expanded'));

        const cur = getNavTargetKey();
        const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const w = SB.WeatherData || {}, b = SB.BatteryInfo || { percentage: 100 };

        if (['TACTILE_CONSOLE', 'DESKTOP_OS_DOCK', 'MASTHEAD_THREE_COL', 'HORIZONTAL_CINEMA', 'FULLSCREEN_PIP', 'SWISS_EDITORIAL', 'TAB_SINGLE_STAGE', 'L_SHAPED_FRAME'].includes(lid) && topBar) {
            topBar.classList.remove('hidden');
            const segs = lid === 'TAB_SINGLE_STAGE'
                ? `<div style="display:flex;gap:4px;">${[['music', 'Music'], ['spotify', 'Spotify'], ['clock', 'Clock'], ['stopwatch', 'Timer'], ['pomodoro', 'Focus']].map(([k, lbl]) => `<button class="dock-pill-btn ${cur === k ? 'active' : ''}" data-lnav="${k}">${lbl}</button>`).join('')}</div>`
                : `<span style="letter-spacing:0.16em;font-size:10.5px;color:var(--accent-primary);">${lid === 'TACTILE_CONSOLE' ? '01 // CONSOLE' : lid.replace(/_/g, ' ')}</span>`;
            const pipBtn = lid === 'FULLSCREEN_PIP' ? `<button class="dock-pill-btn active" data-lnav="swap_pip">Swap PiP</button>` : '';
            topBar.innerHTML = `<div style="display:flex;align-items:center;gap:10px;"><strong>${nowStr}</strong>${w.tempC !== null ? `<span style="color:var(--accent-ice);">${Math.round(w.tempC)}°C</span>` : ''}</div>${segs}<div style="display:flex;align-items:center;gap:8px;"><span style="font-size:11px;color:var(--color-secondary);">${b.percentage}%</span>${pipBtn}<button class="dock-pill-btn" data-lnav="settings">Settings</button></div>`;
        }

        if (lid === 'COCKPIT_COMMAND' && leftRail) {
            leftRail.classList.remove('hidden');
            leftRail.innerHTML = `
                <div style="display:flex;flex-direction:column;gap:8px;">
                    <button class="rail-btn ${cur === 'music' ? 'active' : ''}" data-lnav="music" title="Music">${SB.SVG.music}</button>
                    <button class="rail-btn ${cur === 'spotify' ? 'active' : ''}" data-lnav="spotify" title="Spotify">${SB.SVG.queue}</button>
                    <button class="rail-btn ${cur === 'clock' ? 'active' : ''}" data-lnav="clock" title="Clock">${SB.SVG.clock}</button>
                    <button class="rail-btn ${cur === 'stopwatch' ? 'active' : ''}" data-lnav="stopwatch" title="Stopwatch">${SB.SVG.timers}</button>
                    <button class="rail-btn ${cur === 'pomodoro' ? 'active' : ''}" data-lnav="pomodoro" title="Pomodoro">${SB.SVG.scenes}</button>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                    <button class="rail-btn" data-lnav="settings" title="Settings">${SB.SVG.settings}</button>
                </div>`;
        }

        if (lid === 'L_SHAPED_FRAME' && rightRail) {
            rightRail.classList.remove('hidden');
            rightRail.innerHTML = `
                <div style="text-align:center;">
                    <div class="clock-digits" style="font-size:28px;">${nowStr}</div>
                    <div style="font-size:10px;color:var(--accent-primary);margin-top:4px;letter-spacing:0.12em;">L-FRAME STUDIO</div>
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;width:100%;">
                    ${[['music', 'Now Playing'], ['spotify', 'Spotify App'], ['clock', 'Hero Clock'], ['stopwatch', 'Stopwatch'], ['pomodoro', 'Pomodoro']].map(([k, lbl]) => `<button class="dock-pill-btn ${cur === k ? 'active' : ''}" style="width:100%;justify-content:center;" data-lnav="${k}">${lbl}</button>`).join('')}
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;width:100%;">
                    <button class="dock-pill-btn" style="justify-content:center;" data-lnav="settings">Settings</button>
                </div>`;
        }

        // Note: TAB_SINGLE_STAGE intentionally excluded here so only the top switcher shows
        if (['SPATIAL_BENTO', 'AMOLED_STEALTH', 'CINEMA_AMBIENT', 'DESKTOP_OS_DOCK', 'HORIZONTAL_CINEMA', 'RADIAL_ORBITAL', 'VERTICAL_TOWER'].includes(lid) && bottomDock) {
            bottomDock.classList.remove('hidden');
            document.body.classList.add('has-bottom-dock');
            if (lid === 'DESKTOP_OS_DOCK') {
                bottomDock.innerHTML = `
                    <button class="os-app-icon ${cur === 'music' ? 'active' : ''}" data-lnav="music" title="Music">${SB.SVG.music}</button>
                    <button class="os-app-icon ${cur === 'spotify' ? 'active' : ''}" data-lnav="spotify" title="Spotify">${SB.SVG.queue}</button>
                    <button class="os-app-icon ${cur === 'clock' ? 'active' : ''}" data-lnav="clock" title="Clock">${SB.SVG.clock}</button>
                    <button class="os-app-icon ${cur === 'stopwatch' ? 'active' : ''}" data-lnav="stopwatch" title="Stopwatch">${SB.SVG.timers}</button>
                    <button class="os-app-icon ${cur === 'pomodoro' ? 'active' : ''}" data-lnav="pomodoro" title="Pomodoro">${SB.SVG.scenes}</button>
                    <button class="os-app-icon" data-lnav="settings" title="Settings">${SB.SVG.settings}</button>`;
            } else {
                bottomDock.innerHTML = `
                    <button class="dock-pill-btn ${cur === 'music' ? 'active' : ''}" data-lnav="music">Player</button>
                    <button class="dock-pill-btn ${cur === 'spotify' ? 'active' : ''}" data-lnav="spotify">Spotify</button>
                    <button class="dock-pill-btn ${cur === 'clock' ? 'active' : ''}" data-lnav="clock">Clock</button>
                    <button class="dock-pill-btn ${cur === 'stopwatch' ? 'active' : ''}" data-lnav="stopwatch">Timer</button>
                    <button class="dock-pill-btn ${cur === 'pomodoro' ? 'active' : ''}" data-lnav="pomodoro">Focus</button>
                    <button class="dock-pill-btn" data-lnav="settings">Settings</button>`;
            }
            showDockAndResetTimer();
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
                showDockAndResetTimer();
                navigateByKey(btn.dataset.lnav);
            };
        });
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
        const bwz = document.getElementById('bottom-wake-zone');
        if (bwz) {
            bwz.addEventListener('touchstart', showDockAndResetTimer, { passive: true });
            bwz.addEventListener('click', showDockAndResetTimer);
        }
        document.addEventListener('touchstart', showDockAndResetTimer, { passive: true });
        document.addEventListener('mousedown', showDockAndResetTimer, { passive: true });
        SB.applyWorkspaceLayout();
    };
})(window.SB = window.SB || {});
