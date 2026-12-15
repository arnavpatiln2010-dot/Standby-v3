window.StandBy = window.StandBy || {};

(function (SB) {
    'use strict';

    SB.MUSIC_LAYOUTS = [
        { id: 'CINEMATIC_IMMERSION', name: 'Cinematic Immersion', desc: 'Full-bleed atmospheric glass backdrop' },
        { id: 'MINIMAL_MONOLITH', name: 'Minimal Monolith', desc: 'Stark obsidian slab with architectural type' },
        { id: 'FLOATING_GLASS', name: 'Floating Glass', desc: 'Multi-layered suspended refractive panels' },
        { id: 'CINEMA_STAGE', name: 'Cinema Stage', desc: '21:9 widescreen letterbox spotlight' },
        { id: 'LIVING_ARTWORK', name: 'Living Artwork', desc: 'Breathing scale and dynamic colour aura' },
        { id: 'LIQUID_ATMOSPHERE', name: 'Liquid Atmosphere', desc: 'Fluid morphing organic glass contours' },
        { id: 'SPATIAL_FLOATING', name: 'Spatial Floating', desc: 'Vision-inspired spatial depth cards' },
        { id: 'VINYL_EXPERIENCE', name: 'Vinyl Experience', desc: 'Rotating audiophile turntable platter' },
        { id: 'JAPANESE_EDITORIAL', name: 'Japanese Editorial', desc: 'Asymmetric vertical spine & structured space' },
        { id: 'PRECISION_HARDWARE', name: 'Precision Hardware Deck', desc: 'Machined deck with LED VU meters' },
        { id: 'PRISM_VEIL', name: 'Prism Veil', desc: 'Chromatic dispersion edges & translucent sheets' },
        { id: 'KINETIC_TAPE', name: 'Kinetic Tape', desc: 'Dual rotating magnetic reel deck' },
        { id: 'AMBIENT_ZEN', name: 'Ambient Zen', desc: 'Ultra-calm breathing halo & minimal whispers' },
        { id: 'NEURAL_GLASS', name: 'Neural Glass', desc: 'Connected node waveform mesh & telemetry' },
        { id: 'QUANTUM_DISC', name: 'Quantum Disc', desc: 'Concentric orbital progress rings around cover' },
        { id: 'ECLIPSE_HORIZON', name: 'Eclipse Horizon', desc: 'Corona rim-lit eclipse silhouette' }
    ];

    SB.CLOCK_LAYOUTS = [
        { id: 'MINIMAL_FLOW', name: 'Minimal Flow' }, { id: 'DIGITAL_GRID', name: 'Digital Grid' },
        { id: 'ORBITAL_CLOCK', name: 'Orbital Clock' }, { id: 'GLASS_CLOCK', name: 'Glass Clock' },
        { id: 'TYPOGRAPHIC', name: 'Typographic' }, { id: 'ANALOG_MINIMAL', name: 'Analog Minimal' },
        { id: 'LIQUID_PILL', name: 'Liquid Pill' }, { id: 'DUAL_INFO', name: 'Dual Info' },
        { id: 'NEON_RING', name: 'Neon Ring' }, { id: 'FUTURISTIC_BARS', name: 'Futuristic Bars' },
        { id: 'SUBTLE_BEAM', name: 'Subtle Beam' }, { id: 'CORNER_STYLE', name: 'Corner Style' }
    ];

    SB.STOPWATCH_LAYOUTS = [
        { id: 'CHRONOGRAPH_PRO', name: 'Chronograph Pro' }, { id: 'ORBITAL_TIMER', name: 'Orbital Timer' },
        { id: 'DIGITAL_MONOLITH', name: 'Digital Monolith' }, { id: 'LIQUID_CHRONO', name: 'Liquid Chrono' },
        { id: 'MECHANICAL_DECK', name: 'Mechanical Deck' }, { id: 'LINEAR_TIMELINE', name: 'Linear Timeline' },
        { id: 'ECLIPSE_CHRONO', name: 'Eclipse Chrono' }, { id: 'SPLIT_PRECISION', name: 'Split Precision' }
    ];

    SB.MATERIAL_STYLES = [
        { id: 'LIQUID_GLASS', name: 'Liquid Glass', alpha: 0.36, blur: 22, border: 0.45, spec: 0.50, shadow: 0.65 },
        { id: 'FROSTED_GLASS', name: 'Frosted Glass', alpha: 0.48, blur: 34, border: 0.35, spec: 0.25, shadow: 0.60 },
        { id: 'MATTE_GLASS', name: 'Matte Glass', alpha: 0.58, blur: 16, border: 0.22, spec: 0.10, shadow: 0.50 },
        { id: 'CRYSTAL', name: 'Crystal', alpha: 0.22, blur: 12, border: 0.75, spec: 0.88, shadow: 0.70 },
        { id: 'SATIN', name: 'Satin', alpha: 0.52, blur: 20, border: 0.30, spec: 0.35, shadow: 0.55 },
        { id: 'CERAMIC', name: 'Ceramic', alpha: 0.82, blur: 8, border: 0.40, spec: 0.45, shadow: 0.75 },
        { id: 'OBSIDIAN', name: 'Obsidian', alpha: 0.90, blur: 10, border: 0.28, spec: 0.65, shadow: 0.85 },
        { id: 'TITANIUM', name: 'Titanium', alpha: 0.74, blur: 12, border: 0.58, spec: 0.42, shadow: 0.70 },
        { id: 'SOFT_ACRYLIC', name: 'Soft Acrylic', alpha: 0.42, blur: 28, border: 0.25, spec: 0.20, shadow: 0.50 },
        { id: 'HOLOGRAPHIC', name: 'Holographic', alpha: 0.32, blur: 18, border: 0.70, spec: 0.92, shadow: 0.65 }
    ];

    SB.BACKGROUND_STYLES = [
        { id: 'ARTWORK_BLUR', name: 'Artwork Blur' }, { id: 'EXTRACTED_COLOR_BLUR', name: 'Extracted Colour Blur' },
        { id: 'DREAMY_DIFFUSION', name: 'Dreamy Diffusion' }, { id: 'DARK_GLASS', name: 'Dark Glass' },
        { id: 'LIVING_GRADIENT', name: 'Living Gradient' }
    ];

    SB.FONT_CHOICES = [
        'Inter', 'Manrope', 'Space Grotesk', 'Sora', 'Outfit', 'Plus Jakarta Sans',
        'DM Sans', 'Urbanist', 'IBM Plex Mono', 'Space Mono', 'JetBrains Mono', 'Playfair Display'
    ];

    SB.COLOR_PRESETS = [
        { name: 'Pure White', hex: '#FFFFFF' }, { name: 'Soft White', hex: '#E8E6ED' },
        { name: 'Silver', hex: '#BFC2CC' }, { name: 'Platinum', hex: '#D9DCE5' },
        { name: 'Lavender', hex: '#C7A7FF' }, { name: 'Ice Blue', hex: '#A8D8FF' },
        { name: 'Electric Cyan', hex: '#75E6F7' }, { name: 'Rose', hex: '#F2B5D0' },
        { name: 'Champagne', hex: '#E8D3A6' }, { name: 'Soft Gold', hex: '#D6B76C' },
        { name: 'Mint', hex: '#A8E6CF' }, { name: 'Coral', hex: '#FF9D91' }
    ];

    SB.BUILTIN_SCENES = [
        { id: 'MUSIC_SCENE', name: 'Music Scene', desc: 'Immersive music player & dynamic artwork', musicLayout: 0, clockLayout: 3, swLayout: 0, materialId: 'LIQUID_GLASS', bgStyle: 'EXTRACTED_COLOR_BLUR', reducedMotion: false, reducedBrightness: false },
        { id: 'NIGHT_SCENE', name: 'Night Scene', desc: 'Dim AMOLED appearance, minimal clock & low motion', musicLayout: 12, clockLayout: 0, swLayout: 6, materialId: 'OBSIDIAN', bgStyle: 'DARK_GLASS', reducedMotion: true, reducedBrightness: true },
        { id: 'FOCUS_SCENE', name: 'Focus Scene', desc: 'Precision clock & stopwatch distraction-free glass', musicLayout: 1, clockLayout: 7, swLayout: 0, materialId: 'MATTE_GLASS', bgStyle: 'DARK_GLASS', reducedMotion: false, reducedBrightness: false },
        { id: 'MINIMAL_SCENE', name: 'Minimal Scene', desc: 'Reduced effects & clean typography', musicLayout: 1, clockLayout: 4, swLayout: 2, materialId: 'CERAMIC', bgStyle: 'DARK_GLASS', reducedMotion: true, reducedBrightness: false }
    ];

    SB.DEFAULT_STATE = {
        navigation: {
            activePanel: 'left', leftSlide: 1, rightSlide: 1, panelWidthPct: 88,
            gesturesEnabled: true, cornerSensitivity: 'MEDIUM', showCornerIndicators: false,
            haptics: 'LIGHT', animSpeed: 0.38, layoutLocked: false, forceSinglePanelOnTablet: false
        },
        music: { layoutIndex: 0, backgroundStyle: 'EXTRACTED_COLOR_BLUR', artworkExpanded: false },
        material: { styleId: 'LIQUID_GLASS', alpha: 0.36, blur: 22, borderAlpha: 0.45, specular: 0.50, shadow: 0.65, accentColor: '#C7A7FF' },
        clock: { layoutIndex: 0, use24Hour: true, showSeconds: false, fontWeight: 600, digitSpacingEm: 0.02, opacity: 1.0, dateFormat: 'FULL' },
        fonts: {
            clock: 'Space Grotesk', title: 'Space Grotesk', artist: 'Inter', date: 'Inter', secondary: 'Inter', controls: 'Inter',
            colorClock: '#FFFFFF', colorTitle: '#FFFFFF', colorArtist: '#BFC2CC', colorDate: '#C7A7FF', colorSecondary: '#BFC2CC'
        },
        stopwatch: { layoutIndex: 0 },
        scenes: {
            activeSceneId: 'MUSIC_SCENE', autoTimeAtmosphere: true,
            customScenes: [{ id: 'CUSTOM_1', name: 'Cyberpunk Obsidian', musicLayout: 13, clockLayout: 8, swLayout: 2, materialId: 'OBSIDIAN', bgStyle: 'LIVING_GRADIENT', accent: '#75E6F7' }]
        },
        notifications: { enabled: true, privacyMode: 'ICON_ONLY', blockedPackages: [] },
        display: { brightness: -1, orientation: 'AUTO', aodMode: false, reducedBrightness: false, reducedMotion: false, performanceMode: false },
        overviewToolbar: [
            { id: 'settings', label: 'Settings', icon: '⚙' }, { id: 'scenes', label: 'Scenes', icon: '✦' },
            { id: 'display', label: 'Display', icon: '☀' }, { id: 'clock', label: 'Clock', icon: '◷' },
            { id: 'notifications', label: 'Alerts', icon: '◉' }, { id: 'music', label: 'Music', icon: '♫' },
            { id: 'timers', label: 'Timers', icon: '⏱' }, { id: 'more', label: 'Studio', icon: '❖' }
        ],
        spotify: { clientId: '', accessToken: '', refreshToken: '', tokenExpiry: 0, codeVerifier: '' }
    };

    SB.State = JSON.parse(JSON.stringify(SB.DEFAULT_STATE));
    SB.Playback = {
        connected: false, isPlaying: false, trackId: '',
        title: 'StandBy Spatial Audio', artist: 'Tap Browse & Library or Long-Press → Settings → Spotify',
        album: 'Ready for Playback', artworkUrl: '', progressMs: 0, durationMs: 210000,
        shuffle: false, repeatMode: 'off', liked: false, deviceName: 'No Active Device',
        queue: [], dominantColors: ['#1b3b2b', '#141e30', '#180c24']
    };

    SB.escapeHtml = function (s) {
        if (s === null || s === undefined) return '';
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };

    SB.deepMerge = function (target, source) {
        for (const k of Object.keys(source)) {
            if (source[k] && typeof source[k] === 'object' && !Array.isArray(source[k])) {
                if (!target[k]) target[k] = {};
                SB.deepMerge(target[k], source[k]);
            } else target[k] = source[k];
        }
        return target;
    };

    SB.loadState = function () {
        try {
            let raw = (window.AndroidBridge && window.AndroidBridge.loadAppState) ? window.AndroidBridge.loadAppState() : '';
            if (!raw) raw = localStorage.getItem('STANDBY_APP_STATE') || '';
            if (raw) SB.State = SB.deepMerge(JSON.parse(JSON.stringify(SB.DEFAULT_STATE)), JSON.parse(raw));
        } catch (e) {}
    };

    SB.saveState = function () {
        try {
            const str = JSON.stringify(SB.State);
            localStorage.setItem('STANDBY_APP_STATE', str);
            if (window.AndroidBridge && window.AndroidBridge.saveAppState) window.AndroidBridge.saveAppState(str);
        } catch (e) {}
    };

    SB.haptic = function (force) {
        const mode = force || SB.State.navigation.haptics;
        if (window.AndroidBridge && window.AndroidBridge.triggerHaptic) window.AndroidBridge.triggerHaptic(mode);
    };

    SB.formatTimeMs = function (ms) {
        if (!ms || ms < 0) return '0:00';
        const sec = Math.floor(ms / 1000);
        return `${Math.floor(sec / 60)}:${sec % 60 < 10 ? '0' : ''}${sec % 60}`;
    };

    SB.formatChronoMs = function (ms) {
        const cs = Math.floor(ms / 10) % 100;
        const s = Math.floor(ms / 1000) % 60;
        const m = Math.floor(ms / 60000);
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
    };

    SB.applyVisualStyles = function () {
        const r = document.documentElement, m = SB.State.material, f = SB.State.fonts, c = SB.State.clock, n = SB.State.navigation;
        r.style.setProperty('--mat-bg-alpha', m.alpha);
        r.style.setProperty('--mat-blur', (SB.State.display.performanceMode ? Math.min(8, m.blur) : m.blur) + 'px');
        r.style.setProperty('--mat-border-alpha', m.borderAlpha);
        r.style.setProperty('--mat-specular', m.specular);
        r.style.setProperty('--mat-shadow', m.shadow);
        r.style.setProperty('--accent-primary', m.accentColor);
        r.style.setProperty('--anim-speed', (SB.State.display.reducedMotion ? 0.05 : n.animSpeed) + 's');
        r.style.setProperty('--panel-width-pct', n.panelWidthPct + '%');
        r.style.setProperty('--font-clock', `'${f.clock}', sans-serif`);
        r.style.setProperty('--font-title', `'${f.title}', sans-serif`);
        r.style.setProperty('--font-artist', `'${f.artist}', sans-serif`);
        r.style.setProperty('--font-date', `'${f.date}', sans-serif`);
        r.style.setProperty('--font-secondary', `'${f.secondary}', sans-serif`);
        r.style.setProperty('--font-controls', `'${f.controls}', sans-serif`);
        r.style.setProperty('--color-clock', f.colorClock);
        r.style.setProperty('--color-title', f.colorTitle);
        r.style.setProperty('--color-artist', f.colorArtist);
        r.style.setProperty('--color-date', f.colorDate);
        r.style.setProperty('--color-secondary', f.colorSecondary);
        r.style.setProperty('--clock-weight', c.fontWeight);
        r.style.setProperty('--clock-spacing', c.digitSpacingEm + 'em');
        r.style.setProperty('--clock-opacity', c.opacity);
        document.body.classList.toggle('material-holo', m.styleId === 'HOLOGRAPHIC');
        document.body.classList.toggle('reduced-motion', SB.State.display.reducedMotion);
        document.body.classList.toggle('force-single-panel', n.forceSinglePanelOnTablet);

        const sz = ({ LOW: '42px', MEDIUM: '58px', HIGH: '82px' })[n.cornerSensitivity] || '58px';
        document.querySelectorAll('.corner-zone').forEach(el => {
            el.style.width = sz; el.style.height = sz;
            el.classList.toggle('show-indicators', n.showCornerIndicators);
        });

        const aod = document.getElementById('aod-dim-overlay');
        if (aod) aod.style.opacity = SB.State.display.aodMode ? '0.68' : (SB.State.display.reducedBrightness ? '0.42' : '0');
        if (window.AndroidBridge) {
            window.AndroidBridge.setWindowBrightness(SB.State.display.brightness);
            window.AndroidBridge.setScreenOrientation(SB.State.display.orientation);
        }
    };

    // --- DYNAMIC ARTWORK ATMOSPHERE ENGINE ---
    let bgArtImg = null, bgPhase = 0;
    const canvas = document.getElementById('atmosphere-canvas');
    const ctx = canvas.getContext('2d');
    function resizeCanvas() {
        canvas.width = Math.max(200, Math.floor(window.innerWidth * 0.5));
        canvas.height = Math.max(200, Math.floor(window.innerHeight * 0.5));
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    SB.extractColors = function (url) {
        if (!url) { SB.Playback.dominantColors = ['#1b3b2b', '#141e30', '#180c24']; return; }
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.onload = function () {
            bgArtImg = img;
            try {
                const sc = document.createElement('canvas'); sc.width = 20; sc.height = 20;
                const sctx = sc.getContext('2d'); sctx.drawImage(img, 0, 0, 20, 20);
                const d = sctx.getImageData(0, 0, 20, 20).data;
                const bks = [{ r: 0, g: 0, b: 0, c: 0 }, { r: 0, g: 0, b: 0, c: 0 }, { r: 0, g: 0, b: 0, c: 0 }];
                for (let i = 0; i < d.length; i += 16) {
                    const idx = (i / 16) % 3;
                    bks[idx].r += d[i]; bks[idx].g += d[i + 1]; bks[idx].b += d[i + 2]; bks[idx].c++;
                }
                SB.Playback.dominantColors = bks.map(b => b.c ? `rgb(${Math.floor(b.r / b.c * 0.5)},${Math.floor(b.g / b.c * 0.5)},${Math.floor(b.b / b.c * 0.5)})` : '#1a1230');
            } catch (e) {}
        };
        img.src = url;
    };

    SB.renderAtmosphereLoop = function () {
        const w = canvas.width, h = canvas.height;
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
        if (!SB.State.display.aodMode) {
            const st = SB.State.music.backgroundStyle, cols = SB.Playback.dominantColors;
            bgPhase += (SB.Playback.isPlaying && !SB.State.display.reducedMotion) ? 0.008 : 0.0015;
            if (st === 'ARTWORK_BLUR' && bgArtImg) {
                ctx.save(); ctx.filter = 'blur(26px) brightness(0.36) saturate(140%)';
                ctx.drawImage(bgArtImg, -w * 0.1, -h * 0.1, w * 1.2, h * 1.2); ctx.restore();
            } else if (st === 'DARK_GLASS') {
                const g = ctx.createLinearGradient(0, 0, w, h);
                g.addColorStop(0, '#050508'); g.addColorStop(0.5, '#0d0d16'); g.addColorStop(1, '#020204');
                ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            } else {
                const count = st === 'DREAMY_DIFFUSION' ? 3 : 2;
                for (let i = 0; i < count; i++) {
                    const x = w * (0.5 + Math.sin(bgPhase + i * 2.1) * 0.3);
                    const y = h * (0.5 + Math.cos(bgPhase * 0.8 + i * 1.8) * 0.25);
                    const g = ctx.createRadialGradient(x, y, 8, x, y, w * 0.72);
                    g.addColorStop(0, cols[i % cols.length]); g.addColorStop(1, 'transparent');
                    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
                }
            }
        }
        if (!SB.State.display.performanceMode) requestAnimationFrame(SB.renderAtmosphereLoop);
        else setTimeout(SB.renderAtmosphereLoop, 250);
    };

    SB.updateTimeAtmosphere = function () {
        const ov = document.getElementById('time-atmosphere-overlay');
        if (!SB.State.scenes.autoTimeAtmosphere) { ov.style.background = 'transparent'; return; }
        const hr = new Date().getHours();
        if (hr >= 6 && hr < 11) ov.style.background = 'radial-gradient(circle at 85% 15%, rgba(232,211,166,0.06), transparent 65%)';
        else if (hr >= 11 && hr < 17) ov.style.background = 'radial-gradient(circle at 50% 10%, rgba(168,216,255,0.05), transparent 65%)';
        else if (hr >= 17 && hr < 22) ov.style.background = 'radial-gradient(circle at 20% 80%, rgba(199,167,255,0.07), transparent 70%)';
        else ov.style.background = 'rgba(0,0,0,0.34)';
    };

    // --- 16 AESTHETIC MUSIC PLAYER LAYOUTS ---
    function artHTML(cls = '', style = '') {
        const exp = SB.State.music.artworkExpanded ? 'expanded' : '';
        const src = SB.Playback.artworkUrl || 'standby_logo.png';
        return `<div class="artwork-box ${cls} ${exp}" data-action="toggle-art" style="${style}"><img src="${src}" alt="Artwork" /></div>`;
    }

    function transportHTML(compact = false) {
        const p = SB.Playback;
        return `<div class="transport-row">
            ${!compact ? `<button class="ctrl-btn ${p.shuffle ? 'active-state' : ''}" data-mctrl="shuffle">⇄</button>` : ''}
            <button class="ctrl-btn" data-mctrl="prev">⏮</button>
            <button class="ctrl-btn primary-play" data-mctrl="playpause">${p.isPlaying ? '❚❚' : '▶'}</button>
            <button class="ctrl-btn" data-mctrl="next">⏭</button>
            ${!compact ? `<button class="ctrl-btn ${p.repeatMode !== 'off' ? 'active-state' : ''}" data-mctrl="repeat">↻</button>` : ''}
            <button class="ctrl-btn ${p.liked ? 'active-state' : ''}" data-mctrl="like">${p.liked ? '♥' : '♡'}</button>
            <button class="ctrl-btn" data-mctrl="queue">☰</button>
        </div>`;
    }

    function progressHTML() {
        const p = SB.Playback;
        const pct = p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0;
        return `<div style="width:100%;"><div class="progress-rail" data-action="seek"><div class="progress-fill" id="live-progress-fill" style="width:${pct.toFixed(1)}%;"></div></div>
            <div class="time-row"><span id="live-elapsed">${SB.formatTimeMs(p.progressMs)}</span><span id="live-remaining">-${SB.formatTimeMs(Math.max(0, p.durationMs - p.progressMs))}</span></div></div>`;
    }

    SB.updateLiveProgressDOM = function () {
        const fill = document.getElementById('live-progress-fill'), el = document.getElementById('live-elapsed'), rem = document.getElementById('live-remaining');
        if (fill && el && rem) {
            const p = SB.Playback;
            fill.style.width = (p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0).toFixed(1) + '%';
            el.textContent = SB.formatTimeMs(p.progressMs);
            rem.textContent = '-' + SB.formatTimeMs(Math.max(0, p.durationMs - p.progressMs));
        }
    };

    SB.renderMusicPlayer = function () {
        const stage = document.getElementById('music-player-stage');
        const layout = SB.MUSIC_LAYOUTS[SB.State.music.layoutIndex] || SB.MUSIC_LAYOUTS[0];
        document.getElementById('music-layout-label').textContent = `${SB.State.music.layoutIndex + 1} / 16 · ${layout.name}`;

        const p = SB.Playback;
        const tHtml = `<div class="track-title" data-action="track-info">${SB.escapeHtml(p.title)}</div>`;
        const aHtml = `<div class="track-artist" data-action="track-info">${SB.escapeHtml(p.artist)}</div>`;
        const alHtml = p.album ? `<div style="font-size:11px;color:var(--color-secondary);opacity:0.75;">${SB.escapeHtml(p.album)}</div>` : '';
        const spinCls = p.isPlaying ? 'spinning' : 'spinning paused-spin';
        let html = '';

        switch (layout.id) {
            case 'CINEMATIC_IMMERSION':
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">
                    <div style="display:flex;align-items:center;gap:20px;flex:1;">${artHTML('', 'width:170px;height:170px;flex-shrink:0;')}
                    <div style="flex:1;min-width:0;"><div style="font-size:10px;letter-spacing:0.2em;color:var(--accent-primary);margin-bottom:6px;">CINEMATIC IMMERSION</div><div style="font-size:24px;margin-bottom:5px;">${tHtml}</div><div style="font-size:15px;margin-bottom:4px;">${aHtml}</div>${alHtml}</div></div>
                    <div style="display:flex;flex-direction:column;gap:12px;">${progressHTML()}${transportHTML()}</div></div>`; break;
            case 'MINIMAL_MONOLITH':
                html = `<div style="width:310px;max-width:94%;height:96%;background:#07070A;border:1px solid #24242E;border-radius:26px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">
                    ${artHTML('', 'width:100%;aspect-ratio:1/1;border-radius:16px;')}<div><div style="font-size:18px;">${tHtml}</div><div style="font-size:13px;margin-top:2px;">${aHtml}</div></div>${progressHTML()}${transportHTML(true)}</div>`; break;
            case 'FLOATING_GLASS':
                html = `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;">
                    <div class="glass-surface" style="padding:12px;">${artHTML('', 'width:155px;height:155px;')}</div>
                    <div class="glass-surface" style="width:92%;padding:14px 20px;text-align:center;"><div style="font-size:19px;">${tHtml}</div><div style="font-size:13px;margin:4px 0 10px;">${aHtml}</div>${progressHTML()}</div>
                    <div class="glass-surface" style="padding:8px 18px;border-radius:999px;">${transportHTML()}</div></div>`; break;
            case 'CINEMA_STAGE':
                html = `<div style="width:100%;height:82%;background:#030305;border-top:2px solid rgba(199,167,255,0.35);border-bottom:2px solid rgba(199,167,255,0.35);padding:18px 24px;display:grid;grid-template-columns:140px 1fr;gap:20px;align-items:center;">
                    ${artHTML('', 'width:140px;height:140px;')}<div style="display:flex;flex-direction:column;gap:10px;min-width:0;"><span style="font-size:10px;letter-spacing:0.25em;color:var(--accent-ice);">21:9 CINEMA STAGE</span><div style="font-size:22px;">${tHtml}</div><div style="font-size:14px;">${aHtml}</div>${progressHTML()}${transportHTML()}</div></div>`; break;
            case 'LIVING_ARTWORK':
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-around;">
                    ${artHTML('breathing-art', 'width:185px;height:185px;border-radius:28px;')}<div style="text-align:center;width:90%;"><div style="font-size:21px;">${tHtml}</div><div style="font-size:14px;margin-top:4px;">${aHtml}</div></div><div style="width:90%;">${progressHTML()}</div>${transportHTML()}</div>`; break;
            case 'LIQUID_ATMOSPHERE':
                html = `<div class="glass-surface" style="width:100%;height:100%;border-radius:42px 20px 42px 20px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">
                    <div style="display:flex;justify-content:space-between;align-items:center;"><div style="max-width:60%;"><div style="font-size:22px;">${tHtml}</div><div style="font-size:14px;margin-top:4px;">${aHtml}</div>${alHtml}</div>${artHTML('', 'width:130px;height:130px;border-radius:38% 62% 55% 45%;')}</div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'SPATIAL_FLOATING':
                html = `<div style="width:100%;height:100%;display:grid;grid-template-columns:1fr 1.2fr;gap:14px;align-items:center;">
                    <div class="glass-surface" style="height:90%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;">${artHTML('', 'width:150px;height:150px;')}<div style="margin-top:8px;font-size:11px;color:var(--accent-primary);">${SB.escapeHtml(p.deviceName)}</div></div>
                    <div class="glass-surface" style="height:90%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;"><div><div style="font-size:10px;letter-spacing:0.16em;color:var(--color-secondary);">SPATIAL LAYER</div><div style="font-size:21px;margin-top:6px;">${tHtml}</div><div style="font-size:14px;margin-top:4px;">${aHtml}</div></div>${progressHTML()}${transportHTML(true)}</div></div>`; break;
            case 'VINYL_EXPERIENCE':
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:grid;grid-template-columns:195px 1fr;gap:18px;align-items:center;">
                    <div style="position:relative;width:185px;height:185px;display:flex;align-items:center;justify-content:center;">
                        <div class="${spinCls}" style="width:180px;height:180px;border-radius:50%;background:repeating-radial-gradient(circle,#111 0px,#111 4px,#1c1c24 5px,#111 6px);display:flex;align-items:center;justify-content:center;border:2px solid #2e2e3a;">${artHTML('', 'width:78px;height:78px;border-radius:50%;')}</div>
                        <div style="position:absolute;top:10px;right:4px;width:5px;height:80px;background:linear-gradient(#d9dce5,#666);transform-origin:top center;transform:rotate(${p.isPlaying ? '22deg' : '4deg'});transition:transform 0.5s ease;border-radius:4px;"></div>
                    </div><div style="display:flex;flex-direction:column;gap:10px;min-width:0;"><div style="font-size:10px;letter-spacing:0.2em;color:#E8D3A6;">DIRECT DRIVE TURNTABLE</div><div style="font-size:21px;">${tHtml}</div><div style="font-size:13px;">${aHtml}</div>${progressHTML()}${transportHTML(true)}</div></div>`; break;
            case 'JAPANESE_EDITORIAL':
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:grid;grid-template-columns:38px 1fr 155px;gap:16px;align-items:stretch;">
                    <div style="border-right:1px solid rgba(255,255,255,0.14);writing-mode:vertical-rl;font-size:11px;letter-spacing:0.26em;color:var(--accent-primary);display:flex;align-items:center;justify-content:space-between;padding-right:6px;"><span>音楽・スタンバイ</span><span>ED-09</span></div>
                    <div style="display:flex;flex-direction:column;justify-content:space-between;"><div><div style="font-size:22px;font-weight:700;">${tHtml}</div><div style="font-size:13px;margin-top:4px;">${aHtml}</div>${alHtml}</div>${progressHTML()}${transportHTML(true)}</div>
                    <div style="display:flex;align-items:center;justify-content:center;">${artHTML('', 'width:145px;height:180px;border-radius:12px;')}</div></div>`; break;
            case 'PRECISION_HARDWARE':
                html = `<div style="width:100%;height:100%;background:linear-gradient(180deg,#16161d,#0b0b0f);border:2px solid #32323e;border-radius:22px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;font-family:'JetBrains Mono',monospace;">
                    <div style="display:flex;justify-content:space-between;border-bottom:1px solid #292934;padding-bottom:8px;font-size:11px;"><span style="color:#A8E6CF;">● STANDBY DECK-10</span><span style="color:#D6B76C;">VU: ${p.isPlaying ? '-1.4 dB' : '-∞ dB'}</span></div>
                    <div style="display:flex;gap:16px;align-items:center;">${artHTML('', 'width:105px;height:105px;border-radius:10px;border:1px solid #444;')}
                    <div style="flex:1;min-width:0;"><div style="font-size:17px;">${tHtml}</div><div style="font-size:12px;margin-top:4px;">${aHtml}</div>
                    <div style="margin-top:10px;display:flex;gap:3px;height:9px;">${Array.from({ length: 16 }).map((_, i) => `<div style="flex:1;background:${p.isPlaying && i < 12 ? (i > 12 ? '#FF9D91' : i > 9 ? '#E8D3A6' : '#A8E6CF') : '#222'};border-radius:2px;"></div>`).join('')}</div></div></div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'PRISM_VEIL':
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;border:1px solid rgba(117,230,247,0.45);box-shadow:-6px 0 24px rgba(242,181,208,0.18),6px 0 24px rgba(117,230,247,0.18);display:flex;flex-direction:column;justify-content:space-between;">
                    <div style="display:flex;align-items:center;gap:18px;">${artHTML('', 'width:140px;height:140px;box-shadow:-4px -4px 0 rgba(199,167,255,0.4),4px 4px 0 rgba(117,230,247,0.4);')}<div style="flex:1;min-width:0;"><span style="font-size:10px;letter-spacing:0.2em;color:#75E6F7;">PRISM VEIL</span><div style="font-size:21px;margin-top:4px;">${tHtml}</div><div style="font-size:13px;margin-top:4px;">${aHtml}</div></div></div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'KINETIC_TAPE':
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:18px;display:flex;flex-direction:column;justify-content:space-between;">
                    <div style="background:#0c0c12;border:1px solid #2e2e3c;border-radius:16px;padding:14px;display:flex;align-items:center;justify-content:space-around;">
                        <div class="${spinCls}" style="width:68px;height:68px;border-radius:50%;border:3px dashed var(--accent-primary);display:flex;align-items:center;justify-content:center;">●</div>
                        ${artHTML('', 'width:70px;height:70px;border-radius:10px;')}
                        <div class="${spinCls}" style="width:68px;height:68px;border-radius:50%;border:3px dashed var(--accent-ice);display:flex;align-items:center;justify-content:center;">●</div>
                    </div><div style="text-align:center;"><div style="font-size:19px;">${tHtml}</div><div style="font-size:13px;">${aHtml}</div></div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'AMBIENT_ZEN':
                html = `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;">
                    <div style="padding:10px;border-radius:50%;border:1px solid rgba(199,167,255,0.35);">${artHTML('breathing-art', 'width:136px;height:136px;border-radius:50%;')}</div>
                    <div style="text-align:center;"><div style="font-size:19px;font-weight:300;">${tHtml}</div><div style="font-size:12px;opacity:0.75;margin-top:4px;">${aHtml}</div></div><div style="width:72%;">${progressHTML()}</div>${transportHTML(true)}</div>`; break;
            case 'NEURAL_GLASS':
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">
                    <div style="display:flex;gap:14px;align-items:center;">${artHTML('', 'width:105px;height:105px;border-radius:16px;')}<div><div style="font-size:19px;">${tHtml}</div><div style="font-size:13px;margin-top:4px;">${aHtml}</div><div style="font-size:10px;color:#75E6F7;margin-top:5px;">NEURAL SYNC · AUDIO MESH</div></div></div>
                    <svg viewBox="0 0 300 45" style="width:100%;height:42px;stroke:var(--accent-primary);fill:none;stroke-width:1.8;"><path d="M 0 22 Q 35 4, 70 22 T 140 22 T 210 22 T 280 22 L 300 22" /><circle cx="70" cy="22" r="3.5" fill="#75E6F7"/><circle cx="140" cy="22" r="3.5" fill="#C7A7FF"/><circle cx="210" cy="22" r="3.5" fill="#F2B5D0"/></svg>
                    ${progressHTML()}${transportHTML()}</div>`; break;
            case 'QUANTUM_DISC': {
                const dash = ((p.durationMs > 0 ? Math.min(1, p.progressMs / p.durationMs) : 0) * 534).toFixed(1);
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:18px;display:grid;grid-template-columns:190px 1fr;gap:16px;align-items:center;">
                    <div style="position:relative;width:185px;height:185px;display:flex;align-items:center;justify-content:center;">
                        <svg viewBox="0 0 200 200" style="position:absolute;inset:0;transform:rotate(-90deg);"><circle cx="100" cy="100" r="85" stroke="rgba(255,255,255,0.1)" stroke-width="6" fill="none" /><circle cx="100" cy="100" r="85" stroke="var(--accent-primary)" stroke-width="6" fill="none" stroke-dasharray="${dash} 534" stroke-linecap="round" /></svg>
                        ${artHTML('', 'width:128px;height:128px;border-radius:50%;')}
                    </div><div style="display:flex;flex-direction:column;gap:10px;min-width:0;"><span style="font-size:10px;letter-spacing:0.2em;color:var(--accent-primary);">QUANTUM DISC</span><div style="font-size:21px;">${tHtml}</div><div style="font-size:13px;">${aHtml}</div>${progressHTML()}${transportHTML(true)}</div></div>`; break;
            }
            case 'ECLIPSE_HORIZON':
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(circle at 50% 34%, rgba(199,167,255,0.22), #030306 70%);">
                    <div style="display:flex;justify-content:center;padding:8px 0;"><div style="width:138px;height:138px;border-radius:50%;box-shadow:0 0 40px 8px rgba(199,167,255,0.45);display:flex;align-items:center;justify-content:center;">${artHTML('', 'width:132px;height:132px;border-radius:50%;')}</div></div>
                    <div style="text-align:center;"><div style="font-size:20px;">${tHtml}</div><div style="font-size:13px;margin-top:3px;">${aHtml}</div></div>${progressHTML()}${transportHTML()}</div>`; break;
        }

        stage.innerHTML = html;
        const ab = stage.querySelector('[data-action="toggle-art"]');
        if (ab) ab.addEventListener('click', (e) => { e.stopPropagation(); SB.State.music.artworkExpanded = !SB.State.music.artworkExpanded; ab.classList.toggle('expanded', SB.State.music.artworkExpanded); SB.haptic(); });
        stage.querySelectorAll('[data-action="track-info"]').forEach(el => el.addEventListener('click', () => SB.openTrackModal('info')));
        const rail = stage.querySelector('[data-action="seek"]');
        if (rail) rail.addEventListener('click', (e) => {
            const rect = rail.getBoundingClientRect();
            const pos = Math.floor(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * SB.Playback.durationMs);
            SB.Playback.progressMs = pos; SB.spotifySeek(pos); SB.renderMusicPlayer(); SB.haptic();
        });
        stage.querySelectorAll('[data-mctrl]').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); SB.haptic(); SB.handleMusicCommand(btn.dataset.mctrl); }));
    };

    SB.cycleMusicLayout = function (delta) {
        if (SB.State.navigation.layoutLocked) return;
        const len = SB.MUSIC_LAYOUTS.length;
        SB.State.music.layoutIndex = (SB.State.music.layoutIndex + delta + len) % len;
        SB.haptic(); SB.renderMusicPlayer(); SB.saveState();
    };

    SB.openTrackModal = function (mode) {
        const modal = document.getElementById('track-detail-modal'), title = document.getElementById('modal-title'), body = document.getElementById('modal-body-content');
        modal.classList.remove('hidden');
        if (mode === 'queue') {
            title.textContent = 'Upcoming Queue';
            body.innerHTML = !SB.Playback.queue.length
                ? `<p style="color:var(--color-secondary);font-size:13px;">No upcoming tracks in queue. Connect Spotify to sync queue.</p>`
                : SB.Playback.queue.map((t, i) => `<div class="track-list-row"><div><div style="font-size:14px;font-weight:600;">${i + 1}. ${SB.escapeHtml(t.name)}</div><div style="font-size:12px;color:var(--color-secondary);">${SB.escapeHtml(t.artist)}</div></div><button class="icon-btn" data-rmq="${i}">✕</button></div>`).join('');
            body.querySelectorAll('[data-rmq]').forEach(b => b.addEventListener('click', () => { SB.Playback.queue.splice(parseInt(b.dataset.rmq, 10), 1); SB.openTrackModal('queue'); }));
        } else {
            title.textContent = 'Track Telemetry';
            body.innerHTML = `<div style="display:flex;gap:14px;align-items:center;margin-bottom:14px;">${artHTML('', 'width:86px;height:86px;')}<div><div style="font-size:17px;font-weight:600;">${SB.escapeHtml(SB.Playback.title)}</div><div style="font-size:13px;color:var(--color-artist);margin-top:4px;">${SB.escapeHtml(SB.Playback.artist)}</div><div style="font-size:11px;color:var(--color-secondary);margin-top:4px;">${SB.escapeHtml(SB.Playback.album)}</div></div></div>
                <div class="control-group"><div class="control-row"><span>Device</span><strong>${SB.escapeHtml(SB.Playback.deviceName)}</strong></div><div class="control-row"><span>Duration</span><strong>${SB.formatTimeMs(SB.Playback.durationMs)}</strong></div><div class="control-row"><span>Spotify</span><strong>${SB.Playback.connected ? 'Connected' : 'Disconnected'}</strong></div></div>`;
        }
    };

    // --- SPOTIFY OAUTH 2.0 PKCE (ANDROID NATIVE SHA-256 BRIDGE) + WEB API ---
    const REDIRECT_URI = 'standby://spotify-callback';
    const SCOPES = 'user-read-playback-state user-modify-playback-state user-read-currently-playing user-read-recently-played user-library-read user-library-modify playlist-read-private user-top-read';

    SB.startSpotifyPKCE = async function () {
        const cid = (SB.State.spotify.clientId || '').trim();
        if (!cid) { if (SB.openSettings) SB.openSettings('spotify'); return; }
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const verifier = Array.from(crypto.getRandomValues(new Uint8Array(64))).map(x => chars[x % chars.length]).join('');
        SB.State.spotify.codeVerifier = verifier; SB.saveState();

        let challenge = '';
        if (window.AndroidBridge && window.AndroidBridge.sha256Base64Url) {
            challenge = window.AndroidBridge.sha256Base64Url(verifier);
        } else if (window.crypto && window.crypto.subtle) {
            const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
            challenge = btoa(String.fromCharCode(...new Uint8Array(digest))).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
        }

        const url = `https://accounts.spotify.com/authorize?` + new URLSearchParams({
            client_id: cid, response_type: 'code', redirect_uri: REDIRECT_URI,
            code_challenge_method: 'S256', code_challenge: challenge, scope: SCOPES
        });
        if (window.AndroidBridge && window.AndroidBridge.openExternalAuthUrl) window.AndroidBridge.openExternalAuthUrl(url);
        else window.location.href = url;
    };

    window.handleSpotifyAuthCode = async function (code) {
        try {
            const res = await fetch('https://accounts.spotify.com/api/token', {
                method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({ client_id: SB.State.spotify.clientId.trim(), grant_type: 'authorization_code', code, redirect_uri: REDIRECT_URI, code_verifier: SB.State.spotify.codeVerifier })
            });
            const d = await res.json();
            if (d.access_token) {
                SB.State.spotify.accessToken = d.access_token;
                if (d.refresh_token) SB.State.spotify.refreshToken = d.refresh_token;
                SB.State.spotify.tokenExpiry = Date.now() + ((d.expires_in || 3600) * 1000);
                SB.saveState(); SB.Playback.connected = true;
                await SB.pollSpotify(); SB.renderSpotifyBrowser();
            }
        } catch (e) {}
    };

    SB.spotifyFetch = async function (ep, opts = {}) {
        if (!SB.State.spotify.accessToken) return null;
        if (Date.now() >= SB.State.spotify.tokenExpiry - 60000 && SB.State.spotify.refreshToken) {
            try {
                const r = await fetch('https://accounts.spotify.com/api/token', {
                    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: SB.State.spotify.refreshToken, client_id: SB.State.spotify.clientId })
                });
                const rd = await r.json();
                if (rd.access_token) {
                    SB.State.spotify.accessToken = rd.access_token;
                    SB.State.spotify.tokenExpiry = Date.now() + ((rd.expires_in || 3600) * 1000);
                    SB.saveState();
                }
            } catch (e) { return null; }
        }
        const res = await fetch(`https://api.spotify.com/v1${ep}`, { ...opts, headers: { Authorization: `Bearer ${SB.State.spotify.accessToken}`, 'Content-Type': 'application/json', ...(opts.headers || {}) } });
        if (res.status === 204) return {};
        return res.ok ? res.json().catch(() => ({})) : null;
    };

    SB.pollSpotify = async function () {
        if (!SB.State.spotify.accessToken) { SB.Playback.connected = false; return; }
        const d = await SB.spotifyFetch('/me/player');
        if (!d || !d.item) return;
        SB.Playback.connected = true; SB.Playback.isPlaying = !!d.is_playing;
        SB.Playback.progressMs = d.progress_ms || 0; SB.Playback.durationMs = d.item.duration_ms || 200000;
        SB.Playback.shuffle = !!d.shuffle_state; SB.Playback.repeatMode = d.repeat_state || 'off';
        SB.Playback.deviceName = (d.device && d.device.name) || 'Spotify Connect';
        const tid = d.item.id || '';
        const art = (d.item.album && d.item.album.images && d.item.album.images[0]) ? d.item.album.images[0].url : '';
        if (tid !== SB.Playback.trackId) {
            SB.Playback.trackId = tid; SB.Playback.title = d.item.name || 'Track';
            SB.Playback.artist = (d.item.artists || []).map(a => a.name).join(', ');
            SB.Playback.album = (d.item.album && d.item.album.name) || '';
            SB.Playback.artworkUrl = art; SB.extractColors(art);
            if (tid) { const lk = await SB.spotifyFetch(`/me/tracks/contains?ids=${tid}`); if (Array.isArray(lk)) SB.Playback.liked = !!lk[0]; }
            SB.renderMusicPlayer();
        } else SB.updateLiveProgressDOM();
    };

    SB.spotifySeek = async function (ms) { if (SB.State.spotify.accessToken) await SB.spotifyFetch(`/me/player/seek?position_ms=${ms}`, { method: 'PUT' }); };

    SB.handleMusicCommand = async function (cmd) {
        const p = SB.Playback;
        if (cmd === 'playpause') { p.isPlaying = !p.isPlaying; SB.renderMusicPlayer(); await SB.spotifyFetch(p.isPlaying ? '/me/player/play' : '/me/player/pause', { method: 'PUT' }); }
        else if (cmd === 'next') { await SB.spotifyFetch('/me/player/next', { method: 'POST' }); setTimeout(SB.pollSpotify, 350); }
        else if (cmd === 'prev') { await SB.spotifyFetch('/me/player/previous', { method: 'POST' }); setTimeout(SB.pollSpotify, 350); }
        else if (cmd === 'shuffle') { p.shuffle = !p.shuffle; SB.renderMusicPlayer(); await SB.spotifyFetch(`/me/player/shuffle?state=${p.shuffle}`, { method: 'PUT' }); }
        else if (cmd === 'repeat') { const ms = ['off', 'context', 'track']; p.repeatMode = ms[(ms.indexOf(p.repeatMode) + 1) % 3]; SB.renderMusicPlayer(); await SB.spotifyFetch(`/me/player/repeat?state=${p.repeatMode}`, { method: 'PUT' }); }
        else if (cmd === 'like') { p.liked = !p.liked; SB.renderMusicPlayer(); if (p.trackId) await SB.spotifyFetch(`/me/tracks?ids=${p.trackId}`, { method: p.liked ? 'PUT' : 'DELETE' }); }
        else if (cmd === 'queue') {
            const qd = await SB.spotifyFetch('/me/player/queue');
            if (qd && Array.isArray(qd.queue)) p.queue = qd.queue.map(x => ({ name: x.name, artist: (x.artists || []).map(a => a.name).join(', '), uri: x.uri }));
            SB.openTrackModal('queue');
        }
    };

    let bTab = 'home';
    SB.initBrowserTabs = function () {
        document.querySelectorAll('.b-nav-btn').forEach(btn => btn.addEventListener('click', () => {
            document.querySelectorAll('.b-nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active'); bTab = btn.dataset.bview; SB.haptic(); SB.renderSpotifyBrowser();
        }));
    };

    SB.renderSpotifyBrowser = async function () {
        const box = document.getElementById('spotify-browser-content');
        if (!SB.State.spotify.accessToken) {
            box.innerHTML = `<div class="control-group" style="text-align:center;padding:24px;"><h3 style="margin-bottom:8px;">Connect Spotify</h3>
                <p style="font-size:12px;color:var(--color-secondary);margin-bottom:14px;">Enter your Spotify Developer Client ID (Redirect URI: <code>standby://spotify-callback</code>).</p>
                <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;"><input id="q-sp-cid" class="glass-input" style="min-width:220px;" placeholder="Spotify Client ID" value="${SB.escapeHtml(SB.State.spotify.clientId)}" />
                <button id="q-sp-btn" class="glass-pill-btn">Authorize Spotify</button></div></div>`;
            document.getElementById('q-sp-btn').addEventListener('click', () => { SB.State.spotify.clientId = document.getElementById('q-sp-cid').value.trim(); SB.saveState(); SB.startSpotifyPKCE(); });
            return;
        }
        box.innerHTML = `<p style="font-size:12px;color:var(--color-secondary);padding:14px;">Loading ${bTab}...</p>`;
        const bindPlay = (el) => {
            el.querySelectorAll('[data-puri]').forEach(x => x.addEventListener('click', async () => { SB.haptic(); await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris: [x.dataset.puri] }) }); setTimeout(SB.pollSpotify, 400); }));
            el.querySelectorAll('[data-pctx]').forEach(x => x.addEventListener('click', async () => { SB.haptic(); await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ context_uri: x.dataset.pctx }) }); setTimeout(SB.pollSpotify, 400); }));
        };
        if (bTab === 'home') {
            const [rec, pls] = await Promise.all([SB.spotifyFetch('/me/player/recently-played?limit=8'), SB.spotifyFetch('/me/playlists?limit=8')]);
            box.innerHTML = `<h4 style="font-size:12px;color:var(--accent-primary);">RECENTLY PLAYED</h4><div class="media-grid">${((rec && rec.items) || []).map(r => `<div class="media-card" data-puri="${SB.escapeHtml(r.track.uri)}"><img src="${(r.track.album.images[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(r.track.name)}</div><div class="media-card-sub">${SB.escapeHtml(r.track.artists.map(a => a.name).join(', '))}</div></div>`).join('')}</div>
                <h4 style="font-size:12px;color:var(--accent-primary);margin-top:16px;">PLAYLISTS</h4><div class="media-grid">${((pls && pls.items) || []).map(p => `<div class="media-card" data-pctx="${SB.escapeHtml(p.uri)}"><img src="${((p.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(p.name)}</div><div class="media-card-sub">${p.tracks ? p.tracks.total : 0} tracks</div></div>`).join('')}</div>`;
            bindPlay(box);
        } else if (bTab === 'search') {
            box.innerHTML = `<div style="display:flex;gap:8px;margin-bottom:12px;"><input id="sp-sq" class="glass-input" style="flex:1;" placeholder="Search tracks or albums..." /><button id="sp-sb" class="glass-pill-btn">Search</button></div><div id="sp-sr"></div>`;
            const go = async () => {
                const q = document.getElementById('sp-sq').value.trim(); if (!q) return;
                const d = await SB.spotifyFetch(`/search?q=${encodeURIComponent(q)}&type=track,album&limit=8`);
                const sr = document.getElementById('sp-sr');
                sr.innerHTML = ((d && d.tracks && d.tracks.items) || []).map(t => `<div class="track-list-row" data-puri="${SB.escapeHtml(t.uri)}"><div><div style="font-size:13px;font-weight:600;">${SB.escapeHtml(t.name)}</div><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml(t.artists.map(a => a.name).join(', '))}</div></div><span>▶</span></div>`).join('');
                bindPlay(sr);
            };
            document.getElementById('sp-sb').addEventListener('click', go);
        } else if (bTab === 'library') {
            const lk = await SB.spotifyFetch('/me/tracks?limit=15');
            box.innerHTML = ((lk && lk.items) || []).map(x => `<div class="track-list-row" data-puri="${SB.escapeHtml(x.track.uri)}"><div><div style="font-size:13px;font-weight:600;">${SB.escapeHtml(x.track.name)}</div><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml(x.track.artists.map(a => a.name).join(', '))}</div></div><span>${SB.formatTimeMs(x.track.duration_ms)}</span></div>`).join('');
            bindPlay(box);
        } else if (bTab === 'queue') {
            const qd = await SB.spotifyFetch('/me/player/queue');
            box.innerHTML = ((qd && qd.queue) || []).map((t, i) => `<div class="track-list-row" data-puri="${SB.escapeHtml(t.uri)}"><div><div style="font-size:13px;font-weight:600;">${i + 1}. ${SB.escapeHtml(t.name)}</div><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml(t.artists.map(a => a.name).join(', '))}</div></div></div>`).join('') || '<p style="font-size:12px;color:var(--color-secondary);">Queue empty.</p>';
            bindPlay(box);
        } else if (bTab === 'devices') {
            const dv = await SB.spotifyFetch('/me/player/devices');
            box.innerHTML = ((dv && dv.devices) || []).map(d => `<div class="track-list-row" data-dev="${SB.escapeHtml(d.id)}"><div><div style="font-size:13px;font-weight:600;">${SB.escapeHtml(d.name)} ${d.is_active ? '●' : ''}</div><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml(d.type)}</div></div><button class="glass-pill-btn" style="font-size:11px;">Transfer</button></div>`).join('') || '<p style="font-size:12px;color:var(--color-secondary);">Open Spotify on a device to see it here.</p>';
            box.querySelectorAll('[data-dev]').forEach(r => r.addEventListener('click', async () => { await SB.spotifyFetch('/me/player', { method: 'PUT', body: JSON.stringify({ device_ids: [r.dataset.dev], play: true }) }); setTimeout(SB.renderSpotifyBrowser, 500); }));
        }
    };
})(window.StandBy);
