(function (SB) {
    'use strict';

    SB.BUTTON_PACKS = [
        { id: 'LIQUID_GLASS', name: 'Liquid Glass', desc: 'Frosted translucent pills with soft top specular sheen' },
        { id: 'HARDWARE_ORANGE', name: 'Nothing / Hardware', desc: 'Matte squircle keys, crisp contrast & signal-red Play' },
        { id: 'SATIN_ICE', name: 'Satin Instrument', desc: 'Chamfered titanium rims with cool ice-blue indicators' },
        { id: 'VELVET_CHAMPAGNE', name: 'Velvet Champagne', desc: 'Soft pill-shaped ceramic with muted gold fills' },
        { id: 'SWISS_HAIRLINE', name: 'Swiss Hairline', desc: 'Razor-sharp 1px outlines & inverted solid primary' },
        { id: 'DARK_PEBBLE', name: 'Sculpted Pebble', desc: 'Soft-touch dark molded capsules with subtle elevation' }
    ];

    SB.ARROW_SHAPES = [
        { id: 'CHEVRON', name: 'Classic Chevron' },
        { id: 'POINTER', name: 'Sharp Pointer' },
        { id: 'BRACKET', name: 'Corner Bracket' },
        { id: 'DOT_ARROW', name: 'Dot & Arrow' },
        { id: 'NEEDLE', name: 'Minimal Needle' }
    ];

    SB.WORKSPACE_LAYOUTS = [
        { id: 'ORIGINAL', name: 'Classic Dual', desc: 'Equal Music & Clock side-by-side panels' },
        { id: 'COVERFLOW_3D', name: '3D Coverflow', desc: 'Swipe horizontally through angled 3D glass slides' },
        { id: 'HORIZON_TIDE', name: 'Horizon Tide', desc: 'Living wave landscape + sky panels (no bottom bar)' },
        { id: 'NOTHING_OS', name: 'Nothing OS', desc: 'Dot-matrix canvas, clean monochrome & Nothing red (no bottom bar)' },
        { id: 'KINETIC_POSTER', name: 'Kinetic Poster', desc: 'Zero boxes — giant clean type (tap to show buttons)' },
        { id: 'STUDIO_BLUEPRINT', name: 'Blueprint Grid', desc: 'Architectural 1px CAD crosshairs & corner tags' },
        { id: 'BENTO_QUAD', name: '2×2 Bento Quad', desc: '4 live tiles · double-tap any tile to expand' },
        { id: 'DESKTOP_OS_DOCK', name: 'Desktop OS', desc: 'Top menu bar, equal windows & floating app dock' },
        { id: 'CINEMA_AMBIENT', name: 'Cinema + Mini', desc: 'Full-screen player with auto-sized corner clock' },
        { id: 'FULLSCREEN_PIP', name: 'Full + PiP Card', desc: '100% main screen + floating corner mini card' },
        { id: 'HORIZONTAL_CINEMA', name: 'Top Clock Band', desc: 'Top panorama clock + wide player below' },
        { id: 'RADIAL_ORBITAL', name: 'Twin Circles', desc: 'Circular frosted player & circular clock' },
        { id: 'TAB_SINGLE_STAGE', name: 'Single Tab View', desc: 'Top segmented tab switcher · 100% focused stage' },
        { id: 'VERTICAL_TOWER', name: 'Vertical Stack', desc: 'Stacked top & bottom for portrait desk stands' }
    ];

    const CF_SLIDES = [
        { id: 'left-slide-1', side: 'left', slide: 1, label: 'Music' },
        { id: 'left-slide-2', side: 'left', slide: 2, label: 'Spotify' },
        { id: 'right-slide-1', side: 'right', slide: 1, label: 'Clock' },
        { id: 'right-slide-2', side: 'right', slide: 2, label: 'Stopwatch' },
        { id: 'right-slide-3', side: 'right', slide: 3, label: 'Focus' }
    ];

    let dockHideTimer = null, toastTimer = null, transitionTimer = null;
    let coverflowIdx = 0, kineticControlsTimer = null, lastUndoFn = null;

    SB.arrowShapeSvg = function (shapeId, rotDeg) {
        const s = shapeId || 'CHEVRON';
        let paths = '<path class="ca-shaft" d="M16 16 L7 7"/><polyline class="ca-head" points="14 7 7 7 7 14"/>';
        if (s === 'POINTER') paths = '<polygon class="ca-head" points="6,6 17,9 11,11 9,17" fill="currentColor" stroke="none"/>';
        else if (s === 'BRACKET') paths = '<path class="ca-head" d="M16 6 L6 6 L6 16"/><circle class="ca-shaft" cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/>';
        else if (s === 'DOT_ARROW') paths = '<circle class="ca-shaft" cx="15.5" cy="15.5" r="1.8" fill="currentColor" stroke="none"/><polyline class="ca-head" points="13 6 6 6 6 13"/>';
        else if (s === 'NEEDLE') paths = '<line class="ca-shaft" x1="17" y1="17" x2="6" y2="6"/><polyline class="ca-head" points="11 6 6 6 6 11"/>';
        return `<div class="corner-arrow-wrap" style="--c-rot:${rotDeg || 0}deg;"><svg class="corner-arrow-svg c-main" viewBox="0 0 24 24">${paths}</svg><svg class="corner-arrow-svg c-echo" viewBox="0 0 24 24">${paths}</svg></div>`;
    };

    SB.getLayoutPreviewThumb = function (kind, id) {
        if (kind === 'workspace') {
            const box = (s) => `<div style="border-radius:4px;background:rgba(199,167,255,0.22);border:1px solid rgba(255,255,255,0.28);${s}"></div>`;
            const pill = (s) => `<div style="border-radius:99px;background:rgba(168,216,255,0.35);${s}"></div>`;
            let inner = '';
            switch (id) {
                case 'COVERFLOW_3D': inner = `<div style="display:flex;align-items:center;justify-content:center;gap:3px;width:100%;height:100%;padding:4px;">${box('width:22%;height:58%;opacity:0.5;transform:perspective(60px) rotateY(18deg);')}${box('width:46%;height:82%;border-color:#A8D8FF;')}${box('width:22%;height:58%;opacity:0.5;transform:perspective(60px) rotateY(-18deg);')}</div>`; break;
                case 'HORIZON_TIDE': inner = `<div style="position:relative;width:100%;height:100%;overflow:hidden;"><div style="position:absolute;top:10px;left:50%;transform:translateX(-50%);font-size:13px;font-weight:700;color:#FFF;">10:42</div><svg viewBox="0 0 120 34" style="position:absolute;bottom:0;left:0;width:100%;height:52%;"><path d="M0 16 Q30 4 60 16 T120 14 L120 34 L0 34 Z" fill="rgba(168,216,255,0.35)"/><path d="M0 22 Q40 12 80 22 T120 18 L120 34 L0 34 Z" fill="rgba(199,167,255,0.32)"/></svg></div>`; break;
                case 'NOTHING_OS': inner = `<div style="width:100%;height:100%;background:radial-gradient(rgba(255,255,255,0.22) 1px,transparent 1px);background-size:6px 6px;display:flex;align-items:center;justify-content:space-around;padding:6px;"><div style="width:36%;height:70%;border:1px solid rgba(255,255,255,0.3);border-radius:10px;display:flex;align-items:center;justify-content:center;"><span style="width:9px;height:9px;border-radius:50%;background:#FF2D2D;"></span></div><div style="font-family:monospace;font-size:13px;font-weight:700;letter-spacing:2px;color:#FFF;">10:42</div></div>`; break;
                case 'KINETIC_POSTER': inner = `<div style="width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;"><div style="font-size:16px;font-weight:800;letter-spacing:-1px;color:#FFF;">10:42</div><div style="font-size:8px;letter-spacing:2px;color:#C7A7FF;">NOW PLAYING</div></div>`; break;
                case 'STUDIO_BLUEPRINT': inner = `<div style="width:100%;height:100%;background:linear-gradient(rgba(117,230,247,0.16) 1px,transparent 1px),linear-gradient(90deg,rgba(117,230,247,0.16) 1px,transparent 1px);background-size:14px 14px;display:flex;gap:6px;padding:7px;"><div style="flex:1;border:1px solid #75E6F7;"></div><div style="flex:1;border:1px dashed #75E6F7;"></div></div>`; break;
                case 'CINEMA_AMBIENT': inner = `<div style="position:relative;width:100%;height:100%;padding:5px;">${box('width:100%;height:100%;')}${box('position:absolute;top:8px;right:8px;width:32%;height:38%;background:rgba(12,14,22,0.95);border-color:#A8D8FF;')}</div>`; break;
                case 'BENTO_QUAD': inner = `<div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:4px;width:100%;height:100%;padding:5px;">${box('')}${box('')}${box('')}${box('')}</div>`; break;
                case 'DESKTOP_OS_DOCK': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:4px 6px;">${pill('height:5px;width:100%;')}<div style="display:flex;gap:5px;flex:1;">${box('flex:1;')}${box('flex:1;')}</div>${pill('height:8px;width:54%;margin:0 auto;')}</div>`; break;
                case 'HORIZONTAL_CINEMA': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:6px;">${box('height:38%;width:100%;')}${box('flex:1;width:100%;')}</div>`; break;
                case 'RADIAL_ORBITAL': inner = `<div style="display:flex;align-items:center;justify-content:space-around;width:100%;height:100%;padding:6px;">${box('width:36px;height:36px;border-radius:50%;')}${box('width:36px;height:36px;border-radius:50%;')}</div>`; break;
                case 'FULLSCREEN_PIP': inner = `<div style="position:relative;width:100%;height:100%;padding:5px;">${box('width:100%;height:100%;')}${box('position:absolute;bottom:8px;right:8px;width:34%;height:40%;background:rgba(12,14,22,0.95);border-color:#C7A7FF;')}</div>`; break;
                case 'TAB_SINGLE_STAGE': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:5px;">${pill('height:7px;width:76%;margin:0 auto;')}${box('flex:1;width:100%;')}</div>`; break;
                case 'VERTICAL_TOWER': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:74%;height:100%;margin:0 auto;padding:5px;">${box('flex:1;')}${box('flex:1;')}</div>`; break;
                default: inner = `<div style="display:flex;gap:6px;width:100%;height:100%;padding:6px;">${box('flex:1;')}${box('flex:1;')}</div>`;
            }
            return `<div class="pv-frame">${inner}</div>`;
        }
        if (kind === 'btnpack') {
            const styles = {
                LIQUID_GLASS: { bg: 'rgba(255,255,255,0.16)', br: 'rgba(255,255,255,0.45)', acc: 'rgba(199,167,255,0.45)', txt: '#FFF', rad: '99px', cr: '50%', sw: '99px' },
                HARDWARE_ORANGE: { bg: '#1b1d24', br: 'rgba(255,255,255,0.18)', acc: '#FF2D2D', txt: '#FFF', rad: '8px', cr: '12px', sw: '6px' },
                SATIN_ICE: { bg: '#111520', br: 'rgba(117,230,247,0.65)', acc: 'rgba(117,230,247,0.28)', txt: '#E8F7FF', rad: '6px', cr: '10px', sw: '4px' },
                VELVET_CHAMPAGNE: { bg: '#1e1b18', br: 'rgba(232,211,166,0.4)', acc: '#D4B475', txt: '#14110B', rad: '99px', cr: '50%', sw: '99px' },
                SWISS_HAIRLINE: { bg: 'transparent', br: '#FFFFFF', acc: '#FFFFFF', txt: '#000', rad: '0px', cr: '50%', sw: '0px' },
                DARK_PEBBLE: { bg: '#1c1e26', br: 'rgba(255,255,255,0.06)', acc: '#9D86FF', txt: '#FFF', rad: '14px', cr: '50%', sw: '99px' }
            };
            const s = styles[id] || styles.LIQUID_GLASS;
            return `<div class="pv-frame" style="gap:7px;background:#08090d;">
                <span style="width:18px;height:18px;border-radius:${s.cr};background:${s.bg};border:1px solid ${s.br};"></span>
                <span style="width:26px;height:26px;border-radius:${s.cr};background:${s.acc};border:1px solid ${s.br};display:inline-flex;align-items:center;justify-content:center;"><svg viewBox="0 0 24 24" width="11" height="11" fill="${s.txt}"><polygon points="7,5 19,12 7,19"/></svg></span>
                <span style="padding:4px 9px;border-radius:${s.rad};background:${s.bg};border:1px solid ${s.br};font-size:8.5px;color:#FFF;">Pill</span>
                <span style="width:22px;height:12px;border-radius:${s.sw};background:${s.acc};display:inline-flex;align-items:center;justify-content:flex-end;padding:2px;"><i style="width:8px;height:8px;border-radius:${s.sw};background:${s.txt === '#000' ? '#000' : '#FFF'};"></i></span>
            </div>`;
        }
        if (kind === 'boot') {
            return `<div class="pv-frame boot-pv-stage boot-mode-${id}" data-pvboot="${id}">
                <div class="boot-frame-lines" style="width:36px;height:36px;inset:auto;"></div>
                <div class="boot-logo-wrap" style="width:32px;height:32px;border-radius:9px;background:linear-gradient(135deg,#13201b,#223d30);border:1px solid rgba(52,211,153,0.55);">
                    <div class="boot-sheen-bar"></div>
                    ${id === 'HOROLOGY' ? '<div class="boot-clock-hand" style="--target-deg:45deg;height:34%;"></div><div class="boot-center-cap" style="width:4px;height:4px;"></div>' : '<svg viewBox="0 0 24 24" width="14" height="14" stroke="#6EE7B7" fill="none" stroke-width="2"><circle cx="12" cy="12" r="7"/><polyline points="12 8 12 12 15 14"/></svg>'}
                </div>
            </div>`;
        }
        if (kind === 'arrow') {
            const shape = (SB.State.navigation && SB.State.navigation.arrowShape) || 'CHEVRON';
            return `<div class="pv-frame pv-arrow-box arrow-anim-${id}" data-pvarr="${id}">${SB.arrowShapeSvg(shape, 0)}</div>`;
        }
        if (kind === 'arrowshape') {
            return `<div class="pv-frame">${SB.arrowShapeSvg(id, 0)}</div>`;
        }
        return `<div class="pv-frame"></div>`;
    };

    SB.showToast = function (msg, undoFn) {
        const el = document.getElementById('standby-toast'); if (!el) return;
        lastUndoFn = typeof undoFn === 'function' ? undoFn : null;
        if (lastUndoFn) {
            el.innerHTML = `<div class="toast-undo-wrap"><span>${SB.escapeHtml(msg)}</span><button id="toast-undo-btn" class="toast-undo-btn"><svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" fill="none" stroke-width="2.2"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg><span>Undo</span></button></div>`;
            el.style.pointerEvents = 'auto';
            const btn = document.getElementById('toast-undo-btn');
            if (btn) btn.onclick = (e) => { e.stopPropagation(); if (lastUndoFn) { const fn = lastUndoFn; lastUndoFn = null; fn(); } el.classList.add('hidden'); };
        } else {
            el.textContent = msg; el.style.pointerEvents = 'none';
        }
        el.classList.remove('hidden', 'toast-counting'); void el.offsetWidth;
        if (lastUndoFn) el.classList.add('toast-counting');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { el.classList.add('hidden'); el.style.pointerEvents = 'none'; lastUndoFn = null; }, 3200);
    };

    SB.animateLayoutTransition = function (switchFn, label) {
        const ws = document.getElementById('workspace-container');
        if (!ws || (SB.State.display && SB.State.display.reducedMotion)) {
            if (switchFn) switchFn(); if (label) SB.showToast('Mode: ' + label); return;
        }
        clearTimeout(transitionTimer);
        ws.classList.remove('ws-glide-in'); ws.classList.add('ws-glide-out');
        transitionTimer = setTimeout(() => {
            if (switchFn) switchFn();
            ws.classList.remove('ws-glide-out'); ws.classList.add('ws-glide-in');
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
        dockHideTimer = setTimeout(() => { dock.classList.add('dock-hidden'); document.body.classList.add('dock-auto-hidden'); }, 4200);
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
        else if (key === 'settings') SB.openSettings('design');
        else if (key === 'swap_pip') {
            SB.State.workspace.pipPrimary = SB.State.workspace.pipPrimary === 'left' ? 'right' : 'left';
            SB.applyWorkspaceLayout(); SB.saveState();
        }
    }

    function ensureEl(id, cls) {
        let el = document.getElementById(id);
        if (!el) { el = document.createElement('div'); el.id = id; el.className = cls; document.body.appendChild(el); }
        return el;
    }

    function applyCoverflowState() {
        // Sync coverflowIdx from current navigation if needed
        const n = SB.State.navigation;
        const foundIdx = CF_SLIDES.findIndex(s => s.side === n.activePanel && s.slide === (n.activePanel === 'left' ? n.leftSlide : n.rightSlide));
        if (foundIdx >= 0) coverflowIdx = foundIdx;

        CF_SLIDES.forEach((s, idx) => {
            const slideEl = document.getElementById(s.id);
            if (!slideEl) return;
            const diff = idx - coverflowIdx;
            const clamped = Math.max(-2, Math.min(2, diff));
            slideEl.setAttribute('data-cf-pos', String(clamped));
            slideEl.onclick = (e) => {
                if ((SB.State.workspace && SB.State.workspace.layoutId) !== 'COVERFLOW_3D') return;
                if (diff !== 0) {
                    e.stopPropagation();
                    coverflowIdx = idx;
                    SB.switchNavigation(s.side, s.slide);
                }
            };
        });

        const cfBar = ensureEl('vision-coverflow-bar', 'vision-coverflow-bar hidden');
        cfBar.classList.remove('hidden');
        cfBar.innerHTML = CF_SLIDES.map((m, idx) => `<button class="dock-pill-btn ${idx === coverflowIdx ? 'active' : ''}" data-cfidx="${idx}">${m.label}</button>`).join('');
        cfBar.querySelectorAll('[data-cfidx]').forEach(b => b.onclick = (e) => {
            e.stopPropagation();
            coverflowIdx = parseInt(b.dataset.cfidx, 10);
            const t = CF_SLIDES[coverflowIdx];
            SB.switchNavigation(t.side, t.slide);
        });
    }

    SB.stepCoverflow = function (delta) {
        const len = CF_SLIDES.length;
        coverflowIdx = (coverflowIdx + delta + len) % len;
        const t = CF_SLIDES[coverflowIdx];
        SB.switchNavigation(t.side, t.slide);
    };

    SB.applyWorkspaceLayout = function () {
        const ws = SB.State.workspace || { layoutId: 'ORIGINAL', pipPrimary: 'left' };
        let lid = ws.layoutId || 'ORIGINAL';
        if (!SB.WORKSPACE_LAYOUTS.some(l => l.id === lid)) { lid = 'ORIGINAL'; ws.layoutId = lid; }

        SB.WORKSPACE_LAYOUTS.forEach(l => document.body.classList.remove('layout-' + l.id));
        document.body.classList.add('layout-' + lid);

        const topBar = document.getElementById('layout-top-bar'), leftRail = document.getElementById('layout-left-rail'), rightRail = document.getElementById('layout-right-rail'), bottomDock = document.getElementById('layout-bottom-dock');
        const cfBar = ensureEl('vision-coverflow-bar', 'vision-coverflow-bar hidden');
        const horizonLayer = ensureEl('horizon-tide-layer', 'horizon-tide-layer hidden');
        const blueprintLayer = ensureEl('blueprint-grid-layer', 'blueprint-grid-layer hidden');
        const lp = document.getElementById('left-panel'), rp = document.getElementById('right-panel');

        [topBar, leftRail, rightRail, bottomDock, cfBar, horizonLayer, blueprintLayer].forEach(el => { if (el) el.classList.add('hidden'); });
        document.body.classList.remove('has-bottom-dock', 'dock-auto-hidden');
        if (lp) lp.classList.remove('pip-primary', 'pip-mini');
        if (rp) rp.classList.remove('pip-primary', 'pip-mini');
        document.querySelectorAll('.panel-slide.quad-expanded').forEach(s => s.classList.remove('quad-expanded'));
        CF_SLIDES.forEach(s => { const el = document.getElementById(s.id); if (el) el.removeAttribute('data-cf-pos'); });

        const cur = getNavTargetKey(), nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), w = SB.WeatherData || {}, b = SB.BatteryInfo || { percentage: 100 };

        if (lid === 'COVERFLOW_3D') applyCoverflowState();

        if (lid === 'HORIZON_TIDE' && horizonLayer) {
            horizonLayer.classList.remove('hidden');
            horizonLayer.innerHTML = `<svg viewBox="0 0 1200 320" preserveAspectRatio="none" class="horizon-wave-svg"><path class="hw-1" d="M0,160 C240,80 420,240 660,150 C900,60 1050,210 1200,140 L1200,320 L0,320 Z"/><path class="hw-2" d="M0,210 C280,140 520,260 800,185 C980,135 1100,220 1200,190 L1200,320 L0,320 Z"/></svg>`;
        }
        if (lid === 'STUDIO_BLUEPRINT' && blueprintLayer) {
            blueprintLayer.classList.remove('hidden');
            blueprintLayer.innerHTML = `<span class="bp-tag tl">X:000 Y:000 · STANDBY CAD</span><span class="bp-tag tr">${w.tempC !== null ? Math.round(w.tempC) + '°C · ' : ''}${b.percentage}% PWR</span><span class="bp-tag bl">SYNC: ${SB.Playback.isPlaying ? 'ACTIVE' : 'IDLE'}</span><span class="bp-tag br">${nowStr}</span>`;
        }
        if (['DESKTOP_OS_DOCK', 'HORIZONTAL_CINEMA', 'FULLSCREEN_PIP', 'TAB_SINGLE_STAGE'].includes(lid) && topBar) {
            topBar.classList.remove('hidden');
            const segs = lid === 'TAB_SINGLE_STAGE' ? `<div style="display:flex;gap:4px;">${[['music', 'Music'], ['spotify', 'Spotify'], ['clock', 'Clock'], ['stopwatch', 'Timer'], ['pomodoro', 'Focus']].map(([k, lbl]) => `<button class="dock-pill-btn ${cur === k ? 'active' : ''}" data-lnav="${k}">${lbl}</button>`).join('')}</div>` : `<span style="letter-spacing:0.16em;font-size:10.5px;color:var(--accent-primary);">${lid.replace(/_/g, ' ')}</span>`;
            const pipBtn = lid === 'FULLSCREEN_PIP' ? `<button class="dock-pill-btn active" data-lnav="swap_pip">Swap PiP</button>` : '';
            topBar.innerHTML = `<div style="display:flex;align-items:center;gap:10px;"><strong>${nowStr}</strong>${w.tempC !== null ? `<span style="color:var(--accent-ice);">${Math.round(w.tempC)}°C</span>` : ''}</div>${segs}<div style="display:flex;align-items:center;gap:8px;"><span style="font-size:11px;color:var(--color-secondary);">${b.percentage}%</span>${pipBtn}<button class="dock-pill-btn" data-lnav="settings">Settings</button></div>`;
        }

        // Note: HORIZON_TIDE & NOTHING_OS explicitly excluded so no bottom selection bar appears!
        if (['CINEMA_AMBIENT', 'DESKTOP_OS_DOCK', 'HORIZONTAL_CINEMA', 'RADIAL_ORBITAL', 'VERTICAL_TOWER'].includes(lid) && bottomDock) {
            bottomDock.classList.remove('hidden'); document.body.classList.add('has-bottom-dock');
            if (lid === 'DESKTOP_OS_DOCK') {
                bottomDock.innerHTML = `<button class="os-app-icon ${cur === 'music' ? 'active' : ''}" data-lnav="music">${SB.SVG.music}</button><button class="os-app-icon ${cur === 'spotify' ? 'active' : ''}" data-lnav="spotify">${SB.SVG.queue}</button><button class="os-app-icon ${cur === 'clock' ? 'active' : ''}" data-lnav="clock">${SB.SVG.clock}</button><button class="os-app-icon ${cur === 'stopwatch' ? 'active' : ''}" data-lnav="stopwatch">${SB.SVG.timers}</button><button class="os-app-icon ${cur === 'pomodoro' ? 'active' : ''}" data-lnav="pomodoro">${SB.SVG.scenes}</button><button class="os-app-icon" data-lnav="settings">${SB.SVG.settings}</button>`;
            } else {
                bottomDock.innerHTML = `<button class="dock-pill-btn ${cur === 'music' ? 'active' : ''}" data-lnav="music">Player</button><button class="dock-pill-btn ${cur === 'spotify' ? 'active' : ''}" data-lnav="spotify">Spotify</button><button class="dock-pill-btn ${cur === 'clock' ? 'active' : ''}" data-lnav="clock">Clock</button><button class="dock-pill-btn ${cur === 'stopwatch' ? 'active' : ''}" data-lnav="stopwatch">Timer</button><button class="dock-pill-btn ${cur === 'pomodoro' ? 'active' : ''}" data-lnav="pomodoro">Focus</button><button class="dock-pill-btn" data-lnav="settings">Settings</button>`;
            }
            showDockAndResetTimer();
        }
        if (lid === 'FULLSCREEN_PIP' && lp && rp) { const primLeft = ws.pipPrimary !== 'right'; lp.classList.add(primLeft ? 'pip-primary' : 'pip-mini'); rp.classList.add(primLeft ? 'pip-mini' : 'pip-primary'); }

        document.querySelectorAll('[data-lnav]').forEach(btn => btn.onclick = (e) => { e.stopPropagation(); SB.haptic(); showDockAndResetTimer(); navigateByKey(btn.dataset.lnav); });
    };

    SB.setWorkspaceLayout = function (query) {
        const q = String(query || '').trim().toLowerCase();
        let found = SB.WORKSPACE_LAYOUTS.find(l => l.id.toLowerCase() === q || l.name.toLowerCase() === q);
        if (!found) found = SB.WORKSPACE_LAYOUTS.find(l => l.name.toLowerCase().includes(q) || l.id.toLowerCase().replace(/_/g, ' ').includes(q));
        if (!found) { const num = parseInt(q, 10); if (!isNaN(num) && SB.WORKSPACE_LAYOUTS[num]) found = SB.WORKSPACE_LAYOUTS[num]; }
        if (!found) return null;
        SB.State.workspace.layoutId = found.id; SB.applyWorkspaceLayout(); SB.saveState(); return found;
    };

    SB.initWorkspaceLayouts = function () {
        if (!SB.State.workspace) SB.State.workspace = { layoutId: 'ORIGINAL', pipPrimary: 'left' };
        document.querySelectorAll('#workspace-container .panel-slide').forEach(slide => slide.addEventListener('dblclick', () => {
            if ((SB.State.workspace && SB.State.workspace.layoutId) === 'BENTO_QUAD') { slide.classList.toggle('quad-expanded'); SB.haptic(); }
        }));
        document.addEventListener('click', (e) => {
            if ((SB.State.workspace && SB.State.workspace.layoutId) === 'KINETIC_POSTER') {
                if (e.target.closest('#settings-centre-modal') || e.target.closest('#global-overview-hud')) return;
                document.body.classList.add('kinetic-controls-visible');
                clearTimeout(kineticControlsTimer);
                kineticControlsTimer = setTimeout(() => document.body.classList.remove('kinetic-controls-visible'), 4200);
            }
        });
        // Horizontal Swipe inside 3D Coverflow
        const ws = document.getElementById('workspace-container');
        if (ws) {
            let sx = 0, sy = 0;
            ws.addEventListener('touchstart', (e) => { if (e.touches[0]) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
            ws.addEventListener('touchend', (e) => {
                if ((SB.State.workspace && SB.State.workspace.layoutId) !== 'COVERFLOW_3D' || !e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
                if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                    SB.haptic();
                    SB.stepCoverflow(dx < 0 ? 1 : -1);
                }
            }, { passive: true });
        }
        const bwz = document.getElementById('bottom-wake-zone');
        if (bwz) { bwz.addEventListener('touchstart', showDockAndResetTimer, { passive: true }); bwz.addEventListener('click', showDockAndResetTimer); }
        document.addEventListener('touchstart', showDockAndResetTimer, { passive: true });
        document.addEventListener('mousedown', showDockAndResetTimer, { passive: true });
        SB.applyWorkspaceLayout();
    };
})(window.SB = window.SB || {});
