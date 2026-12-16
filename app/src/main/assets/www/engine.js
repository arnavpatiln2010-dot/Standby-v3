window.StandBy = window.StandBy || {};

(function (SB) {
    'use strict';

    SB.SVG = {
        play: `<svg viewBox="0 0 24 24"><polygon points="7,5 20,12 7,19"/></svg>`,
        pause: `<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>`,
        prev: `<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="6" y2="18"/><polygon points="18,6 9,12 18,18" fill="currentColor" stroke="none"/></svg>`,
        next: `<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="18" y2="18"/><polygon points="6,6 15,12 6,18" fill="currentColor" stroke="none"/></svg>`,
        shuffle: `<svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
        repeat: `<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
        heart: `<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
        heartFill: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
        queue: `<svg viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="14" y2="12"/><line x1="4" y1="18" x2="11" y2="18"/><polygon points="17,13 22,16 17,19" fill="currentColor" stroke="none"/></svg>`,
        lyrics: `<svg viewBox="0 0 24 24"><path d="M4 6h16M4 11h11M4 16h14M17 14v5a2 2 0 1 1-1.5-1.9V13l4-1v5a2 2 0 1 1-1.5-1.9"/></svg>`,
        photo: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/></svg>`,
        photoOff: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`,
        eyeOff: `<svg viewBox="0 0 24 24"><path d="M17.9 17.9A10.9 10.9 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A10.5 10.5 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
        eye: `<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
        bgToggle: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" stroke-dasharray="3 2"/><circle cx="12" cy="12" r="3"/></svg>`,
        vol: `<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>`,
        layout: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
        back: `<svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>`,
        plus: `<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
    };

    SB.MUSIC_LAYOUTS = [ { id: 'CINEMATIC_IMMERSION', name: 'Cinematic Immersion' }, { id: 'MINIMAL_MONOLITH', name: 'Minimal Monolith' }, { id: 'FLOATING_GLASS', name: 'Floating Glass' }, { id: 'CINEMA_STAGE', name: 'Cinema Stage' }, { id: 'LIVING_ARTWORK', name: 'Living Artwork' }, { id: 'LIQUID_ATMOSPHERE', name: 'Liquid Atmosphere' }, { id: 'SPATIAL_FLOATING', name: 'Spatial Floating' }, { id: 'VINYL_EXPERIENCE', name: 'Vinyl Experience' }, { id: 'JAPANESE_EDITORIAL', name: 'Japanese Editorial' }, { id: 'PRECISION_HARDWARE', name: 'Precision Hardware Deck' }, { id: 'PRISM_VEIL', name: 'Prism Veil' }, { id: 'KINETIC_TAPE', name: 'Kinetic Tape' }, { id: 'AMBIENT_ZEN', name: 'Ambient Zen' }, { id: 'NEURAL_GLASS', name: 'Neural Glass' }, { id: 'QUANTUM_DISC', name: 'Quantum Disc' }, { id: 'ECLIPSE_HORIZON', name: 'Eclipse Horizon' } ];
    SB.CLOCK_LAYOUTS = [ { id: 'MINIMAL_FLOW', name: 'Minimal Flow' }, { id: 'DIGITAL_GRID', name: 'Digital Grid' }, { id: 'ORBITAL_CLOCK', name: 'Orbital Clock' }, { id: 'GLASS_CLOCK', name: 'Glass Clock' }, { id: 'TYPOGRAPHIC', name: 'Typographic' }, { id: 'ANALOG_MINIMAL', name: 'Analog Minimal' }, { id: 'LIQUID_PILL', name: 'Liquid Pill' }, { id: 'DUAL_INFO', name: 'Dual Info' }, { id: 'NEON_RING', name: 'Neon Ring' }, { id: 'FUTURISTIC_BARS', name: 'Futuristic Bars' }, { id: 'SUBTLE_BEAM', name: 'Subtle Beam' }, { id: 'CORNER_STYLE', name: 'Corner Style' }, { id: 'FLIP_CLOCK', name: 'Flip Clock' }, { id: 'NIXIE_GLOW', name: 'Nixie Tube Glow' }, { id: 'WORD_EDITORIAL', name: 'Editorial Vogue' }, { id: 'SOLAR_ARC', name: 'Solar Horizon Arc' }, { id: 'STACKED_BRUTALIST', name: 'Stacked Monument' }, { id: 'MATRIX_PULSE', name: 'Matrix Telemetry' }, { id: 'RADAR_SWEEP', name: 'Radar Sweep' }, { id: 'GLASS_MONOLITH', name: 'Glass Monolith' }, { id: 'HORIZON_SPLIT', name: 'Horizon Split' }, { id: 'CHRONO_LUXURY', name: 'Swiss Watch Dial' } ];
    SB.STOPWATCH_LAYOUTS = [ { id: 'CHRONOGRAPH_PRO', name: 'Chronograph Pro' }, { id: 'ORBITAL_TIMER', name: 'Orbital Timer' }, { id: 'DIGITAL_MONOLITH', name: 'Digital Monolith' }, { id: 'LIQUID_CHRONO', name: 'Liquid Chrono' }, { id: 'MECHANICAL_DECK', name: 'Mechanical Deck' }, { id: 'LINEAR_TIMELINE', name: 'Linear Timeline' }, { id: 'ECLIPSE_CHRONO', name: 'Eclipse Chrono' }, { id: 'SPLIT_PRECISION', name: 'Split Precision' }, { id: 'FLIP_CHRONO', name: 'Flip Chrono' }, { id: 'NIXIE_CHRONO', name: 'Nixie Tube Chrono' }, { id: 'RADAR_CHRONO', name: 'Radar Sweep Chrono' }, { id: 'NEON_TELEMETRY', name: 'F1 Telemetry' }, { id: 'MINIMAL_VAPOR', name: 'Minimal Vapor' }, { id: 'MATRIX_CHRONO', name: 'Matrix Terminal' }, { id: 'HORIZON_PULSE', name: 'Horizon Beam' }, { id: 'DUAL_RING', name: 'Dual Orbital Ring' }, { id: 'GLASS_CARDS', name: 'Glass Digit Cards' }, { id: 'STUDIO_TAPE', name: 'Studio Tape Counter' } ];
    SB.MATERIAL_STYLES = [ { id: 'LIQUID_GLASS', name: 'Liquid Glass', alpha: 0.36, blur: 24, border: 0.55, spec: 0.62, shadow: 0.72 }, { id: 'FROSTED_GLASS', name: 'Frosted Glass', alpha: 0.52, blur: 36, border: 0.45, spec: 0.30, shadow: 0.65 }, { id: 'MATTE_GLASS', name: 'Matte Glass', alpha: 0.65, blur: 18, border: 0.18, spec: 0.08, shadow: 0.80 }, { id: 'CRYSTAL', name: 'Crystal', alpha: 0.16, blur: 10, border: 0.88, spec: 0.95, shadow: 0.65 }, { id: 'SATIN', name: 'Satin', alpha: 0.70, blur: 18, border: 0.38, spec: 0.42, shadow: 0.75 }, { id: 'CERAMIC', name: 'Ceramic', alpha: 0.88, blur: 8, border: 0.35, spec: 0.50, shadow: 0.88 }, { id: 'OBSIDIAN', name: 'Obsidian', alpha: 0.94, blur: 8, border: 0.30, spec: 0.72, shadow: 0.92 }, { id: 'TITANIUM', name: 'Titanium', alpha: 0.82, blur: 10, border: 0.65, spec: 0.50, shadow: 0.82 }, { id: 'SOFT_ACRYLIC', name: 'Soft Acrylic', alpha: 0.48, blur: 30, border: 0.32, spec: 0.25, shadow: 0.62 }, { id: 'HOLOGRAPHIC', name: 'Holographic', alpha: 0.34, blur: 20, border: 0.85, spec: 0.94, shadow: 0.72 }, { id: 'WASHI_PAPER', name: 'Washi Paper', alpha: 0.86, blur: 6, border: 0.40, spec: 0.15, shadow: 0.82 }, { id: 'LINEN_PARCHMENT', name: 'Linen Parchment', alpha: 0.88, blur: 6, border: 0.42, spec: 0.18, shadow: 0.84 }, { id: 'CARBON_WEAVE', name: 'Carbon Weave', alpha: 0.90, blur: 6, border: 0.48, spec: 0.40, shadow: 0.88 }, { id: 'BRUSHED_BRASS', name: 'Brushed Brass', alpha: 0.85, blur: 8, border: 0.68, spec: 0.65, shadow: 0.85 }, { id: 'ROSE_COPPER', name: 'Rose Copper', alpha: 0.85, blur: 8, border: 0.62, spec: 0.60, shadow: 0.84 }, { id: 'MIDNIGHT_MARBLE', name: 'Midnight Marble', alpha: 0.92, blur: 8, border: 0.42, spec: 0.55, shadow: 0.90 }, { id: 'LIQUID_MERCURY', name: 'Liquid Mercury', alpha: 0.86, blur: 10, border: 0.80, spec: 0.92, shadow: 0.84 }, { id: 'AURORA_VELVET', name: 'Aurora Velvet', alpha: 0.78, blur: 20, border: 0.45, spec: 0.35, shadow: 0.82 }, { id: 'SMOKED_AMBER', name: 'Smoked Amber', alpha: 0.58, blur: 22, border: 0.56, spec: 0.58, shadow: 0.80 }, { id: 'ARCTIC_ICE', name: 'Arctic Ice', alpha: 0.44, blur: 28, border: 0.74, spec: 0.76, shadow: 0.70 }, { id: 'NEUMORPHIC_SLATE', name: 'Neumorphic Slate', alpha: 0.92, blur: 6, border: 0.16, spec: 0.22, shadow: 0.90 }, { id: 'CRT_SCANLINE', name: 'CRT Scanline', alpha: 0.84, blur: 12, border: 0.62, spec: 0.50, shadow: 0.88 }, { id: 'RAW_CONCRETE', name: 'Raw Concrete', alpha: 0.90, blur: 4, border: 0.36, spec: 0.12, shadow: 0.86 }, { id: 'LEATHER_GRAIN', name: 'Leather Grain', alpha: 0.92, blur: 4, border: 0.44, spec: 0.20, shadow: 0.90 }, { id: 'PRISMATIC_OPAL', name: 'Prismatic Opal', alpha: 0.76, blur: 18, border: 0.64, spec: 0.72, shadow: 0.78 }, { id: 'STARFIELD_NEBULA', name: 'Starfield Nebula', alpha: 0.90, blur: 12, border: 0.46, spec: 0.48, shadow: 0.92 }, { id: 'SMOKED_GLASS', name: 'Smoked Glass', alpha: 0.56, blur: 26, border: 0.26, spec: 0.28, shadow: 0.88 }, { id: 'IRIDESCENT_PEARL', name: 'Iridescent Pearl', alpha: 0.48, blur: 22, border: 0.65, spec: 0.72, shadow: 0.76 }, { id: 'DEEP_SAPPHIRE', name: 'Deep Sapphire', alpha: 0.76, blur: 18, border: 0.58, spec: 0.56, shadow: 0.86 }, { id: 'EMERALD_VELVET', name: 'Emerald Velvet', alpha: 0.78, blur: 18, border: 0.54, spec: 0.50, shadow: 0.86 }, { id: 'FROSTED_ROSE', name: 'Frosted Rose', alpha: 0.54, blur: 34, border: 0.52, spec: 0.36, shadow: 0.76 }, { id: 'BRUSHED_STEEL', name: 'Brushed Steel', alpha: 0.86, blur: 8, border: 0.68, spec: 0.62, shadow: 0.86 }, { id: 'MATTE_ONYX', name: 'Matte Onyx', alpha: 0.98, blur: 0, border: 0.12, spec: 0.05, shadow: 0.94 }, { id: 'PRISM_QUARTZ', name: 'Prism Quartz', alpha: 0.44, blur: 14, border: 0.68, spec: 0.76, shadow: 0.76 }, { id: 'DARK_WALNUT', name: 'Dark Walnut', alpha: 0.90, blur: 4, border: 0.40, spec: 0.24, shadow: 0.90 }, { id: 'VOID_GLASS', name: 'Void Glass', alpha: 0.26, blur: 12, border: 0.44, spec: 0.20, shadow: 0.72 } ];
    SB.BACKGROUND_STYLES = [ { id: 'ARTWORK_BLUR', name: 'Artwork Blur' }, { id: 'EXTRACTED_COLOR_BLUR', name: 'Extracted Colour Blur' }, { id: 'DREAMY_DIFFUSION', name: 'Dreamy Diffusion' }, { id: 'DARK_GLASS', name: 'Dark Glass' }, { id: 'LIVING_GRADIENT', name: 'Living Gradient' }, { id: 'TEXTURED_WASHI', name: 'Textured Washi Paper' }, { id: 'GRID_BLUEPRINT', name: 'Grid Blueprint' }, { id: 'CANVAS_PAINT', name: 'Canvas Paint' }, { id: 'CRUMPLED_KRAFT', name: 'Crumpled Kraft' }, { id: 'VELVET_NOISE', name: 'Velvet Noise' }, { id: 'NEON_GRID', name: 'Neon Grid' }, { id: 'FROSTED_GRAIN', name: 'Frosted Grain' }, { id: 'SILK_RIPPLE', name: 'Silk Ripple' }, { id: 'CARBON_MESH', name: 'Carbon Mesh' }, { id: 'OBSIDIAN_SLATE', name: 'Obsidian Slate' } ];
    SB.FONT_CHOICES = [ 'Inter', 'Manrope', 'Space Grotesk', 'Sora', 'Outfit', 'Plus Jakarta Sans', 'DM Sans', 'Urbanist', 'IBM Plex Mono', 'Space Mono', 'JetBrains Mono', 'Playfair Display' ];
    SB.COLOR_PRESETS = [ { name: 'Pure White', hex: '#FFFFFF' }, { name: 'Soft White', hex: '#E8E6ED' }, { name: 'Silver', hex: '#BFC2CC' }, { name: 'Platinum', hex: '#D9DCE5' }, { name: 'Lavender', hex: '#C7A7FF' }, { name: 'Ice Blue', hex: '#A8D8FF' }, { name: 'Electric Cyan', hex: '#75E6F7' }, { name: 'Rose', hex: '#F2B5D0' }, { name: 'Champagne', hex: '#E8D3A6' }, { name: 'Soft Gold', hex: '#D6B76C' }, { name: 'Mint', hex: '#A8E6CF' }, { name: 'Coral', hex: '#FF9D91' } ];

    SB.BUILTIN_SCENES = [
        { id: 'MUSIC_SCENE', name: 'Music Scene', desc: 'Immersive music player & dynamic artwork', musicLayout: 0, clockLayout: 3, swLayout: 0, materialId: 'LIQUID_GLASS', bgStyle: 'EXTRACTED_COLOR_BLUR', reducedMotion: false, reducedBrightness: false },
        { id: 'NIGHT_SCENE', name: 'Night Scene', desc: 'Dim AMOLED appearance & Flip Clock', musicLayout: 12, clockLayout: 12, swLayout: 8, materialId: 'OBSIDIAN', bgStyle: 'DARK_GLASS', reducedMotion: true, reducedBrightness: true },
        { id: 'FOCUS_SCENE', name: 'Focus Scene', desc: 'Precision clock & Washi Paper calm', musicLayout: 1, clockLayout: 7, swLayout: 0, materialId: 'WASHI_PAPER', bgStyle: 'TEXTURED_WASHI', reducedMotion: false, reducedBrightness: false },
        { id: 'MINIMAL_SCENE', name: 'Minimal Scene', desc: 'Clean ceramic typography & calm surfaces', musicLayout: 1, clockLayout: 4, swLayout: 2, materialId: 'CERAMIC', bgStyle: 'DARK_GLASS', reducedMotion: true, reducedBrightness: false }
    ];

    SB.DEFAULT_STATE = {
        navigation: { activePanel: 'left', leftSlide: 1, rightSlide: 1, panelWidthPct: 92, gesturesEnabled: true, cornerSensitivity: 'MEDIUM', showCornerIndicators: false, haptics: 'LIGHT', animSpeed: 0.4, layoutLocked: false, forceSinglePanelOnTablet: false },
        music: { layoutIndex: 0, backgroundStyle: 'EXTRACTED_COLOR_BLUR', bgBlur: 'MEDIUM', artworkExpanded: false, hideTemplate: false, hidePhoto: false, showLyrics: false, showVolume: false },
        material: { styleId: 'LIQUID_GLASS', alpha: 0.36, blur: 24, borderAlpha: 0.55, specular: 0.62, shadow: 0.72, accentColor: '#C7A7FF' },
        clock: { layoutIndex: 12, use24Hour: false, showSeconds: false, fontWeight: 600, digitSpacingEm: 0.02, opacity: 1.0, dateFormat: 'FULL' },
        fonts: { clock: 'Space Grotesk', title: 'Space Grotesk', artist: 'Inter', date: 'Inter', secondary: 'Inter', controls: 'Inter', colorClock: '#FFFFFF', colorTitle: '#FFFFFF', colorArtist: '#BFC2CC', colorDate: '#C7A7FF', colorSecondary: '#9EA3B2' },
        stopwatch: { layoutIndex: 8 },
        scenes: { activeSceneId: 'MUSIC_SCENE', autoTimeAtmosphere: true, customScenes: [{ id: 'CUSTOM_1', name: 'Emerald Flip Desk', musicLayout: 0, clockLayout: 12, swLayout: 8, materialId: 'EMERALD_VELVET', bgStyle: 'DARK_GLASS', accent: '#A8E6CF' }] },
        notifications: { enabled: true, privacyMode: 'ICON_ONLY', blockedPackages: [] },
        display: { brightness: -1, orientation: 'AUTO', aodMode: false, reducedBrightness: false, reducedMotion: false, performanceMode: false, chargingGlow: true, hideRightBg: false },
        spotify: { clientId: '', accessToken: '', refreshToken: '', tokenExpiry: 0, codeVerifier: '' }
    };

    SB.State = JSON.parse(JSON.stringify(SB.DEFAULT_STATE));
    SB.Playback = { connected: false, offlineMode: false, isPlaying: false, trackId: '', title: 'StandBy Spatial Audio', artist: 'Play Spotify (Online or Offline) · Hold Screen for Settings', album: 'Ambient Edition', artworkUrl: '', progressMs: 0, durationMs: 210000, shuffle: false, repeatMode: 'off', liked: false, deviceName: 'No Active Device', queue: [], dominantColors: ['#1b402d', '#141e30', '#231538'], lyricsTrackKey: '', syncedLyrics: [], plainLyrics: '' };

    SB.escapeHtml = (s) => (s === null || s === undefined) ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    SB.deepMerge = function (t, s) { for (const k of Object.keys(s)) { if (s[k] && typeof s[k] === 'object' && !Array.isArray(s[k])) { if (!t[k]) t[k] = {}; SB.deepMerge(t[k], s[k]); } else t[k] = s[k]; } return t; };
    
    // HOURS FIX FOR STOPWATCH
    SB.formatChronoMs = (ms) => {
        const cs = Math.floor(ms / 10) % 100, s = Math.floor(ms / 1000) % 60, m = Math.floor(ms / 60000) % 60, h = Math.floor(ms / 3600000);
        if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
    };

    // --- SPOTIFY OAUTH & OFFLINE ENGINE ---
    const REDIRECT_URI = 'standby://spotify-callback';
    const SCOPES = 'user-read-playback-state user-modify-playback-state user-read-currently-playing user-read-recently-played user-library-read user-library-modify playlist-read-private playlist-read-collaborative user-top-read user-follow-read';

    SB.startSpotifyPKCE = async function () {
        const cid = (SB.State.spotify.clientId || '').trim();
        if (!cid) { if (SB.openSettings) SB.openSettings('spotify'); return; }
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const verifier = Array.from(crypto.getRandomValues(new Uint8Array(64))).map(x => chars[x % chars.length]).join('');
        SB.State.spotify.codeVerifier = verifier; SB.saveState();
        let challenge = '';
        if (window.AndroidBridge && window.AndroidBridge.sha256Base64Url) challenge = window.AndroidBridge.sha256Base64Url(verifier);
        else if (window.crypto && window.crypto.subtle) { const dig = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)); challenge = btoa(String.fromCharCode(...new Uint8Array(dig))).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_'); }
        const url = `https://accounts.spotify.com/authorize?` + new URLSearchParams({ client_id: cid, response_type: 'code', redirect_uri: REDIRECT_URI, code_challenge_method: 'S256', code_challenge: challenge, scope: SCOPES });
        if (window.AndroidBridge && window.AndroidBridge.openExternalAuthUrl) window.AndroidBridge.openExternalAuthUrl(url); else window.location.href = url;
    };

    window.handleSpotifyAuthCode = async function (code) {
        try {
            const res = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: SB.State.spotify.clientId.trim(), grant_type: 'authorization_code', code, redirect_uri: REDIRECT_URI, code_verifier: SB.State.spotify.codeVerifier }) });
            const d = await res.json();
            if (d.access_token) { SB.State.spotify.accessToken = d.access_token; if (d.refresh_token) SB.State.spotify.refreshToken = d.refresh_token; SB.State.spotify.tokenExpiry = Date.now() + ((d.expires_in || 3600) * 1000); SB.saveState(); SB.Playback.connected = true; await SB.pollSpotify(); SB.renderSpotifyBrowser(); }
        } catch (e) {}
    };

    SB.spotifyFetch = async function (ep, opts = {}) {
        if (!navigator.onLine || !SB.State.spotify.accessToken) return null;
        try {
            if (Date.now() >= SB.State.spotify.tokenExpiry - 60000 && SB.State.spotify.refreshToken) {
                const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: SB.State.spotify.refreshToken, client_id: SB.State.spotify.clientId }) });
                const rd = await r.json();
                if (rd.access_token) { SB.State.spotify.accessToken = rd.access_token; SB.State.spotify.tokenExpiry = Date.now() + ((rd.expires_in || 3600) * 1000); SB.saveState(); }
            }
            const res = await fetch(`https://api.spotify.com/v1${ep}`, { ...opts, headers: { Authorization: `Bearer ${SB.State.spotify.accessToken}`, 'Content-Type': 'application/json', ...(opts.headers || {}) } });
            if (res.status === 204) return {};
            return res.ok ? res.json().catch(() => ({})) : null;
        } catch (e) { return null; }
    };

    SB.pollOfflineMedia = function () {
        if (!window.AndroidBridge || !window.AndroidBridge.getOfflineMediaStateJson) return false;
        try {
            const loc = JSON.parse(window.AndroidBridge.getOfflineMediaStateJson());
            if (!loc || !loc.available) return false;
            SB.Playback.offlineMode = true; SB.Playback.isPlaying = !!loc.isPlaying; SB.Playback.progressMs = loc.progressMs || 0; SB.Playback.durationMs = loc.durationMs || 200000;
            SB.Playback.deviceName = loc.packageName === 'com.spotify.music' ? 'Spotify (Offline)' : 'This Device';
            const key = `LOCAL::${loc.title}::${loc.artist}`;
            if (key !== SB.Playback.trackId) {
                SB.Playback.trackId = key; SB.Playback.title = loc.title || 'Playing Offline'; SB.Playback.artist = loc.artist || ''; SB.Playback.album = loc.album || '';
                SB.Playback.artworkUrl = loc.artworkDataUrl || ''; SB.extractColors(SB.Playback.artworkUrl);
                if (SB.renderMusicPlayer) SB.renderMusicPlayer();
            } else { if (SB.updateLiveProgressDOM) SB.updateLiveProgressDOM(); if (SB.renderMiniPlayer) SB.renderMiniPlayer(); }
            return true;
        } catch (e) { return false; }
    };

    SB.pollSpotify = async function () {
        if (navigator.onLine && SB.State.spotify.accessToken) {
            const d = await SB.spotifyFetch('/me/player');
            if (d && d.item) {
                SB.Playback.connected = true; SB.Playback.offlineMode = false; SB.Playback.isPlaying = !!d.is_playing;
                SB.Playback.progressMs = d.progress_ms || 0; SB.Playback.durationMs = d.item.duration_ms || 200000;
                SB.Playback.shuffle = !!d.shuffle_state; SB.Playback.repeatMode = d.repeat_state || 'off';
                SB.Playback.deviceName = (d.device && d.device.name) || 'Spotify Connect';
                const tid = d.item.id || '', art = ((d.item.album && d.item.album.images && d.item.album.images[0]) || {}).url || '';
                if (tid !== SB.Playback.trackId) {
                    SB.Playback.trackId = tid; SB.Playback.title = d.item.name || 'Track'; SB.Playback.artist = (d.item.artists || []).map(a => a.name).join(', ');
                    SB.Playback.album = (d.item.album && d.item.album.name) || ''; SB.Playback.artworkUrl = art; SB.extractColors(art);
                    if (SB.State.music.showLyrics && SB.fetchSyncedLyrics) SB.fetchSyncedLyrics(SB.Playback.title, SB.Playback.artist);
                    if (tid) { const lk = await SB.spotifyFetch(`/me/tracks/contains?ids=${tid}`); if (Array.isArray(lk)) SB.Playback.liked = !!lk[0]; }
                    if (SB.renderMusicPlayer) SB.renderMusicPlayer();
                } else { if (SB.updateLiveProgressDOM) SB.updateLiveProgressDOM(); if (SB.renderMiniPlayer) SB.renderMiniPlayer(); }
                return;
            }
        }
        SB.pollOfflineMedia();
    };

    SB.spotifySeek = async (ms) => {
        if (SB.Playback.offlineMode || !navigator.onLine || !SB.State.spotify.accessToken) { if (window.AndroidBridge && window.AndroidBridge.sendOfflineMediaCommand) window.AndroidBridge.sendOfflineMediaCommand('SEEK', ms); return; }
        const ok = await SB.spotifyFetch(`/me/player/seek?position_ms=${ms}`, { method: 'PUT' });
        if (!ok && window.AndroidBridge && window.AndroidBridge.sendOfflineMediaCommand) window.AndroidBridge.sendOfflineMediaCommand('SEEK', ms);
    };

    SB.handleMusicCommand = async function (cmd) {
        const p = SB.Playback, useOff = p.offlineMode || !navigator.onLine || !SB.State.spotify.accessToken;
        const sendLoc = (c) => window.AndroidBridge && window.AndroidBridge.sendOfflineMediaCommand && window.AndroidBridge.sendOfflineMediaCommand(c, 0);
        if (cmd === 'playpause') { p.isPlaying = !p.isPlaying; if (SB.renderMusicPlayer) SB.renderMusicPlayer(); if (useOff) sendLoc(p.isPlaying ? 'PLAY' : 'PAUSE'); else { const r = await SB.spotifyFetch(p.isPlaying ? '/me/player/play' : '/me/player/pause', { method: 'PUT' }); if (!r) sendLoc(p.isPlaying ? 'PLAY' : 'PAUSE'); } }
        else if (cmd === 'next') { if (useOff) { sendLoc('NEXT'); setTimeout(SB.pollOfflineMedia, 350); } else { const r = await SB.spotifyFetch('/me/player/next', { method: 'POST' }); if (!r) sendLoc('NEXT'); setTimeout(SB.pollSpotify, 350); } }
        else if (cmd === 'prev') { if (useOff) { sendLoc('PREV'); setTimeout(SB.pollOfflineMedia, 350); } else { const r = await SB.spotifyFetch('/me/player/previous', { method: 'POST' }); if (!r) sendLoc('PREV'); setTimeout(SB.pollSpotify, 350); } }
        else if (cmd === 'shuffle') { p.shuffle = !p.shuffle; if (SB.renderMusicPlayer) SB.renderMusicPlayer(); await SB.spotifyFetch(`/me/player/shuffle?state=${p.shuffle}`, { method: 'PUT' }); }
        else if (cmd === 'repeat') { const ms = ['off', 'context', 'track']; p.repeatMode = ms[(ms.indexOf(p.repeatMode) + 1) % 3]; if (SB.renderMusicPlayer) SB.renderMusicPlayer(); await SB.spotifyFetch(`/me/player/repeat?state=${p.repeatMode}`, { method: 'PUT' }); }
        else if (cmd === 'like') { p.liked = !p.liked; if (SB.renderMusicPlayer) SB.renderMusicPlayer(); if (p.trackId && !p.offlineMode) await SB.spotifyFetch(`/me/tracks?ids=${p.trackId}`, { method: p.liked ? 'PUT' : 'DELETE' }); }
        else if (cmd === 'queue') { const qd = await SB.spotifyFetch('/me/player/queue'); if (qd && Array.isArray(qd.queue)) p.queue = qd.queue.map(x => ({ name: x.name, artist: (x.artists || []).map(a => a.name).join(', '), uri: x.uri })); if (SB.openTrackModal) SB.openTrackModal('queue'); }
    };

    // --- FULL SPOTIFY APP CLONE UI (100% Android UI Copy) ---
    let bTab = 'home', libFilter = 'all', detailView = null;
    SB.initBrowserTabs = function () {
        document.querySelectorAll('.b-nav-btn').forEach(btn => btn.addEventListener('click', () => {
            document.querySelectorAll('.b-nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active'); bTab = btn.dataset.bview; detailView = null; SB.haptic(); SB.renderSpotifyBrowser();
        }));
    };
    function playlistCount(p) { return (p.items && p.items.total) || (p.tracks && p.tracks.total) || 0; }
    function formatDur(ms) { const s = Math.floor(ms/1000); return `${Math.floor(s/60)}:${s%60<10?'0':''}${s%60}`; }

    function bindDrillAndPlay(rootEl) {
        rootEl.querySelectorAll('[data-open-pl]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'playlist', id: el.dataset.openPl }; SB.haptic(); SB.renderSpotifyBrowser(); }));
        rootEl.querySelectorAll('[data-open-al]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'album', id: el.dataset.openAl }; SB.haptic(); SB.renderSpotifyBrowser(); }));
        rootEl.querySelectorAll('[data-open-ar]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'artist', id: el.dataset.openAr }; SB.haptic(); SB.renderSpotifyBrowser(); }));
        rootEl.querySelectorAll('[data-open-liked]').forEach(el => el.addEventListener('click', () => { detailView = { type: 'liked' }; SB.haptic(); SB.renderSpotifyBrowser(); }));
        rootEl.querySelectorAll('[data-puri]').forEach(el => el.addEventListener('click', async () => { SB.haptic(); const ctxUri = el.dataset.ctx, uri = el.dataset.puri; await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify(ctxUri ? { context_uri: ctxUri, offset: { uri } } : { uris: [uri] }) }); setTimeout(SB.pollSpotify, 450); }));
        rootEl.querySelectorAll('[data-quri]').forEach(btn => btn.addEventListener('click', async (e) => { e.stopPropagation(); SB.haptic(); await SB.spotifyFetch(`/me/player/queue?uri=${encodeURIComponent(btn.dataset.quri)}`, { method: 'POST' }); btn.innerHTML = '✓'; }));
        rootEl.querySelectorAll('[data-like-tid]').forEach(btn => btn.addEventListener('click', async (e) => { e.stopPropagation(); SB.haptic(); await SB.spotifyFetch(`/me/tracks?ids=${btn.dataset.likeTid}`, { method: 'PUT' }); btn.classList.add('active-state'); btn.innerHTML = SB.SVG.heartFill; }));
    }

    async function renderDetailView(box) {
        box.innerHTML = `<p style="font-size:12px;color:var(--color-secondary);padding:16px;">Loading songs...</p>`;
        let heroImg = 'standby_logo.png', title = '', subtitle = '', contextUri = '', tracks = [];
        if (detailView.type === 'playlist') {
            const [pl, iNew, iOld] = await Promise.all([SB.spotifyFetch(`/playlists/${detailView.id}`), SB.spotifyFetch(`/playlists/${detailView.id}/items?limit=50`), SB.spotifyFetch(`/playlists/${detailView.id}/tracks?limit=50`)]);
            if (!pl) { detailView = null; SB.renderSpotifyBrowser(); return; }
            heroImg = ((pl.images || [])[0] || {}).url || heroImg; title = pl.name || 'Playlist'; contextUri = pl.uri || '';
            const raw = (iNew && iNew.items && iNew.items.length) ? iNew.items : (iOld && iOld.items && iOld.items.length) ? iOld.items : (pl.items && pl.items.items) || (pl.tracks && pl.tracks.items) || [];
            tracks = raw.map(r => (r && (r.item || r.track || r))).filter(t => t && t.uri && t.name);
            subtitle = `${(pl.owner && pl.owner.display_name) || 'Playlist'} • ${tracks.length || playlistCount(pl)} songs`;
        } else if (detailView.type === 'album') {
            const al = await SB.spotifyFetch(`/albums/${detailView.id}`);
            if (!al) { detailView = null; SB.renderSpotifyBrowser(); return; }
            heroImg = ((al.images || [])[0] || {}).url || heroImg; title = al.name; subtitle = `${(al.artists || []).map(a => a.name).join(', ')} • ${al.release_date ? al.release_date.slice(0,4) : ''}`;
            contextUri = al.uri || ''; tracks = ((al.tracks && al.tracks.items) || []).map(t => ({ ...t, album: { images: al.images } }));
        } else if (detailView.type === 'artist') {
            const [ar, top, albs, rel] = await Promise.all([SB.spotifyFetch(`/artists/${detailView.id}`), SB.spotifyFetch(`/artists/${detailView.id}/top-tracks`), SB.spotifyFetch(`/artists/${detailView.id}/albums?limit=6`), SB.spotifyFetch(`/artists/${detailView.id}/related-artists?limit=6`)]);
            if (!ar) { detailView = null; SB.renderSpotifyBrowser(); return; }
            heroImg = ((ar.images || [])[0] || {}).url || heroImg; title = ar.name; subtitle = `${ar.followers && ar.followers.total ? ar.followers.total.toLocaleString() + ' followers' : 'Artist'}`;
            tracks = (top && top.tracks) || [];
            const rAlbs = (albs && albs.items) || [], rArts = (rel && rel.artists) || [];
            box.innerHTML = `<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;"><button class="lux-icon-btn" id="detail-back-btn" style="width:32px;height:32px;">${SB.SVG.back}</button><div style="font-size:11px;letter-spacing:0.1em;color:var(--accent-primary);text-transform:uppercase;">Artist</div></div>
                <div class="detail-hero artist-hero"><img src="${heroImg}" alt=""/><h3 style="font-size:32px;margin:8px 0;font-family:var(--font-title);letter-spacing:-0.03em;">${SB.escapeHtml(title)}</h3><div style="font-size:13px;color:var(--color-secondary);">${SB.escapeHtml(subtitle)}</div></div>
                <div class="detail-actions"><button class="lux-btn lux-btn-accent" id="detail-play-all">${SB.SVG.play} Play</button><button class="lux-btn" id="detail-shuffle-all">${SB.SVG.shuffle} Shuffle</button></div>
                <h4 style="font-size:15px;margin:18px 0 8px;">Popular</h4><div id="detail-tracks-box">${tracks.map((t,i) => `<div class="track-list-row" data-puri="${SB.escapeHtml(t.uri)}"><span style="width:20px;font-size:13px;color:var(--color-secondary);text-align:center;">${i + 1}</span><img class="track-thumb" src="${((t.album && t.album.images && t.album.images[0]) || {}).url || heroImg}" alt=""/><div style="flex:1;min-width:0;"><div style="font-size:14px;color:#FFF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(t.name)}</div><div style="font-size:12px;color:var(--color-secondary);">${(t.explicit?'<span style="border:1px solid rgba(255,255,255,0.4);border-radius:2px;font-size:8px;padding:0 2px;margin-right:4px;">E</span>':'')}${formatDur(t.duration_ms)}</div></div><button class="lux-icon-btn" style="width:30px;height:30px;" data-like-tid="${SB.escapeHtml(t.id || '')}">${SB.SVG.heart}</button><button class="lux-icon-btn" style="width:30px;height:30px;" data-quri="${SB.escapeHtml(t.uri)}">${SB.SVG.plus}</button></div>`).join('')}</div>
                <h4 style="font-size:15px;margin:24px 0 10px;">Popular Releases</h4><div class="sp-shelf">${rAlbs.map(x => `<div class="media-card" data-open-al="${SB.escapeHtml(x.id)}"><img src="${((x.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(x.name)}</div><div class="media-card-sub">${x.release_date?x.release_date.slice(0,4):''} • ${x.album_type}</div></div>`).join('')}</div>
                <h4 style="font-size:15px;margin:24px 0 10px;">Fans Also Like</h4><div class="sp-shelf">${rArts.map(a => `<div class="media-card artist-card" data-open-ar="${SB.escapeHtml(a.id)}"><img src="${((a.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(a.name)}</div><div class="media-card-sub">Artist</div></div>`).join('')}</div>`;
            document.getElementById('detail-back-btn').addEventListener('click', () => { detailView = null; SB.haptic(); SB.renderSpotifyBrowser(); });
            const playCol = async (shuf) => { SB.haptic(); await SB.spotifyFetch(`/me/player/shuffle?state=${shuf}`, { method: 'PUT' }); await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris: tracks.slice(0, 40).map(t => t.uri) }) }); setTimeout(SB.pollSpotify, 450); };
            document.getElementById('detail-play-all').addEventListener('click', () => playCol(false));
            document.getElementById('detail-shuffle-all').addEventListener('click', () => playCol(true));
            bindDrillAndPlay(box);
            return;
        } else if (detailView.type === 'liked') {
            const lk = await SB.spotifyFetch('/me/tracks?limit=50'); title = 'Liked Songs';
            tracks = ((lk && lk.items) || []).map(x => x.track || x.item).filter(Boolean); subtitle = `${(lk && lk.total) || tracks.length} songs`;
        }
        const renderRows = (list) => list.length ? list.map((t, i) => `<div class="track-list-row" data-puri="${SB.escapeHtml(t.uri)}" data-ctx="${SB.escapeHtml(contextUri)}"><span style="width:20px;font-size:13px;color:var(--color-secondary);text-align:center;">${i + 1}</span><div style="flex:1;min-width:0;"><div style="font-size:14px;color:#FFF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(t.name)}</div><div style="font-size:12px;color:var(--color-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${(t.explicit?'<span style="border:1px solid rgba(255,255,255,0.4);border-radius:2px;font-size:8px;padding:0 2px;margin-right:4px;">E</span>':'')}${SB.escapeHtml((t.artists || []).map(a => a.name).join(', '))}</div></div><span style="font-size:12px;color:var(--color-secondary);">${formatDur(t.duration_ms)}</span><button class="lux-icon-btn" style="width:30px;height:30px;" data-like-tid="${SB.escapeHtml(t.id || '')}">${SB.SVG.heart}</button><button class="lux-icon-btn" style="width:30px;height:30px;" data-quri="${SB.escapeHtml(t.uri)}">${SB.SVG.plus}</button></div>`).join('') : `<p style="font-size:13px;color:var(--color-secondary);padding:12px;">No songs found.</p>`;
        box.innerHTML = `<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;"><button class="lux-icon-btn" id="detail-back-btn" style="width:32px;height:32px;">${SB.SVG.back}</button><input id="in-pl-filter" class="glass-input" style="flex:1;max-width:210px;padding:7px 14px;" placeholder="Find in ${detailView.type}..."/></div>
            <div class="detail-hero"><img src="${heroImg}" alt=""/><h3 style="font-size:24px;margin:8px 0;font-family:var(--font-title);letter-spacing:-0.02em;">${SB.escapeHtml(title)}</h3><div style="font-size:13px;color:var(--color-secondary);">${SB.escapeHtml(subtitle)}</div></div>
            <div class="detail-actions"><button class="lux-btn lux-btn-accent" id="detail-play-all">${SB.SVG.play} Play</button><button class="lux-btn" id="detail-shuffle-all">${SB.SVG.shuffle} Shuffle</button></div>
            <div id="detail-tracks-box">${renderRows(tracks)}</div>`;
        document.getElementById('detail-back-btn').addEventListener('click', () => { detailView = null; SB.haptic(); SB.renderSpotifyBrowser(); });
        const playCol = async (shuf) => { SB.haptic(); await SB.spotifyFetch(`/me/player/shuffle?state=${shuf}`, { method: 'PUT' }); await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify(contextUri ? { context_uri: contextUri } : { uris: tracks.slice(0, 40).map(t => t.uri) }) }); setTimeout(SB.pollSpotify, 450); };
        document.getElementById('detail-play-all').addEventListener('click', () => playCol(false));
        document.getElementById('detail-shuffle-all').addEventListener('click', () => playCol(true));
        document.getElementById('in-pl-filter').addEventListener('input', (e) => { const q = e.target.value.toLowerCase(); const tb = document.getElementById('detail-tracks-box'); tb.innerHTML = renderRows(tracks.filter(t => (t.name || '').toLowerCase().includes(q) || (t.artists || []).some(a => a.name.toLowerCase().includes(q)))); bindDrillAndPlay(tb); });
        bindDrillAndPlay(box);
    }

    SB.renderSpotifyBrowser = async function () {
        const box = document.getElementById('spotify-browser-content'); if (!box) return;
        SB.renderMiniPlayer();
        if (!navigator.onLine) {
            box.innerHTML = `<div class="control-group" style="text-align:center;padding:26px;"><h3 style="margin-bottom:8px;">Offline Mode</h3><p style="font-size:13px;color:var(--color-secondary);line-height:1.6;">Play downloaded songs in Spotify — StandBy automatically syncs your layout, title, progress & controls.</p></div>`; return;
        }
        if (!SB.State.spotify.accessToken) {
            box.innerHTML = `<div class="control-group" style="text-align:center;padding:24px;"><h3 style="margin-bottom:8px;">Connect Spotify</h3><p style="font-size:13px;color:var(--color-secondary);margin-bottom:14px;">Enter your Spotify Client ID (Redirect URI: <code>standby://spotify-callback</code>).</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;"><input id="q-sp-cid" class="glass-input" style="min-width:210px;" placeholder="Client ID" value="${SB.escapeHtml(SB.State.spotify.clientId)}"/><button id="q-sp-btn" class="lux-btn lux-btn-accent">Authorize</button></div></div>`;
            document.getElementById('q-sp-btn').addEventListener('click', () => { SB.State.spotify.clientId = document.getElementById('q-sp-cid').value.trim(); SB.saveState(); SB.startSpotifyPKCE(); }); return;
        }
        if (detailView) { await renderDetailView(box); return; }
        box.innerHTML = `<div style="padding:16px;display:flex;justify-content:center;"><div class="spinning" style="width:24px;height:24px;border:3px solid var(--accent-primary);border-top-color:transparent;border-radius:50%;"></div></div>`;

        if (bTab === 'home') {
            const hr = new Date().getHours(), g = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
            const [topArts, rec, feat, newRel] = await Promise.all([SB.spotifyFetch('/me/top/artists?limit=6'), SB.spotifyFetch('/me/player/recently-played?limit=10'), SB.spotifyFetch('/browse/featured-playlists?limit=10'), SB.spotifyFetch('/browse/new-releases?limit=10')]);
            const topMixes = ((topArts && topArts.items) || []).map(a => `<div class="media-card-small" data-open-ar="${SB.escapeHtml(a.id)}"><img src="${((a.images || [])[0] || {}).url || ''}"/><div class="title">${SB.escapeHtml(a.name)}</div></div>`).join('');
            box.innerHTML = `
                <h3 style="font-size:20px;font-family:var(--font-title);margin-bottom:14px;letter-spacing:-0.02em;">${g}</h3>
                <div class="media-grid-small">${topMixes}</div>
                <h4 style="font-size:15px;margin:18px 0 10px;font-weight:700;">Recently played</h4><div class="sp-shelf">${((rec && rec.items) || []).map(r => `<div class="media-card" data-puri="${SB.escapeHtml(r.track.uri)}"><img src="${((r.track.album && r.track.album.images && r.track.album.images[0]) || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(r.track.name)}</div><div class="media-card-sub">${SB.escapeHtml(r.track.artists.map(a => a.name).join(', '))}</div></div>`).join('')}</div>
                <h4 style="font-size:15px;margin:18px 0 10px;font-weight:700;">Made for you</h4><div class="sp-shelf">${((feat && feat.playlists && feat.playlists.items) || []).filter(Boolean).map(p => `<div class="media-card" data-open-pl="${SB.escapeHtml(p.id)}"><img src="${((p.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(p.name)}</div><div class="media-card-sub">Playlist</div></div>`).join('')}</div>
                <h4 style="font-size:15px;margin:18px 0 10px;font-weight:700;">New releases</h4><div class="sp-shelf">${((newRel && newRel.albums && newRel.albums.items) || []).map(x => `<div class="media-card" data-open-al="${SB.escapeHtml(x.id)}"><img src="${((x.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(x.name)}</div><div class="media-card-sub">Album</div></div>`).join('')}</div>`;
            bindDrillAndPlay(box);
        } else if (bTab === 'search') {
            const cats = await SB.spotifyFetch('/browse/categories?limit=20');
            const colors = ['#E13300','#7358FF','#1E3264','#E8115B','#8C1932','#BA5D07','#148A08','#E1118C','#D84000','#777777'];
            const catGrid = ((cats && cats.categories && cats.categories.items) || []).map((c, i) => `<div class="cat-card" style="background:${colors[i%colors.length]};"><span style="color:#FFF;">${SB.escapeHtml(c.name)}</span><img src="${(c.icons[0] || {}).url || ''}"/></div>`).join('');
            box.innerHTML = `<div style="display:flex;gap:8px;margin-bottom:16px;"><input id="sp-sq" class="glass-input" style="flex:1;background:rgba(255,255,255,0.12);" placeholder="What do you want to listen to?"/><button id="sp-sb" class="lux-btn lux-btn-accent">Search</button></div><div id="sp-sr"><h4 style="font-size:15px;margin:0 0 10px;font-weight:700;">Browse all</h4><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">${catGrid}</div></div>`;
            const go = async () => {
                const q = document.getElementById('sp-sq').value.trim(); if (!q) return;
                const d = await SB.spotifyFetch(`/search?q=${encodeURIComponent(q)}&type=track,album,artist,playlist&limit=8`);
                const sr = document.getElementById('sp-sr');
                sr.innerHTML = `<h4 style="font-size:15px;margin:0 0 12px;font-weight:700;">Songs</h4>${((d && d.tracks && d.tracks.items) || []).map((t,i) => `<div class="track-list-row" data-puri="${SB.escapeHtml(t.uri)}"><img class="track-thumb" src="${((t.album.images || [])[0] || {}).url || ''}"/><div style="flex:1;min-width:0;"><div style="font-size:14px;color:#FFF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(t.name)}</div><div style="font-size:12px;color:var(--color-secondary);">${(t.explicit?'<span style="border:1px solid rgba(255,255,255,0.4);border-radius:2px;font-size:8px;padding:0 2px;margin-right:4px;">E</span>':'')}${SB.escapeHtml(t.artists.map(a => a.name).join(', '))}</div></div><button class="lux-icon-btn" style="width:30px;height:30px;" data-quri="${SB.escapeHtml(t.uri)}">${SB.SVG.plus}</button></div>`).join('')}
                    <h4 style="font-size:15px;margin:24px 0 12px;font-weight:700;">Playlists & Albums</h4><div class="sp-shelf">${((d && d.playlists && d.playlists.items) || []).filter(Boolean).map(p => `<div class="media-card" data-open-pl="${SB.escapeHtml(p.id)}"><img src="${((p.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(p.name)}</div><div class="media-card-sub">Playlist</div></div>`).join('')}${((d && d.albums && d.albums.items) || []).map(a => `<div class="media-card" data-open-al="${SB.escapeHtml(a.id)}"><img src="${((a.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(a.name)}</div><div class="media-card-sub">Album</div></div>`).join('')}</div>
                    <h4 style="font-size:15px;margin:24px 0 12px;font-weight:700;">Artists</h4><div class="sp-shelf">${((d && d.artists && d.artists.items) || []).map(a => `<div class="media-card artist-card" data-open-ar="${SB.escapeHtml(a.id)}"><img src="${((a.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(a.name)}</div><div class="media-card-sub">Artist</div></div>`).join('')}</div>`;
                bindDrillAndPlay(sr);
            };
            document.getElementById('sp-sb').addEventListener('click', go); document.getElementById('sp-sq').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
        } else if (bTab === 'library') {
            const [pls, albs, arts] = await Promise.all([SB.spotifyFetch('/me/playlists?limit=30'), SB.spotifyFetch('/me/albums?limit=20'), SB.spotifyFetch('/me/following?type=artist&limit=20')]);
            const fArts = (arts && arts.artists && arts.artists.items) || [];
            box.innerHTML = `<div class="sp-filter-row"><button class="sp-chip ${libFilter === 'all' ? 'active' : ''}" data-lf="all">All</button><button class="sp-chip ${libFilter === 'playlists' ? 'active' : ''}" data-lf="playlists">Playlists</button><button class="sp-chip ${libFilter === 'albums' ? 'active' : ''}" data-lf="albums">Albums</button><button class="sp-chip ${libFilter === 'artists' ? 'active' : ''}" data-lf="artists">Artists</button></div><div class="media-grid">${(libFilter === 'all' || libFilter === 'playlists') ? `<div class="media-card" data-open-liked="1" style="background:linear-gradient(135deg,rgba(199,167,255,0.28),rgba(117,230,247,0.16));"><div style="width:100%;aspect-ratio:1/1;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:34px;margin-bottom:8px;color:#FFF;">♥</div><div class="media-card-title">Liked Songs</div><div class="media-card-sub">Playlist</div></div>` : ''}${(libFilter === 'all' || libFilter === 'playlists') ? ((pls && pls.items) || []).map(p => `<div class="media-card" data-open-pl="${SB.escapeHtml(p.id)}"><img src="${((p.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(p.name)}</div><div class="media-card-sub">Playlist</div></div>`).join('') : ''}${(libFilter === 'all' || libFilter === 'albums') ? ((albs && albs.items) || []).map(x => `<div class="media-card" data-open-al="${SB.escapeHtml(x.album.id)}"><img src="${((x.album.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(x.album.name)}</div><div class="media-card-sub">Album</div></div>`).join('') : ''}${(libFilter === 'all' || libFilter === 'artists') ? fArts.map(a => `<div class="media-card artist-card" data-open-ar="${SB.escapeHtml(a.id)}"><img src="${((a.images || [])[0] || {}).url || ''}"/><div class="media-card-title">${SB.escapeHtml(a.name)}</div><div class="media-card-sub">Artist</div></div>`).join('') : ''}</div>`;
            box.querySelectorAll('[data-lf]').forEach(c => c.addEventListener('click', () => { libFilter = c.dataset.lf; SB.renderSpotifyBrowser(); }));
            bindDrillAndPlay(box);
        } else if (bTab === 'queue') {
            const qd = await SB.spotifyFetch('/me/player/queue');
            box.innerHTML = ((qd && qd.queue) || []).map((t, i) => `<div class="track-list-row" data-puri="${SB.escapeHtml(t.uri)}"><span style="width:20px;font-size:13px;color:var(--color-secondary);text-align:center;">${i + 1}</span><div style="flex:1;"><div style="font-size:14px;color:#FFF;font-weight:600;">${SB.escapeHtml(t.name)}</div><div style="font-size:12px;color:var(--color-secondary);">${SB.escapeHtml(t.artists.map(a => a.name).join(', '))}</div></div></div>`).join('') || '<p style="font-size:13px;color:var(--color-secondary);padding:14px;">Queue empty.</p>';
            bindDrillAndPlay(box);
        } else if (bTab === 'devices') {
            const dv = await SB.spotifyFetch('/me/player/devices');
            box.innerHTML = ((dv && dv.devices) || []).map(d => `<div class="track-list-row" data-dev="${SB.escapeHtml(d.id)}"><div style="flex:1;"><div style="font-size:14px;color:#FFF;font-weight:600;">${SB.escapeHtml(d.name)} ${d.is_active ? '● ACTIVE' : ''}</div><div style="font-size:12px;color:var(--color-secondary);">${SB.escapeHtml(d.type)}</div></div><button class="lux-btn">Transfer</button></div>`).join('') || '<p style="font-size:13px;color:var(--color-secondary);padding:14px;">Open Spotify on a device to control it.</p>';
            box.querySelectorAll('[data-dev]').forEach(r => r.addEventListener('click', async () => { await SB.spotifyFetch('/me/player', { method: 'PUT', body: JSON.stringify({ device_ids: [r.dataset.dev], play: true }) }); setTimeout(SB.renderSpotifyBrowser, 500); }));
        }
    };
})(window.StandBy);
