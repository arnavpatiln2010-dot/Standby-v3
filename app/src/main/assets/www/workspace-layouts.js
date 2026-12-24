(function (SB) {
    'use strict';

    SB.VISION_ENVIRONMENTS = [
        { id: 'CLASSIC_GLASS', name: 'visionOS Classic Glass', desc: 'Luminous frosted glass over aurora depth' },
        { id: 'MOUNT_HOOD', name: 'Mount Hood Mist', desc: 'Alpine emerald & twilight fog drifting slowly' },
        { id: 'MOONLIGHT', name: 'Moonlight Crater', desc: 'Nocturnal silver lunar rim & quiet stars' },
        { id: 'HALEAKALA', name: 'Haleakala Dawn', desc: 'Warm amber horizon glow through smoked glass' },
        { id: 'BORA_BORA', name: 'Bora Bora Lagoon', desc: 'Deep bioluminescent teal & indigo water' },
        { id: 'THEATER', name: 'Cinema Theater', desc: 'Pitch-dark room focus with softly lit glass' }
    ];

    SB.WORKSPACE_LAYOUTS = [
        { id: 'VISION_OS', name: 'visionOS Spatial (Pro)', desc: 'Detached ornament rail, 3D Z-depth windows, grabber bars & orb launcher' },
        { id: 'COVERFLOW_3D', name: '3D Coverflow Carousel', desc: 'Swipe sideways through angled 3D glass cards' },
        { id: 'HORIZON_TIDE', name: 'Living Horizon Tide', desc: 'Audio-swaying ambient landscape + sky clock' },
        { id: 'DOT_MATRIX_LED', name: 'Dot-Matrix LED Studio', desc: 'Micro-dot hardware matrix & matte switches' },
        { id: 'KINETIC_POSTER', name: 'Kinetic Poster Type', desc: 'Zero-chrome giant editorial motion type (tap to reveal)' },
        { id: 'STUDIO_BLUEPRINT', name: 'Architectural Blueprint', desc: '1px coordinate crosshairs & technical telemetry' },
        { id: 'DIETER_DESK_PAD', name: 'Tactile Braun Desk Pad', desc: 'Recessed matte physical keys with tactile depth' },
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
    let coverflowIdx = 0;

    SB.showToast = function (msg) {
        const el = document.getElementById('standby-toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
    };

    SB.animateLayoutTransition = function (switchFn, label) {
        const ws = document.getElementById('workspace-container');
        if (!ws || (SB.State.display && SB.State.display.reducedMotion)) {
            if (switchFn) switchFn();
            if (label) SB.showToast('Mode: ' + label);
            return;
        }
        clearTimeout(transitionTimer);
        ws.classList.remove('ws-glide-in');
        ws.classList.add('ws-glide-out');
        transitionTimer = setTimeout(() => {
            if (switchFn) switchFn();
            ws.classList.remove('ws-glide-out');
            ws.classList.add('ws-glide-in');
            if (label) SB.showToast('Mode: ' + label);
            setTimeout(() => ws.classList.remove('ws-glide-in'), 480);
        }, 170);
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
        if (key === 'music') { coverflowIdx = 0; SB.switchNavigation('left', 1); }
        else if (key === 'spotify') { coverflowIdx = 1; SB.switchNavigation('left', 2); }
        else if (key === 'clock') { coverflowIdx = 2; SB.switchNavigation('right', 1); }
        else if (key === 'stopwatch') { coverflowIdx = 3; SB.switchNavigation('right', 2); }
        else if (key === 'pomodoro') { coverflowIdx = 4; SB.switchNavigation('right', 3); }
        else if (key === 'history') SB.switchNavigation('right', 4);
        else if (key === 'settings') SB.openSettings('appearance');
        else if (key === 'swap_pip') {
            SB.State.workspace.pipPrimary = SB.State.workspace.pipPrimary === 'left' ? 'right' : 'left';
            SB.applyWorkspaceLayout(); SB.saveState();
        }
    }

    function ensureEl(id, cls, parent) {
        let el = document.getElementById(id);
        if (!el) {
            el = document.createElement('div');
            el.id = id;
            el.className = cls;
            (parent || document.body).appendChild(el);
        }
        return el;
    }

    // Create VisionOS Detached Ornament Rail, Crown Immersion Dial, Floating Pills & Window Grabbers
    function ensureVisionChrome() {
        ensureEl('vision-ornament-rail', 'vision-ornament-rail hidden');
        ensureEl('vision-crown-dial', 'vision-crown-dial hidden');
        ensureEl('vision-floating-widgets', 'vision-floating-widgets hidden');
        ensureEl('vision-coverflow-bar', 'vision-coverflow-bar hidden');

        ['left', 'right'].forEach(side => {
            const panel = document.getElementById(side + '-panel');
            if (!panel) return;
            if (!panel.querySelector('.vision-window-chrome')) {
                const bar = document.createElement('div');
                bar.className = 'vision-window-chrome';
                bar.innerHTML = `<button class="vision-close-dot" data-vclose="${side}" title="Hide/Show Window">×</button><div class="vision-grabber-bar" data-vgrab="${side}" title="Tap to Bring Forward"></div>`;
                panel.appendChild(bar);
                bar.querySelector('[data-vgrab]').onclick = (e) => {
                    e.stopPropagation();
                    SB.swapVisionFocus(side);
                };
                bar.querySelector('[data-vclose]').onclick = (e) => {
                    e.stopPropagation();
                    if (side === 'left' && SB.toggleLeftPanelBg) SB.toggleLeftPanelBg();
                    if (side === 'right' && SB.toggleRightPanelBg) SB.toggleRightPanelBg();
                };
            }
            if (!panel.querySelector('.vision-resize-arc')) {
                const arc = document.createElement('div');
                arc.className = 'vision-resize-arc';
                arc.title = 'Drag to Resize Window';
                panel.appendChild(arc);
                let resizing = false, startX = 0, startY = 0, baseW = 100, baseH = 100;
                const onMove = (ev) => {
                    if (!resizing) return;
                    const t = (ev.touches && ev.touches[0]) || ev;
                    const dw = ((t.clientX - startX) / window.innerWidth) * 140;
                    const dh = ((t.clientY - startY) / window.innerHeight) * 140;
                    const nw = Math.max(72, Math.min(108, baseW + dw));
                    const nh = Math.max(72, Math.min(104, baseH + dh));
                    panel.style.setProperty('--vwin-scale-x', (nw / 100).toFixed(3));
                    panel.style.setProperty('--vwin-scale-y', (nh / 100).toFixed(3));
                };
                const onEnd = () => {
                    if (!resizing) return;
                    resizing = false;
                    document.removeEventListener('pointermove', onMove);
                    document.removeEventListener('pointerup', onEnd);
                };
                arc.addEventListener('pointerdown', (ev) => {
                    if (!(SB.State.vision && SB.State.vision.cornerResize)) return;
                    ev.stopPropagation();
                    resizing = true;
                    startX = ev.clientX; startY = ev.clientY;
                    baseW = parseFloat(panel.style.getPropertyValue('--vwin-scale-x') || '1') * 100;
                    baseH = parseFloat(panel.style.getPropertyValue('--vwin-scale-y') || '1') * 100;
                    document.addEventListener('pointermove', onMove);
                    document.addEventListener('pointerup', onEnd);
                });
                arc.addEventListener('dblclick', (ev) => {
                    ev.stopPropagation();
                    panel.style.removeProperty('--vwin-scale-x');
                    panel.style.removeProperty('--vwin-scale-y');
                    SB.showToast('Window size reset');
                });
            }
        });
    }

    SB.swapVisionFocus = function (targetSide) {
        if (!SB.State.workspace) SB.State.workspace = {};
        const cur = SB.State.workspace.visionFocus || 'left';
        SB.State.workspace.visionFocus = targetSide || (cur === 'left' ? 'right' : 'left');
        SB.haptic();
        SB.applyWorkspaceLayout();
        SB.saveState();
    };

    function applyCoverflowState() {
        const lp = document.getElementById('left-panel');
        const rp = document.getElementById('right-panel');
        if (!lp || !rp) return;
        const map = [
            { side: 'left', slide: 1, label: 'Music' },
            { side: 'left', slide: 2, label: 'Spotify' },
            { side: 'right', slide: 1, label: 'Clock' },
            { side: 'right', slide: 2, label: 'Stopwatch' },
            { side: 'right', slide: 3, label: 'Focus' }
        ];
        const item = map[coverflowIdx] || map[0];
        if (item.side === 'left') {
            SB.State.navigation.activePanel = 'left';
            SB.State.navigation.leftSlide = item.slide;
        } else {
            SB.State.navigation.activePanel = 'right';
            SB.State.navigation.rightSlide = item.slide;
        }
        lp.classList.toggle('cf-center', item.
