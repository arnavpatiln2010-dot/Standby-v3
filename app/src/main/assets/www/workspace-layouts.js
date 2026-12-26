(function (SB) {
    'use strict';

    SB.BUTTON_PACKS = [
        { id: 'LIQUID_GLASS', name: 'Liquid Glass', desc: 'Translucent specular orbs with soft curved icons' },
        { id: 'HARDWARE_ORANGE', name: 'Anodized Hardware', desc: 'Tactile rectangular keycaps, mechanical icons & orange LED' },
        { id: 'SATIN_ICE', name: 'Satin Instrument', desc: 'Chamfered titanium keys with hairline precision chevrons' },
        { id: 'VELVET_CHAMPAGNE', name: 'Velvet Champagne', desc: 'Oval espresso medallions & double-bezel gold play emblem' },
        { id: 'SWISS_HAIRLINE', name: 'Swiss Hairline', desc: '0px architectural boxes with sharp geometric arrows' },
        { id: 'DARK_PEBBLE', name: 'Sculpted Pebble', desc: 'Molded soft-touch pebbles with bold rounded icons' }
    ];

    SB.ARROW_SHAPES = [
        { id: 'CHEVRON', name: 'Classic Chevron' },
        { id: 'POINTER', name: 'Triangle Pointer' },
        { id: 'BRACKET', name: 'Minimal Bracket' },
        { id: 'DOUBLE', name: 'Double Arrow' },
        { id: 'DOT', name: 'Nothing Dot Arrow' },
        { id: 'CAPSULE', name: 'Capsule Arrow' }
    ];

    SB.WORKSPACE_LAYOUTS = [
        { id: 'ORIGINAL', name: 'Classic Dual Screen', desc: 'Equal Music & Clock side-by-side panels' },
        { id: 'COVERFLOW_3D', name: '3D Horizontal Coverflow', desc: 'All 5 slides float & rotate independently in 3D perspective' },
        { id: 'HORIZON_TIDE', name: 'Living Horizon Tide', desc: 'Moving wave landscape + floating sky clock' },
        { id: 'DOT_MATRIX_LED', name: 'Nothing OS Dot-Matrix', desc: 'Pure black dot-matrix grid with Nothing Red accents' },
        { id: 'KINETIC_POSTER', name: 'Kinetic Poster', desc: 'Zero boxes — giant clean type (tap to show controls)' },
        { id: 'STUDIO_BLUEPRINT', name: 'Studio Blueprint', desc: 'Engineering 1px crosshairs & corner readouts' },
        { id: 'DIETER_DESK_PAD', name: 'Tactile Desk Pad', desc: 'Matte physical recessed buttons & hardware deck' },
        { id: 'BENTO_QUAD', name: '2×2 Four-Tile Grid', desc: '4 live tiles · double-tap any tile to zoom' },
        { id: 'DESKTOP_OS_DOCK', name: 'Desktop OS + Dock', desc: 'Top bar, equal windows & floating app dock' },
        { id: 'MASTHEAD_THREE_COL', name: '3-Column Studio', desc: 'Player + Clock + Stopwatch all visible at once' },
        { id: 'HORIZONTAL_CINEMA', name: 'Top Clock + Wide Player', desc: 'Stacked panorama clock & wide player below' },
        { id: 'FULLSCREEN_PIP', name: 'Full Screen + Corner PiP', desc: '100% main view + auto-sized corner mini card' },
        { id: 'SWISS_EDITORIAL', name: 'Editorial Split Grid', desc: 'Sharp hairline equal poster columns' },
        { id: 'TAB_SINGLE_STAGE', name: 'Single Focused Tab', desc: 'Top tab bar · 100% single screen focus' },
        { id: 'VERTICAL_TOWER', name: 'Vertical Stack', desc: 'Stacked top & bottom for portrait stands' }
    ];

    let dockHideTimer = null, toastTimer = null, transitionTimer = null;
    let coverflowIdx = 0, kineticControlsTimer = null;
    let lastUndoFn = null;

    SB.getLayoutPreviewThumb = function (kind, id) {
        if (kind === 'workspace') {
            const box = (s) => `<div style="border-radius:4px;background:rgba(199,167,255,0.22);border:1px solid rgba(255,255,255,0.28);${s}"></div>`;
            const pill = (s) => `<div style="border-radius:99px;background:rgba(168,216,255,0.35);${s}"></div>`;
            let inner = '';
            switch (id) {
                case 'COVERFLOW_3D': inner = `<div style="display:flex;align-items:center;justify-content:center;gap:3px;width:100%;height:100%;padding:4px;">${box('width:18%;height:48%;opacity:0.4;transform:perspective(60px) rotateY(26deg);')}${box('width:22%;height:66%;opacity:0.7;transform:perspective(60px) rotateY(16deg);')}${box('width:36%;height:84%;border-color:#A8D8FF;z-index:2;')}${box('width:22%;height:66%;opacity:0.7;transform:perspective(60px) rotateY(-16deg);')}${box('width:18%;height:48%;opacity:0.4;transform:perspective(60px) rotateY(-26deg);')}</div>`; break;
                case 'HORIZON_TIDE': inner = `<div style="position:relative;width:100%;height:100%;overflow:hidden;"><div style="position:absolute;top:10px;left:50%;transform:translateX(-50%);font-size:13px;font-weight:700;color:#FFF;">10:42</div><svg viewBox="0 0 120 34" style="position:absolute;bottom:0;left:0;width:100%;height:52%;"><path d="M0 16 Q30 4 60 16 T120 14 L120 34 L0 34 Z" fill="rgba(168,216,255,0.35)"/><path d="M0 22 Q40 12 80 22 T120 18 L120 34 L0 34 Z" fill="rgba(199,167,255,0.32)"/></svg></div>`; break;
                case 'DOT_MATRIX_LED': inner = `<div style="width:100%;height:100%;background:#000 radial-gradient(rgba(255,255,255,0.24) 1px,transparent 1px);background-size:6px 6px;display:flex;align-items:center;justify-content:space-around;padding:6px;"><div style="width:36%;height:70%;border:1px solid rgba(255,255,255,0.45);border-radius:6px;display:flex;align-items:center;justify-content:center;"><span style="width:8px;height:8px;border-radius:50%;background:#D71920;"></span></div><div style="font-family:monospace;font-size:13px;font-weight:700;letter-spacing:2px;color:#FFF;">10:42</div></div>`; break;
                case 'KINETIC_POSTER': inner = `<div style="width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;"><div style="font-size:16px;font-weight:800;letter-spacing:-1px;color:#FFF;">10:42</div><div style="font-size:8px;letter-spacing:2px;color:#C7A7FF;">NOW PLAYING</div></div>`; break;
                case 'STUDIO_BLUEPRINT': inner = `<div style="width:100%;height:100%;background:linear-gradient(rgba(117,230,247,0.16) 1px,transparent 1px),linear-gradient(90deg,rgba(117,230,247,0.16) 1px,transparent 1px);background-size:14px 14px;display:flex;gap:6px;padding:7px;"><div style="flex:1;border:1px solid #75E6F7;"></div><div style="flex:1;border:1px dashed #75E6F7;"></div></div>`; break;
                case 'DIETER_DESK_PAD': inner = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;width:100%;height:100%;padding:7px;background:#18191e;"><div style="background:#101115;border-radius:6px;box-shadow:inset 0 2px 4px #000;display:flex;align-items:center;justify-content:center;"><span style="width:10px;height:10px;border-radius:50%;background:#FF6B4A;"></span></div><div style="background:#101115;border-radius:6px;box-shadow:inset 0 2px 4px #000;"></div></div>`; break;
                case 'BENTO_QUAD': inner = `<div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:4px;width:100%;height:100%;padding:5px;">${box('')}${box('')}${box('')}${box('')}</div>`; break;
                case 'DESKTOP_OS_DOCK': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:4px 6px;">${pill('height:5px;width:100%;')}<div style="display:flex;gap:5px;flex:1;">${box('flex:1;')}${box('flex:1;')}</div>${pill('height:8px;width:54%;margin:0 auto;')}</div>`; break;
                case 'MASTHEAD_THREE_COL': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:4px 6px;">${pill('height:5px;width:100%;')}<div style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:4px;flex:1;">${box('')}${box('')}${box('')}</div></div>`; break;
                case 'HORIZONTAL_CINEMA': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:6px;">${box('height:38%;width:100%;')}${box('flex:1;width:100%;')}</div>`; break;
                case 'FULLSCREEN_PIP': inner = `<div style="position:relative;width:100%;height:100%;padding:5px;">${box('width:100%;height:100%;')}${box('position:absolute;bottom:8px;right:8px;width:34%;height:40%;background:rgba(12,14,22,0.95);border-color:#C7A7FF;')}</div>`; break;
                case 'SWISS_EDITORIAL': inner = `<div style="display:grid;grid-template-columns:1fr 1fr;width:100%;height:100%;border:1px solid rgba(255,255,255,0.4);"><div style="border-right:1px solid rgba(255,255,255,0.4);"></div><div></div></div>`; break;
                case 'TAB_SINGLE_STAGE': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:5px;">${pill('height:7px;width:76%;margin:0 auto;')}${box('flex:1;width:100%;')}</div>`; break;
                case 'VERTICAL_TOWER': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:74%;height:100%;margin:0 auto;padding:5px;">${box('flex:1;')}${box('flex:1;')}</div>`; break;
                default: inner = `<div style="display:flex;gap:6px;width:100%;height:100%;padding:6px;">${box('flex:1;')}${box('flex:1;')}</div>`;
            }
            return `<div class="pv-frame">${inner}</div>`;
        }

        if (kind === 'btnpack') {
            let inner = '';
            if (id === 'HARDWARE_ORANGE') {
                inner = `<span style="width:26px;height:20px;border-radius:6px;background:#22242d;border:1px solid rgba(255,255,255,0.16);box-shadow:0 3px 0 #07080b;display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#E5E7EB;">|◀</span>
                <span style="width:36px;height:24px;border-radius:7px;background:linear-gradient(180deg,#FF6E4E,#E84420);border:1px solid #FF957D;box-shadow:0 3px 0 #07080b;display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#FFF;">▶</span>
                <span style="width:26px;height:20px;border-radius:6px;background:#22242d;border:1px solid rgba(255,255,255,0.16);box-shadow:0 3px 0 #07080b;display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#E5E7EB;">▶|</span>`;
            } else if (id === 'SATIN_ICE') {
                inner = `<span style="width:22px;height:22px;border-radius:10px 2px 10px 2px;background:#111520;border:1px solid rgba(168,216,255,0.5);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#A8D8FF;">«</span>
                <span style="width:28px;height:28px;border-radius:12px 3px 12px 3px;background:rgba(117,230,247,0.22);border:1.5px solid #75E6F7;box-shadow:0 0 12px rgba(117,230,247,0.35);display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#E8F7FF;">◇</span>
                <span style="width:22px;height:22px;border-radius:10px 2px 10px 2px;background:#111520;border:1px solid rgba(168,216,255,0.5);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#A8D8FF;">»</span>`;
            } else if (id === 'VELVET_CHAMPAGNE') {
                inner = `<span style="width:28px;height:19px;border-radius:99px;background:#19171a;border:1px solid rgba(232,211,166,0.4);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#E8D3A6;">◁</span>
                <span style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#E2C68B,#AC8949);border:2px solid #14110B;box-shadow:0 0 0 1.5px #E2C68B;display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#14110B;">▶</span>
                <span style="width:28px;height:19px;border-radius:99px;background:#19171a;border:1px solid rgba(232,211,166,0.4);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#E8D3A6;">▷</span>`;
            } else if (id === 'SWISS_HAIRLINE') {
                inner = `<span style="width:22px;height:22px;border-radius:0;border:1px solid rgba(255,255,255,0.8);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#FFF;">←</span>
                <span style="width:28px;height:26px;border-radius:0;background:#FFF;border:1px solid #FFF;display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#000;">▶</span>
                <span style="width:22px;height:22px;border-radius:0;border:1px solid rgba(255,255,255,0.8);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#FFF;">→</span>`;
            } else if (id === 'DARK_PEBBLE') {
                inner = `<span style="width:24px;height:22px;border-radius:11px;background:#1f2330;box-shadow:3px 3px 6px #000,-2px -2px 5px rgba(64,70,96,0.35);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#D8DCFF;">◀</span>
                <span style="width:30px;height:28px;border-radius:14px;background:linear-gradient(145deg,#A992FF,#7C63E6);box-shadow:4px 4px 8px #000;display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#FFF;">▶</span>
                <span style="width:24px;height:22px;border-radius:11px;background:#1f2330;box-shadow:3px 3px 6px #000,-2px -2px 5px rgba(64,70,96,0.35);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#D8DCFF;">▶</span>`;
            } else {
                inner = `<span style="width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.28);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#FFF;">◀</span>
                <span style="width:28px;height:28px;border-radius:50%;background:rgba(199,167,255,0.35);border:1.5px solid rgba(255,255,255,0.55);display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#FFF;">▶</span>
                <span style="width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.28);display:inline-flex;align-items:center;justify-content:center;font-size:8px;color:#FFF;">▶</span>`;
            }
            return `<div class="pv-frame" style="gap:8px;background:#08090d;">${inner}</div>`;
        }

        if (kind === 'boot') {
            return `<div class="pv-frame anim-pv-box boot-pv-${id}"><div class="boot-pv-logo"><img src="standby_logo.png" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"/><div class="boot-pv-sheen"></div></div></div>`;
        }

        if (kind === 'arrow') {
            return `<div class="pv-frame anim-pv-box ap-${id}">
                <div style="position:relative;width:24px;height:24px;display:flex;align-items:center;justify-content:center;">
                    <svg class="corner-arrow-svg c-main" viewBox="0 0 24 24"><path class="ca-shaft" d="M16 16 L7 7"/><polyline class="ca-head" points="14 7 7 7 7 14"/></svg>
                    <svg class="corner-arrow-svg c-echo" viewBox="0 0 24 24"><polyline points="14 7 7 7 7 14"/></svg>
                </div>
            </div>`;
        }

        if (kind === 'arrowshape') {
            const svgMap = {
                CHEVRON: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="var(--accent-primary)" fill="none" stroke-width="2" stroke-linecap="round"><path d="M16 16 L7 7"/><polyline points="14 7 7 7 7 14"/></svg>`,
                POINTER: `<svg viewBox="0 0 24 24" width="22" height="22" fill="var(--accent-primary)"><polygon points="6,6 18,9 9,18"/></svg>`,
                BRACKET: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="var(--accent-primary)" fill="none" stroke-width="2.2" stroke-linecap="round"><polyline points="16 6 6 6 6 16"/></svg>`,
                DOUBLE: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="var(--accent-primary)" fill="none" stroke-width="2" stroke-linecap="round"><polyline points="14 6 6 6 6 14"/><polyline points="19 11 11 11 11 19" opacity="0.6"/></svg>`,
                DOT: `<svg viewBox="0 0 24 24" width="22" height="22" fill="var(--accent-primary)"><circle cx="7" cy="7" r="2.2"/><circle cx="12" cy="7" r="1.8"/><circle cx="7" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.5"/><circle cx="16" cy="16" r="1.4"/></svg>`,
                CAPSULE: `<div style="width:26px;height:26px;border-radius:99px;background:rgba(199,167,255,0.2);border:1px solid rgba(199,167,255,0.5);display:flex;align-items:center;justify-content:center;"><svg viewBox="0 0 24 24" width="14" height="14" stroke="#FFF" fill="none" stroke-width="2.2"><polyline points="15 7 7 7 7 15"/></svg></div>`
            };
            return `<div class="pv-frame">${svgMap[id] || svgMap.CHEVRON}</div>`;
        }

        return `<div class="pv-frame"></div>`;
    };

    SB.showToast = function (msg, undoFn) {
        const el = document.getElementById('standby-toast');
        if (!el) return;
        lastUndoFn = typeof undoFn === 'function' ? undoFn : null;
        if (lastUndoFn) {
            el.innerHTML = `<div class="toast-undo-wrap"><span>${SB.escapeHtml(msg)}</span><button id="toast-undo-btn" class="toast-undo-btn">Undo</button></div>`;
            el.style.pointerEvents = 'auto';
            const btn = document.getElementById('toast-undo-btn');
            if (btn) btn.onclick = (e) => {
                e.stopPropagation();
                if (lastUndoFn) { const fn = lastUndoFn; lastUndoFn = null; fn(); }
                el.classList.add('hidden');
            };
        } else {
            el.textContent = msg;
            el.style.pointerEvents = 'none';
        }
        el.classList.remove('hidden', 'toast-counting');
        void el.offsetWidth;
        if (lastUndoFn) el.classList.add('toast-counting');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { el.classList.add('hidden'); el.style.pointerEvents = 'none'; lastUndoFn = null; }, 3200);
    };

    SB.animateLayoutTransition = function (switchFn, label) {
        const ws = document.getElementById('workspace-container');
        if (!ws || (SB.State.display && SB.State.display.reducedMotion)) {
            if (switchFn) switchFn();
            if (label) SB.showToast('Mode: ' + label);
            return;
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

    function ensureEl(id, cls, parent) {
        let el = document.getElementById(id);
        if (!el) { el = document.createElement('div'); el.id = id; el.className = cls; (parent || document.body).appendChild(el); }
        return el;
    }

    SB.openScreenModePicker = function () {
        const modal = ensureEl('screen-mode-picker-modal', 'screen-mode-modal hidden');
        const curWs = (SB.State.workspace && SB.State.workspace.layoutId) || 'ORIGINAL';
        if (SB.hideDynamicIsland) SB.hideDynamicIsland();
        modal.classList.remove('hidden');
        modal.innerHTML = `
            <div class="screen-mode-card glass-surface">
                <div class="sm-picker-head">
                    <div>
                        <strong style="font-size:16px;">Screen Modes</strong>
                        <div style="font-size:11px;color:var(--color-secondary);margin-top:2px;">Tap any mode to switch with spatial animation.</div>
                    </div>
                    <button type="button" class="lux-icon-btn" id="sm-picker-close" style="width:32px;height:32px;">✕</button>
                </div>
                <div class="sm-picker-grid">
                    ${(SB.WORKSPACE_LAYOUTS || []).map((l, i) => `
                        <div class="studio-card pv-card ${curWs === l.id ? 'selected' : ''}" data-pick-mode="${l.id}">
                            ${SB.getLayoutPreviewThumb('workspace', l.id)}
                            <div class="pv-title">#${i + 1} · ${l.name}</div>
                            <div class="pv-sub">${l.desc}</div>
                        </div>
                    `).join('')}
                </div>
            </div>`;
        document.getElementById('sm-picker-close').onclick = () => modal.classList.add('hidden');
        modal.onclick = (e) => { if (e.target === modal) modal.classList.add('hidden'); };
        modal.querySelectorAll('[data-pick-mode]').forEach(c => c.onclick = () => {
            const chosen = c.dataset.pickMode;
            modal.classList.add('hidden');
            SB.animateLayoutTransition(() => SB.setWorkspaceLayout(chosen), (SB.WORKSPACE_LAYOUTS.find(x => x.id === chosen) || {}).name);
        });
    };

    const CF_SLIDES = [
        { id: 'left-slide-1', side: 'left', slide: 1, label: 'Music' },
        { id: 'left-slide-2', side: 'left', slide: 2, label: 'Spotify' },
        { id: 'right-slide-1', side: 'right', slide: 1, label: 'Clock' },
        { id: 'right-slide-2', side: 'right', slide: 2, label: 'Stopwatch' },
        { id: 'right-slide-3', side: 'right', slide: 3, label: 'Focus' }
    ];

    function renderAllSlidesForCoverflow() {
        if (SB.renderMusicPlayer) SB.renderMusicPlayer();
        if (SB.renderSpotifyBrowser) SB.renderSpotifyBrowser();
        if (SB.renderClockStage) SB.renderClockStage();
        if (SB.renderStopwatchStage) SB.renderStopwatchStage(true);
        if (SB.renderPomodoroStage) SB.renderPomodoroStage();
    }

    function applyCoverflowState() {
        const n = CF_SLIDES.length;
        CF_SLIDES.forEach((item, idx) => {
            const slideEl = document.getElementById(item.id);
            if (!slideEl) return;
            let diff = ((idx - coverflowIdx) % n + n) % n;
            if (diff > n / 2) diff -= n;

            slideEl.classList.remove('cf-pos--2', 'cf-pos--1', 'cf-pos-0', 'cf-pos-1', 'cf-pos-2', 'cf-slide-active');
            slideEl.classList.add('cf-pos-' + diff);
            if (diff === 0) slideEl.classList.add('cf-slide-active');

            slideEl.onclick = (diff !== 0) ? (e) => {
                e.stopPropagation();
                SB.haptic();
                SB.stepCoverflow(diff);
            } : null;
        });

        const cfBar = document.getElementById('vision-coverflow-bar');
        if (cfBar) {
            cfBar.classList.remove('hidden');
            cfBar.innerHTML = `<button type="button" class="dock-pill-btn" id="cf-step-prev" aria-label="Previous">‹</button>`
                + CF_SLIDES.map((m, idx) => `<button type="button" class="dock-pill-btn ${idx === coverflowIdx ? 'active' : ''}" data-cfidx="${idx}">${m.label}</button>`).join('')
                + `<button type="button" class="dock-pill-btn" id="cf-step-next" aria-label="Next">›</button>`;
            document.getElementById('cf-step-prev').onclick = (e) => { e.stopPropagation(); SB.stepCoverflow(-1); };
            document.getElementById('cf-step-next').onclick = (e) => { e.stopPropagation(); SB.stepCoverflow(1); };
            cfBar.querySelectorAll('[data-cfidx]').forEach(b => b.onclick = (e) => {
                e.stopPropagation();
                coverflowIdx = parseInt(b.dataset.cfidx, 10);
                SB.stepCoverflow(0);
            });
        }
    }

    SB.stepCoverflow = function (step) {
        const n = CF_SLIDES.length;
        coverflowIdx = ((coverflowIdx + step) % n + n) % n;
        const curItem = CF_SLIDES[coverflowIdx];
        if (curItem) {
            SB.State.navigation.activePanel = curItem.side;
            if (curItem.side === 'left') SB.State.navigation.leftSlide = curItem.slide;
            else SB.State.navigation.rightSlide = curItem.slide;
        }
        applyCoverflowState();
        SB.haptic('LIGHT');
        SB.saveState();
    };

    SB.applyWorkspaceLayout = function () {
        ensureEl('vision-coverflow-bar', 'vision-coverflow-bar hidden');
        ensureEl('horizon-tide-layer', 'horizon-tide-layer hidden');
        ensureEl('blueprint-grid-layer', 'blueprint-grid-layer hidden');
        ensureEl('di-liquid-spill', 'di-liquid-spill hidden');

        const ws = SB.State.workspace || { layoutId: 'ORIGINAL', pipPrimary: 'left' };
        let lid = ws.layoutId || 'ORIGINAL';
        if (!SB.WORKSPACE_LAYOUTS.some(l => l.id === lid)) { lid = 'ORIGINAL'; ws.layoutId = 'ORIGINAL'; }

        const wasCoverflow = document.body.classList.contains('layout-COVERFLOW_3D');
        SB.WORKSPACE_LAYOUTS.forEach(l => document.body.classList.remove('layout-' + l.id));
        document.body.classList.remove('layout-VISION_OS', 'layout-SPATIAL_BENTO', 'layout-TACTILE_CONSOLE', 'layout-COCKPIT_COMMAND', 'layout-AMOLED_STEALTH', 'layout-CINEMA_AMBIENT', 'layout-RADIAL_ORBITAL', 'layout-L_SHAPED_FRAME');
        document.body.classList.add('layout-' + lid);

        const topBar = document.getElementById('layout-top-bar');
        const leftRail = document.getElementById('layout-left-rail');
        const rightRail = document.getElementById('layout-right-rail');
        const bottomDock = document.getElementById('layout-bottom-dock');
        const cfBar = document.getElementById('vision-coverflow-bar');
        const horizonLayer = document.getElementById('horizon-tide-layer');
        const blueprintLayer = document.getElementById('blueprint-grid-layer');
        const lp = document.getElementById('left-panel');
        const rp = document.getElementById('right-panel');

        [topBar, leftRail, rightRail, bottomDock, cfBar, horizonLayer, blueprintLayer].forEach(el => { if (el) el.classList.add('hidden'); });
        document.body.classList.remove('has-bottom-dock', 'dock-auto-hidden');
        if (lp) lp.classList.remove('pip-primary', 'pip-mini');
        if (rp) rp.classList.remove('pip-primary', 'pip-mini');
        document.querySelectorAll('.panel-slide.quad-expanded').forEach(s => s.classList.remove('quad-expanded'));

        if (lid !== 'COVERFLOW_3D') {
            CF_SLIDES.forEach(item => {
                const el = document.getElementById(item.id);
                if (el) {
                    el.classList.remove('cf-pos--2', 'cf-pos--1', 'cf-pos-0', 'cf-pos-1', 'cf-pos-2', 'cf-slide-active');
                    el.onclick = null;
                }
            });
        }

        const cur = getNavTargetKey(), nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), w = SB.WeatherData || {}, b = SB.BatteryInfo || { percentage: 100 };

        if (lid === 'COVERFLOW_3D') {
            if (!wasCoverflow) renderAllSlidesForCoverflow();
            applyCoverflowState();
        }

        if (lid === 'HORIZON_TIDE' && horizonLayer) {
            horizonLayer.classList.remove('hidden');
            horizonLayer.innerHTML = `<svg viewBox="0 0 1200 320" preserveAspectRatio="none" class="horizon-wave-svg"><path class="hw-1" d="M0,160 C240,80 420,240 660,150 C900,60 1050,210 1200,140 L1200,320 L0,320 Z"/><path class="hw-2" d="M0,210 C280,140 520,260 800,185 C980,135 1100,220 1200,190 L1200,320 L0,320 Z"/></svg>`;
        }

        if (lid === 'STUDIO_BLUEPRINT' && blueprintLayer) {
            blueprintLayer.classList.remove('hidden');
            blueprintLayer.innerHTML = `<span class="bp-tag tl">X:000 Y:000 · STANDBY CAD</span><span class="bp-tag tr">${w.tempC !== null ? Math.round(w.tempC) + '°C · ' : ''}${b.percentage}% PWR</span><span class="bp-tag bl">SYNC: ${SB.Playback.isPlaying ? 'ACTIVE' : 'IDLE'}</span><span class="bp-tag br">${nowStr}</span>`;
        }

        if (['DESKTOP_OS_DOCK', 'MASTHEAD_THREE_COL', 'HORIZONTAL_CINEMA', 'FULLSCREEN_PIP', 'SWISS_EDITORIAL', 'TAB_SINGLE_STAGE'].includes(lid) && topBar) {
            topBar.classList.remove('hidden');
            const segs = lid === 'TAB_SINGLE_STAGE'
                ? `<div style="display:flex;gap:4px;">${[['music', 'Music'], ['spotify', 'Spotify'], ['clock', 'Clock'], ['stopwatch', 'Timer'], ['pomodoro', 'Focus']].map(([k, lbl]) => `<button class="dock-pill-btn ${cur === k ? 'active' : ''}" data-lnav="${k}">${lbl}</button>`).join('')}</div>`
                : `<span style="letter-spacing:0.16em;font-size:10.5px;color:var(--accent-primary);">${lid.replace(/_/g, ' ')}</span>`;
            const pipBtn = lid === 'FULLSCREEN_PIP' ? `<button class="dock-pill-btn active" data-lnav="swap_pip">Swap PiP</button>` : '';
            topBar.innerHTML = `<div style="display:flex;align-items:center;gap:10px;"><strong>${nowStr}</strong>${w.tempC !== null ? `<span style="color:var(--accent-ice);">${Math.round(w.tempC)}°C</span>` : ''}</div>${segs}<div style="display:flex;align-items:center;gap:8px;"><span style="font-size:11px;color:var(--color-secondary);">${b.percentage}%</span>${pipBtn}<button class="dock-pill-btn" data-lnav="settings">Settings</button></div>`;
        }

        if (['DESKTOP_OS_DOCK', 'HORIZONTAL_CINEMA', 'VERTICAL_TOWER'].includes(lid) && bottomDock) {
            bottomDock.classList.remove('hidden');
            document.body.classList.add('has-bottom-dock');
            if (lid === 'DESKTOP_OS_DOCK') {
                bottomDock.innerHTML = `<button class="os-app-icon ${cur === 'music' ? 'active' : ''}" data-lnav="music">${SB.SVG.music}</button><button class="os-app-icon ${cur === 'spotify' ? 'active' : ''}" data-lnav="spotify">${SB.SVG.queue}</button><button class="os-app-icon ${cur === 'clock' ? 'active' : ''}" data-lnav="clock">${SB.SVG.clock}</button><button class="os-app-icon ${cur === 'stopwatch' ? 'active' : ''}" data-lnav="stopwatch">${SB.SVG.timers}</button><button class="os-app-icon ${cur === 'pomodoro' ? 'active' : ''}" data-lnav="pomodoro">${SB.SVG.scenes}</button><button class="os-app-icon" data-lnav="settings">${SB.SVG.settings}</button>`;
            } else {
                bottomDock.innerHTML = `<button class="dock-pill-btn ${cur === 'music' ? 'active' : ''}" data-lnav="music">Player</button><button class="dock-pill-btn ${cur === 'spotify' ? 'active' : ''}" data-lnav="spotify">Spotify</button><button class="dock-pill-btn ${cur === 'clock' ? 'active' : ''}" data-lnav="clock">Clock</button><button class="dock-pill-btn ${cur === 'stopwatch' ? 'active' : ''}" data-lnav="stopwatch">Timer</button><button class="dock-pill-btn ${cur === 'pomodoro' ? 'active' : ''}" data-lnav="pomodoro">Focus</button><button class="dock-pill-btn" data-lnav="settings">Settings</button>`;
            }
            showDockAndResetTimer();
        }

        if (lid === 'FULLSCREEN_PIP' && lp && rp) {
            const primLeft = ws.pipPrimary !== 'right';
            lp.classList.add(primLeft ? 'pip-primary' : 'pip-mini');
            rp.classList.add(primLeft ? 'pip-mini' : 'pip-primary');
        }

        document.querySelectorAll('[data-lnav]').forEach(btn => btn.onclick = (e) => {
            e.stopPropagation(); SB.haptic(); showDockAndResetTimer(); navigateByKey(btn.dataset.lnav);
        });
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

        const wsEl = document.getElementById('workspace-container');
        if (wsEl) {
            let csx = 0, csy = 0, cst = 0;
            wsEl.addEventListener('touchstart', (e) => { if (e.touches[0]) { csx = e.touches[0].clientX; csy = e.touches[0].clientY; cst = Date.now(); } }, { passive: true });
            wsEl.addEventListener('touchend', (e) => {
                if ((SB.State.workspace && SB.State.workspace.layoutId) !== 'COVERFLOW_3D' || !e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - csx, dy = e.changedTouches[0].clientY - csy;
                if (Date.now() - cst < 650 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.1) {
                    SB.stepCoverflow(dx < 0 ? 1 : -1);
                }
            }, { passive: true });
        }

        document.addEventListener('click', (e) => {
            if ((SB.State.workspace && SB.State.workspace.layoutId) === 'KINETIC_POSTER') {
                if (e.target.closest('#settings-centre-modal') || e.target.closest('#global-overview-hud')) return;
                document.body.classList.add('kinetic-controls-visible');
                clearTimeout(kineticControlsTimer);
                kineticControlsTimer = setTimeout(() => document.body.classList.remove('kinetic-controls-visible'), 4200);
            }
        });

        const bwz = document.getElementById('bottom-wake-zone');
        if (bwz) { bwz.addEventListener('touchstart', showDockAndResetTimer, { passive: true }); bwz.addEventListener('click', showDockAndResetTimer); }
        document.addEventListener('touchstart', showDockAndResetTimer, { passive: true });
        document.addEventListener('mousedown', showDockAndResetTimer, { passive: true });
        SB.applyWorkspaceLayout();
    };
})(window.SB = window.SB || {});
