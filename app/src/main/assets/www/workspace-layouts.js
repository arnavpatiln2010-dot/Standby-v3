(function (SB) {
    'use strict';

    SB.BUTTON_PACKS = [
        { id: 'LIQUID_GLASS', name: 'visionOS Liquid Glass', desc: 'Frosted translucent pills with bright top specular sheen' },
        { id: 'HARDWARE_ORANGE', name: 'Anodized Hardware', desc: 'Teenage Engineering matte keys with signal-orange primary' },
        { id: 'SATIN_ICE', name: 'Satin Instrument', desc: 'Porsche/Polestar brushed titanium rims & ice-blue glow' },
        { id: 'VELVET_CHAMPAGNE', name: 'Velvet Champagne', desc: 'Smooth dark ceramic with muted champagne-gold fills' },
        { id: 'SWISS_HAIRLINE', name: 'Swiss Hairline', desc: 'Ultra-clean 1px geometric outlines & solid contrast' },
        { id: 'DARK_PEBBLE', name: 'Sculpted Pebble', desc: 'Soft-touch molded dark graphite with gentle lavender glow' }
    ];

    SB.VISION_ENVIRONMENTS = [
        { id: 'CLASSIC_GLASS', name: 'Classic Frosted Glass', desc: 'Luminous frosted glass over blurred aurora', col1: '#23324a', col2: '#1a142d' },
        { id: 'MOUNT_HOOD', name: 'Mount Hood Mist', desc: 'Drifting alpine emerald & twilight fog', col1: '#122922', col2: '#1c2b3a' },
        { id: 'MOONLIGHT', name: 'Moonlight Crater', desc: 'Cool lunar silver rim & quiet stars', col1: '#161b26', col2: '#090b10' },
        { id: 'HALEAKALA', name: 'Haleakala Dawn', desc: 'Warm volcanic sunrise amber glow', col1: '#3d1e15', col2: '#1a1224' },
        { id: 'BORA_BORA', name: 'Bora Bora Lagoon', desc: 'Deep bioluminescent teal & indigo water', col1: '#0b2c38', col2: '#171738' },
        { id: 'THEATER', name: 'Cinema Theater', desc: 'Pitch-black room with softly lit glass', col1: '#050508', col2: '#000000' }
    ];

    SB.WORKSPACE_LAYOUTS = [
        { id: 'VISION_OS', name: 'visionOS Spatial', desc: 'Floating 3D glass windows, side rail, grabber bars & orb menu' },
        { id: 'COVERFLOW_3D', name: '3D Coverflow Deck', desc: 'Swipe sideways through angled 3D glass cards' },
        { id: 'HORIZON_TIDE', name: 'Living Horizon Tide', desc: 'Moving horizon wave landscape + floating sky clock' },
        { id: 'DOT_MATRIX_LED', name: 'Dot-Matrix LED', desc: 'Micro-dot hardware grid & matte switches' },
        { id: 'KINETIC_POSTER', name: 'Kinetic Poster', desc: 'Zero boxes — giant clean type (tap to show buttons)' },
        { id: 'STUDIO_BLUEPRINT', name: 'Studio Blueprint', desc: 'Engineering 1px crosshairs & corner readouts' },
        { id: 'DIETER_DESK_PAD', name: 'Tactile Desk Pad', desc: 'Matte physical buttons with soft press depth' },
        { id: 'ORIGINAL', name: 'Classic Dual Screen', desc: 'Equal Music & Clock side-by-side panels' },
        { id: 'SPATIAL_BENTO', name: 'Asymmetric Bento', desc: 'Wide player + narrow clock & auto-hide bottom bar' },
        { id: 'TACTILE_CONSOLE', name: 'Hardware Console', desc: 'Matte dark deck with orange metallic rims' },
        { id: 'COCKPIT_COMMAND', name: 'Side Icon Cockpit', desc: 'Slim icon rail pinned along the left edge' },
        { id: 'AMOLED_STEALTH', name: 'Pure Black OLED', desc: 'Pitch-black panels for dark rooms' },
        { id: 'CINEMA_AMBIENT', name: 'Cinema + Corner Mini', desc: 'Full-screen player with auto-sized mini clock' },
        { id: 'BENTO_QUAD', name: '2×2 Four-Tile Grid', desc: '4 live tiles · double-tap any tile to zoom' },
        { id: 'DESKTOP_OS_DOCK', name: 'Desktop OS + Dock', desc: 'Top bar, equal windows & floating app dock' },
        { id: 'MASTHEAD_THREE_COL', name: '3-Column Studio', desc: 'Player + Clock + Stopwatch all visible at once' },
        { id: 'HORIZONTAL_CINEMA', name: 'Top Clock + Wide Player', desc: 'Stacked top panorama clock & wide player below' },
        { id: 'RADIAL_ORBITAL', name: 'Twin Circles', desc: 'Circular frosted player & circular clock' },
        { id: 'FULLSCREEN_PIP', name: 'Full Screen + Mini PiP', desc: '100% main screen + corner floating mini card' },
        { id: 'SWISS_EDITORIAL', name: 'Editorial Split Grid', desc: 'Sharp hairline equal poster columns' },
        { id: 'TAB_SINGLE_STAGE', name: 'Single Focused Tab', desc: 'Top tab bar · 100% single screen focus' },
        { id: 'L_SHAPED_FRAME', name: 'Right-Rail Studio', desc: 'Top bar + right menu rail + 100% main screen' },
        { id: 'VERTICAL_TOWER', name: 'Vertical Stack', desc: 'Stacked top & bottom for portrait desk stands' }
    ];

    let dockHideTimer = null, toastTimer = null, transitionTimer = null;
    let coverflowIdx = 0, orbOpen = false, kineticControlsTimer = null;
    let lastUndoFn = null;

    SB.getLayoutPreviewThumb = function (kind, id) {
        if (kind === 'workspace') {
            const box = (s) => `<div style="border-radius:4px;background:rgba(199,167,255,0.22);border:1px solid rgba(255,255,255,0.28);${s}"></div>`;
            const pill = (s) => `<div style="border-radius:99px;background:rgba(168,216,255,0.35);${s}"></div>`;
            let inner = '';
            switch (id) {
                case 'VISION_OS': inner = `<div style="display:flex;align-items:center;gap:5px;width:100%;height:100%;padding:4px 6px;">${pill('width:6px;height:66%;')}${box('flex:1.15;height:82%;box-shadow:0 4px 10px rgba(0,0,0,0.6);')}${box('flex:0.85;height:68%;opacity:0.65;transform:perspective(80px) rotateY(-10deg);')}</div>`; break;
                case 'COVERFLOW_3D': inner = `<div style="display:flex;align-items:center;justify-content:center;gap:3px;width:100%;height:100%;padding:4px;">${box('width:22%;height:58%;opacity:0.5;transform:perspective(60px) rotateY(18deg);')}${box('width:46%;height:82%;border-color:#A8D8FF;')}${box('width:22%;height:58%;opacity:0.5;transform:perspective(60px) rotateY(-18deg);')}</div>`; break;
                case 'HORIZON_TIDE': inner = `<div style="position:relative;width:100%;height:100%;overflow:hidden;"><div style="position:absolute;top:10px;left:50%;transform:translateX(-50%);font-size:13px;font-weight:700;color:#FFF;">10:42</div><svg viewBox="0 0 120 34" style="position:absolute;bottom:0;left:0;width:100%;height:52%;"><path d="M0 16 Q30 4 60 16 T120 14 L120 34 L0 34 Z" fill="rgba(168,216,255,0.35)"/><path d="M0 22 Q40 12 80 22 T120 18 L120 34 L0 34 Z" fill="rgba(199,167,255,0.32)"/></svg></div>`; break;
                case 'DOT_MATRIX_LED': inner = `<div style="width:100%;height:100%;background:radial-gradient(rgba(255,255,255,0.22) 1px,transparent 1px);background-size:6px 6px;display:flex;align-items:center;justify-content:space-around;padding:6px;"><div style="width:36%;height:70%;border:1px dotted #FF6B4A;border-radius:4px;"></div><div style="font-family:monospace;font-size:13px;font-weight:700;letter-spacing:2px;color:#FFF;">10:42</div></div>`; break;
                case 'KINETIC_POSTER': inner = `<div style="width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;"><div style="font-size:16px;font-weight:800;letter-spacing:-1px;color:#FFF;">10:42</div><div style="font-size:8px;letter-spacing:2px;color:#C7A7FF;">NOW PLAYING</div></div>`; break;
                case 'STUDIO_BLUEPRINT': inner = `<div style="width:100%;height:100%;background:linear-gradient(rgba(117,230,247,0.16) 1px,transparent 1px),linear-gradient(90deg,rgba(117,230,247,0.16) 1px,transparent 1px);background-size:14px 14px;display:flex;gap:6px;padding:7px;"><div style="flex:1;border:1px solid #75E6F7;"></div><div style="flex:1;border:1px dashed #75E6F7;"></div></div>`; break;
                case 'DIETER_DESK_PAD': inner = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;width:100%;height:100%;padding:7px;background:#18191e;"><div style="background:#101115;border-radius:6px;box-shadow:inset 0 2px 4px #000;display:flex;align-items:center;justify-content:center;"><span style="width:10px;height:10px;border-radius:50%;background:#FF6B4A;"></span></div><div style="background:#101115;border-radius:6px;box-shadow:inset 0 2px 4px #000;"></div></div>`; break;
                case 'CINEMA_AMBIENT': inner = `<div style="position:relative;width:100%;height:100%;padding:5px;">${box('width:100%;height:100%;')}${box('position:absolute;top:8px;right:8px;width:32%;height:38%;background:rgba(12,14,22,0.95);border-color:#A8D8FF;')}</div>`; break;
                case 'BENTO_QUAD': inner = `<div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:4px;width:100%;height:100%;padding:5px;">${box('')}${box('')}${box('')}${box('')}</div>`; break;
                case 'DESKTOP_OS_DOCK': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:4px 6px;">${pill('height:5px;width:100%;')}<div style="display:flex;gap:5px;flex:1;">${box('flex:1;')}${box('flex:1;')}</div>${pill('height:8px;width:54%;margin:0 auto;')}</div>`; break;
                case 'MASTHEAD_THREE_COL': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:4px 6px;">${pill('height:5px;width:100%;')}<div style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:4px;flex:1;">${box('')}${box('')}${box('')}</div></div>`; break;
                case 'HORIZONTAL_CINEMA': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:6px;">${box('height:38%;width:100%;')}${box('flex:1;width:100%;')}</div>`; break;
                case 'RADIAL_ORBITAL': inner = `<div style="display:flex;align-items:center;justify-content:space-around;width:100%;height:100%;padding:6px;">${box('width:36px;height:36px;border-radius:50%;')}${box('width:36px;height:36px;border-radius:50%;')}</div>`; break;
                case 'FULLSCREEN_PIP': inner = `<div style="position:relative;width:100%;height:100%;padding:5px;">${box('width:100%;height:100%;')}${box('position:absolute;bottom:8px;right:8px;width:34%;height:40%;background:rgba(12,14,22,0.95);border-color:#C7A7FF;')}</div>`; break;
                case 'SWISS_EDITORIAL': inner = `<div style="display:grid;grid-template-columns:1fr 1fr;width:100%;height:100%;border:1px solid rgba(255,255,255,0.4);"><div style="border-right:1px solid rgba(255,255,255,0.4);"></div><div></div></div>`; break;
                case 'TAB_SINGLE_STAGE': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:5px;">${pill('height:7px;width:76%;margin:0 auto;')}${box('flex:1;width:100%;')}</div>`; break;
                case 'L_SHAPED_FRAME': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:5px;">${pill('height:6px;width:100%;')}<div style="display:flex;gap:4px;flex:1;">${box('flex:1;')}${box('width:24%;')}</div></div>`; break;
                case 'VERTICAL_TOWER': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:74%;height:100%;margin:0 auto;padding:5px;">${box('flex:1;')}${box('flex:1;')}</div>`; break;
                case 'TACTILE_CONSOLE': inner = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;width:100%;height:100%;padding:6px;"><div style="border:1.5px solid #FF6B4A;border-radius:3px;background:#111;"></div><div style="border:1.5px solid #FF6B4A;border-radius:3px;background:#111;"></div></div>`; break;
                case 'COCKPIT_COMMAND': inner = `<div style="display:flex;gap:5px;width:100%;height:100%;padding:5px;">${pill('width:10px;height:100%;')}${box('flex:1;')}${box('flex:1;')}</div>`; break;
                case 'AMOLED_STEALTH': inner = `<div style="display:flex;gap:6px;width:100%;height:100%;padding:6px;background:#000;"><div style="flex:1;border:1px solid rgba(255,255,255,0.22);border-radius:6px;"></div><div style="flex:1;border:1px solid rgba(255,255,255,0.22);border-radius:6px;"></div></div>`; break;
                case 'SPATIAL_BENTO': inner = `<div style="display:flex;flex-direction:column;gap:4px;width:100%;height:100%;padding:5px;"><div style="display:flex;gap:5px;flex:1;">${box('flex:1.25;')}${box('flex:0.75;')}</div>${pill('height:6px;width:60%;margin:0 auto;')}</div>`; break;
                default: inner = `<div style="display:flex;gap:6px;width:100%;height:100%;padding:6px;">${box('flex:1;')}${box('flex:1;')}</div>`;
            }
            return `<div class="pv-frame">${inner}</div>`;
        }
        if (kind === 'btnpack') {
            const styles = {
                LIQUID_GLASS: { bg: 'rgba(255,255,255,0.16)', br: 'rgba(255,255,255,0.4)', acc: 'rgba(199,167,255,0.42)', txt: '#FFF', rad: '99px' },
                HARDWARE_ORANGE: { bg: '#1e2026', br: 'rgba(255,255,255,0.14)', acc: '#FF5A36', txt: '#FFF', rad: '10px' },
                SATIN_ICE: { bg: '#11141c', br: 'rgba(168,216,255,0.55)', acc: 'rgba(117,230,247,0.32)', txt: '#E8F7FF', rad: '99px' },
                VELVET_CHAMPAGNE: { bg: '#1a181a', br: 'rgba(232,211,166,0.35)', acc: '#C8A96A', txt: '#111', rad: '99px' },
                SWISS_HAIRLINE: { bg: 'transparent', br: 'rgba(255,255,255,0.75)', acc: '#FFF', txt: '#000', rad: '99px' },
                DARK_PEBBLE: { bg: '#1b1d24', br: 'rgba(255,255,255,0.08)', acc: '#A894FF', txt: '#FFF', rad: '99px' }
            };
            const s = styles[id] || styles.LIQUID_GLASS;
            return `<div class="pv-frame" style="gap:7px;background:#08090d;">
                <span style="width:18px;height:18px;border-radius:50%;background:${s.bg};border:1px solid ${s.br};"></span>
                <span style="width:26px;height:26px;border-radius:50%;background:${s.acc};border:1px solid ${s.br};display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:${s.txt};">▶</span>
                <span style="padding:4px 9px;border-radius:${s.rad};background:${s.bg};border:1px solid ${s.br};font-size:8.5px;color:#FFF;">Pill</span>
                <span style="width:22px;height:12px;border-radius:99px;background:${s.acc};display:inline-flex;align-items:center;justify-content:flex-end;padding:2px;"><i style="width:8px;height:8px;border-radius:50%;background:#FFF;"></i></span>
            </div>`;
        }
        if (kind === 'env') {
            const e = SB.VISION_ENVIRONMENTS.find(x => x.id === id) || SB.VISION_ENVIRONMENTS[0];
            return `<div class="pv-frame" style="background:radial-gradient(circle at 28% 28%,${e.col1},${e.col2});"><div style="width:68%;height:62%;border-radius:10px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.38);box-shadow:inset 0 1px 0 rgba(255,255,255,0.45);"></div></div>`;
        }
        if (kind === 'boot') {
            const map = {
                SHEEN: '<div style="width:32px;height:32px;border-radius:9px;background:linear-gradient(135deg,#111815,#243b2e);border:1px solid rgba(52,211,153,0.5);position:relative;overflow:hidden;"><div style="position:absolute;inset:-6px;background:linear-gradient(120deg,transparent 35%,rgba(255,255,255,0.45) 50%,transparent 65%);"></div></div>',
                HOROLOGY: '<div style="width:34px;height:34px;border-radius:50%;border:1.5px solid #34D399;display:flex;align-items:center;justify-content:center;"><div style="width:2px;height:12px;background:#FFF;transform:rotate(32deg) translateY(-4px);border-radius:2px;"></div></div>',
                RACK_FOCUS: '<div style="width:32px;height:32px;border-radius:10px;background:#10221a;box-shadow:0 0 16px rgba(52,211,153,0.6);border:1px solid rgba(255,255,255,0.28);"></div>',
                APERTURE: '<div style="width:34px;height:34px;border:1px dashed rgba(167,243,208,0.65);border-radius:8px;display:flex;align-items:center;justify-content:center;"><div style="width:18px;height:18px;border-radius:5px;background:#34D399;"></div></div>',
                CONTINUITY: '<div style="display:flex;gap:5px;align-items:center;"><div style="width:18px;height:24px;border-radius:5px;background:rgba(52,211,153,0.35);border:1px solid #34D399;"></div><span style="font-size:10px;color:#A7F3D0;">→</span><div style="width:24px;height:24px;border-radius:5px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.3);"></div></div>'
            };
            return `<div class="pv-frame">${map[id] || map.SHEEN}</div>`;
        }
        if (kind === 'arrow') {
            const labels = { RECOIL: '↖ · Nudge', CHEVRON: '« · Double', MORPH: '⌜ → ↖', DRAW: '✎ · Trace', ROTATE: '↻ · Spin', BREATHE: '◎ · Drift' };
            return `<div class="pv-frame" style="flex-direction:column;gap:2px;"><span style="font-size:15px;font-weight:700;color:var(--accent-primary);">${(labels[id] || '↖').split('·')[0]}</span><span style="font-size:9px;color:#A8B0C4;">${(labels[id] || '').split('·')[1] || 'Arrow'}</span></div>`;
        }
        return `<div class="pv-frame"></div>`;
    };

    // Toast with 3-Second Gesture Undo Pill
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
        else if (key === 'settings') SB.openSettings('workspace');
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

    // S26-Style Frosted Privacy Display + Touch-to-Peek Circular Lens
    SB.applyPrivacyDisplay = function () {
        const p = SB.State.privacy || { enabled: false, mode: 'SELECTIVE', strength: 18 };
        const veil = ensureEl('privacy-frost-overlay', 'privacy-frost-overlay hidden');
        document.documentElement.style.setProperty('--privacy-blur', (p.strength || 18) + 'px');
        document.body.classList.toggle('privacy-active', !!p.enabled);
        document.body.classList.toggle('privacy-selective', !!(p.enabled && p.mode === 'SELECTIVE'));
        document.body.classList.toggle('privacy-full', !!(p.enabled && p.mode === 'FULL'));

        if (p.enabled && p.mode === 'FULL') {
            veil.classList.remove('hidden');
            if (!veil.dataset.bound) {
                veil.dataset.bound = '1';
                veil.innerHTML = `<div class="privacy-frost-content"><div class="privacy-badge">FROST PRIVACY ACTIVE</div><div class="privacy-sub">Hold &amp; drag anywhere to peek · Tap Unlock below</div><button id="privacy-unlock-btn" class="lux-btn lux-btn-accent" style="margin-top:12px;">Turn Off Privacy</button></div>`;
                const updatePeek = (e) => {
                    const t = (e.touches && e.touches[0]) || e;
                    veil.style.setProperty('--peek-x', t.clientX + 'px');
                    veil.style.setProperty('--peek-y', t.clientY + 'px');
                    veil.classList.add('peeking');
                };
                veil.addEventListener('pointerdown', (e) => { if (e.target.id !== 'privacy-unlock-btn') updatePeek(e); });
                veil.addEventListener('pointermove', (e) => { if (veil.classList.contains('peeking')) updatePeek(e); });
                veil.addEventListener('pointerup', () => veil.classList.remove('peeking'));
                veil.addEventListener('pointercancel', () => veil.classList.remove('peeking'));
                document.getElementById('privacy-unlock-btn').onclick = (e) => { e.stopPropagation(); SB.togglePrivacyMode(false); };
            }
        } else {
            veil.classList.add('hidden');
        }

        // Selective Touch-to-Peek on frosted Spotify / Alerts
        ['left-slide-2', 'ambient-notification-bar'].forEach(id => {
            const el = document.getElementById(id);
            if (!el || el.dataset.peekBound) return;
            el.dataset.peekBound = '1';
            el.addEventListener('pointerdown', (e) => {
                if (!(SB.State.privacy && SB.State.privacy.enabled)) return;
                const r = el.getBoundingClientRect();
                el.style.setProperty('--peek-x', (e.clientX - r.left) + 'px');
                el.style.setProperty('--peek-y', (e.clientY - r.top) + 'px');
                el.classList.add('selective-peeking');
            });
            el.addEventListener('pointermove', (e) => {
                if (!el.classList.contains('selective-peeking')) return;
                const r = el.getBoundingClientRect();
                el.style.setProperty('--peek-x', (e.clientX - r.left) + 'px');
                el.style.setProperty('--peek-y', (e.clientY - r.top) + 'px');
            });
            const endPeek = () => el.classList.remove('selective-peeking');
            el.addEventListener('pointerup', endPeek);
            el.addEventListener('pointercancel', endPeek);
        });
    };

    SB.togglePrivacyMode = function (forceVal) {
        if (!SB.State.privacy) SB.State.privacy = { enabled: false, mode: 'SELECTIVE', strength: 18 };
        SB.State.privacy.enabled = forceVal !== undefined ? !!forceVal : !SB.State.privacy.enabled;
        SB.haptic();
        SB.applyPrivacyDisplay();
        SB.saveState();
        SB.showToast(SB.State.privacy.enabled ? 'Privacy Frost On' : 'Privacy Frost Off');
    };

    // Live Hardware & Connection Telemetry Pill
    SB.renderHardwarePill = function () {
        const pill = ensureEl('hardware-telemetry-pill', 'hardware-telemetry-pill hidden');
        if (!(SB.State.display && SB.State.display.showHardwarePill)) { pill.classList.add('hidden'); return; }
        pill.classList.remove('hidden');
        let diag = { hasWifi: navigator.onLine, audioOutput: 'Speaker' };
        if (window.AndroidBridge && window.AndroidBridge.getNetworkDiagnosticsJson) {
            try { diag = JSON.parse(window.AndroidBridge.getNetworkDiagnosticsJson()); } catch (e) {}
        }
        const b = SB.BatteryInfo || { percentage: 100, tempC: 30, watts: 0, isCharging: false };
        const netTxt = diag.hasWifi ? 'Wi-Fi' : (navigator.onLine ? 'Online' : 'Offline');
        const pwrTxt = b.isCharging && b.watts > 0 ? ` · ${b.watts}W` : '';
        pill.innerHTML = `<span class="hw-dot ${diag.hasWifi ? 'ok' : ''}"></span><span>${netTxt}</span><span>·</span><span>${SB.escapeHtml(diag.audioOutput || 'Speaker')}</span><span>·</span><span>${b.percentage}% ${b.tempC}°C${pwrTxt}</span>`;
    };

    function ensureVisionChrome() {
        ensureEl('vision-ornament-rail', 'vision-ornament-rail hidden');
        ensureEl('vision-crown-dial', 'vision-crown-dial hidden');
        ensureEl('vision-floating-widgets', 'vision-floating-widgets hidden');
        ensureEl('vision-coverflow-bar', 'vision-coverflow-bar hidden');
        ensureEl('vision-orb-overlay', 'vision-orb-overlay hidden');
        ensureEl('horizon-tide-layer', 'horizon-tide-layer hidden');
        ensureEl('blueprint-grid-layer', 'blueprint-grid-layer hidden');
        ensureEl('di-liquid-spill', 'di-liquid-spill hidden');

        ['left', 'right'].forEach(side => {
            const panel = document.getElementById(side + '-panel');
            if (!panel) return;
            if (!panel.querySelector('.vision-window-chrome')) {
                const bar = document.createElement('div');
                bar.className = 'vision-window-chrome';
                bar.innerHTML = `<button class="vision-close-dot" data-vclose="${side}" title="Hide Card Background">×</button><div class="vision-grabber-bar" data-vgrab="${side}" title="Bring Window Forward"></div>`;
                panel.appendChild(bar);
                bar.querySelector('[data-vgrab]').onclick = (e) => { e.stopPropagation(); SB.swapVisionFocus(side); };
                bar.querySelector('[data-vclose]').onclick = (e) => {
                    e.stopPropagation();
                    if (side === 'left' && SB.toggleLeftPanelBg) SB.toggleLeftPanelBg();
                    if (side === 'right' && SB.toggleRightPanelBg) SB.toggleRightPanelBg();
                };
            }
            if (!panel.querySelector('.vision-resize-arc')) {
                const arc = document.createElement('div');
                arc.className = 'vision-resize-arc';
                panel.appendChild(arc);
                let resizing = false, sx = 0, sy = 0, bw = 100, bh = 100;
                const onMove = (ev) => {
                    if (!resizing) return;
                    const t = (ev.touches && ev.touches[0]) || ev;
                    const nw = Math.max(74, Math.min(108, bw + ((t.clientX - sx) / window.innerWidth) * 140));
                    const nh = Math.max(74, Math.min(104, bh + ((t.clientY - sy) / window.innerHeight) * 140));
                    panel.style.setProperty('--vwin-scale-x', (nw / 100).toFixed(3));
                    panel.style.setProperty('--vwin-scale-y', (nh / 100).toFixed(3));
                };
                const onEnd = () => { resizing = false; document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerup', onEnd); };
                arc.addEventListener('pointerdown', (ev) => {
                    if (!(SB.State.vision && SB.State.vision.cornerResize)) return;
                    ev.stopPropagation(); resizing = true; sx = ev.clientX; sy = ev.clientY;
                    bw = parseFloat(panel.style.getPropertyValue('--vwin-scale-x') || '1') * 100;
                    bh = parseFloat(panel.style.getPropertyValue('--vwin-scale-y') || '1') * 100;
                    document.addEventListener('pointermove', onMove);
                    document.addEventListener('pointerup', onEnd);
                });
                arc.addEventListener('dblclick', (ev) => {
                    ev.stopPropagation();
                    panel.style.removeProperty('--vwin-scale-x'); panel.style.removeProperty('--vwin-scale-y');
                    SB.showToast('Window size reset');
                });
            }
        });
    }

    SB.swapVisionFocus = function (targetSide) {
        if (!SB.State.workspace) SB.State.workspace = {};
        const cur = SB.State.workspace.visionFocus || 'left';
        SB.State.workspace.visionFocus = targetSide || (cur === 'left' ? 'right' : 'left');
        SB.haptic(); SB.applyWorkspaceLayout(); SB.saveState();
    };

    SB.toggleOrbHomeView = function (forceVal) {
        ensureVisionChrome();
        orbOpen = forceVal !== undefined ? !!forceVal : !orbOpen;
        const ov = document.getElementById('vision-orb-overlay');
        if (!ov) return;
        document.body.classList.toggle('corners-hidden', orbOpen);
        if (!orbOpen) { ov.classList.add('hidden'); return; }
        ov.classList.remove('hidden');

        const orbs = [
            { k: 'music', label: 'Music', svg: SB.SVG.music, row: 1 },
            { k: 'spotify', label: 'Spotify', svg: SB.SVG.queue, row: 1 },
            { k: 'clock', label: 'Clock', svg: SB.SVG.clock, row: 1 },
            { k: 'stopwatch', label: 'Stopwatch', svg: SB.SVG.timers, row: 1 },
            { k: 'pomodoro', label: 'Focus', svg: SB.SVG.scenes, row: 2 },
            { k: 'privacy', label: 'Privacy', svg: SB.SVG.eyeOff, row: 2 },
            { k: 'guide', label: 'Guide', svg: SB.SVG.alerts, row: 2 },
            { k: 'settings', label: 'Settings', svg: SB.SVG.settings, row: 2 }
        ];
        const renderRow = (r) => orbs.filter(o => o.row === r).map(o => `<button class="vision-orb-btn" data-orb="${o.k}"><div class="vision-orb-glass">${o.svg}</div><span>${o.label}</span></button>`).join('');
        ov.innerHTML = `<div class="vision-orb-stage"><div class="vision-orb-caption">STANDBY · SPATIAL HOME</div><div class="vision-orb-row">${renderRow(1)}</div><div class="vision-orb-row offset">${renderRow(2)}</div><button class="lux-btn" id="orb-close-btn" style="margin-top:8px;">Resume View</button></div>`;
        document.getElementById('orb-close-btn').onclick = () => SB.toggleOrbHomeView(false);
        ov.onclick = (e) => { if (e.target === ov) SB.toggleOrbHomeView(false); };
        const orbBtns = Array.from(ov.querySelectorAll('.vision-orb-btn'));
        orbBtns.forEach(btn => btn.onclick = (e) => {
            e.stopPropagation(); const k = btn.dataset.orb; SB.toggleOrbHomeView(false);
            if (k === 'guide') SB.openSettings('guide');
            else if (k === 'privacy') SB.togglePrivacyMode();
            else if (k === 'settings') SB.openSettings('workspace');
            else navigateByKey(k);
        });
        if (SB.State.vision && SB.State.vision.magneticOrbs) {
            ov.onpointermove = (e) => orbBtns.forEach(b => {
                const r = b.getBoundingClientRect(), dist = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
                b.style.transform = `scale(${(dist < 110 ? 1 + (1 - dist / 110) * 0.22 : 1).toFixed(3)})`;
            });
            ov.onpointerleave = () => orbBtns.forEach(b => b.style.transform = '');
        }
    };

    function applyCoverflowState() {
        const lp = document.getElementById('left-panel'), rp = document.getElementById('right-panel');
        if (!lp || !rp) return;
        const map = [{ side: 'left', slide: 1, label: 'Music' }, { side: 'left', slide: 2, label: 'Spotify' }, { side: 'right', slide: 1, label: 'Clock' }, { side: 'right', slide: 2, label: 'Stopwatch' }, { side: 'right', slide: 3, label: 'Focus' }];
        const item = map[coverflowIdx] || map[0];
        SB.State.navigation.activePanel = item.side;
        if (item.side === 'left') SB.State.navigation.leftSlide = item.slide; else SB.State.navigation.rightSlide = item.slide;
        lp.classList.toggle('cf-center', item.side === 'left'); lp.classList.toggle('cf-side-left', item.side === 'right');
        rp.classList.toggle('cf-center', item.side === 'right'); rp.classList.toggle('cf-side-right', item.side === 'left');
        const cfBar = document.getElementById('vision-coverflow-bar');
        if (cfBar) {
            cfBar.classList.remove('hidden');
            cfBar.innerHTML = map.map((m, idx) => `<button class="dock-pill-btn ${idx === coverflowIdx ? 'active' : ''}" data-cfidx="${idx}">${m.label}</button>`).join('');
            cfBar.querySelectorAll('[data-cfidx]').forEach(b => b.onclick = (e) => { e.stopPropagation(); coverflowIdx = parseInt(b.dataset.cfidx, 10); const t = map[coverflowIdx]; SB.switchNavigation(t.side, t.slide); });
        }
    }

    function renderFloatingWidgets() {
        const fw = document.getElementById('vision-floating-widgets');
        if (!fw) return;
        const v = SB.State.vision || {}, lid = (SB.State.workspace && SB.State.workspace.layoutId) || 'VISION_OS';
        if (lid !== 'VISION_OS' || !v.floatingPills) { fw.classList.add('hidden'); return; }
        const sticky = (SB.State.desk && SB.State.desk.stickyNote) || '', w = SB.WeatherData || {}, items = (SB.State.desk && SB.State.desk.timetable) || [];
        const astro = SB.getAstroInfo ? SB.getAstroInfo() : null;
        let pills = '';
        if (w.tempC !== null) pills += `<div class="vision-mini-pill"><span>${Math.round(w.tempC)}°C · ${SB.escapeHtml(w.desc)}</span></div>`;
        if (astro && astro.nextEventLabel) pills += `<div class="vision-mini-pill"><span>${astro.isDay ? '☀' : '☾'} ${SB.escapeHtml(astro.nextEventLabel)}</span></div>`;
        if (sticky && !(SB.State.privacy && SB.State.privacy.enabled)) pills += `<div class="vision-mini-pill sticky"><span>📝 ${SB.escapeHtml(sticky)}</span></div>`;
        if (items.length && !(SB.State.privacy && SB.State.privacy.enabled)) pills += `<div class="vision-mini-pill"><span>📅 ${SB.escapeHtml(items[0].time)} ${SB.escapeHtml(items[0].title)}</span></div>`;
        if (!pills) { fw.classList.add('hidden'); return; }
        fw.classList.remove('hidden'); fw.innerHTML = pills;
    }
    SB.renderFloatingWidgets = renderFloatingWidgets;

    SB.applyWorkspaceLayout = function () {
        ensureVisionChrome();
        const ws = SB.State.workspace || { layoutId: 'VISION_OS', pipPrimary: 'left', visionFocus: 'left' };
        const lid = ws.layoutId || 'VISION_OS', v = SB.State.vision || {};

        SB.WORKSPACE_LAYOUTS.forEach(l => document.body.classList.remove('layout-' + l.id));
        document.body.classList.add('layout-' + lid);
        SB.VISION_ENVIRONMENTS.forEach(e => document.body.classList.remove('env-' + e.id));
        document.body.classList.add('env-' + (v.environment || 'CLASSIC_GLASS'));
        document.documentElement.style.setProperty('--vision-immersion', ((typeof v.immersion === 'number' ? v.immersion : 78) / 100).toFixed(2));
        document.body.classList.toggle('vision-eyesight', !!v.eyeSight);

        const topBar = document.getElementById('layout-top-bar'), leftRail = document.getElementById('layout-left-rail'), rightRail = document.getElementById('layout-right-rail'), bottomDock = document.getElementById('layout-bottom-dock');
        const vRail = document.getElementById('vision-ornament-rail'), vCrown = document.getElementById('vision-crown-dial'), cfBar = document.getElementById('vision-coverflow-bar');
        const horizonLayer = document.getElementById('horizon-tide-layer'), blueprintLayer = document.getElementById('blueprint-grid-layer');
        const lp = document.getElementById('left-panel'), rp = document.getElementById('right-panel');

        [topBar, leftRail, rightRail, bottomDock, vRail, vCrown, cfBar, horizonLayer, blueprintLayer].forEach(el => { if (el) el.classList.add('hidden'); });
        document.body.classList.remove('has-bottom-dock', 'dock-auto-hidden');
        if (lp) lp.classList.remove('pip-primary', 'pip-mini', 'v-focus-front', 'v-focus-back', 'cf-center', 'cf-side-left');
        if (rp) rp.classList.remove('pip-primary', 'pip-mini', 'v-focus-front', 'v-focus-back', 'cf-center', 'cf-side-right');
        document.querySelectorAll('.panel-slide.quad-expanded').forEach(s => s.classList.remove('quad-expanded'));

        const cur = getNavTargetKey(), nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), w = SB.WeatherData || {}, b = SB.BatteryInfo || { percentage: 100 };

        if (lid === 'VISION_OS') {
            const front = ws.visionFocus === 'right' ? 'right' : 'left';
            if (lp) lp.classList.add(front === 'left' ? 'v-focus-front' : 'v-focus-back');
            if (rp) rp.classList.add(front === 'right' ? 'v-focus-front' : 'v-focus-back');
            if (vRail) {
                vRail.classList.remove('hidden');
                vRail.innerHTML = `<button class="v-orn-btn ${cur === 'music' ? 'active' : ''}" data-lnav="music">${SB.SVG.music}<span>Music</span></button><button class="v-orn-btn ${cur === 'spotify' ? 'active' : ''}" data-lnav="spotify">${SB.SVG.queue}<span>Spotify</span></button><button class="v-orn-btn ${cur === 'clock' ? 'active' : ''}" data-lnav="clock">${SB.SVG.clock}<span>Clock</span></button><button class="v-orn-btn ${cur === 'stopwatch' ? 'active' : ''}" data-lnav="stopwatch">${SB.SVG.timers}<span>Timer</span></button><button class="v-orn-btn ${cur === 'pomodoro' ? 'active' : ''}" data-lnav="pomodoro">${SB.SVG.scenes}<span>Focus</span></button><div class="v-orn-sep"></div><button class="v-orn-btn" id="v-orbs-btn">${SB.SVG.layout}<span>Home</span></button><button class="v-orn-btn" data-lnav="settings">${SB.SVG.settings}<span>Settings</span></button>`;
                const ob = document.getElementById('v-orbs-btn'); if (ob) ob.onclick = (e) => { e.stopPropagation(); SB.haptic(); SB.toggleOrbHomeView(true); };
            }
            if (vCrown && v.crownDial !== false) {
                vCrown.classList.remove('hidden');
                const imm = typeof v.immersion === 'number' ? v.immersion : 78;
                vCrown.innerHTML = `<span class="v-crown-lbl">IMMERSION</span><input type="range" id="v-imm-sl" min="0" max="100" value="${imm}" orient="vertical"/><span class="v-crown-val" id="v-imm-val">${imm}%</span>`;
                const sl = document.getElementById('v-imm-sl');
                sl.oninput = (e) => { const val = parseInt(e.target.value, 10); SB.State.vision.immersion = val; document.documentElement.style.setProperty('--vision-immersion', (val / 100).toFixed(2)); const vl = document.getElementById('v-imm-val'); if (vl) vl.textContent = val + '%'; };
                sl.onchange = () => SB.saveState();
            }
            renderFloatingWidgets();
        } else { const fw = document.getElementById('vision-floating-widgets'); if (fw) fw.classList.add('hidden'); }

        if (lid === 'COVERFLOW_3D') applyCoverflowState();
        if (lid === 'HORIZON_TIDE' && horizonLayer) {
            horizonLayer.classList.remove('hidden');
            horizonLayer.innerHTML = `<svg viewBox="0 0 1200 320" preserveAspectRatio="none" class="horizon-wave-svg"><path class="hw-1" d="M0,160 C240,80 420,240 660,150 C900,60 1050,210 1200,140 L1200,320 L0,320 Z"/><path class="hw-2" d="M0,210 C280,140 520,260 800,185 C980,135 1100,220 1200,190 L1200,320 L0,320 Z"/></svg>`;
        }
        if (lid === 'STUDIO_BLUEPRINT' && blueprintLayer) {
            blueprintLayer.classList.remove('hidden');
            blueprintLayer.innerHTML = `<span class="bp-tag tl">X:000 Y:000 · STANDBY CAD</span><span class="bp-tag tr">${w.tempC !== null ? Math.round(w.tempC) + '°C · ' : ''}${b.percentage}% PWR</span><span class="bp-tag bl">SYNC: ${SB.Playback.isPlaying ? 'ACTIVE' : 'IDLE'}</span><span class="bp-tag br">${nowStr}</span>`;
        }
        if (['TACTILE_CONSOLE', 'DESKTOP_OS_DOCK', 'MASTHEAD_THREE_COL', 'HORIZONTAL_CINEMA', 'FULLSCREEN_PIP', 'SWISS_EDITORIAL', 'TAB_SINGLE_STAGE', 'L_SHAPED_FRAME'].includes(lid) && topBar) {
            topBar.classList.remove('hidden');
            const segs = lid === 'TAB_SINGLE_STAGE' ? `<div style="display:flex;gap:4px;">${[['music', 'Music'], ['spotify', 'Spotify'], ['clock', 'Clock'], ['stopwatch', 'Timer'], ['pomodoro', 'Focus']].map(([k, lbl]) => `<button class="dock-pill-btn ${cur === k ? 'active' : ''}" data-lnav="${k}">${lbl}</button>`).join('')}</div>` : `<span style="letter-spacing:0.16em;font-size:10.5px;color:var(--accent-primary);">${lid === 'TACTILE_CONSOLE' ? '01 // CONSOLE' : lid.replace(/_/g, ' ')}</span>`;
            const pipBtn = lid === 'FULLSCREEN_PIP' ? `<button class="dock-pill-btn active" data-lnav="swap_pip">Swap PiP</button>` : '';
            topBar.innerHTML = `<div style="display:flex;align-items:center;gap:10px;"><strong>${nowStr}</strong>${w.tempC !== null ? `<span style="color:var(--accent-ice);">${Math.round(w.tempC)}°C</span>` : ''}</div>${segs}<div style="display:flex;align-items:center;gap:8px;"><span style="font-size:11px;color:var(--color-secondary);">${b.percentage}%</span>${pipBtn}<button class="dock-pill-btn" data-lnav="settings">Settings</button></div>`;
        }
        if (lid === 'COCKPIT_COMMAND' && leftRail) {
            leftRail.classList.remove('hidden');
            leftRail.innerHTML = `<div style="display:flex;flex-direction:column;gap:8px;"><button class="rail-btn ${cur === 'music' ? 'active' : ''}" data-lnav="music">${SB.SVG.music}</button><button class="rail-btn ${cur === 'spotify' ? 'active' : ''}" data-lnav="spotify">${SB.SVG.queue}</button><button class="rail-btn ${cur === 'clock' ? 'active' : ''}" data-lnav="clock">${SB.SVG.clock}</button><button class="rail-btn ${cur === 'stopwatch' ? 'active' : ''}" data-lnav="stopwatch">${SB.SVG.timers}</button><button class="rail-btn ${cur === 'pomodoro' ? 'active' : ''}" data-lnav="pomodoro">${SB.SVG.scenes}</button></div><div style="display:flex;flex-direction:column;gap:8px;"><button class="rail-btn" data-lnav="settings">${SB.SVG.settings}</button></div>`;
        }
        if (lid === 'L_SHAPED_FRAME' && rightRail) {
            rightRail.classList.remove('hidden');
            rightRail.innerHTML = `<div style="text-align:center;"><div class="clock-digits" style="font-size:28px;">${nowStr}</div><div style="font-size:10px;color:var(--accent-primary);margin-top:4px;letter-spacing:0.12em;">L-FRAME STUDIO</div></div><div style="display:flex;flex-direction:column;gap:6px;width:100%;">${[['music', 'Now Playing'], ['spotify', 'Spotify App'], ['clock', 'Hero Clock'], ['stopwatch', 'Stopwatch'], ['pomodoro', 'Pomodoro']].map(([k, lbl]) => `<button class="dock-pill-btn ${cur === k ? 'active' : ''}" style="width:100%;justify-content:center;" data-lnav="${k}">${lbl}</button>`).join('')}</div><div style="display:flex;flex-direction:column;gap:6px;width:100%;"><button class="dock-pill-btn" style="justify-content:center;" data-lnav="settings">Settings</button></div>`;
        }
        if (['SPATIAL_BENTO', 'AMOLED_STEALTH', 'CINEMA_AMBIENT', 'DESKTOP_OS_DOCK', 'HORIZONTAL_CINEMA', 'RADIAL_ORBITAL', 'VERTICAL_TOWER', 'DOT_MATRIX_LED', 'DIETER_DESK_PAD', 'STUDIO_BLUEPRINT', 'HORIZON_TIDE'].includes(lid) && bottomDock) {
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
        SB.applyPrivacyDisplay();
        SB.renderHardwarePill();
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
        if (!SB.State.workspace) SB.State.workspace = { layoutId: 'VISION_OS', pipPrimary: 'left', visionFocus: 'left' };
        ensureVisionChrome();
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
        const bwz = document.getElementById('bottom-wake-zone');
        if (bwz) { bwz.addEventListener('touchstart', showDockAndResetTimer, { passive: true }); bwz.addEventListener('click', showDockAndResetTimer); }
        document.addEventListener('touchstart', showDockAndResetTimer, { passive: true });
        document.addEventListener('mousedown', showDockAndResetTimer, { passive: true });
        SB.applyWorkspaceLayout();
    };
})(window.SB = window.SB || {});
