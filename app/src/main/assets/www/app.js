(function (SB) {
    'use strict';

    SB.SVG = {
        play: '<svg viewBox="0 0 24 24"><polygon points="7,5 20,12 7,19"/></svg>',
        pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>',
        prev: '<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="6" y2="18"/><polygon points="18,6 9,12 18,18" fill="currentColor" stroke="none"/></svg>',
        next: '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="18" y2="18"/><polygon points="6,6 15,12 6,18" fill="currentColor" stroke="none"/></svg>',
        shuffle: '<svg viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
        repeat: '<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
        heart: '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
        heartFill: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
        queue: '<svg viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="14" y2="12"/><line x1="4" y1="18" x2="11" y2="18"/><polygon points="17,13 22,16 17,19" fill="currentColor" stroke="none"/></svg>',
        lyrics: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 11h11M4 16h14M17 14v5a2 2 0 1 1-1.5-1.9V13l4-1v5a2 2 0 1 1-1.5-1.9"/></svg>',
        photo: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/></svg>',
        photoOff: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
        eyeOff: '<svg viewBox="0 0 24 24"><path d="M17.9 17.9A10.9 10.9 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A10.5 10.5 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
        eye: '<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
        bgToggle: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4" stroke-dasharray="3 2"/><circle cx="12" cy="12" r="3"/></svg>',
        vol: '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',
        layout: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
        back: '<svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>',
        plus: '<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
        settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        scenes: '<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.4L22 12l-7.6 2.6L12 22l-2.4-7.4L2 12l7.6-2.6z"/></svg>',
        display: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
        clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
        alerts: '<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
        music: '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
        timers: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/></svg>',
        materials: '<svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>'
    };

    SB.MUSIC_LAYOUTS = [
        { id: 'CINEMATIC_IMMERSION', name: 'Cinematic Immersion' }, { id: 'MINIMAL_MONOLITH', name: 'Minimal Monolith' },
        { id: 'FLOATING_GLASS', name: 'Floating Glass' }, { id: 'CINEMA_STAGE', name: 'Cinema Stage' },
        { id: 'LIVING_ARTWORK', name: 'Living Artwork' }, { id: 'LIQUID_ATMOSPHERE', name: 'Liquid Atmosphere' },
        { id: 'SPATIAL_FLOATING', name: 'Spatial Floating' }, { id: 'VINYL_EXPERIENCE', name: 'Vinyl Experience' },
        { id: 'JAPANESE_EDITORIAL', name: 'Japanese Editorial' }, { id: 'PRECISION_HARDWARE', name: 'Precision Hardware Deck' },
        { id: 'PRISM_VEIL', name: 'Prism Veil' }, { id: 'KINETIC_TAPE', name: 'Kinetic Tape' },
        { id: 'AMBIENT_ZEN', name: 'Ambient Zen' }, { id: 'NEURAL_GLASS', name: 'Neural Glass' },
        { id: 'QUANTUM_DISC', name: 'Quantum Disc' }, { id: 'ECLIPSE_HORIZON', name: 'Eclipse Horizon' }
    ];
    SB.CLOCK_LAYOUTS = [
        { id: 'MINIMAL_FLOW', name: 'Minimal Flow' }, { id: 'DIGITAL_GRID', name: 'Digital Grid' },
        { id: 'ORBITAL_CLOCK', name: 'Orbital Clock' }, { id: 'GLASS_CLOCK', name: 'Glass Clock' },
        { id: 'TYPOGRAPHIC', name: 'Typographic' }, { id: 'ANALOG_MINIMAL', name: 'Analog Minimal' },
        { id: 'LIQUID_PILL', name: 'Liquid Pill' }, { id: 'DUAL_INFO', name: 'Dual Info' },
        { id: 'NEON_RING', name: 'Neon Ring' }, { id: 'FUTURISTIC_BARS', name: 'Futuristic Bars' },
        { id: 'SUBTLE_BEAM', name: 'Subtle Beam' }, { id: 'CORNER_STYLE', name: 'Corner Style' },
        { id: 'FLIP_CLOCK', name: 'Flip Clock' }, { id: 'NIXIE_GLOW', name: 'Nixie Tube Glow' },
        { id: 'WORD_EDITORIAL', name: 'Editorial Vogue' }, { id: 'SOLAR_ARC', name: 'Solar Horizon Arc' },
        { id: 'STACKED_BRUTALIST', name: 'Stacked Monument' }, { id: 'MATRIX_PULSE', name: 'Matrix Telemetry' },
        { id: 'RADAR_SWEEP', name: 'Radar Sweep' }, { id: 'GLASS_MONOLITH', name: 'Glass Monolith' },
        { id: 'HORIZON_SPLIT', name: 'Horizon Split' }, { id: 'CHRONO_LUXURY', name: 'Swiss Watch Dial' }
    ];
    SB.STOPWATCH_LAYOUTS = [
        { id: 'CHRONOGRAPH_PRO', name: 'Chronograph Pro' }, { id: 'ORBITAL_TIMER', name: 'Orbital Timer' },
        { id: 'DIGITAL_MONOLITH', name: 'Digital Monolith' }, { id: 'LIQUID_CHRONO', name: 'Liquid Chrono' },
        { id: 'MECHANICAL_DECK', name: 'Mechanical Deck' }, { id: 'LINEAR_TIMELINE', name: 'Linear Timeline' },
        { id: 'ECLIPSE_CHRONO', name: 'Eclipse Chrono' }, { id: 'SPLIT_PRECISION', name: 'Split Precision' },
        { id: 'FLIP_CHRONO', name: 'Flip Chrono' }, { id: 'NIXIE_CHRONO', name: 'Nixie Tube Chrono' },
        { id: 'RADAR_CHRONO', name: 'Radar Sweep Chrono' }, { id: 'NEON_TELEMETRY', name: 'F1 Telemetry' },
        { id: 'MINIMAL_VAPOR', name: 'Minimal Vapor' }, { id: 'MATRIX_CHRONO', name: 'Matrix Terminal' },
        { id: 'HORIZON_PULSE', name: 'Horizon Beam' }, { id: 'DUAL_RING', name: 'Dual Orbital Ring' },
        { id: 'GLASS_CARDS', name: 'Glass Digit Cards' }, { id: 'STUDIO_TAPE', name: 'Studio Tape Counter' }
    ];
    SB.MATERIAL_STYLES = [
        { id: 'LIQUID_GLASS', name: 'Liquid Glass', alpha: 0.36, blur: 24, border: 0.55, spec: 0.62, shadow: 0.72 },
        { id: 'FROSTED_GLASS', name: 'Frosted Glass', alpha: 0.52, blur: 36, border: 0.45, spec: 0.30, shadow: 0.65 },
        { id: 'MATTE_GLASS', name: 'Matte Glass', alpha: 0.65, blur: 18, border: 0.18, spec: 0.08, shadow: 0.80 },
        { id: 'CRYSTAL', name: 'Crystal', alpha: 0.16, blur: 10, border: 0.88, spec: 0.95, shadow: 0.65 },
        { id: 'SATIN', name: 'Satin', alpha: 0.70, blur: 18, border: 0.38, spec: 0.42, shadow: 0.75 },
        { id: 'CERAMIC', name: 'Ceramic', alpha: 0.88, blur: 8, border: 0.35, spec: 0.50, shadow: 0.88 },
        { id: 'OBSIDIAN', name: 'Obsidian', alpha: 0.94, blur: 8, border: 0.30, spec: 0.72, shadow: 0.92 },
        { id: 'TITANIUM', name: 'Titanium', alpha: 0.82, blur: 10, border: 0.65, spec: 0.50, shadow: 0.82 },
        { id: 'SOFT_ACRYLIC', name: 'Soft Acrylic', alpha: 0.48, blur: 30, border: 0.32, spec: 0.25, shadow: 0.62 },
        { id: 'HOLOGRAPHIC', name: 'Holographic', alpha: 0.34, blur: 20, border: 0.85, spec: 0.94, shadow: 0.72 },
        { id: 'WASHI_PAPER', name: 'Washi Paper', alpha: 0.86, blur: 6, border: 0.40, spec: 0.15, shadow: 0.82 },
        { id: 'LINEN_PARCHMENT', name: 'Linen Parchment', alpha: 0.88, blur: 6, border: 0.42, spec: 0.18, shadow: 0.84 },
        { id: 'CARBON_WEAVE', name: 'Carbon Weave', alpha: 0.90, blur: 6, border: 0.48, spec: 0.40, shadow: 0.88 },
        { id: 'BRUSHED_BRASS', name: 'Brushed Brass', alpha: 0.85, blur: 8, border: 0.68, spec: 0.65, shadow: 0.85 },
        { id: 'ROSE_COPPER', name: 'Rose Copper', alpha: 0.85, blur: 8, border: 0.62, spec: 0.60, shadow: 0.84 },
        { id: 'MIDNIGHT_MARBLE', name: 'Midnight Marble', alpha: 0.92, blur: 8, border: 0.42, spec: 0.55, shadow: 0.90 },
        { id: 'LIQUID_MERCURY', name: 'Liquid Mercury', alpha: 0.86, blur: 10, border: 0.80, spec: 0.92, shadow: 0.84 },
        { id: 'AURORA_VELVET', name: 'Aurora Velvet', alpha: 0.78, blur: 20, border: 0.45, spec: 0.35, shadow: 0.82 },
        { id: 'SMOKED_AMBER', name: 'Smoked Amber', alpha: 0.58, blur: 22, border: 0.56, spec: 0.58, shadow: 0.80 },
        { id: 'ARCTIC_ICE', name: 'Arctic Ice', alpha: 0.44, blur: 28, border: 0.74, spec: 0.76, shadow: 0.70 },
        { id: 'NEUMORPHIC_SLATE', name: 'Neumorphic Slate', alpha: 0.92, blur: 6, border: 0.16, spec: 0.22, shadow: 0.90 },
        { id: 'CRT_SCANLINE', name: 'CRT Scanline', alpha: 0.84, blur: 12, border: 0.62, spec: 0.50, shadow: 0.88 },
        { id: 'RAW_CONCRETE', name: 'Raw Concrete', alpha: 0.90, blur: 4, border: 0.36, spec: 0.12, shadow: 0.86 },
        { id: 'LEATHER_GRAIN', name: 'Leather Grain', alpha: 0.92, blur: 4, border: 0.44, spec: 0.20, shadow: 0.90 },
        { id: 'PRISMATIC_OPAL', name: 'Prismatic Opal', alpha: 0.76, blur: 18, border: 0.64, spec: 0.72, shadow: 0.78 },
        { id: 'STARFIELD_NEBULA', name: 'Starfield Nebula', alpha: 0.90, blur: 12, border: 0.46, spec: 0.48, shadow: 0.92 },
        { id: 'SMOKED_GLASS', name: 'Smoked Glass', alpha: 0.56, blur: 26, border: 0.26, spec: 0.28, shadow: 0.88 },
        { id: 'IRIDESCENT_PEARL', name: 'Iridescent Pearl', alpha: 0.48, blur: 22, border: 0.65, spec: 0.72, shadow: 0.76 },
        { id: 'DEEP_SAPPHIRE', name: 'Deep Sapphire', alpha: 0.76, blur: 18, border: 0.58, spec: 0.56, shadow: 0.86 },
        { id: 'EMERALD_VELVET', name: 'Emerald Velvet', alpha: 0.78, blur: 18, border: 0.54, spec: 0.50, shadow: 0.86 },
        { id: 'FROSTED_ROSE', name: 'Frosted Rose', alpha: 0.54, blur: 34, border: 0.52, spec: 0.36, shadow: 0.76 },
        { id: 'BRUSHED_STEEL', name: 'Brushed Steel', alpha: 0.86, blur: 8, border: 0.68, spec: 0.62, shadow: 0.86 },
        { id: 'MATTE_ONYX', name: 'Matte Onyx', alpha: 0.98, blur: 0, border: 0.12, spec: 0.05, shadow: 0.94 },
        { id: 'PRISM_QUARTZ', name: 'Prism Quartz', alpha: 0.44, blur: 14, border: 0.68, spec: 0.76, shadow: 0.76 },
        { id: 'DARK_WALNUT', name: 'Dark Walnut', alpha: 0.90, blur: 4, border: 0.40, spec: 0.24, shadow: 0.90 },
        { id: 'VOID_GLASS', name: 'Void Glass', alpha: 0.26, blur: 12, border: 0.44, spec: 0.20, shadow: 0.72 }
    ];
    SB.BACKGROUND_STYLES = [
        { id: 'ARTWORK_BLUR', name: 'Artwork Blur' }, { id: 'EXTRACTED_COLOR_BLUR', name: 'Extracted Colour Blur' },
        { id: 'DREAMY_DIFFUSION', name: 'Dreamy Diffusion' }, { id: 'DARK_GLASS', name: 'Dark Glass' },
        { id: 'LIVING_GRADIENT', name: 'Living Gradient' }, { id: 'TEXTURED_WASHI', name: 'Textured Washi Paper' },
        { id: 'GRID_BLUEPRINT', name: 'Grid Blueprint' }, { id: 'CANVAS_PAINT', name: 'Canvas Paint' },
        { id: 'CRUMPLED_KRAFT', name: 'Crumpled Kraft' }, { id: 'VELVET_NOISE', name: 'Velvet Noise' },
        { id: 'NEON_GRID', name: 'Neon Grid' }, { id: 'FROSTED_GRAIN', name: 'Frosted Grain' },
        { id: 'SILK_RIPPLE', name: 'Silk Ripple' }, { id: 'CARBON_MESH', name: 'Carbon Mesh' },
        { id: 'OBSIDIAN_SLATE', name: 'Obsidian Slate' }
    ];
    SB.FONT_CHOICES = [
        { id: 'Space Grotesk', label: 'Space Grotesk (Geometric)', stack: "'Space Grotesk', sans-serif" },
        { id: 'Inter', label: 'Inter (Clean Modern)', stack: "'Inter', sans-serif" },
        { id: 'Outfit', label: 'Outfit (Soft Rounded)', stack: "'Outfit', sans-serif" },
        { id: 'Sora', label: 'Sora (Futuristic)', stack: "'Sora', sans-serif" },
        { id: 'Manrope', label: 'Manrope (Minimal)', stack: "'Manrope', sans-serif" },
        { id: 'Plus Jakarta Sans', label: 'Jakarta Sans (Crisp)', stack: "'Plus Jakarta Sans', sans-serif" },
        { id: 'DM Sans', label: 'DM Sans (Friendly)', stack: "'DM Sans', sans-serif" },
        { id: 'Urbanist', label: 'Urbanist (Sleek Tall)', stack: "'Urbanist', sans-serif" },
        { id: 'JetBrains Mono', label: 'JetBrains Mono (Tech)', stack: "'JetBrains Mono', monospace" },
        { id: 'Space Mono', label: 'Space Mono (Retro Sci-Fi)', stack: "'Space Mono', monospace" },
        { id: 'IBM Plex Mono', label: 'IBM Plex Mono (Console)', stack: "'IBM Plex Mono', monospace" },
        { id: 'Playfair Display', label: 'Playfair (Editorial Serif)', stack: "'Playfair Display', Georgia, serif" },
        { id: 'system-ui', label: 'Device System Default', stack: "system-ui, -apple-system, Roboto, sans-serif" },
        { id: 'serif', label: 'Classic Serif (Offline)', stack: "Georgia, 'Times New Roman', serif" },
        { id: 'monospace', label: 'Pure Monospace (Offline)', stack: "'Courier New', monospace" }
    ];
    SB.COLOR_PRESETS = [
        { name: 'Pure White', hex: '#FFFFFF' }, { name: 'Soft White', hex: '#E8E6ED' }, { name: 'Silver', hex: '#BFC2CC' },
        { name: 'Platinum', hex: '#D9DCE5' }, { name: 'Lavender', hex: '#C7A7FF' }, { name: 'Ice Blue', hex: '#A8D8FF' },
        { name: 'Electric Cyan', hex: '#75E6F7' }, { name: 'Rose', hex: '#F2B5D0' }, { name: 'Champagne', hex: '#E8D3A6' },
        { name: 'Soft Gold', hex: '#D6B76C' }, { name: 'Mint', hex: '#A8E6CF' }, { name: 'Coral', hex: '#FF9D91' }
    ];
    SB.BUILTIN_SCENES = [
        { id: 'MUSIC_SCENE', name: 'Music Scene', desc: 'Immersive music player & artwork', musicLayout: 0, clockLayout: 3, swLayout: 0, materialId: 'LIQUID_GLASS', bgStyle: 'EXTRACTED_COLOR_BLUR', reducedMotion: false, reducedBrightness: false },
        { id: 'NIGHT_SCENE', name: 'Night Scene', desc: 'Dim AMOLED appearance & Flip Clock', musicLayout: 12, clockLayout: 12, swLayout: 8, materialId: 'OBSIDIAN', bgStyle: 'DARK_GLASS', reducedMotion: true, reducedBrightness: true },
        { id: 'FOCUS_SCENE', name: 'Focus Scene', desc: 'Precision clock & Washi calm', musicLayout: 1, clockLayout: 7, swLayout: 0, materialId: 'WASHI_PAPER', bgStyle: 'TEXTURED_WASHI', reducedMotion: false, reducedBrightness: false },
        { id: 'MINIMAL_SCENE', name: 'Minimal Scene', desc: 'Clean ceramic & calm surfaces', musicLayout: 1, clockLayout: 4, swLayout: 2, materialId: 'CERAMIC', bgStyle: 'DARK_GLASS', reducedMotion: true, reducedBrightness: false }
    ];

    SB.DEFAULT_STATE = {
        workspace: { layoutId: 'ORIGINAL', pipPrimary: 'left' },
        sensors: { airWave: true, deskTap: true, gyroParallax: true, flipFaceDown: false },
        weather: { city: 'Mumbai', lat: 19.076, lon: 72.8777, lastCity: '' },
        alarm: { enabled: false, time: '07:00' },
        ambientSounds: { rain: 0, brown: 0, crackle: 0, ocean: 0 },
        webRemote: { enabled: false },
        desk: { stickyNote: '', timetable: [] },
        island: { finish: 'satin', size: 'standard', align: 'center', visibility: 'camera', autoHideSec: 6, focusShield: false },
        navigation: {
            activePanel: 'left', leftSlide: 1, rightSlide: 1, panelWidthPct: 92,
            gesturesEnabled: true, cornerSensitivity: 'MEDIUM', cornerAnim: 'SONAR',
            showCornerIndicators: false, haptics: 'LIGHT', animSpeed: 0.4,
            layoutLocked: false, forceSinglePanelOnTablet: false
        },
        music: { layoutIndex: 0, backgroundStyle: 'EXTRACTED_COLOR_BLUR', bgBlur: 'MEDIUM', artworkExpanded: false, hideTemplate: false, hidePhoto: false, showLyrics: false, showVolume: false },
        material: { styleId: 'LIQUID_GLASS', alpha: 0.36, blur: 24, borderAlpha: 0.55, specular: 0.62, shadow: 0.72, accentColor: '#C7A7FF' },
        clock: { layoutIndex: 12, use24Hour: false, showSeconds: false, fontWeight: 600, digitSpacingEm: 0.02, opacity: 1.0, dateFormat: 'FULL' },
        pomodoro: { layoutIndex: 0 },
        fonts: {
            appFont: 'Space Grotesk', unifyAll: true,
            clock: 'Space Grotesk', title: 'Space Grotesk', artist: 'Space Grotesk',
            date: 'Space Grotesk', secondary: 'Space Grotesk', controls: 'Space Grotesk',
            colorClock: '#FFFFFF', colorTitle: '#FFFFFF', colorArtist: '#BFC2CC',
            colorDate: '#C7A7FF', colorSecondary: '#9EA3B2'
        },
        stopwatch: { layoutIndex: 8 },
        scenes: { activeSceneId: 'MUSIC_SCENE', autoTimeAtmosphere: true, customScenes: [{ id: 'CUSTOM_1', name: 'Emerald Flip Desk', musicLayout: 0, clockLayout: 12, swLayout: 8, materialId: 'EMERALD_VELVET', bgStyle: 'DARK_GLASS', accent: '#A8E6CF' }] },
        notifications: { enabled: true, privacyMode: 'ICON_ONLY', blockedPackages: [] },
        display: { brightness: -1, orientation: 'AUTO', aodMode: false, reducedBrightness: false, reducedMotion: false, performanceMode: false, chargingGlow: true, hideRightBg: false, livingEffect: 'OFF', oledOrbit: true, chargeAlarmPct: 0 },
        overviewToolbar: [
            { id: 'guide', label: 'Guide', svg: 'alerts' }, { id: 'workspace', label: 'Layouts', svg: 'layout' },
            { id: 'scenes', label: 'Moods', svg: 'scenes' }, { id: 'pomodoro', label: 'Focus', svg: 'timers' },
            { id: 'living_fx', label: 'Sensors', svg: 'display' }, { id: 'clock', label: 'Clock', svg: 'clock' },
            { id: 'music', label: 'Music', svg: 'music' }, { id: 'settings', label: 'Settings', svg: 'settings' }
        ],
        spotify: { clientId: '', accessToken: '', refreshToken: '', tokenExpiry: 0, codeVerifier: '' }
    };
    SB.State = JSON.parse(JSON.stringify(SB.DEFAULT_STATE));
    SB.Playback = { connected: false, offlineMode: false, isPlaying: false, trackId: '', trackUri: '', title: 'StandBy Spatial Audio', artist: 'Play Spotify (Online or Offline) · Hold Screen for Settings', album: 'Ambient Edition', artworkUrl: '', progressMs: 0, durationMs: 210000, shuffle: false, repeatMode: 'off', liked: false, deviceName: 'No Active Device', queue: [], dominantColors: ['#1b402d', '#141e30', '#231538'], lyricsTrackKey: '', syncedLyrics: [], plainLyrics: '' };

    let isOverviewOpen = false, isSettingsOpen = false, activeSettingsId = 'guide', ActiveNotifications = [], lastNotifId = '';
    let localSw = { running: false, baseNow: 0, accMs: 0, lastLapMs: 0, laps: [] };
    let lastSwLayout = -1, lastSwLaps = -1, lastSwRun = null, lastSwBgHidden = null;
    let bgArtImg = null, bgPhase = 0;

    SB.escapeHtml = (s) => (s === null || s === undefined) ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    SB.deepMerge = function (t, s) {
        for (const k of Object.keys(s)) {
            if (s[k] && typeof s[k] === 'object' && !Array.isArray(s[k])) { if (!t[k]) t[k] = {}; SB.deepMerge(t[k], s[k]); }
            else t[k] = s[k];
        }
        return t;
    };
    SB.formatTimeMs = (ms) => { if (!ms || ms < 0) return '0:00'; const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${s % 60 < 10 ? '0' : ''}${s % 60}`; };
    SB.formatChronoMs = (ms) => {
        const cs = Math.floor(ms / 10) % 100, s = Math.floor(ms / 1000) % 60, m = Math.floor(ms / 60000) % 60, h = Math.floor(ms / 3600000);
        return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
    };
    SB.haptic = (f) => { const m = f || SB.State.navigation.haptics; if (window.AndroidBridge && window.AndroidBridge.triggerHaptic) window.AndroidBridge.triggerHaptic(m); };

    SB.loadState = function () {
        try {
            let raw = (window.AndroidBridge && window.AndroidBridge.loadAppState) ? window.AndroidBridge.loadAppState() : '';
            if (!raw) raw = localStorage.getItem('STANDBY_APP_STATE') || '';
            if (raw) {
                const p = JSON.parse(raw);
                delete p.overviewToolbar;
                delete p.companion;
                if (p.desk) delete p.desk.flashcards;
                SB.State = SB.deepMerge(JSON.parse(JSON.stringify(SB.DEFAULT_STATE)), p);
            }
        } catch (e) {}
    };
    SB.saveState = function () {
        try { const str = JSON.stringify(SB.State); localStorage.setItem('STANDBY_APP_STATE', str); if (window.AndroidBridge && window.AndroidBridge.saveAppState) window.AndroidBridge.saveAppState(str); } catch (e) {}
    };

    function getClockParts() {
        const now = new Date(); let hr = now.getHours();
        const ampm = hr >= 12 ? 'PM' : 'AM', is24 = !!SB.State.clock.use24Hour;
        if (!is24) hr = hr % 12 || 12;
        const hh = String(hr).padStart(2, '0'), hhClean = is24 ? hh : String(hr), mm = String(now.getMinutes()).padStart(2, '0'), ss = String(now.getSeconds()).padStart(2, '0');
        const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'], months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
        const dName = days[now.getDay()], mName = months[now.getMonth()], dNum = now.getDate(), yr = now.getFullYear();
        let dLine = `${dName}, ${mName} ${dNum}, ${yr}`;
        if (SB.State.clock.dateFormat === 'COMPACT') dLine = `${dName.slice(0, 3)} · ${dNum} ${mName.slice(0, 3)}`;
        else if (SB.State.clock.dateFormat === 'ISO') dLine = `${yr}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(dNum).padStart(2, '0')}`;
        const sec = !!SB.State.clock.showSeconds, main = `${hhClean}:${mm}${sec ? ':' + ss : ''}`;
        const ampmBadge = is24 ? '' : `<span style="font-size:0.26em;color:var(--accent-primary);margin-left:8px;vertical-align:baseline;letter-spacing:0.06em;">${ampm}</span>`;
        return { now, hh, hhClean, mm, ss, ampm, is24, sec, dName, mName, dNum, yr, dLine, main, ampmBadge };
    }

    function getSwStatus() {
        let st = { running: false, elapsedMs: 0, lastLapTotalMs: 0, laps: [] };
        if (window.AndroidBridge && window.AndroidBridge.getStopwatchStatusJson) { try { st = JSON.parse(window.AndroidBridge.getStopwatchStatusJson()); } catch (e) {} }
        else { const el = localSw.running ? localSw.accMs + (performance.now() - localSw.baseNow) : localSw.accMs; st = { running: localSw.running, elapsedMs: Math.floor(el), lastLapTotalMs: localSw.lastLapMs, laps: localSw.laps }; }
        return st;
    }

    function applyScene(sceneId) {
        const st = SB.State, sc = SB.BUILTIN_SCENES.find(s => s.id === sceneId) || (st.scenes.customScenes || []).find(s => s.id === sceneId);
        if (!sc) return;
        st.scenes.activeSceneId = sc.id;
        if (typeof sc.musicLayout === 'number') st.music.layoutIndex = sc.musicLayout;
        if (typeof sc.clockLayout === 'number') st.clock.layoutIndex = sc.clockLayout;
        if (typeof sc.swLayout === 'number') st.stopwatch.layoutIndex = sc.swLayout;
        if (sc.materialId) { const mat = SB.MATERIAL_STYLES.find(m => m.id === sc.materialId); if (mat) Object.assign(st.material, { styleId: mat.id, alpha: mat.alpha, blur: mat.blur, borderAlpha: mat.border, specular: mat.spec, shadow: mat.shadow }); }
        if (sc.bgStyle) st.music.backgroundStyle = sc.bgStyle;
        if (sc.accent) st.material.accentColor = sc.accent;
        if (typeof sc.reducedMotion === 'boolean') st.display.reducedMotion = sc.reducedMotion;
        if (typeof sc.reducedBrightness === 'boolean') st.display.reducedBrightness = sc.reducedBrightness;
        SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState();
    }

    function updateChargingGlow() {
        const rim = document.getElementById('charging-rim'); if (!rim) return;
        const batt = SB.BatteryInfo || { percentage: 100, isCharging: false };
        const show = !!(batt.isCharging && SB.State.display.chargingGlow);
        if (show) document.documentElement.style.setProperty('--edge-color', 'rgba(96,239,160,0.48)');
        rim.classList.toggle('active', show);
    }
    function toggleRightPanelBg(e) { if (e) e.stopPropagation(); SB.State.display.hideRightBg = !SB.State.display.hideRightBg; SB.haptic(); SB.applyVisualStyles(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); }
    function rightBgBtnHTML() { return `<div class="right-util-bar"><button class="lux-icon-btn ${SB.State.display.hideRightBg ? 'active-state' : ''}" data-rbg="1" title="Hide Card Background">${SB.SVG.bgToggle}</button></div>`; }

    function resolveFontStack(fontId) {
        const found = SB.FONT_CHOICES.find(x => x.id === fontId);
        return found ? found.stack : `'${fontId || 'Space Grotesk'}', system-ui, sans-serif`;
    }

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

        const masterId = f.appFont || f.clock || 'Space Grotesk';
        const masterStack = resolveFontStack(masterId);
        r.style.setProperty('--font-app', masterStack);
        if (f.unifyAll !== false) {
            r.style.setProperty('--font-clock', masterStack);
            r.style.setProperty('--font-title', masterStack);
            r.style.setProperty('--font-artist', masterStack);
            r.style.setProperty('--font-date', masterStack);
            r.style.setProperty('--font-secondary', masterStack);
            r.style.setProperty('--font-controls', masterStack);
        } else {
            r.style.setProperty('--font-clock', resolveFontStack(f.clock));
            r.style.setProperty('--font-title', resolveFontStack(f.title));
            r.style.setProperty('--font-artist', resolveFontStack(f.artist));
            r.style.setProperty('--font-date', resolveFontStack(f.date));
            r.style.setProperty('--font-secondary', resolveFontStack(f.secondary));
            r.style.setProperty('--font-controls', resolveFontStack(f.controls));
        }

        let fontStyleTag = document.getElementById('sb-unified-font-style');
        if (!fontStyleTag) {
            fontStyleTag = document.createElement('style');
            fontStyleTag.id = 'sb-unified-font-style';
            document.head.appendChild(fontStyleTag);
        }
        fontStyleTag.textContent = f.unifyAll !== false
            ? `html, body, button, input, select, textarea, .track-title, .track-artist, .clock-digits, .clock-date-line, .lux-btn, .s-nav-item, .toolbar-item, .sp-chip, .b-nav-btn { font-family: ${masterStack} !important; }`
            : `button, input, select, textarea { font-family: ${resolveFontStack(f.controls || masterId)}; }`;

        r.style.setProperty('--color-clock', f.colorClock); r.style.setProperty('--color-title', f.colorTitle); r.style.setProperty('--color-artist', f.colorArtist); r.style.setProperty('--color-date', f.colorDate); r.style.setProperty('--color-secondary', f.colorSecondary);
        r.style.setProperty('--clock-weight', c.fontWeight); r.style.setProperty('--clock-spacing', c.digitSpacingEm + 'em'); r.style.setProperty('--clock-opacity', c.opacity);
        SB.MATERIAL_STYLES.forEach(ms => document.body.classList.remove('mat-' + ms.id)); document.body.classList.add('mat-' + (m.styleId || 'LIQUID_GLASS'));
        document.body.classList.toggle('reduced-motion', !!SB.State.display.reducedMotion);
        document.body.classList.toggle('force-single-panel', !!n.forceSinglePanelOnTablet);
        document.body.classList.toggle('aod-dim-mode', !!SB.State.display.aodMode);
        const rp = document.getElementById('right-panel'); if (rp) rp.classList.toggle('frameless-right', !!SB.State.display.hideRightBg);
        const tex = document.getElementById('texture-overlay');
        if (tex) { tex.className = `bg-${SB.State.music.backgroundStyle}`; tex.classList.toggle('active', ['TEXTURED_WASHI', 'GRID_BLUEPRINT', 'CANVAS_PAINT', 'CRUMPLED_KRAFT', 'VELVET_NOISE', 'NEON_GRID', 'FROSTED_GRAIN', 'SILK_RIPPLE', 'CARBON_MESH', 'OBSIDIAN_SLATE'].includes(SB.State.music.backgroundStyle)); }
        const sz = ({ LOW: '42px', MEDIUM: '58px', HIGH: '82px' })[n.cornerSensitivity] || '58px';
        document.querySelectorAll('.corner-zone').forEach(el => { el.style.width = sz; el.style.height = sz; el.classList.toggle('show-indicators', n.showCornerIndicators); });
        if (window.AndroidBridge) {
            if (window.AndroidBridge.setWindowBrightness) window.AndroidBridge.setWindowBrightness(SB.State.display.aodMode ? 0.04 : SB.State.display.brightness);
            if (window.AndroidBridge.setScreenOrientation) window.AndroidBridge.setScreenOrientation(SB.State.display.orientation);
        }
        if (SB.renderLiveSettingsPreview) SB.renderLiveSettingsPreview();
    };

    const canvas = document.getElementById('atmosphere-canvas'), ctx = canvas ? canvas.getContext('2d') : null;
    function resizeCanvas() { if (!canvas) return; canvas.width = Math.max(200, Math.floor(window.innerWidth * 0.5)); canvas.height = Math.max(200, Math.floor(window.innerHeight * 0.5)); }
    window.addEventListener('resize', resizeCanvas); resizeCanvas();

    SB.extractColors = function (url) {
        if (!url) { SB.Playback.dominantColors = ['#1b402d', '#141e30', '#231538']; document.documentElement.style.setProperty('--art-glow', 'rgba(110,235,160,0.34)'); return; }
        const img = new Image(); img.crossOrigin = 'Anonymous';
        img.onload = function () {
            bgArtImg = img;
            try {
                const sc = document.createElement('canvas'); sc.width = 20; sc.height = 20; const sctx = sc.getContext('2d'); sctx.drawImage(img, 0, 0, 20, 20); const d = sctx.getImageData(0, 0, 20, 20).data;
                const bks = [{ r: 0, g: 0, b: 0, c: 0 }, { r: 0, g: 0, b: 0, c: 0 }, { r: 0, g: 0, b: 0, c: 0 }];
                for (let i = 0; i < d.length; i += 16) { const idx = (i / 16) % 3; bks[idx].r += d[i]; bks[idx].g += d[i + 1]; bks[idx].b += d[i + 2]; bks[idx].c++; }
                SB.Playback.dominantColors = bks.map(b => b.c ? `rgb(${Math.floor(b.r / b.c * 0.55)},${Math.floor(b.g / b.c * 0.55)},${Math.floor(b.b / b.c * 0.55)})` : '#1a1230');
                const b0 = bks[0]; if (b0.c) document.documentElement.style.setProperty('--art-glow', `rgba(${Math.floor(b0.r / b0.c)},${Math.floor(b0.g / b0.c)},${Math.floor(b0.b / b0.c)},0.45)`);
            } catch (e) {}
        }; img.src = url;
    };

    SB.renderAtmosphereLoop = function () {
        if (!canvas || !ctx) return;
        const w = canvas.width, h = canvas.height; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
        const lid = (SB.State.workspace && SB.State.workspace.layoutId) || 'ORIGINAL';
        if (!SB.State.display.aodMode && lid !== 'AMOLED_STEALTH') {
            const st = (lid === 'CINEMA_AMBIENT') ? 'ARTWORK_BLUR' : SB.State.music.backgroundStyle, cols = SB.Playback.dominantColors;
            bgPhase += (SB.Playback.isPlaying && !SB.State.display.reducedMotion) ? 0.009 : 0.0018;
            if (st === 'ARTWORK_BLUR' && bgArtImg) { ctx.save(); const bmap = { LOW: '12px', MEDIUM: '26px', HIGH: '48px' }; ctx.filter = `blur(${bmap[SB.State.music.bgBlur] || '26px'}) brightness(0.38) saturate(150%)`; ctx.drawImage(bgArtImg, -w * 0.1, -h * 0.1, w * 1.2, h * 1.2); ctx.restore(); }
            else if (st === 'DARK_GLASS') { const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#040407'); g.addColorStop(0.5, '#0c0c15'); g.addColorStop(1, '#020204'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
            else {
                const count = st === 'DREAMY_DIFFUSION' ? 3 : 2;
                for (let i = 0; i < count; i++) {
                    const x = w * (0.5 + Math.sin(bgPhase + i * 2.1) * 0.32), y = h * (0.5 + Math.cos(bgPhase * 0.8 + i * 1.8) * 0.28);
                    const g = ctx.createRadialGradient(x, y, 8, x, y, w * 0.78);
                    g.addColorStop(0, cols[i % cols.length]); g.addColorStop(1, 'transparent'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
                }
            }
            if (SB.drawLivingCanvasEffects) SB.drawLivingCanvasEffects(ctx, w, h);
        }
        if (!SB.State.display.performanceMode) requestAnimationFrame(SB.renderAtmosphereLoop); else setTimeout(SB.renderAtmosphereLoop, 250);
    };

    SB.updateTimeAtmosphere = function () {
        const ov = document.getElementById('time-atmosphere-overlay'); if (!ov) return;
        if (SB.State.display.aodMode) { ov.style.background = 'rgba(0,0,0,0.68)'; return; }
        if (!SB.State.scenes.autoTimeAtmosphere) { ov.style.background = 'transparent'; return; }
        const hr = new Date().getHours();
        if (hr >= 6 && hr < 11) ov.style.background = 'radial-gradient(circle at 85% 15%, rgba(232,211,166,0.07), transparent 65%)';
        else if (hr >= 11 && hr < 17) ov.style.background = 'radial-gradient(circle at 50% 10%, rgba(168,216,255,0.06), transparent 65%)';
        else if (hr >= 17 && hr < 22) ov.style.background = 'radial-gradient(circle at 20% 80%, rgba(199,167,255,0.08), transparent 70%)';
        else ov.style.background = 'rgba(0,0,0,0.32)';
    };

    function applyVerticalSlides(prefix, total, active) {
        for (let i = 1; i <= total; i++) {
            const el = document.getElementById(prefix + i); if (!el) continue;
            el.classList.remove('slide-above', 'slide-current', 'slide-below');
            el.classList.add(i < active ? 'slide-above' : (i === active ? 'slide-current' : 'slide-below'));
        }
    }
    SB.switchNavigation = function (panel, slide) {
        if (panel) SB.State.navigation.activePanel = panel;
        if (panel === 'left' && slide) SB.State.navigation.leftSlide = Math.max(1, Math.min(2, slide));
        if (panel === 'right' && slide) SB.State.navigation.rightSlide = Math.max(1, Math.min(4, slide));
        const lp = document.getElementById('left-panel'), rp = document.getElementById('right-panel');
        if (lp) lp.classList.toggle('active-panel', SB.State.navigation.activePanel === 'left');
        if (rp) rp.classList.toggle('active-panel', SB.State.navigation.activePanel === 'right');
        applyVerticalSlides('left-slide-', 2, SB.State.navigation.leftSlide);
        applyVerticalSlides('right-slide-', 4, SB.State.navigation.rightSlide);
        if (SB.State.navigation.rightSlide === 3 && SB.renderPomodoroStage) SB.renderPomodoroStage();
        if (SB.State.navigation.rightSlide === 4) renderStopwatchHistory();
        if (SB.State.navigation.leftSlide === 2 && SB.renderSpotifyBrowser) SB.renderSpotifyBrowser();
        if (SB.applyWorkspaceLayout) SB.applyWorkspaceLayout();
        SB.haptic(); SB.saveState();
    };

    function syncCornerVisibility() {
        document.body.classList.toggle('corners-hidden', isOverviewOpen || isSettingsOpen);
    }

    function triggerCornerAnimation(zoneEl, cornerKey) {
        if (!zoneEl || (SB.State.display && SB.State.display.reducedMotion)) return;
        const anim = (SB.State.navigation && SB.State.navigation.cornerAnim) || 'SONAR';
        const fx = document.createElement('span');
        fx.className = `corner-fx fx-${anim} fx-${cornerKey}`;
        if (anim === 'SPARK') {
            fx.innerHTML = '<i></i><i></i><i></i><i></i>';
        } else if (anim === 'EDGE_TRACE') {
            fx.innerHTML = '<b class="edge-h"></b><b class="edge-v"></b>';
        }
        zoneEl.appendChild(fx);
        setTimeout(() => { if (fx.parentNode) fx.remove(); }, 650);
    }

    function openGlobalOverview() {
        isOverviewOpen = true; syncCornerVisibility(); SB.haptic('STRONG');
        document.getElementById('spatial-root').classList.add('overview-zoomed');
        document.getElementById('global-overview-hud').classList.remove('hidden');
        const tb = document.getElementById('overview-toolbar');
        tb.innerHTML = SB.State.overviewToolbar.map(i => `<button class="toolbar-item" data-ov="${i.id}">${SB.SVG[i.svg] || SB.SVG.settings}<span>${i.label}</span></button>`).join('');
        tb.querySelectorAll('.toolbar-item').forEach(btn => btn.addEventListener('click', (e) => {
            e.stopPropagation(); const act = btn.dataset.ov; closeGlobalOverview();
            if (act === 'pomodoro') SB.switchNavigation('right', 3);
            else if (act === 'clock') SB.switchNavigation('right', 1);
            else if (act === 'music') SB.switchNavigation('left', 1);
            else SB.openSettings(act === 'settings' ? 'appearance' : act);
        }));
    }
    function closeGlobalOverview() {
        isOverviewOpen = false; syncCornerVisibility(); SB.haptic('LIGHT');
        document.getElementById('spatial-root').classList.remove('overview-zoomed');
        document.getElementById('global-overview-hud').classList.add('hidden');
    }

    function setupNavigation() {
        const bindCorner = (id, key, panel, slide) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.addEventListener('click', () => {
                triggerCornerAnimation(el, key);
                SB.switchNavigation(panel, slide);
            });
        };
        bindCorner('corner-tl', 'tl', 'left', 1);
        bindCorner('corner-bl', 'bl', 'left', 2);
        bindCorner('corner-tr', 'tr', 'right', 1);
        bindCorner('corner-br', 'br', 'right', 2);

        document.getElementById('exit-overview-btn').addEventListener('click', (e) => { e.stopPropagation(); closeGlobalOverview(); });
        document.getElementById('close-track-modal').addEventListener('click', () => document.getElementById('track-detail-modal').classList.add('hidden'));
        document.getElementById('close-settings-btn').addEventListener('click', closeSettings);

        const root = document.getElementById('spatial-root'); root.addEventListener('contextmenu', (e) => e.preventDefault());
        let sx = 0, sy = 0, st = 0, lpTimer = null, lpTrig = false;
        function startPress(x, y, t) { if (isOverviewOpen || x < 18 || x > window.innerWidth - 18) return; if (t && (t.tagName === 'INPUT' || t.closest('button') || t.closest('.progress-rail'))) return; sx = x; sy = y; st = Date.now(); lpTrig = false; clearTimeout(lpTimer); lpTimer = setTimeout(() => { lpTrig = true; openGlobalOverview(); }, 720); }
        function movePress(x, y) { if (Math.abs(x - sx) > 24 || Math.abs(y - sy) > 24) clearTimeout(lpTimer); }
        function endPress(x, y, t) {
            clearTimeout(lpTimer); if (lpTrig || !SB.State.navigation.gesturesEnabled || isOverviewOpen) return;
            if (t && (t.tagName === 'INPUT' || t.closest('.progress-rail') || t.closest('.vol-capsule'))) return;
            const dy = y - sy, dt = Date.now() - st, inR = !!(t && t.closest('#right-panel')), inL = !!(t && t.closest('#left-panel'));
            if (dt < 500 && Math.abs(dy) > 75 && Math.abs(dy) > Math.abs(x - sx) * 1.4) {
                const sc = t && t.closest('.browser-content, .lyrics-overlay-panel, .history-stage, .pomodoro-stage');
                if (sc) { if (dy > 0 && sc.scrollTop > 2) return; if (dy < 0 && sc.scrollTop + sc.clientHeight < sc.scrollHeight - 4) return; }
                const step = dy < 0 ? 1 : -1;
                if (inL) { const n = SB.State.navigation.leftSlide + step; if (n >= 1 && n <= 2) SB.switchNavigation('left', n); }
                else if (inR) { const n = SB.State.navigation.rightSlide + step; if (n >= 1 && n <= 4) SB.switchNavigation('right', n); }
            }
        }
        root.addEventListener('touchstart', (e) => { if (e.touches[0]) startPress(e.touches[0].clientX, e.touches[0].clientY, e.target); }, { passive: true });
        root.addEventListener('touchmove', (e) => { if (e.touches[0]) movePress(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
        root.addEventListener('touchend', (e) => { if (e.changedTouches[0]) endPress(e.changedTouches[0].clientX, e.changedTouches[0].clientY, e.target); }, { passive: true });
        root.addEventListener('mousedown', (e) => startPress(e.clientX, e.clientY, e.target));
        root.addEventListener('mousemove', (e) => { if (e.buttons === 1) movePress(e.clientX, e.clientY); });
        root.addEventListener('mouseup', (e) => endPress(e.clientX, e.clientY, e.target));
    }

    SB.fetchSyncedLyrics = async function (title, artist) {
        const key = `${title}::${artist}`; if (!navigator.onLine || !title || title === 'StandBy Spatial Audio' || SB.Playback.lyricsTrackKey === key) return;
        SB.Playback.lyricsTrackKey = key; SB.Playback.syncedLyrics = []; SB.Playback.plainLyrics = '';
        try {
            const res = await fetch(`https://lrclib.net/api/get?track_name=${encodeURIComponent(title)}&artist_name=${encodeURIComponent((artist || '').split(',')[0].trim())}`);
            if (!res.ok) return; const data = await res.json();
            if (data.syncedLyrics) SB.Playback.syncedLyrics = data.syncedLyrics.split('\n').map(l => { const m = l.match(/\[(\d+):(\d+(?:\.\d+)?)\](.*)/); return m ? { ms: (parseInt(m[1], 10) * 60 + parseFloat(m[2])) * 1000, text: m[3].trim() } : null; }).filter(x => x && x.text);
            else if (data.plainLyrics) SB.Playback.plainLyrics = data.plainLyrics;
            if (SB.State.music.showLyrics) SB.renderMusicPlayer();
        } catch (e) {}
    };
    SB.syncActiveLyricLine = function () {
        const box = document.getElementById('live-lyrics-box'); if (!box || !SB.Playback.syncedLyrics.length) return;
        let idx = 0; for (let i = 0; i < SB.Playback.syncedLyrics.length; i++) if (SB.Playback.progressMs >= SB.Playback.syncedLyrics[i].ms) idx = i; else break;
        const nodes = box.querySelectorAll('.lyric-line'); nodes.forEach((n, i) => n.classList.toggle('active-lyric', i === idx));
        if (nodes[idx]) nodes[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    function artHTML(c = '', s = '') { return SB.State.music.hidePhoto ? '' : `<div class="artwork-box ${c} ${SB.State.music.artworkExpanded ? 'expanded' : ''}" data-action="toggle-art" style="${s}"><img src="${SB.Playback.artworkUrl || 'standby_logo.png'}" alt="Art"/></div>`; }
    function eqHTML() { return `<div class="eq-bars ${SB.Playback.isPlaying ? 'playing' : ''}"><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>`; }
    function cornerLayoutBtn() { return SB.State.navigation.layoutLocked ? '' : `<button class="layout-corner-btn" data-util="next-layout" title="Switch Layout">${SB.SVG.layout}<span>${SB.State.music.layoutIndex + 1}/${SB.MUSIC_LAYOUTS.length}</span></button>`; }
    function utilBarHTML() { const vol = (window.AndroidBridge && window.AndroidBridge.getMediaVolumePercent) ? window.AndroidBridge.getMediaVolumePercent() : 65; return `<div class="player-util-bar">${SB.State.music.showVolume ? `<div class="vol-capsule">${SB.SVG.vol}<input type="range" id="live-vol-slider" min="0" max="100" value="${vol}"/></div>` : ''}<button class="lux-icon-btn ${SB.State.music.showVolume ? 'active-state' : ''}" data-util="volume">${SB.SVG.vol}</button><button class="lux-icon-btn ${SB.State.music.showLyrics ? 'active-state' : ''}" data-util="lyrics">${SB.SVG.lyrics}</button><button class="lux-icon-btn ${SB.State.music.hidePhoto ? 'active-state' : ''}" data-util="hide-photo">${SB.State.music.hidePhoto ? SB.SVG.photoOff : SB.SVG.photo}</button><button class="lux-icon-btn" data-util="hide-tpl">${SB.SVG.eyeOff}</button></div>`; }
    function lyricsHTML() {
        if (!SB.State.music.showLyrics) return ''; const p = SB.Playback;
        const inner = p.syncedLyrics.length ? p.syncedLyrics.map((l, i) => `<div class="lyric-line" data-lidx="${i}">${SB.escapeHtml(l.text)}</div>`).join('') : (p.plainLyrics ? p.plainLyrics.split('\n').map(l => `<div class="lyric-line active-lyric" style="font-size:16px;">${SB.escapeHtml(l)}</div>`).join('') : `<div style="margin-top:32%;color:var(--color-secondary);font-size:13px;">${navigator.onLine ? 'Searching lyrics...' : 'Offline.'}</div>`);
        return `<div class="lyrics-overlay-panel" id="live-lyrics-box">${inner}</div>`;
    }
    function transportHTML(cpt = false) { const p = SB.Playback, S = SB.SVG; return `<div class="transport-row"><button class="ctrl-btn ${p.liked ? 'active-state' : ''}" data-mctrl="like">${p.liked ? S.heartFill : S.heart}</button>${!cpt ? `<button class="ctrl-btn ${p.shuffle ? 'active-state' : ''}" data-mctrl="shuffle">${S.shuffle}</button>` : ''}<button class="ctrl-btn" data-mctrl="prev">${S.prev}</button><button class="ctrl-btn primary-play" data-mctrl="playpause">${p.isPlaying ? S.pause : S.play}</button><button class="ctrl-btn" data-mctrl="next">${S.next}</button>${!cpt ? `<button class="ctrl-btn ${p.repeatMode !== 'off' ? 'active-state' : ''}" data-mctrl="repeat">${S.repeat}</button>` : ''}<button class="ctrl-btn" data-mctrl="queue">${S.queue}</button></div>`; }
    function progressHTML() { const p = SB.Playback, pct = p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0; return `<div style="width:100%;"><div class="progress-rail" data-action="seek"><div class="progress-fill" id="live-progress-fill" style="width:${pct.toFixed(1)}%;"></div></div><div class="time-row"><span id="live-elapsed">${SB.formatTimeMs(p.progressMs)}</span><span id="live-remaining">-${SB.formatTimeMs(Math.max(0, p.durationMs - p.progressMs))}</span></div></div>`; }

    SB.updateLiveProgressDOM = function () {
        const fill = document.getElementById('live-progress-fill'), el = document.getElementById('live-elapsed'), rem = document.getElementById('live-remaining');
        if (fill && el && rem) { const p = SB.Playback; fill.style.width = (p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0).toFixed(1) + '%'; el.textContent = SB.formatTimeMs(p.progressMs); rem.textContent = '-' + SB.formatTimeMs(Math.max(0, p.durationMs - p.progressMs)); }
        const ratio = SB.Playback.durationMs > 0 ? Math.max(0, Math.min(1, SB.Playback.progressMs / SB.Playback.durationMs)) : 0;
        const lReel = document.getElementById('tape-reel-l'), rReel = document.getElementById('tape-reel-r');
        if (lReel && rReel) {
            lReel.style.setProperty('--spool-size', (68 - ratio * 22).toFixed(1) + '%');
            rReel.style.setProperty('--spool-size', (46 + ratio * 22).toFixed(1) + '%');
        }
        if (SB.State.music.showLyrics) SB.syncActiveLyricLine();
        if (SB.renderMiniPlayer) SB.renderMiniPlayer();
    };
    SB.cycleMusicLayout = function (d) { if (SB.State.navigation.layoutLocked) return; const l = SB.MUSIC_LAYOUTS.length; SB.State.music.layoutIndex = (SB.State.music.layoutIndex + d + l) % l; SB.haptic(); SB.renderMusicPlayer(); SB.saveState(); };

    SB.renderMusicPlayer = function () {
        const stage = document.getElementById('music-player-stage'); if (!stage) return;
        if (SB.renderMiniPlayer) SB.renderMiniPlayer();
        if (SB.State.music.hideTemplate) {
            stage.innerHTML = `<div class="pure-art-stage">${artHTML('breathing-art', 'width:min(74vw,310px);height:min(74vw,310px);border-radius:32px;') || `<div class="track-title" style="font-size:30px;text-align:center;">${SB.escapeHtml(SB.Playback.title)}</div>`}<button class="lux-icon-btn pure-art-restore" data-util="hide-tpl">${SB.SVG.eye}</button></div>`;
            stage.querySelector('[data-util="hide-tpl"]').addEventListener('click', (e) => { e.stopPropagation(); SB.State.music.hideTemplate = false; SB.haptic(); SB.renderMusicPlayer(); SB.saveState(); }); return;
        }
        const layout = SB.MUSIC_LAYOUTS[SB.State.music.layoutIndex % SB.MUSIC_LAYOUTS.length] || SB.MUSIC_LAYOUTS[0], p = SB.Playback;
        const tHtml = `<div class="track-title" data-action="track-info">${SB.escapeHtml(p.title)}</div>`, aHtml = `<div class="track-artist" data-action="track-info">${SB.escapeHtml(p.artist)}</div>`, alHtml = p.album ? `<div style="font-size:11px;color:var(--color-secondary);opacity:0.8;">${SB.escapeHtml(p.album)}</div>` : '';
        const hdr = `${cornerLayoutBtn()}${utilBarHTML()}${lyricsHTML()}`;
        const ratio = p.durationMs > 0 ? Math.max(0, Math.min(1, p.progressMs / p.durationMs)) : 0;
        let html = '';
        if (SB.State.music.hidePhoto) html = `<div class="glass-surface" style="width:100%;height:100%;padding:26px;display:flex;flex-direction:column;justify-content:space-between;text-align:center;">${hdr}<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding-top:32px;">${eqHTML()}<div style="font-size:clamp(26px,5vw,38px);max-width:92%;">${tHtml}</div><div style="font-size:16px;">${aHtml}</div>${alHtml}</div><div style="display:flex;flex-direction:column;gap:14px;">${progressHTML()}${transportHTML()}</div></div>`;
        else switch (layout.id) {
            case 'CINEMATIC_IMMERSION': html = `<div class="glass-surface" style="width:100%;height:100%;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;align-items:center;gap:20px;flex:1;padding-top:30px;">${artHTML('', 'width:170px;height:170px;flex-shrink:0;border-radius:24px;')}<div style="flex:1;min-width:0;"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">${eqHTML()}<span style="font-size:10px;letter-spacing:0.2em;color:var(--accent-primary);">${p.offlineMode ? 'OFFLINE PREMIUM' : 'SPATIAL AUDIO'}</span></div><div style="font-size:24px;margin-bottom:5px;">${tHtml}</div><div style="font-size:15px;margin-bottom:4px;">${aHtml}</div>${alHtml}</div></div><div style="display:flex;flex-direction:column;gap:13px;">${progressHTML()}${transportHTML()}</div></div>`; break;
            case 'MINIMAL_MONOLITH': html = `<div class="glass-surface" style="width:330px;max-width:96%;height:96%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="padding-top:38px;">${artHTML('', 'width:100%;aspect-ratio:1/1;border-radius:20px;')}</div><div><div style="font-size:19px;">${tHtml}</div><div style="font-size:13px;margin-top:3px;">${aHtml}</div></div>${progressHTML()}${transportHTML(true)}</div>`; break;
            case 'FLOATING_GLASS': html = `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;position:relative;">${hdr}<div class="glass-surface" style="padding:12px;margin-top:32px;">${artHTML('', 'width:158px;height:158px;')}</div><div class="glass-surface" style="width:94%;padding:14px 20px;text-align:center;"><div style="font-size:20px;">${tHtml}</div><div style="font-size:13px;margin:4px 0 10px;">${aHtml}</div>${progressHTML()}</div><div class="glass-surface" style="padding:10px 18px;border-radius:999px;">${transportHTML()}</div></div>`; break;
            case 'CINEMA_STAGE': html = `<div class="glass-surface" style="width:100%;height:100%;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:grid;grid-template-columns:156px 1fr;gap:22px;align-items:center;flex:1;padding-top:32px;">${artHTML('', 'width:156px;height:156px;border-radius:22px;')}<div style="display:flex;flex-direction:column;gap:10px;min-width:0;"><div style="display:flex;align-items:center;gap:8px;">${eqHTML()}<span style="font-size:10px;letter-spacing:0.22em;color:var(--accent-ice);">CINEMA STAGE</span></div><div style="font-size:23px;">${tHtml}</div><div style="font-size:14px;">${aHtml}</div>${alHtml}</div></div><div style="display:flex;flex-direction:column;gap:12px;padding-top:8px;border-top:1px solid rgba(199,167,255,0.22);">${progressHTML()}${transportHTML()}</div></div>`; break;
            case 'LIVING_ARTWORK': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;align-items:center;justify-content:space-around;">${hdr}${artHTML('breathing-art', 'width:190px;height:190px;border-radius:28px;margin-top:30px;')}<div style="text-align:center;width:92%;"><div style="font-size:21px;">${tHtml}</div><div style="font-size:14px;margin-top:4px;">${aHtml}</div></div><div style="width:92%;">${progressHTML()}</div>${transportHTML()}</div>`; break;
            case 'LIQUID_ATMOSPHERE': html = `<div class="glass-surface" style="width:100%;height:100%;border-radius:46px 20px 46px 20px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;justify-content:space-between;align-items:center;padding-top:34px;"><div style="max-width:60%;"><div style="font-size:22px;">${tHtml}</div><div style="font-size:14px;margin-top:5px;">${aHtml}</div>${alHtml}</div>${artHTML('', 'width:134px;height:134px;border-radius:38% 62% 55% 45%;')}</div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'SPATIAL_FLOATING': html = `<div style="width:100%;height:100%;display:grid;grid-template-columns:1fr 1.2fr;gap:14px;align-items:center;position:relative;">${hdr}<div class="glass-surface" style="height:92%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;">${artHTML('', 'width:150px;height:150px;')}<div style="margin-top:10px;">${eqHTML()}</div></div><div class="glass-surface" style="height:92%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;padding-top:48px;"><div><div style="font-size:10px;letter-spacing:0.18em;color:var(--accent-primary);">${SB.escapeHtml(p.deviceName)}</div><div style="font-size:21px;margin-top:6px;">${tHtml}</div><div style="font-size:14px;margin-top:4px;">${aHtml}</div></div>${progressHTML()}${transportHTML(true)}</div></div>`; break;
            case 'VINYL_EXPERIENCE': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:grid;grid-template-columns:192px 1fr;gap:18px;align-items:center;">${hdr}<div style="position:relative;width:184px;height:184px;display:flex;align-items:center;justify-content:center;margin-top:20px;"><div class="${p.isPlaying ? 'spinning' : 'spinning paused-spin'}" style="width:180px;height:180px;border-radius:50%;background:repeating-radial-gradient(circle,#0c0c10 0,#0c0c10 4px,#1f1f2b 5px,#0c0c10 6px);box-shadow:0 18px 40px #000,0 0 28px var(--art-glow);display:flex;align-items:center;justify-content:center;border:2px solid #353544;">${artHTML('', 'width:78px;height:78px;border-radius:50%;')}</div><div style="position:absolute;top:10px;right:4px;width:5px;height:82px;background:linear-gradient(#f0f2f7,#666);transform-origin:top center;transform:rotate(${p.isPlaying ? '22deg' : '4deg'});transition:transform 0.5s ease;border-radius:4px;"></div></div><div style="display:flex;flex-direction:column;gap:10px;min-width:0;padding-top:30px;"><div style="font-size:10px;letter-spacing:0.2em;color:#E8D3A6;">TURNTABLE</div><div style="font-size:21px;">${tHtml}</div><div style="font-size:13px;">${aHtml}</div>${progressHTML()}${transportHTML(true)}</div></div>`; break;
            case 'JAPANESE_EDITORIAL': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:grid;grid-template-columns:36px 1fr 150px;gap:16px;align-items:stretch;">${hdr}<div style="border-right:1px solid rgba(255,255,255,0.16);writing-mode:vertical-rl;font-size:11px;letter-spacing:0.26em;color:var(--accent-primary);display:flex;align-items:center;justify-content:space-between;padding-right:6px;padding-top:34px;"><span>音楽・スタンバイ</span><span>ED-09</span></div><div style="display:flex;flex-direction:column;justify-content:space-between;padding-top:34px;"><div><div style="font-size:22px;font-weight:700;">${tHtml}</div><div style="font-size:13px;margin-top:4px;">${aHtml}</div>${alHtml}</div>${progressHTML()}${transportHTML(true)}</div><div style="display:flex;align-items:center;justify-content:center;padding-top:26px;">${artHTML('', 'width:142px;height:180px;border-radius:14px;')}</div></div>`; break;
            case 'PRECISION_HARDWARE': html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;gap:16px;align-items:center;padding-top:38px;">${artHTML('', 'width:108px;height:108px;border-radius:12px;')}<div style="flex:1;min-width:0;"><div style="font-size:17px;">${tHtml}</div><div style="font-size:12px;margin-top:4px;">${aHtml}</div><div style="margin-top:10px;display:flex;gap:3px;height:9px;">${Array.from({ length: 16 }).map((_, i) => `<div style="flex:1;background:${p.isPlaying && i < 12 ? (i > 12 ? '#FF9D91' : i > 9 ? '#E8D3A6' : '#A8E6CF') : 'rgba(255,255,255,0.08)'};border-radius:2px;"></div>`).join('')}</div></div></div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'PRISM_VEIL': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;box-shadow:-8px 0 32px rgba(242,181,208,0.22),8px 0 32px rgba(117,230,247,0.22);display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;align-items:center;gap:18px;padding-top:34px;">${artHTML('', 'width:142px;height:142px;box-shadow:-4px -4px 0 rgba(199,167,255,0.45),4px 4px 0 rgba(117,230,247,0.45);')}<div style="flex:1;min-width:0;"><span style="font-size:10px;letter-spacing:0.2em;color:#75E6F7;">PRISM VEIL</span><div style="font-size:21px;margin-top:4px;">${tHtml}</div><div style="font-size:13px;margin-top:4px;">${aHtml}</div></div></div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'KINETIC_TAPE': {
                const lSpool = (68 - ratio * 22).toFixed(1), rSpool = (46 + ratio * 22).toFixed(1);
                const spinCls = p.isPlaying ? 'spinning' : 'spinning paused-spin';
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">${hdr}
                    <div class="cassette-shell">
                        <span class="cassette-screw tl"></span><span class="cassette-screw tr"></span><span class="cassette-screw bl"></span><span class="cassette-screw br"></span>
                        <div class="cassette-label">
                            <div class="cassette-label-top"><span>SIDE A · TYPE II CHROME</span><span>${SB.formatTimeMs(p.durationMs)}</span></div>
                            <div class="cassette-window">
                                <div id="tape-reel-l" class="tape-reel" style="--spool-size:${lSpool}%;">
                                    <div class="tape-wound"></div>
                                    <div class="tape-hub ${spinCls}"><span></span><span></span><span></span></div>
                                </div>
                                <div class="cassette-center-art">${artHTML('', 'width:58px;height:58px;border-radius:8px;')}</div>
                                <div id="tape-reel-r" class="tape-reel" style="--spool-size:${rSpool}%;">
                                    <div class="tape-wound"></div>
                                    <div class="tape-hub ${spinCls}"><span></span><span></span><span></span></div>
                                </div>
                            </div>
                            <div class="cassette-label-meta">
                                <div style="font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${tHtml}</div>
                                <div style="font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${aHtml}</div>
                            </div>
                        </div>
                        <div class="cassette-bridge">
                            <span class="tape-pin"></span>
                            <span class="tape-ribbon ${p.isPlaying ? 'moving' : ''}"></span>
                            <span class="tape-head"></span>
                            <span class="tape-pin"></span>
                        </div>
                    </div>
                    ${progressHTML()}${transportHTML()}
                </div>`;
                break;
            }
            case 'AMBIENT_ZEN': html = `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;position:relative;">${hdr}<div style="padding:12px;border-radius:50%;border:1px solid rgba(199,167,255,0.42);box-shadow:0 0 36px var(--art-glow);margin-top:26px;">${artHTML('breathing-art', 'width:138px;height:138px;border-radius:50%;')}</div><div style="text-align:center;"><div style="font-size:20px;font-weight:300;">${tHtml}</div><div style="font-size:12.5px;opacity:0.78;margin-top:4px;">${aHtml}</div></div><div style="width:74%;">${progressHTML()}</div>${transportHTML(true)}</div>`; break;
            case 'NEURAL_GLASS': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;gap:14px;align-items:center;padding-top:34px;">${artHTML('', 'width:108px;height:108px;border-radius:18px;')}<div><div style="font-size:20px;">${tHtml}</div><div style="font-size:13px;margin-top:4px;">${aHtml}</div><div style="margin-top:6px;">${eqHTML()}</div></div></div><svg viewBox="0 0 300 45" style="width:100%;height:40px;stroke:var(--accent-primary);fill:none;stroke-width:1.8;"><path d="M 0 22 Q 35 4, 70 22 T 140 22 T 210 22 T 280 22 L 300 22" /><circle cx="70" cy="22" r="3.5" fill="#75E6F7"/><circle cx="140" cy="22" r="3.5" fill="#C7A7FF"/><circle cx="210" cy="22" r="3.5" fill="#F2B5D0"/></svg>${progressHTML()}${transportHTML()}</div>`; break;
            case 'QUANTUM_DISC': { const dash = (ratio * 534).toFixed(1); html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:grid;grid-template-columns:188px 1fr;gap:16px;align-items:center;">${hdr}<div style="position:relative;width:182px;height:182px;display:flex;align-items:center;justify-content:center;margin-top:20px;"><svg viewBox="0 0 200 200" style="position:absolute;inset:0;transform:rotate(-90deg);"><circle cx="100" cy="100" r="85" stroke="rgba(255,255,255,0.12)" stroke-width="6" fill="none"/><circle cx="100" cy="100" r="85" stroke="var(--accent-primary)" stroke-width="6" fill="none" stroke-dasharray="${dash} 534" stroke-linecap="round"/></svg>${artHTML('', 'width:126px;height:126px;border-radius:50%;')}</div><div style="display:flex;flex-direction:column;gap:10px;min-width:0;padding-top:32px;"><span style="font-size:10px;letter-spacing:0.2em;color:var(--accent-primary);">QUANTUM DISC</span><div style="font-size:21px;">${tHtml}</div><div style="font-size:13px;">${aHtml}</div>${progressHTML()}${transportHTML(true)}</div></div>`; break; }
            case 'ECLIPSE_HORIZON': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(circle at 50% 34%, var(--art-glow), #030306 70%);">${hdr}<div style="display:flex;justify-content:center;padding-top:28px;"><div style="width:142px;height:142px;border-radius:50%;box-shadow:0 0 46px 10px var(--art-glow);display:flex;align-items:center;justify-content:center;">${artHTML('', 'width:136px;height:136px;border-radius:50%;')}</div></div><div style="text-align:center;"><div style="font-size:21px;">${tHtml}</div><div style="font-size:13px;margin-top:3px;">${aHtml}</div></div>${progressHTML()}${transportHTML()}</div>`; break;
        }
        stage.innerHTML = html;
        const ab = stage.querySelector('[data-action="toggle-art"]'); if (ab) ab.addEventListener('click', (e) => { e.stopPropagation(); SB.State.music.artworkExpanded = !SB.State.music.artworkExpanded; ab.classList.toggle('expanded', SB.State.music.artworkExpanded); SB.haptic(); });
        stage.querySelectorAll('[data-action="track-info"]').forEach(el => el.addEventListener('click', () => SB.openTrackModal('info')));
        const rail = stage.querySelector('[data-action="seek"]'); if (rail) rail.addEventListener('click', (e) => { const rect = rail.getBoundingClientRect(); const pos = Math.floor(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * SB.Playback.durationMs); SB.Playback.progressMs = pos; SB.spotifySeek(pos); SB.renderMusicPlayer(); SB.haptic(); });
        stage.querySelectorAll('[data-mctrl]').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); SB.haptic(); SB.handleMusicCommand(btn.dataset.mctrl); }));
        stage.querySelectorAll('[data-util]').forEach(btn => btn.addEventListener('click', (e) => {
            e.stopPropagation(); SB.haptic(); const u = btn.dataset.util;
            if (u === 'next-layout') { SB.cycleMusicLayout(1); return; }
            if (u === 'hide-tpl') SB.State.music.hideTemplate = !SB.State.music.hideTemplate;
            else if (u === 'hide-photo') SB.State.music.hidePhoto = !SB.State.music.hidePhoto;
            else if (u === 'lyrics') { SB.State.music.showLyrics = !SB.State.music.showLyrics; if (SB.State.music.showLyrics) SB.fetchSyncedLyrics(SB.Playback.title, SB.Playback.artist); }
            else if (u === 'volume') SB.State.music.showVolume = !SB.State.music.showVolume;
            SB.renderMusicPlayer(); SB.saveState();
        }));
        const vs = document.getElementById('live-vol-slider'); if (vs) vs.addEventListener('input', (e) => { const pct = parseInt(e.target.value, 10); if (window.AndroidBridge && window.AndroidBridge.setMediaVolumePercent) window.AndroidBridge.setMediaVolumePercent(pct); if (navigator.onLine && SB.State.spotify.accessToken) SB.spotifyFetch(`/me/player/volume?volume_percent=${pct}`, { method: 'PUT' }); });
        if (SB.State.music.showLyrics) SB.syncActiveLyricLine();
    };

    SB.openTrackModal = function (mode) {
        const modal = document.getElementById('track-detail-modal'), title = document.getElementById('modal-title'), body = document.getElementById('modal-body-content'); modal.classList.remove('hidden');
        if (mode === 'queue') {
            title.textContent = 'Upcoming Queue';
            body.innerHTML = !SB.Playback.queue.length ? `<p style="color:var(--color-secondary);font-size:13px;">No upcoming tracks in queue.</p>` : SB.Playback.queue.map((t, i) => `<div class="track-list-row"><div style="flex:1;"><div style="font-size:14px;font-weight:600;">${i + 1}. ${SB.escapeHtml(t.name)}</div><div style="font-size:12px;color:var(--color-secondary);">${SB.escapeHtml(t.artist)}</div></div><button class="lux-icon-btn" data-rmq="${i}">✕</button></div>`).join('');
            body.querySelectorAll('[data-rmq]').forEach(b => b.addEventListener('click', () => { SB.Playback.queue.splice(parseInt(b.dataset.rmq, 10), 1); SB.openTrackModal('queue'); }));
        } else {
            title.textContent = 'Track Telemetry';
            body.innerHTML = `<div style="display:flex;gap:14px;align-items:center;margin-bottom:14px;"><img src="${SB.Playback.artworkUrl || 'standby_logo.png'}" style="width:82px;height:82px;border-radius:14px;object-fit:cover;"/><div><div style="font-size:17px;font-weight:600;">${SB.escapeHtml(SB.Playback.title)}</div><div style="font-size:13px;color:var(--color-artist);margin-top:4px;">${SB.escapeHtml(SB.Playback.artist)}</div><div style="font-size:11px;color:var(--color-secondary);margin-top:4px;">${SB.escapeHtml(SB.Playback.album)}</div></div></div><div class="control-group"><div class="control-row"><span>Mode</span><strong>${SB.Playback.offlineMode ? 'Offline MediaSession' : 'Spotify Web API'}</strong></div><div class="control-row"><span>Device</span><strong>${SB.escapeHtml(SB.Playback.deviceName)}</strong></div></div>`;
        }
    };

    const REDIRECT_URI = 'standby://spotify-callback';
    const SCOPES = 'user-read-playback-state user-modify-playback-state user-read-currently-playing user-read-recently-played user-library-read user-library-modify playlist-read-private playlist-read-collaborative playlist-modify-public playlist-modify-private user-top-read user-follow-read';
    SB.startSpotifyPKCE = async function () {
        const cid = (SB.State.spotify.clientId || '').trim(); if (!cid) { if (SB.openSettings) SB.openSettings('spotify'); return; }
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', verifier = Array.from(crypto.getRandomValues(new Uint8Array(64))).map(x => chars[x % chars.length]).join(''); SB.State.spotify.codeVerifier = verifier; SB.saveState();
        let challenge = ''; if (window.AndroidBridge && window.AndroidBridge.sha256Base64Url) challenge = window.AndroidBridge.sha256Base64Url(verifier); else if (window.crypto && window.crypto.subtle) { const dig = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)); challenge = btoa(String.fromCharCode(...new Uint8Array(dig))).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_'); }
        const url = `https://accounts.spotify.com/authorize?` + new URLSearchParams({ client_id: cid, response_type: 'code', redirect_uri: REDIRECT_URI, code_challenge_method: 'S256', code_challenge: challenge, scope: SCOPES });
        if (window.AndroidBridge && window.AndroidBridge.openExternalAuthUrl) window.AndroidBridge.openExternalAuthUrl(url); else window.location.href = url;
    };
    window.handleSpotifyAuthCode = async function (code) {
        try { const res = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: SB.State.spotify.clientId.trim(), grant_type: 'authorization_code', code, redirect_uri: REDIRECT_URI, code_verifier: SB.State.spotify.codeVerifier }) }); const d = await res.json(); if (d.access_token) { SB.State.spotify.accessToken = d.access_token; if (d.refresh_token) SB.State.spotify.refreshToken = d.refresh_token; SB.State.spotify.tokenExpiry = Date.now() + ((d.expires_in || 3600) * 1000); SB.saveState(); SB.Playback.connected = true; await SB.pollSpotify(); if (SB.renderSpotifyBrowser) SB.renderSpotifyBrowser(); } } catch (e) {}
    };
    window.handleSpotifyAuthError = function () {};

    SB.spotifyFetch = async function (ep, opts = {}) {
        if (!navigator.onLine || !SB.State.spotify.accessToken) return null;
        try {
            if (Date.now() >= SB.State.spotify.tokenExpiry - 60000 && SB.State.spotify.refreshToken) { const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: SB.State.spotify.refreshToken, client_id: SB.State.spotify.clientId }) }); const rd = await r.json(); if (rd.access_token) { SB.State.spotify.accessToken = rd.access_token; SB.State.spotify.tokenExpiry = Date.now() + ((rd.expires_in || 3600) * 1000); SB.saveState(); } }
            const res = await fetch(`https://api.spotify.com/v1${ep}`, { ...opts, headers: { Authorization: `Bearer ${SB.State.spotify.accessToken}`, 'Content-Type': 'application/json', ...(opts.headers || {}) } });
            if (res.status === 204) return {}; return res.ok ? res.json().catch(() => ({})) : null;
        } catch (e) { return null; }
    };
    SB.pollOfflineMedia = function () {
        if (!window.AndroidBridge || !window.AndroidBridge.getOfflineMediaStateJson) return false;
        try {
            const loc = JSON.parse(window.AndroidBridge.getOfflineMediaStateJson()); if (!loc || !loc.available) return false;
            SB.Playback.offlineMode = true; SB.Playback.isPlaying = !!loc.isPlaying; SB.Playback.progressMs = loc.progressMs || 0; SB.Playback.durationMs = loc.durationMs || 200000; SB.Playback.deviceName = loc.packageName === 'com.spotify.music' ? 'Spotify (Offline Local)' : 'This Device (Offline)';
            const key = `LOCAL::${loc.title}::${loc.artist}`;
            if (key !== SB.Playback.trackId) { SB.Playback.trackId = key; SB.Playback.trackUri = ''; SB.Playback.title = loc.title || 'Playing Offline'; SB.Playback.artist = loc.artist || ''; SB.Playback.album = loc.album || ''; SB.Playback.artworkUrl = loc.artworkDataUrl || ''; SB.extractColors(SB.Playback.artworkUrl); SB.renderMusicPlayer(); if (SB.wakeDynamicIsland) SB.wakeDynamicIsland(4000); } else SB.updateLiveProgressDOM();
            return true;
        } catch (e) { return false; }
    };
    SB.pollSpotify = async function () {
        if (navigator.onLine && SB.State.spotify.accessToken) {
            const d = await SB.spotifyFetch('/me/player');
            if (d && d.item) {
                SB.Playback.connected = true; SB.Playback.offlineMode = false; SB.Playback.isPlaying = !!d.is_playing; SB.Playback.progressMs = d.progress_ms || 0; SB.Playback.durationMs = d.item.duration_ms || 200000; SB.Playback.shuffle = !!d.shuffle_state; SB.Playback.repeatMode = d.repeat_state || 'off'; SB.Playback.deviceName = (d.device && d.device.name) || 'Spotify Connect';
                const tid = d.item.id || '', art = ((d.item.album && d.item.album.images && d.item.album.images[0]) || {}).url || '';
                SB.Playback.trackUri = d.item.uri || '';
                if (tid !== SB.Playback.trackId) { SB.Playback.trackId = tid; SB.Playback.title = d.item.name || 'Track'; SB.Playback.artist = (d.item.artists || []).map(a => a.name).join(', '); SB.Playback.album = (d.item.album && d.item.album.name) || ''; SB.Playback.artworkUrl = art; SB.extractColors(art); if (SB.State.music.showLyrics) SB.fetchSyncedLyrics(SB.Playback.title, SB.Playback.artist); if (tid) { const lk = await SB.spotifyFetch(`/me/tracks/contains?ids=${tid}`); if (Array.isArray(lk)) SB.Playback.liked = !!lk[0]; } SB.renderMusicPlayer(); if (SB.wakeDynamicIsland) SB.wakeDynamicIsland(4000); } else SB.updateLiveProgressDOM();
                return;
            }
        }
        SB.pollOfflineMedia();
    };
    SB.spotifySeek = async (ms) => { if (SB.Playback.offlineMode || !navigator.onLine || !SB.State.spotify.accessToken) { if (window.AndroidBridge && window.AndroidBridge.sendOfflineMediaCommand) window.AndroidBridge.sendOfflineMediaCommand('SEEK', ms); return; } const ok = await SB.spotifyFetch(`/me/player/seek?position_ms=${ms}`, { method: 'PUT' }); if (!ok && window.AndroidBridge && window.AndroidBridge.sendOfflineMediaCommand) window.AndroidBridge.sendOfflineMediaCommand('SEEK', ms); };
    SB.handleMusicCommand = async function (cmd) {
        const p = SB.Playback, useOff = p.offlineMode || !navigator.onLine || !SB.State.spotify.accessToken, sendLoc = (c) => window.AndroidBridge && window.AndroidBridge.sendOfflineMediaCommand && window.AndroidBridge.sendOfflineMediaCommand(c, 0);
        if (cmd === 'playpause' || cmd === 'pause' || cmd === 'play') {
            p.isPlaying = cmd === 'pause' ? false : (cmd === 'play' ? true : !p.isPlaying); SB.renderMusicPlayer();
            if (useOff) sendLoc(p.isPlaying ? 'PLAY' : 'PAUSE'); else { const r = await SB.spotifyFetch(p.isPlaying ? '/me/player/play' : '/me/player/pause', { method: 'PUT' }); if (!r) sendLoc(p.isPlaying ? 'PLAY' : 'PAUSE'); }
        } else if (cmd === 'next') { if (useOff) { sendLoc('NEXT'); setTimeout(SB.pollOfflineMedia, 350); } else { const r = await SB.spotifyFetch('/me/player/next', { method: 'POST' }); if (!r) sendLoc('NEXT'); setTimeout(SB.pollSpotify, 350); } }
        else if (cmd === 'prev') { if (useOff) { sendLoc('PREV'); setTimeout(SB.pollOfflineMedia, 350); } else { const r = await SB.spotifyFetch('/me/player/previous', { method: 'POST' }); if (!r) sendLoc('PREV'); setTimeout(SB.pollSpotify, 350); } }
        else if (cmd === 'shuffle') { p.shuffle = !p.shuffle; SB.renderMusicPlayer(); await SB.spotifyFetch(`/me/player/shuffle?state=${p.shuffle}`, { method: 'PUT' }); }
        else if (cmd === 'repeat') { const ms = ['off', 'context', 'track']; p.repeatMode = ms[(ms.indexOf(p.repeatMode) + 1) % 3]; SB.renderMusicPlayer(); await SB.spotifyFetch(`/me/player/repeat?state=${p.repeatMode}`, { method: 'PUT' }); }
        else if (cmd === 'like') { p.liked = !p.liked; SB.renderMusicPlayer(); if (p.trackId && !p.offlineMode) await SB.spotifyFetch(`/me/tracks?ids=${p.trackId}`, { method: p.liked ? 'PUT' : 'DELETE' }); }
        else if (cmd === 'queue') { const qd = await SB.spotifyFetch('/me/player/queue'); if (qd && Array.isArray(qd.queue)) p.queue = qd.queue.map(x => ({ name: x.name, artist: (x.artists || []).map(a => a.name).join(', '), uri: x.uri })); SB.openTrackModal('queue'); }
    };

    function renderClockStage() {
        const stage = document.getElementById('clock-stage'); if (!stage) return;
        const idx = SB.State.clock.layoutIndex % SB.CLOCK_LAYOUTS.length, id = (SB.CLOCK_LAYOUTS[idx] || SB.CLOCK_LAYOUTS[0]).id;
        const { now, hh, hhClean, mm, ss, ampm, is24, sec, dName, mName, dNum, yr, dLine, main, ampmBadge } = getClockParts();
        const cornerBtn = (SB.State.navigation.layoutLocked ? '' : `<button class="layout-corner-btn" data-cnext="1" title="Switch Clock Layout">${SB.SVG.layout}<span>${idx + 1}/${SB.CLOCK_LAYOUTS.length}</span></button>`) + rightBgBtnHTML();
        let html = '';
        switch (id) {
            case 'MINIMAL_FLOW': html = `<div style="text-align:center;"><div class="clock-digits" style="font-size:clamp(54px,11vw,112px);">${main}${ampmBadge}</div><div class="clock-date-line" style="font-size:13px;margin-top:12px;">${dLine}</div></div>`; break;
            case 'DIGITAL_GRID': html = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;width:90%;max-width:400px;"><div class="glass-surface" style="padding:22px;text-align:center;"><div style="font-size:10px;color:var(--color-secondary);">HOURS</div><div class="clock-digits" style="font-size:60px;">${hh}</div></div><div class="glass-surface" style="padding:22px;text-align:center;"><div style="font-size:10px;color:var(--color-secondary);">MINUTES</div><div class="clock-digits" style="font-size:60px;">${mm}</div></div><div class="glass-surface" style="grid-column:span 2;padding:12px 18px;display:flex;justify-content:space-between;"><span class="clock-date-line" style="font-size:11px;">${dLine}</span><span style="color:var(--accent-primary);font-size:13px;">${sec ? ss + 's ' : ''}${is24 ? '24H' : ampm}</span></div></div>`; break;
            case 'ORBITAL_CLOCK': html = `<div style="position:relative;width:242px;height:242px;display:flex;align-items:center;justify-content:center;"><div style="position:absolute;inset:0;border-radius:50%;border:1px dashed rgba(199,167,255,0.45);"></div><div style="position:absolute;inset:0;transform:rotate(${now.getSeconds() * 6}deg);"><div style="width:12px;height:12px;border-radius:50%;background:var(--accent-primary);margin:0 auto;transform:translateY(-6px);box-shadow:0 0 14px var(--accent-primary);"></div></div><div style="text-align:center;"><div class="clock-digits" style="font-size:48px;">${hhClean}:${mm}${ampmBadge}</div><div class="clock-date-line" style="font-size:11px;margin-top:8px;">${dName} · ${dNum}</div></div></div>`; break;
            case 'GLASS_CLOCK': html = `<div class="glass-surface" style="padding:36px 46px;text-align:center;"><div class="clock-date-line" style="font-size:12px;margin-bottom:10px;">${dLine}</div><div class="clock-digits" style="font-size:clamp(50px,10vw,96px);">${main}${ampmBadge}</div></div>`; break;
            case 'TYPOGRAPHIC': html = `<div style="text-align:left;width:88%;"><div style="font-size:12px;letter-spacing:0.24em;color:var(--accent-primary);">${dName} · ${is24 ? '24H' : ampm}</div><div class="clock-digits" style="font-size:clamp(60px,12vw,116px);line-height:0.92;margin:6px 0;">${hh}.${mm}</div><div class="clock-date-line" style="font-size:13px;">${mName} ${dNum}, ${yr} ${sec ? '· ' + ss : ''}</div></div>`; break;
            case 'ANALOG_MINIMAL': { const sd = now.getSeconds() * 6, md = now.getMinutes() * 6 + now.getSeconds() * 0.1, hd = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5; html = `<div class="glass-surface" style="width:236px;height:236px;border-radius:50%;position:relative;display:flex;align-items:center;justify-content:center;">${Array.from({ length: 12 }).map((_, i) => `<div style="position:absolute;inset:10px;transform:rotate(${i * 30}deg);"><div style="width:2px;height:8px;background:rgba(255,255,255,0.45);margin:0 auto;"></div></div>`).join('')}<div style="position:absolute;width:4px;height:54px;background:#FFF;border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${hd}deg);"></div><div style="position:absolute;width:3px;height:78px;background:var(--accent-primary);border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${md}deg);"></div>${sec ? `<div style="position:absolute;width:1.5px;height:86px;background:#75E6F7;transform-origin:bottom center;bottom:50%;transform:rotate(${sd}deg);"></div>` : ''}<div style="width:10px;height:10px;border-radius:50%;background:#FFF;z-index:5;"></div><div class="clock-date-line" style="position:absolute;bottom:38px;font-size:10px;">${dName.slice(0, 3)} ${dNum}</div></div>`; break; }
            case 'LIQUID_PILL': html = `<div class="glass-surface" style="border-radius:999px;padding:24px 44px;display:flex;align-items:center;gap:20px;"><div class="clock-digits" style="font-size:56px;">${main}${ampmBadge}</div><div style="border-left:1px solid rgba(255,255,255,0.2);padding-left:16px;"><div class="clock-date-line" style="font-size:12px;">${dName}</div><div style="font-size:12px;color:var(--color-secondary);margin-top:4px;">${mName} ${dNum}, ${yr}</div></div></div>`; break;
            case 'DUAL_INFO': html = `<div class="glass-surface" style="width:92%;padding:24px;display:grid;grid-template-columns:1.2fr 0.8fr;gap:18px;align-items:center;"><div><div class="clock-digits" style="font-size:58px;">${main}${ampmBadge}</div><div class="clock-date-line" style="font-size:11px;margin-top:8px;">${dLine}</div></div><div style="border-left:1px solid rgba(255,255,255,0.12);padding-left:16px;display:flex;flex-direction:column;gap:8px;font-size:12px;"><div><span style="color:var(--color-secondary);">MODE:</span> ${is24 ? '24H' : '12H ' + ampm}</div><div><span style="color:var(--color-secondary);">SCENE:</span> ${SB.escapeHtml(SB.State.scenes.activeSceneId.replace('_', ' '))}</div><div><span style="color:var(--color-secondary);">AUDIO:</span> ${SB.Playback.isPlaying ? 'PLAYING' : 'STANDBY'}</div></div></div>`; break;
            case 'NEON_RING': html = `<div style="width:238px;height:238px;border-radius:50%;border:3px solid var(--accent-primary);box-shadow:0 0 34px rgba(199,167,255,0.45),inset 0 0 24px rgba(199,167,255,0.25);display:flex;flex-direction:column;align-items:center;justify-content:center;"><div class="clock-digits" style="font-size:48px;">${main}${ampmBadge}</div><div class="clock-date-line" style="font-size:11px;margin-top:8px;">${mName.slice(0, 3)} ${dNum} · ${dName.slice(0, 3)}</div></div>`; break;
            case 'FUTURISTIC_BARS': html = `<div class="glass-surface" style="width:90%;padding:22px;display:flex;flex-direction:column;gap:12px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="clock-digits" style="font-size:46px;">${main}${ampmBadge}</span><span class="clock-date-line" style="font-size:11px;">${dLine}</span></div><div><div style="font-size:10px;color:var(--color-secondary);margin-bottom:4px;">HOURS (${hh})</div><div class="progress-rail"><div class="progress-fill" style="width:${(now.getHours() / 24 * 100).toFixed(0)}%;"></div></div></div><div><div style="font-size:10px;color:var(--color-secondary);margin-bottom:4px;">MINUTES (${mm})</div><div class="progress-rail"><div class="progress-fill" style="width:${(now.getMinutes() / 60 * 100).toFixed(0)}%;"></div></div></div></div>`; break;
            case 'SUBTLE_BEAM': html = `<div style="width:90%;text-align:center;padding:24px 0;"><div class="clock-digits" style="font-size:clamp(54px,11vw,104px);">${main}${ampmBadge}</div><div style="width:70%;height:2px;margin:14px auto;background:linear-gradient(90deg,transparent,var(--accent-primary),var(--accent-ice),transparent);box-shadow:0 0 18px var(--accent-primary);"></div><div class="clock-date-line" style="font-size:13px;">${dLine}</div></div>`; break;
            case 'CORNER_STYLE': html = `<div style="width:100%;height:100%;padding:58px 22px 22px;display:flex;flex-direction:column;justify-content:space-between;"><div style="display:flex;justify-content:space-between;"><div class="clock-date-line" style="font-size:12px;">${dName}<br/><span style="color:var(--color-secondary);">${mName} ${dNum}, ${yr}</span></div><div style="font-size:11px;color:var(--accent-primary);border:1px solid rgba(199,167,255,0.4);padding:4px 12px;border-radius:999px;align-self:flex-start;">${is24 ? '24H' : ampm}</div></div><div style="align-self:flex-end;text-align:right;"><div class="clock-digits" style="font-size:clamp(56px,12vw,108px);">${main}${ampmBadge}</div></div></div>`; break;
            case 'FLIP_CLOCK': html = `<div style="display:flex;flex-direction:column;align-items:center;gap:14px;"><div class="flip-row"><div class="flip-card">${is24 ? '' : `<span class="flip-ampm">${ampm}</span>`}<div class="clock-digits" style="font-size:clamp(46px,9vw,78px);">${hh}</div></div><div class="flip-card"><div class="clock-digits" style="font-size:clamp(46px,9vw,78px);">${mm}</div></div>${sec ? `<div class="flip-card" style="min-width:60px;"><div class="clock-digits" style="font-size:clamp(34px,6vw,54px);color:var(--accent-primary);">${ss}</div></div>` : ''}</div><div class="clock-date-line" style="font-size:12px;">${dLine}</div></div>`; break;
            case 'NIXIE_GLOW': html = `<div style="display:flex;flex-direction:column;align-items:center;gap:14px;"><div class="flip-row"><div class="nixie-tube clock-digits" style="font-size:54px;">${hh}</div><span style="font-size:32px;color:#FF9E44;">:</span><div class="nixie-tube clock-digits" style="font-size:54px;">${mm}</div>${sec ? `<div class="nixie-tube clock-digits" style="font-size:34px;">${ss}</div>` : ''}</div><div class="clock-date-line" style="font-size:11px;color:#FFB35C;">${dLine} ${is24 ? '' : '· ' + ampm}</div></div>`; break;
            case 'WORD_EDITORIAL': html = `<div class="glass-surface" style="width:92%;padding:28px;display:flex;flex-direction:column;gap:8px;"><div style="font-size:11px;letter-spacing:0.3em;color:var(--accent-primary);">STANDBY EDITION · ${dName}</div><div class="clock-digits" style="font-size:clamp(54px,11vw,104px);font-style:italic;">${main}${ampmBadge}</div><div style="height:1px;background:linear-gradient(90deg,var(--accent-primary),transparent);margin:6px 0;"></div><div class="clock-date-line" style="font-size:12px;">${mName} ${dNum}, ${yr}</div></div>`; break;
            case 'SOLAR_ARC': { const dayPct = (now.getHours() * 60 + now.getMinutes()) / 1440, ang = Math.PI - (dayPct * Math.PI); html = `<div style="text-align:center;width:90%;"><svg viewBox="0 0 240 120" style="width:240px;height:110px;overflow:visible;"><path d="M 25 110 A 95 85 0 0 1 215 110" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${(120 + Math.cos(ang) * 95).toFixed(1)}" cy="${(110 - Math.sin(ang) * 85).toFixed(1)}" r="8" fill="var(--accent-primary)" style="filter:drop-shadow(0 0 10px var(--accent-primary));"/></svg><div class="clock-digits" style="font-size:clamp(52px,10vw,94px);margin-top:-18px;">${main}${ampmBadge}</div><div class="clock-date-line" style="font-size:12px;margin-top:8px;">${dLine}</div></div>`; break; }
            case 'STACKED_BRUTALIST': html = `<div style="display:flex;align-items:center;gap:18px;"><div style="display:flex;flex-direction:column;line-height:0.86;text-align:right;"><div class="clock-digits" style="font-size:clamp(68px,14vw,124px);">${hh}</div><div class="clock-digits" style="font-size:clamp(68px,14vw,124px);color:var(--accent-primary);">${mm}</div></div><div style="writing-mode:vertical-rl;font-size:12px;letter-spacing:0.24em;color:var(--color-secondary);">${dName} · ${mName.slice(0, 3)} ${dNum} ${is24 ? '' : '· ' + ampm}</div></div>`; break;
            case 'MATRIX_PULSE': html = `<div class="glass-surface" style="width:92%;padding:22px;"><div style="font-size:10px;color:#75E6F7;letter-spacing:0.16em;">SYS.CLOCK // ${is24 ? '24H' : ampm} // SYNC OK</div><div class="clock-digits" style="font-size:clamp(46px,9vw,84px);margin:12px 0;color:#A8E6CF;">${main}</div><div style="display:flex;gap:3px;height:6px;margin-bottom:10px;">${Array.from({ length: 20 }).map((_, i) => `<div style="flex:1;background:${i < Math.floor(now.getSeconds() / 3) ? '#75E6F7' : 'rgba(255,255,255,0.1)'};border-radius:2px;"></div>`).join('')}</div><div style="font-size:11px;color:var(--color-secondary);">${dLine}</div></div>`; break;
            case 'RADAR_SWEEP': html = `<div class="glass-surface" style="width:248px;height:248px;border-radius:50%;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;"><div class="radar-sweep-cone"></div><div style="position:absolute;inset:24px;border-radius:50%;border:1px solid rgba(255,255,255,0.12);"></div><div class="clock-digits" style="font-size:46px;z-index:2;">${hhClean}:${mm}${ampmBadge}</div><div class="clock-date-line" style="font-size:10px;margin-top:6px;z-index:2;">${dName.slice(0, 3)} ${dNum}</div></div>`; break;
            case 'GLASS_MONOLITH': html = `<div class="glass-surface" style="width:230px;padding:30px 22px;text-align:center;display:flex;flex-direction:column;gap:14px;align-items:center;"><span style="font-size:10px;padding:4px 12px;border-radius:999px;border:1px solid rgba(199,167,255,0.45);color:var(--accent-primary);">${dName}</span><div class="clock-digits" style="font-size:66px;line-height:0.95;">${hh}<br/>${mm}</div><div style="width:44px;height:2px;background:var(--accent-primary);"></div><div class="clock-date-line" style="font-size:11px;">${mName.slice(0, 3)} ${dNum}, ${yr} ${is24 ? '' : '· ' + ampm}</div></div>`; break;
            case 'HORIZON_SPLIT': html = `<div style="width:94%;height:84%;display:flex;flex-direction:column;justify-content:center;gap:14px;"><div style="text-align:center;"><div class="clock-digits" style="font-size:clamp(60px,13vw,118px);">${main}${ampmBadge}</div></div><div class="glass-surface" style="padding:14px 20px;display:flex;justify-content:space-between;align-items:center;"><span class="clock-date-line" style="font-size:12px;">${dLine}</span><span style="font-size:11px;color:var(--accent-ice);">${SB.Playback.isPlaying ? '♫ Playing' : 'StandBy'}</span></div></div>`; break;
            case 'CHRONO_LUXURY': { const sd = now.getSeconds() * 6, md = now.getMinutes() * 6 + now.getSeconds() * 0.1, hd = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5; html = `<div class="glass-surface" style="width:254px;height:254px;border-radius:50%;position:relative;display:flex;align-items:center;justify-content:center;border:2px solid rgba(232,211,166,0.55);">${Array.from({ length: 60 }).map((_, i) => `<div style="position:absolute;inset:8px;transform:rotate(${i * 6}deg);"><div style="width:${i % 5 === 0 ? 2 : 1}px;height:${i % 5 === 0 ? 10 : 5}px;background:${i % 5 === 0 ? '#E8D3A6' : 'rgba(255,255,255,0.22)'};margin:0 auto;"></div></div>`).join('')}<div style="position:absolute;right:40px;padding:3px 7px;border-radius:6px;background:rgba(0,0,0,0.65);border:1px solid rgba(232,211,166,0.45);font-size:11px;color:#E8D3A6;">${dNum}</div><div style="position:absolute;width:4px;height:58px;background:#FFF;border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${hd}deg);"></div><div style="position:absolute;width:2.5px;height:86px;background:#E8D3A6;border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${md}deg);"></div><div style="position:absolute;width:1.5px;height:94px;background:var(--accent-primary);transform-origin:bottom center;bottom:50%;transform:rotate(${sd}deg);"></div><div style="width:10px;height:10px;border-radius:50%;background:#E8D3A6;z-index:5;"></div></div>`; break; }
        }
        stage.innerHTML = cornerBtn + html;
        const cb = stage.querySelector('[data-cnext]'); if (cb) cb.addEventListener('click', (e) => { e.stopPropagation(); SB.State.clock.layoutIndex = (SB.State.clock.layoutIndex + 1) % SB.CLOCK_LAYOUTS.length; SB.haptic(); renderClockStage(); SB.saveState(); });
        const rb = stage.querySelector('[data-rbg]'); if (rb) rb.addEventListener('click', toggleRightPanelBg);
    }
    SB.renderClockStage = renderClockStage;

    function renderStopwatchStage(force = false) {
        const stage = document.getElementById('stopwatch-stage'); if (!stage) return;
        const st = getSwStatus(), idx = SB.State.stopwatch.layoutIndex % SB.STOPWATCH_LAYOUTS.length, bgH = !!SB.State.display.hideRightBg;
        const lid = (SB.STOPWATCH_LAYOUTS[idx] || SB.STOPWATCH_LAYOUTS[0]).id;
        const mainStr = SB.formatChronoMs(st.elapsedMs), lapStr = SB.formatChronoMs(Math.max(0, st.elapsedMs - st.lastLapTotalMs));
        const parts = mainStr.split(':'); let sHH = '', sMM = '', sSS = '', sCS = '';
        if (parts.length === 3) { sHH = parts[0]; sMM = parts[1]; const r = parts[2].split('.'); sSS = r[0]; sCS = r[1]; } else { sMM = parts[0]; const r = parts[1].split('.'); sSS = r[0]; sCS = r[1]; }

        const noFastPatch = ['FLIP_CHRONO', 'GLASS_CARDS', 'DUAL_RING', 'DIGITAL_MONOLITH', 'CHRONOGRAPH_PRO', 'ECLIPSE_CHRONO', 'ORBITAL_TIMER'];
        if (!force && lastSwLayout === idx && lastSwLaps === st.laps.length && lastSwRun === st.running && lastSwBgHidden === bgH && !noFastPatch.includes(lid)) {
            const m = document.getElementById('sw-live-main'), s = document.getElementById('sw-live-sub');
            if (m) m.textContent = mainStr; if (s) s.textContent = 'Lap: ' + lapStr;
            const bar = document.getElementById('sw-live-bar'); if (bar) bar.style.width = `${((st.elapsedMs % 60000) / 600).toFixed(1)}%`;
            return;
        }
        lastSwLayout = idx; lastSwLaps = st.laps.length; lastSwRun = st.running; lastSwBgHidden = bgH;
        const hdr = (SB.State.navigation.layoutLocked ? '' : `<button class="layout-corner-btn" data-swnext="1" title="Switch Stopwatch Face">${SB.SVG.layout}<span>${idx + 1}/${SB.STOPWATCH_LAYOUTS.length}</span></button>`) + rightBgBtnHTML();
        const lapsHTML = (laps) => {
            if (!laps || !laps.length) return `<div class="sw-laps-empty" style="font-size:12px;color:var(--color-secondary);text-align:center;">No laps recorded yet</div>`;
            let best = Infinity, slow = 0; laps.forEach(l => { if (l.lapMs < best) best = l.lapMs; if (l.lapMs > slow) slow = l.lapMs; });
            return `<div class="sw-laps-list" style="max-height:100px;overflow-y:auto;width:100%;">${laps.slice().reverse().map(l => `<div style="display:flex;justify-content:space-between;padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;font-variant-numeric:tabular-nums;"><span>#${l.index} ${laps.length > 1 && l.lapMs === best ? '<span class="lap-badge-best">BEST</span>' : ''} ${laps.length > 1 && l.lapMs === slow ? '<span class="lap-badge-slow">SLOW</span>' : ''}</span><span>+${SB.formatChronoMs(l.lapMs)}</span><span style="color:var(--color-secondary);">${SB.formatChronoMs(l.splitMs)}</span></div>`).join('')}</div>`;
        };
        const swCtrlsHTML = (curSt) => {
            const pAct = curSt.running ? 'PAUSE' : (curSt.elapsedMs > 0 ? 'RESUME' : 'START'), pLbl = curSt.running ? 'Pause' : (curSt.elapsedMs > 0 ? 'Resume' : 'Start');
            return `<div class="sw-ctrl-row" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px;"><button class="lux-btn lux-btn-accent" data-sw="${pAct}" style="min-width:86px;">${pLbl}</button><button class="lux-btn" data-sw="LAP">Lap</button><button class="lux-btn lux-btn-danger" data-sw="RESET">Reset</button><button class="lux-btn" data-sw="POMO">Focus ↓</button><button class="lux-btn" data-sw="HISTORY">History</button></div>`;
        };
        const secAngle = ((st.elapsedMs % 60000) / 60000) * 360;
        let bestLapMs = st.laps.length ? Math.min(...st.laps.map(l => l.lapMs)) : 0;
        let html = '';

        switch (lid) {
            case 'CHRONOGRAPH_PRO':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:34px;position:relative;width:176px;height:176px;border-radius:50%;border:2px solid rgba(255,255,255,0.16);display:flex;flex-direction:column;align-items:center;justify-content:center;">${Array.from({ length: 12 }).map((_, i) => `<div style="position:absolute;inset:5px;transform:rotate(${i * 30}deg);"><div style="width:2px;height:7px;background:rgba(199,167,255,0.6);margin:0 auto;"></div></div>`).join('')}<div style="position:absolute;inset:10px;transform:rotate(${secAngle}deg);"><div style="width:2px;height:12px;background:#75E6F7;margin:0 auto;border-radius:2px;box-shadow:0 0 8px #75E6F7;"></div></div><div class="clock-digits" style="font-size:26px;">${mainStr}</div><div style="font-size:10px;color:var(--accent-ice);margin-top:4px;">LAP ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'ORBITAL_TIMER':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:36px;position:relative;width:166px;height:166px;border-radius:50%;border:1px dashed rgba(199,167,255,0.45);display:flex;flex-direction:column;align-items:center;justify-content:center;"><div style="position:absolute;inset:0;transform:rotate(${secAngle}deg);"><div style="width:12px;height:12px;border-radius:50%;background:var(--accent-primary);margin:-6px auto 0;box-shadow:0 0 14px var(--accent-primary);"></div></div><div class="clock-digits" style="font-size:27px;">${mainStr}</div><div style="font-size:10px;color:var(--color-secondary);margin-top:4px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'DIGITAL_MONOLITH':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;">${hdr}<div style="margin-top:38px;text-align:center;line-height:0.92;"><div class="clock-digits" style="font-size:52px;">${sMM}</div><div class="clock-digits" style="font-size:52px;color:var(--accent-primary);">${sSS}</div><div class="clock-digits" style="font-size:24px;color:var(--accent-ice);">.${sCS}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'LIQUID_CHRONO':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;border-radius:46px 18px 46px 18px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;padding:18px;border-radius:999px;background:rgba(199,167,255,0.08);border:1px solid rgba(199,167,255,0.28);text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:44px;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:var(--accent-ice);margin-top:4px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'MECHANICAL_DECK':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.14);border-radius:16px;padding:16px;"><div style="display:flex;justify-content:space-between;font-size:10px;letter-spacing:0.16em;color:${st.running ? '#4ADE80' : '#E8D3A6'};margin-bottom:6px;"><span>● DECK ${st.running ? 'RUNNING' : 'STANDBY'}</span><span>CH-01</span></div><div id="sw-live-main" class="clock-digits" style="font-size:44px;text-align:center;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:var(--color-secondary);text-align:center;margin-top:6px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'LINEAR_TIMELINE':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:40px;"><div id="sw-live-main" class="clock-digits" style="font-size:clamp(42px,8vw,68px);text-align:center;">${mainStr}</div><div style="display:flex;justify-content:space-between;font-size:10px;color:var(--color-secondary);margin:10px 0 4px;"><span>00s</span><span id="sw-live-sub">Lap: ${lapStr}</span><span>60s</span></div><div class="progress-rail" style="height:10px;"><div id="sw-live-bar" class="progress-fill" style="width:${((st.elapsedMs % 60000) / 600).toFixed(1)}%;"></div></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'ECLIPSE_CHRONO':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;background:radial-gradient(circle at 50% 38%, rgba(199,167,255,0.2), #030306 72%);">${hdr}<div style="margin-top:36px;width:168px;height:168px;border-radius:50%;box-shadow:0 0 38px 6px var(--art-glow),inset 0 0 24px rgba(0,0,0,0.9);border:1.5px solid rgba(255,255,255,0.28);display:flex;flex-direction:column;align-items:center;justify-content:center;"><div class="clock-digits" style="font-size:28px;">${mainStr}</div><div style="font-size:10px;color:var(--accent-primary);margin-top:4px;">LAP ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'SPLIT_PRECISION':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:40px;display:grid;grid-template-columns:1.25fr 0.75fr;gap:12px;align-items:center;"><div style="padding:14px;border-radius:16px;background:rgba(255,255,255,0.04);"><div style="font-size:10px;color:var(--accent-primary);letter-spacing:0.14em;">TOTAL TIME</div><div id="sw-live-main" class="clock-digits" style="font-size:38px;margin-top:4px;">${mainStr}</div></div><div style="padding:14px;border-radius:16px;background:rgba(255,255,255,0.04);"><div style="font-size:10px;color:var(--accent-ice);">CURRENT LAP</div><div id="sw-live-sub" style="font-size:18px;font-weight:700;margin-top:4px;">${lapStr}</div><div style="font-size:10px;color:#A8E6CF;margin-top:4px;">Best: ${bestLapMs ? SB.formatChronoMs(bestLapMs) : '--'}</div></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'FLIP_CHRONO':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:42px;text-align:center;"><div class="flip-row">${sHH ? `<div class="flip-card" style="min-width:62px;padding:12px 8px;"><div class="clock-digits" style="font-size:34px;">${sHH}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">HR</div></div>` : ''}<div class="flip-card" style="min-width:62px;padding:12px 8px;"><div class="clock-digits" style="font-size:34px;">${sMM}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">MIN</div></div><div class="flip-card" style="min-width:62px;padding:12px 8px;"><div class="clock-digits" style="font-size:34px;">${sSS}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">SEC</div></div><div class="flip-card" style="min-width:52px;padding:12px 8px;"><div class="clock-digits" style="font-size:28px;color:var(--accent-primary);">${sCS}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">CS</div></div></div><div id="sw-live-sub" style="font-size:11px;color:var(--accent-ice);margin-top:10px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'NIXIE_CHRONO':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:44px;text-align:center;"><div id="sw-live-main" class="nixie-tube clock-digits" style="display:inline-block;font-size:40px;padding:14px 22px;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:#FFB35C;margin-top:8px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'RADAR_CHRONO':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:38px;width:170px;height:170px;border-radius:50%;border:2px solid rgba(199,167,255,0.45);position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;"><div class="radar-sweep-cone" style="${st.running ? '' : 'animation-play-state:paused;'}"></div><div id="sw-live-main" class="clock-digits" style="font-size:26px;z-index:2;">${mainStr}</div><div id="sw-live-sub" style="font-size:10px;color:var(--accent-ice);z-index:2;margin-top:4px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'NEON_TELEMETRY':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;"><div style="display:flex;justify-content:space-between;font-size:10px;letter-spacing:0.16em;color:#75E6F7;margin-bottom:6px;"><span>F1 PIT TELEMETRY</span><span>LAPS: ${st.laps.length}</span></div><div id="sw-live-main" class="clock-digits" style="font-size:48px;color:#FFFFFF;text-shadow:0 0 18px rgba(117,230,247,0.45);">${mainStr}</div><div style="display:flex;gap:10px;margin-top:8px;font-size:11px;"><span class="lap-badge-best">BEST ${bestLapMs ? SB.formatChronoMs(bestLapMs) : '--:--'}</span><span id="sw-live-sub" style="color:var(--accent-ice);">CUR ${lapStr}</span></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'MINIMAL_VAPOR':
                html = `<div style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">${hdr}<div style="margin-top:44px;text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:clamp(46px,9vw,78px);font-weight:200;">${mainStr}</div><div style="width:60%;height:1px;background:linear-gradient(90deg,transparent,var(--accent-primary),transparent);margin:10px auto;"></div><div id="sw-live-sub" style="font-size:11px;color:var(--color-secondary);">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'MATRIX_CHRONO':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;"><div style="font-size:10px;color:#A8E6CF;letter-spacing:0.16em;">SYS.CHRONO // ${st.running ? 'ACTIVE' : 'IDLE'}</div><div id="sw-live-main" class="clock-digits" style="font-size:44px;color:#A8E6CF;margin:6px 0;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:#75E6F7;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'HORIZON_PULSE':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:40px;text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:48px;">${mainStr}</div><div class="progress-rail" style="height:4px;margin:10px 0;"><div id="sw-live-bar" class="progress-fill" style="width:${((st.elapsedMs % 60000) / 600).toFixed(1)}%;"></div></div><div id="sw-live-sub" style="font-size:12px;color:var(--accent-primary);">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'DUAL_RING': {
                const d1 = (((st.elapsedMs % 60000) / 60000) * 440).toFixed(1), d2 = (((st.elapsedMs % 1000) / 1000) * 352).toFixed(1);
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:36px;position:relative;width:168px;height:168px;display:flex;flex-direction:column;align-items:center;justify-content:center;"><svg viewBox="0 0 170 170" style="position:absolute;inset:0;transform:rotate(-90deg);"><circle cx="85" cy="85" r="70" stroke="rgba(255,255,255,0.08)" stroke-width="5" fill="none"/><circle cx="85" cy="85" r="70" stroke="var(--accent-primary)" stroke-width="5" fill="none" stroke-dasharray="${d1} 440"/><circle cx="85" cy="85" r="56" stroke="rgba(255,255,255,0.08)" stroke-width="4" fill="none"/><circle cx="85" cy="85" r="56" stroke="var(--accent-ice)" stroke-width="4" fill="none" stroke-dasharray="${d2} 352"/></svg><div class="clock-digits" style="font-size:22px;">${mainStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            }
            case 'GLASS_CARDS':
                html = `<div style="width:100%;height:100%;padding:16px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">${hdr}<div style="margin-top:44px;display:grid;grid-template-columns:${sHH ? '1fr ' : ''}1fr 1fr 1fr;gap:10px;text-align:center;">${sHH ? `<div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;">${sHH}</div></div>` : ''}<div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;">${sMM}</div></div><div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;">${sSS}</div></div><div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;color:var(--accent-primary);">${sCS}</div></div></div><div style="text-align:center;font-size:11px;color:var(--color-secondary);">Lap: ${lapStr}</div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
            case 'STUDIO_TAPE':
                html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.14);border-radius:16px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;"><div class="tape-hub ${st.running ? 'spinning' : 'spinning paused-spin'}" style="width:36px;height:36px;"><span></span><span></span><span></span></div><div style="text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:32px;letter-spacing:0.06em;">${mainStr}</div><div id="sw-live-sub" style="font-size:10px;color:#E8D3A6;">TIMECODE · ${lapStr}</div></div><div class="tape-hub ${st.running ? 'spinning' : 'spinning paused-spin'}" style="width:36px;height:36px;"><span></span><span></span><span></span></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
                break;
        }

        stage.innerHTML = html;
        const cb = stage.querySelector('[data-swnext]'); if (cb) cb.addEventListener('click', (e) => { e.stopPropagation(); SB.State.stopwatch.layoutIndex = (SB.State.stopwatch.layoutIndex + 1) % SB.STOPWATCH_LAYOUTS.length; SB.haptic(); renderStopwatchStage(true); SB.saveState(); });
        const rb = stage.querySelector('[data-rbg]'); if (rb) rb.addEventListener('click', toggleRightPanelBg);
        stage.querySelectorAll('[data-sw]').forEach(b => b.addEventListener('click', () => {
            if (b.dataset.sw === 'HISTORY') SB.switchNavigation('right', 4);
            else if (b.dataset.sw === 'POMO') SB.switchNavigation('right', 3);
            else if (window.AndroidBridge && window.AndroidBridge.stopwatchAction) { window.AndroidBridge.stopwatchAction(b.dataset.sw); renderStopwatchStage(true); }
            else {
                const act = b.dataset.sw, now = performance.now();
                if ((act === 'START' || act === 'RESUME') && !localSw.running) { localSw.baseNow = now; localSw.running = true; }
                else if (act === 'PAUSE' && localSw.running) { localSw.accMs += (now - localSw.baseNow); localSw.running = false; }
                else if (act === 'LAP') { const tot = Math.floor(localSw.running ? localSw.accMs + (now - localSw.baseNow) : localSw.accMs); localSw.laps.push({ index: localSw.laps.length + 1, lapMs: tot - localSw.lastLapMs, splitMs: tot }); localSw.lastLapMs = tot; }
                else if (act === 'RESET') localSw = { running: false, baseNow: 0, accMs: 0, lastLapMs: 0, laps: [] };
                renderStopwatchStage(true);
            }
        }));
    }
    SB.renderStopwatchStage = renderStopwatchStage;

    function renderStopwatchHistory() {
        const box = document.getElementById('stopwatch-history-stage'); if (!box) return;
        let hist = []; if (window.AndroidBridge && window.AndroidBridge.getStopwatchHistoryJson) { try { hist = JSON.parse(window.AndroidBridge.getStopwatchHistoryJson()); } catch (e) {} }
        box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><h3 style="font-size:16px;">Saved Sessions (${hist.length})</h3><button class="lux-btn" id="bk-sw">↑ Stopwatch</button></div>` + (!hist.length ? `<p style="font-size:13px;color:var(--color-secondary);">Sessions over 1s save automatically on Reset.</p>` : hist.map(h => `<div class="control-group"><div style="display:flex;justify-content:space-between;align-items:center;"><div><strong>${SB.formatChronoMs(h.totalMs)}</strong><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml(h.date)}</div></div><button class="lux-icon-btn" data-dels="${h.id}">✕</button></div><div style="display:flex;gap:12px;font-size:11px;color:var(--accent-ice);margin-top:6px;"><span>Best: ${SB.formatChronoMs(h.bestLapMs)}</span><span>Avg: ${SB.formatChronoMs(h.avgLapMs)}</span><span>Laps: ${(h.laps || []).length}</span></div></div>`).join(''));
        document.getElementById('bk-sw').addEventListener('click', () => SB.switchNavigation('right', 2));
        box.querySelectorAll('[data-dels]').forEach(b => b.addEventListener('click', () => { if (window.AndroidBridge && window.AndroidBridge.deleteStopwatchSession) window.AndroidBridge.deleteStopwatchSession(parseInt(b.dataset.dels, 10)); renderStopwatchHistory(); }));
    }

    window.onNativeNotificationsUpdated = (j) => {
        try {
            ActiveNotifications = JSON.parse(j || '[]');
            const top = ActiveNotifications[0];
            if (top && top.id !== lastNotifId) {
                lastNotifId = top.id;
                if (SB.flashEdgeNotification) SB.flashEdgeNotification(top);
            }
            renderAmbientNotifications();
        } catch (e) {}
    };
    function refreshNotifications() { if (window.AndroidBridge && window.AndroidBridge.getActiveNotificationsJson) { try { ActiveNotifications = JSON.parse(window.AndroidBridge.getActiveNotificationsJson() || '[]'); } catch (e) {} } renderAmbientNotifications(); }
    function renderAmbientNotifications() {
        const bar = document.getElementById('ambient-notification-bar'); if (!bar || !SB.State.notifications.enabled || !ActiveNotifications.length) { if (bar) bar.innerHTML = ''; return; }
        const mode = SB.State.notifications.privacyMode, top = ActiveNotifications[0];
        const txt = mode === 'ICON_ONLY' ? `${ActiveNotifications.length} Alerts` : (mode === 'FULL' ? `${SB.escapeHtml(top.title)}: ${SB.escapeHtml(top.text)}` : `${SB.escapeHtml(top.appName)} · ${SB.escapeHtml(top.title)}`);
        bar.innerHTML = `<div class="notif-pill" id="n-pill"><span style="color:var(--accent-primary);">◉</span><span style="max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${txt}</span><button id="n-dism" style="background:none;border:none;color:var(--color-secondary);font-size:12px;cursor:pointer;">✕</button></div>`;
        document.getElementById('n-pill').onclick = () => SB.openSettings('notifications');
        document.getElementById('n-dism').onclick = (e) => { e.stopPropagation(); if (window.AndroidBridge && window.AndroidBridge.dismissNotification) window.AndroidBridge.dismissNotification(top.id); setTimeout(refreshNotifications, 250); };
    }

    SB.renderLiveSettingsPreview = function () {
        const box = document.getElementById('settings-live-preview'); if (!box) return;
        const t = getClockParts(), p = SB.Playback, st = SB.State;
        const matName = (SB.MATERIAL_STYLES.find(m => m.id === st.material.styleId) || SB.MATERIAL_STYLES[0]).name;
        const mName = (SB.MUSIC_LAYOUTS[st.music.layoutIndex % SB.MUSIC_LAYOUTS.length] || SB.MUSIC_LAYOUTS[0]).name;
        const cName = (SB.CLOCK_LAYOUTS[st.clock.layoutIndex % SB.CLOCK_LAYOUTS.length] || SB.CLOCK_LAYOUTS[0]).name;
        box.innerHTML = `<div class="glass-surface mini-preview-card">${st.music.hidePhoto ? '' : `<img src="${p.artworkUrl || 'standby_logo.png'}" style="width:42px;height:42px;border-radius:11px;object-fit:cover;"/>`}<div style="min-width:0;flex:1;"><div class="track-title" style="font-size:13px;white-space:nowrap;">${SB.escapeHtml(p.title)}</div><div class="track-artist" style="font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${mName} · ${matName}</div><div class="progress-rail" style="height:3px;margin-top:5px;"><div class="progress-fill" style="width:58%;"></div></div></div></div><div class="glass-surface mini-preview-card" style="flex-direction:column;justify-content:center;gap:2px;text-align:center;"><div class="clock-digits" style="font-size:21px;">${t.main}${t.ampmBadge}</div><div class="clock-date-line" style="font-size:8.5px;">${cName}</div></div>`;
    };

    const SECTIONS = [
        { id: 'guide', group: 'Start', t: 'Quick Guide', icon: 'alerts', desc: 'Easy walkthrough of gestures, screens & controls.' },
        { id: 'appearance', group: 'Style', t: 'Theme & Fonts', icon: 'display', desc: 'App-wide font, background look & accent color.' },
        { id: 'workspace', group: 'Style', t: 'Screen Layouts', icon: 'layout', desc: 'Choose how panels are arranged across your screen.' },
        { id: 'material', group: 'Style', t: 'Glass & Surfaces', icon: 'materials', desc: 'Card material, blur depth & border glow.' },
        { id: 'music_studio', group: 'Widgets', t: 'Music Styles', icon: 'music', desc: 'Pick from 16 player faces including Cassette Tape.' },
        { id: 'clock_studio', group: 'Widgets', t: 'Clock Faces', icon: 'clock', desc: '22 clock designs, 12/24h time & seconds.' },
        { id: 'sw_studio', group: 'Widgets', t: 'Timer & Focus', icon: 'timers', desc: '18 unique stopwatch faces & 4 Pomodoro focus styles.' },
        { id: 'scenes', group: 'Widgets', t: 'Saved Moods', icon: 'scenes', desc: 'One-tap room presets or save your own setup.' },
        { id: 'living_fx', group: 'Smart', t: 'Sensors & FX', icon: 'display', desc: 'Double-wave, desk tap, 3D tilt & weather.' },
        { id: 'navigation', group: 'Smart', t: 'Corners & Touch', icon: 'layout', desc: 'Corner tap animations, size & layout lock.' },
        { id: 'focus_alarm', group: 'Smart', t: 'Alarm & Sleep', icon: 'clock', desc: 'Sunrise wake alarm & gentle sleep fade-out.' },
        { id: 'remote_desk', group: 'Smart', t: 'Phone Remote & Notes', icon: 'alerts', desc: 'Control from your phone via QR code & pin sticky notes.' },
        { id: 'notifications', group: 'System', t: 'Alerts & Sync', icon: 'alerts', desc: 'Allow offline music mirroring & edge alerts.' },
        { id: 'display', group: 'System', t: 'Screen & Battery', icon: 'display', desc: 'Brightness, dim mode, rotation & live battery.' },
        { id: 'spotify', group: 'System', t: 'Spotify Account', icon: 'music', desc: 'Connect your Spotify account for full browsing.' },
        { id: 'backup', group: 'System', t: 'Backup & Reset', icon: 'settings', desc: 'Save/restore your settings or reset defaults.' }
    ];
    const PREVIEW_SECTIONS = new Set(['appearance', 'music_studio', 'clock_studio', 'material', 'scenes']);

    function luxToggle(id, checked) { return `<label class="lux-switch"><input type="checkbox" id="${id}" ${checked ? 'checked' : ''}/><span class="lux-switch-track"></span></label>`; }
    function swatchesHTML(key, cur) { return `<div class="color-swatch-row">${SB.COLOR_PRESETS.map(p => `<div class="color-dot ${cur.toUpperCase() === p.hex ? 'active' : ''}" data-ck="${key}" data-cv="${p.hex}" style="background:${p.hex};color:${p.hex};"></div>`).join('')}<input type="color" class="glass-input" style="width:34px;height:26px;padding:1px;" data-cp="${key}" value="${cur}"/></div>`; }
    function bindSwatches(el) {
        const set = (k, v) => { if (k === 'accentColor') SB.State.material.accentColor = v; else SB.State.fonts[k] = v; SB.applyVisualStyles(); SB.saveState(); };
        el.querySelectorAll('[data-ck]').forEach(d => d.addEventListener('click', () => { set(d.dataset.ck, d.dataset.cv); renderSettingsUI(); }));
        el.querySelectorAll('[data-cp]').forEach(i => i.addEventListener('input', () => set(i.dataset.cp, i.value)));
    }

    SB.openSettings = function (id = 'guide') {
        activeSettingsId = SECTIONS.some(s => s.id === id) ? id : 'guide';
        isSettingsOpen = true;
        syncCornerVisibility();
        document.getElementById('settings-centre-modal').classList.remove('hidden');
        renderSettingsUI();
    };
    function closeSettings() {
        isSettingsOpen = false;
        syncCornerVisibility();
        document.getElementById('settings-centre-modal').classList.add('hidden');
        SB.saveState();
    }

    function renderSettingsUI() {
        const sb = document.getElementById('settings-sidebar');
        let lastGrp = '';
        sb.innerHTML = SECTIONS.map(s => {
            const grpHdr = s.group !== lastGrp ? `<div class="s-group-lbl">${s.group}</div>` : '';
            lastGrp = s.group;
            return `${grpHdr}<button class="s-nav-item ${s.id === activeSettingsId ? 'active' : ''}" data-sec="${s.id}">${SB.SVG[s.icon] || ''}<span>${s.t}</span></button>`;
        }).join('');
        sb.querySelectorAll('[data-sec]').forEach(b => b.addEventListener('click', () => { activeSettingsId = b.dataset.sec; SB.haptic(); renderSettingsUI(); }));

        const secObj = SECTIONS.find(x => x.id === activeSettingsId) || SECTIONS[0];
        document.getElementById('settings-section-title').textContent = secObj.t;
        const descEl = document.getElementById('settings-section-desc');
        if (descEl) descEl.textContent = secObj.desc || '';

        const prevWrap = document.getElementById('settings-preview-wrap');
        if (prevWrap) {
            const showPrev = PREVIEW_SECTIONS.has(activeSettingsId);
            prevWrap.classList.toggle('hidden', !showPrev);
            if (showPrev) SB.renderLiveSettingsPreview();
        }

        const body = document.getElementById('settings-section-body'), st = SB.State;

        if (activeSettingsId === 'guide') {
            if (SB.renderQuickGuide) SB.renderQuickGuide(body);
            else body.innerHTML = `<div class="control-group"><p>Quick Guide module could not be loaded.</p></div>`;
        } else if (activeSettingsId === 'workspace') {
            const curWs = (st.workspace && st.workspace.layoutId) || 'ORIGINAL';
            body.innerHTML = `${curWs === 'FULLSCREEN_PIP' ? `<div class="control-group"><div class="control-row"><div><strong>Full-Screen Main View</strong><div class="s-hint">Swap which screen fills the background vs. mini card.</div></div><button class="lux-btn lux-btn-accent" id="ws-pip-swap">Swap Main ↔ Mini</button></div></div>` : ''}<div class="studio-grid">${(SB.WORKSPACE_LAYOUTS || []).map((l, i) => `<div class="studio-card ${curWs === l.id ? 'selected' : ''}" data-wsl="${l.id}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin:3px 0;">${l.name}</div><small style="color:var(--color-secondary);">${l.desc}</small></div>`).join('')}</div>`;
            body.querySelectorAll('[data-wsl]').forEach(c => c.onclick = () => {
                if (SB.animateLayoutTransition) SB.animateLayoutTransition(() => SB.setWorkspaceLayout(c.dataset.wsl));
                else SB.setWorkspaceLayout(c.dataset.wsl);
                renderSettingsUI();
            });
            const swp = document.getElementById('ws-pip-swap'); if (swp) swp.onclick = () => { st.workspace.pipPrimary = st.workspace.pipPrimary === 'left' ? 'right' : 'left'; SB.applyWorkspaceLayout(); SB.saveState(); };
        } else if (activeSettingsId === 'living_fx') {
            const s = st.sensors || {}, w = st.weather || { city: 'Mumbai' }, fx = st.display.livingEffect || 'OFF';
            body.innerHTML = `
                <div class="control-group"><div class="s-card-title">AMBIENT CANVAS EFFECT</div><div class="studio-grid" style="margin-bottom:0;">${(SB.LIVING_EFFECTS || []).map(e => `<div class="studio-card ${fx === e.id ? 'selected' : ''}" data-fx="${e.id}"><strong>${e.name}</strong></div>`).join('')}</div></div>
                <div class="control-group">
                    <div class="s-card-title">HAND &amp; DESK GESTURES</div>
                    <div class="control-row"><div><strong>Air Wave Music Control</strong><div class="s-hint">Wave twice 3–8cm over camera for Next · Hold ~1s for Previous song.</div></div>${luxToggle('sn-w', !!s.airWave)}</div>
                    <div class="control-row"><div><strong>Double-Tap Desk = Play / Pause</strong><div class="s-hint">Tap twice gently on the desk beside your tablet.</div></div>${luxToggle('sn-t', !!s.deskTap)}</div>
                    <div class="control-row"><div><strong>3D Glass Tilt Depth</strong><div class="s-hint">Cards gently shift with tablet angle for depth.</div></div>${luxToggle('sn-p', !!s.gyroParallax)}</div>
                    <div class="control-row"><div><strong>Flip Face-Down to Pause</strong><div class="s-hint">Pauses music when placed face-down; resumes when lifted.</div></div>${luxToggle('sn-f', !!s.flipFaceDown)}</div>
                    <div class="control-row"><div><strong>Burn-In Guard (OLED Shift)</strong><div class="s-hint">Subtly shifts screen pixels every minute to protect your screen.</div></div>${luxToggle('sn-o', !!st.display.oledOrbit)}</div>
                </div>
                <div class="control-group"><div class="control-row"><div><strong>Weather City</strong><div class="s-hint">Shown inside the Dynamic Island &amp; weather sync.</div></div><div style="display:flex;gap:8px;"><input id="w-city" class="glass-input" style="width:140px;" value="${SB.escapeHtml(w.city || '')}"/><button class="lux-btn lux-btn-accent" id="w-save">Save</button></div></div></div>`;
            body.querySelectorAll('[data-fx]').forEach(c => c.onclick = () => { st.display.livingEffect = c.dataset.fx; SB.saveState(); renderSettingsUI(); });
            document.getElementById('w-save').onclick = () => { st.weather.city = document.getElementById('w-city').value.trim(); st.weather.lastCity = ''; SB.saveState(); SB.refreshWeather(); SB.showToast('Weather updated ✓'); };
            const syncS = () => { SB.syncSensorsNative(); SB.saveState(); };
            document.getElementById('sn-w').onchange = e => { st.sensors.airWave = e.target.checked; syncS(); };
            document.getElementById('sn-t').onchange = e => { st.sensors.deskTap = e.target.checked; syncS(); };
            document.getElementById('sn-p').onchange = e => { st.sensors.gyroParallax = e.target.checked; syncS(); };
            document.getElementById('sn-f').onchange = e => { st.sensors.flipFaceDown = e.target.checked; syncS(); };
            document.getElementById('sn-o').onchange = e => { st.display.oledOrbit = e.target.checked; SB.saveState(); };
        } else if (activeSettingsId === 'focus_alarm') {
            const al = st.alarm || { enabled: false, time: '07:00' };
            body.innerHTML = `
                <div class="control-group"><div class="control-row"><div><strong>Focus Timer &amp; Sound Mixer</strong><div class="s-hint">Pomodoro timer with calm end chimes &amp; rain/ocean mixer.</div></div><button class="lux-btn lux-btn-accent" id="go-pomo">Open Focus</button></div></div>
                <div class="control-group"><div class="control-row"><div><strong>Sunrise Wake Alarm</strong><div class="s-hint">Screen slowly warms like dawn 15 mins before wake time.</div></div>${luxToggle('al-en', !!al.enabled)}</div><div class="control-row"><span>Wake-Up Time</span><input type="time" id="al-tm" class="glass-input" value="${SB.escapeHtml(al.time || '07:00')}"/></div></div>
                <div class="control-group"><div class="s-card-title">SLEEP FADE-OUT TIMER</div><div style="display:flex;gap:8px;flex-wrap:wrap;">${[0, 15, 30, 45, 60].map(m => `<button class="lux-btn" data-slp="${m}">${m === 0 ? 'Off' : m + ' min'}</button>`).join('')}</div></div>`;
            document.getElementById('go-pomo').onclick = () => { closeSettings(); SB.switchNavigation('right', 3); };
            document.getElementById('al-en').onchange = e => { st.alarm.enabled = e.target.checked; SB.saveState(); };
            document.getElementById('al-tm').onchange = e => { st.alarm.time = e.target.value; SB.saveState(); };
            body.querySelectorAll('[data-slp]').forEach(b => b.onclick = () => SB.setSleepTimer(parseInt(b.dataset.slp, 10)));
        } else if (activeSettingsId === 'remote_desk') {
            const wr = st.webRemote || { enabled: false }, dk = st.desk || { stickyNote: '', timetable: [] };
            let diag = { url: '', hasWifi: true, cellularOnly: false };
            if (window.AndroidBridge && window.AndroidBridge.getNetworkDiagnosticsJson) {
                try { diag = JSON.parse(window.AndroidBridge.getNetworkDiagnosticsJson()); } catch (e) {}
            } else if (window.AndroidBridge && window.AndroidBridge.getWebRemoteUrl) {
                diag.url = window.AndroidBridge.getWebRemoteUrl();
            }
            const qrSvg = (wr.enabled && diag.url && SB.generateQrSvg) ? SB.generateQrSvg(diag.url) : '';
            body.innerHTML = `
                <div class="control-group">
                    <div class="control-row">
                        <div>
                            <strong>Phone / Laptop Web Remote</strong>
                            <div class="s-hint">${wr.enabled ? (diag.url ? `Open <strong style="color:var(--accent-ice);">${SB.escapeHtml(diag.url)}</strong> (use <b>http://</b>, not https://)` : 'No Wi-Fi IP found — connect both devices to the same Wi-Fi or Hotspot.') : 'Turn ON to control StandBy from any phone browser.'}</div>
                            ${wr.enabled && diag.cellularOnly ? `<div class="s-hint" style="color:#FF9D91;margin-top:4px;">Tablet is on mobile data only. Connect tablet &amp; phone to the same Wi-Fi / Hotspot.</div>` : ''}
                        </div>
                        ${luxToggle('wr-en', !!wr.enabled)}
                    </div>
                    ${qrSvg ? `<div style="display:flex;align-items:center;gap:16px;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.08);">${qrSvg}<div style="display:flex;flex-direction:column;gap:8px;"><div style="font-size:12px;color:#D4D8E6;">Scan with your phone camera to open the remote instantly over <strong>http://</strong>.</div><button class="lux-btn" id="wr-copy" style="align-self:flex-start;">Copy Link</button></div></div>` : ''}
                </div>
                <div class="control-group"><div class="s-card-title">STICKY NOTE (SHOWN IN DYNAMIC ISLAND)</div><div style="display:flex;gap:8px;"><input id="dk-st" class="glass-input" style="flex:1;" value="${SB.escapeHtml(dk.stickyNote || '')}" placeholder="Write a desk reminder..."/><button class="lux-btn lux-btn-accent" id="dk-st-s">Pin</button></div></div>
                <div class="control-group"><div class="s-card-title">DAILY TIMETABLE (${dk.timetable.length})</div><div style="display:flex;gap:8px;margin-bottom:8px;"><input type="time" id="tt-t" class="glass-input" value="18:00"/><input id="tt-n" class="glass-input" style="flex:1;" placeholder="Class / Workout"/><button class="lux-btn lux-btn-accent" id="tt-add">Add</button></div>${dk.timetable.map((x, i) => `<div class="control-row"><span><strong>${SB.escapeHtml(x.time)}</strong> · ${SB.escapeHtml(x.title)}</span><button class="lux-icon-btn" style="width:26px;height:26px;" data-dtt="${i}">✕</button></div>`).join('')}</div>`;
            document.getElementById('wr-en').onchange = e => {
                st.webRemote.enabled = e.target.checked;
                if (window.AndroidBridge) { e.target.checked ? window.AndroidBridge.startWebRemote() : window.AndroidBridge.stopWebRemote(); }
                SB.saveState(); renderSettingsUI();
            };
            const cpBtn = document.getElementById('wr-copy');
            if (cpBtn && diag.url) cpBtn.onclick = async () => { try { await navigator.clipboard.writeText(diag.url); SB.showToast('Copied ' + diag.url); } catch (e) {} };
            document.getElementById('dk-st-s').onclick = () => { st.desk.stickyNote = document.getElementById('dk-st').value.trim(); SB.saveState(); SB.wakeDynamicIsland(6000); SB.showToast('Sticky note saved'); };
            document.getElementById('tt-add').onclick = () => { const n = document.getElementById('tt-n').value.trim(); if (n) { st.desk.timetable.push({ time: document.getElementById('tt-t').value, title: n }); SB.saveState(); renderSettingsUI(); } };
            body.querySelectorAll('[data-dtt]').forEach(b => b.onclick = () => { st.desk.timetable.splice(parseInt(b.dataset.dtt, 10), 1); SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsId === 'appearance') {
            const masterFont = st.fonts.appFont || st.fonts.clock || 'Space Grotesk';
            body.innerHTML = `
                <div class="control-group">
                    <div class="s-card-title">APP FONT (APPLIES EVERYWHERE)</div>
                    <div class="control-row"><div><strong>Whole-App Typeface</strong><div class="s-hint">Updates clock, music, buttons, menus &amp; Spotify uniformly.</div></div><select id="f-master" class="glass-select">${SB.FONT_CHOICES.map(f => `<option value="${f.id}" ${masterFont === f.id ? 'selected' : ''}>${f.label}</option>`).join('')}</select></div>
                    <div class="control-row"><div><strong>Accent Color</strong><div class="s-hint">Highlights active buttons, progress bars &amp; glows.</div></div></div>${swatchesHTML('accentColor', st.material.accentColor)}
                    <div class="control-row" style="margin-top:12px;"><span>Clock Color</span></div>${swatchesHTML('colorClock', st.fonts.colorClock)}
                </div>
                <div class="control-group">
                    <div class="s-card-title">BACKGROUND ENGINE</div>
                    <div class="control-row"><span>Background Blur</span><select id="m-bgblur" class="glass-select"><option value="LOW" ${st.music.bgBlur === 'LOW' ? 'selected' : ''}>Low</option><option value="MEDIUM" ${st.music.bgBlur === 'MEDIUM' ? 'selected' : ''}>Medium</option><option value="HIGH" ${st.music.bgBlur === 'HIGH' ? 'selected' : ''}>High</option></select></div>
                    <div class="control-row"><span>Time-of-Day Tint</span>${luxToggle('c-atmo', st.scenes.autoTimeAtmosphere)}</div>
                </div>
                <div class="studio-grid">${SB.BACKGROUND_STYLES.map(b => `<div class="studio-card ${st.music.backgroundStyle === b.id ? 'selected' : ''}" data-bg="${b.id}"><strong>${b.name}</strong></div>`).join('')}</div>`;
            document.getElementById('f-master').addEventListener('change', e => {
                const v = e.target.value;
                st.fonts.appFont = v; st.fonts.unifyAll = true;
                ['clock', 'title', 'artist', 'date', 'secondary', 'controls'].forEach(k => st.fonts[k] = v);
                SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState();
            });
            body.querySelectorAll('[data-bg]').forEach(x => x.addEventListener('click', () => { st.music.backgroundStyle = x.dataset.bg; SB.applyVisualStyles(); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('m-bgblur').addEventListener('change', e => { st.music.bgBlur = e.target.value; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('c-atmo').addEventListener('change', e => { st.scenes.autoTimeAtmosphere = e.target.checked; SB.updateTimeAtmosphere(); SB.saveState(); });
            bindSwatches(body);
        } else if (activeSettingsId === 'music_studio') {
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Hide Album Photo</span>${luxToggle('m-hp', st.music.hidePhoto)}</div></div><div class="studio-grid">${SB.MUSIC_LAYOUTS.map((l, i) => `<div class="studio-card ${st.music.layoutIndex === i ? 'selected' : ''}" data-ml="${i}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin:3px 0;">${l.name}</div></div>`).join('')}</div>`;
            document.getElementById('m-hp').addEventListener('change', e => { st.music.hidePhoto = e.target.checked; SB.renderMusicPlayer(); SB.renderLiveSettingsPreview(); SB.saveState(); });
            body.querySelectorAll('[data-ml]').forEach(x => x.addEventListener('click', () => { st.music.layoutIndex = parseInt(x.dataset.ml, 10); SB.renderMusicPlayer(); SB.saveState(); renderSettingsUI(); }));
        } else if (activeSettingsId === 'clock_studio') {
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>24-Hour Time</span>${luxToggle('c-24', st.clock.use24Hour)}</div><div class="control-row"><span>Show Seconds</span>${luxToggle('c-sec', st.clock.showSeconds)}</div><div class="control-row"><span>Date Style</span><select id="c-df" class="glass-select"><option value="FULL" ${st.clock.dateFormat === 'FULL' ? 'selected' : ''}>Full</option><option value="COMPACT" ${st.clock.dateFormat === 'COMPACT' ? 'selected' : ''}>Short</option><option value="ISO" ${st.clock.dateFormat === 'ISO' ? 'selected' : ''}>Numeric</option></select></div><div class="control-row"><span>Digit Thickness</span><input type="range" id="c-wt" min="200" max="700" step="100" value="${st.clock.fontWeight}"/></div><div class="control-row"><span>Clock Opacity</span><input type="range" id="c-op" min="0.2" max="1" step="0.05" value="${st.clock.opacity}"/></div></div><div class="studio-grid">${SB.CLOCK_LAYOUTS.map((l, i) => `<div class="studio-card ${st.clock.layoutIndex === i ? 'selected' : ''}" data-cl="${i}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin-top:4px;">${l.name}</div></div>`).join('')}</div>`;
            body.querySelectorAll('[data-cl]').forEach(x => x.addEventListener('click', () => { st.clock.layoutIndex = parseInt(x.dataset.cl, 10); renderClockStage(); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('c-24').addEventListener('change', e => { st.clock.use24Hour = e.target.checked; renderClockStage(); SB.renderLiveSettingsPreview(); SB.saveState(); });
            document.getElementById('c-sec').addEventListener('change', e => { st.clock.showSeconds = e.target.checked; renderClockStage(); SB.renderLiveSettingsPreview(); SB.saveState(); });
            document.getElementById('c-df').addEventListener('change', e => { st.clock.dateFormat = e.target.value; renderClockStage(); SB.saveState(); });
            document.getElementById('c-wt').addEventListener('input', e => { st.clock.fontWeight = parseInt(e.target.value, 10); SB.applyVisualStyles(); });
            document.getElementById('c-op').addEventListener('input', e => { st.clock.opacity = parseFloat(e.target.value); SB.applyVisualStyles(); });
        } else if (activeSettingsId === 'sw_studio') {
            const pIdx = (st.pomodoro && st.pomodoro.layoutIndex) || 0;
            body.innerHTML = `
                <div class="s-card-title" style="margin-bottom:8px;">POMODORO FOCUS STYLES (4)</div>
                <div class="studio-grid">${(SB.POMODORO_LAYOUTS || []).map((l, i) => `<div class="studio-card ${pIdx === i ? 'selected' : ''}" data-pl="${i}"><small style="color:var(--accent-ice);">#${i + 1}</small><div style="font-weight:600;margin-top:4px;">${l.name}</div></div>`).join('')}</div>
                <div class="s-card-title" style="margin:12px 0 8px;">STOPWATCH FACES (18 UNIQUE)</div>
                <div class="studio-grid">${SB.STOPWATCH_LAYOUTS.map((l, i) => `<div class="studio-card ${st.stopwatch.layoutIndex === i ? 'selected' : ''}" data-swl="${i}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin-top:4px;">${l.name}</div></div>`).join('')}</div>`;
            body.querySelectorAll('[data-pl]').forEach(x => x.addEventListener('click', () => { if (!st.pomodoro) st.pomodoro = {}; st.pomodoro.layoutIndex = parseInt(x.dataset.pl, 10); if (SB.renderPomodoroStage) SB.renderPomodoroStage(); SB.saveState(); renderSettingsUI(); }));
            body.querySelectorAll('[data-swl]').forEach(x => x.addEventListener('click', () => { st.stopwatch.layoutIndex = parseInt(x.dataset.swl, 10); renderStopwatchStage(true); SB.saveState(); renderSettingsUI(); }));
        } else if (activeSettingsId === 'material') {
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Card Transparency</span><input type="range" id="m-a" min="0.1" max="0.95" step="0.02" value="${st.material.alpha}"/></div><div class="control-row"><span>Frosted Blur</span><input type="range" id="m-b" min="0" max="42" step="1" value="${st.material.blur}"/></div><div class="control-row"><span>Edge Rim Glow</span><input type="range" id="m-br" min="0.05" max="1" step="0.05" value="${st.material.borderAlpha}"/></div><div class="control-row"><span>Glass Sheen</span><input type="range" id="m-sp" min="0" max="1" step="0.05" value="${st.material.specular}"/></div></div><div class="studio-grid">${SB.MATERIAL_STYLES.map((m, i) => `<div class="studio-card ${st.material.styleId === m.id ? 'selected' : ''}" data-mt="${m.id}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin:2px 0;">${m.name}</div></div>`).join('')}</div>`;
            body.querySelectorAll('[data-mt]').forEach(x => x.addEventListener('click', () => { const m = SB.MATERIAL_STYLES.find(v => v.id === x.dataset.mt); Object.assign(st.material, { styleId: m.id, alpha: m.alpha, blur: m.blur, borderAlpha: m.border, specular: m.spec, shadow: m.shadow }); SB.applyVisualStyles(); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('m-a').addEventListener('input', e => { st.material.alpha = parseFloat(e.target.value); SB.applyVisualStyles(); }); document.getElementById('m-b').addEventListener('input', e => { st.material.blur = parseInt(e.target.value, 10); SB.applyVisualStyles(); }); document.getElementById('m-br').addEventListener('input', e => { st.material.borderAlpha = parseFloat(e.target.value); SB.applyVisualStyles(); }); document.getElementById('m-sp').addEventListener('input', e => { st.material.specular = parseFloat(e.target.value); SB.applyVisualStyles(); });
        } else if (activeSettingsId === 'navigation') {
            const n = st.navigation, curAnim = n.cornerAnim || 'SONAR';
            body.innerHTML = `
                <div class="control-group">
                    <div class="s-card-title">CORNER CLICK ANIMATION</div>
                    <div class="studio-grid" style="margin-bottom:0;">${(SB.CORNER_ANIMATIONS || []).map(a => `<div class="studio-card ${curAnim === a.id ? 'selected' : ''}" data-ca="${a.id}"><strong>${a.name}</strong></div>`).join('')}</div>
                </div>
                <div class="control-group">
                    <div class="control-row"><div><strong>Show Corner Guides</strong><div class="s-hint">Displays subtle corner brackets on the main screen.</div></div>${luxToggle('n-i', n.showCornerIndicators)}</div>
                    <div class="control-row"><div><strong>Lock Layout Switching</strong><div class="s-hint">Hides the corner layout switch badges.</div></div>${luxToggle('n-l', n.layoutLocked)}</div>
                    <div class="control-row"><span>Corner Tap Size</span><select id="n-s" class="glass-select"><option value="LOW" ${n.cornerSensitivity === 'LOW' ? 'selected' : ''}>Small</option><option value="MEDIUM" ${n.cornerSensitivity === 'MEDIUM' ? 'selected' : ''}>Medium</option><option value="HIGH" ${n.cornerSensitivity === 'HIGH' ? 'selected' : ''}>Large</option></select></div>
                    <div class="control-row"><span>Panel Width (${n.panelWidthPct}%)</span><input type="range" id="n-w" min="72" max="100" step="2" value="${n.panelWidthPct}"/></div>
                </div>`;
            body.querySelectorAll('[data-ca]').forEach(c => c.onclick = () => { n.cornerAnim = c.dataset.ca; SB.saveState(); renderSettingsUI(); SB.showToast('Corner animation: ' + c.textContent); });
            document.getElementById('n-l').addEventListener('change', e => { n.layoutLocked = e.target.checked; SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); });
            document.getElementById('n-i').addEventListener('change', e => { n.showCornerIndicators = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('n-w').addEventListener('input', e => { n.panelWidthPct = parseInt(e.target.value, 10); SB.applyVisualStyles(); });
            document.getElementById('n-s').addEventListener('change', e => { n.cornerSensitivity = e.target.value; SB.applyVisualStyles(); SB.saveState(); });
        } else if (activeSettingsId === 'scenes') {
            body.innerHTML = `<div class="studio-grid">${SB.BUILTIN_SCENES.map(s => `<div class="studio-card ${st.scenes.activeSceneId === s.id ? 'selected' : ''}" data-sc="${s.id}"><strong>${s.name}</strong><div class="s-hint" style="margin-top:4px;">${s.desc}</div></div>`).join('')}</div><button class="lux-btn lux-btn-accent" id="add-sc" style="margin-bottom:12px;">+ Save Current Look as Preset</button><div class="studio-grid">${st.scenes.customScenes.map(s => `<div class="studio-card ${st.scenes.activeSceneId === s.id ? 'selected' : ''}" data-sc="${s.id}"><div style="display:flex;justify-content:space-between;align-items:center;"><strong>${SB.escapeHtml(s.name)}</strong><button class="lux-icon-btn" style="width:26px;height:26px;font-size:10px;" data-dsc="${s.id}">✕</button></div></div>`).join('')}</div>`;
            body.querySelectorAll('[data-sc]').forEach(x => x.addEventListener('click', () => { applyScene(x.dataset.sc); renderSettingsUI(); }));
            body.querySelectorAll('[data-dsc]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); st.scenes.customScenes = st.scenes.customScenes.filter(x => x.id !== b.dataset.dsc); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('add-sc').addEventListener('click', () => { st.scenes.customScenes.push({ id: 'CUSTOM_' + Date.now(), name: 'Preset ' + (st.scenes.customScenes.length + 1), musicLayout: st.music.layoutIndex, clockLayout: st.clock.layoutIndex, swLayout: st.stopwatch.layoutIndex, materialId: st.material.styleId, bgStyle: st.music.backgroundStyle, accent: st.material.accentColor }); SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsId === 'notifications') {
            const ok = window.AndroidBridge && window.AndroidBridge.isNotificationAccessGranted && window.AndroidBridge.isNotificationAccessGranted();
            body.innerHTML = `<div class="control-group"><div class="control-row"><div><strong>Notification Access</strong><div class="s-hint">Required for offline Spotify mirroring &amp; glowing edge alerts.</div></div><button class="lux-btn lux-btn-accent" id="n-perm">${ok ? 'Granted ✓' : 'Allow Access'}</button></div><div class="control-row"><span>Show Alert Pill</span>${luxToggle('n-en', st.notifications.enabled)}</div><div class="control-row"><span>Alert Detail</span><select id="n-pr" class="glass-select"><option value="ICON_ONLY" ${st.notifications.privacyMode === 'ICON_ONLY' ? 'selected' : ''}>Count Only</option><option value="TITLE_ONLY" ${st.notifications.privacyMode === 'TITLE_ONLY' ? 'selected' : ''}>App + Title</option><option value="FULL" ${st.notifications.privacyMode === 'FULL' ? 'selected' : ''}>Full Message</option></select></div></div>`;
            document.getElementById('n-perm').addEventListener('click', () => window.AndroidBridge && window.AndroidBridge.openNotificationAccessSettings());
            document.getElementById('n-en').addEventListener('change', e => { st.notifications.enabled = e.target.checked; renderAmbientNotifications(); SB.saveState(); });
            document.getElementById('n-pr').addEventListener('change', e => { st.notifications.privacyMode = e.target.value; renderAmbientNotifications(); SB.saveState(); });
        } else if (activeSettingsId === 'display') {
            const d = st.display, b = SB.BatteryInfo || { percentage: 100, tempC: 30, currentMa: 0, watts: 0 };
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Live Battery</span><strong>${b.percentage}% · ${b.tempC}°C · ${b.currentMa}mA (${b.watts}W)</strong></div><div class="control-row"><span>Full Charge Chime</span><select id="d-ca" class="glass-select"><option value="0" ${!d.chargeAlarmPct ? 'selected' : ''}>Off</option><option value="80" ${d.chargeAlarmPct === 80 ? 'selected' : ''}>80%</option><option value="90" ${d.chargeAlarmPct === 90 ? 'selected' : ''}>90%</option><option value="100" ${d.chargeAlarmPct === 100 ? 'selected' : ''}>100%</option></select></div><div class="control-row"><span>Transparent Clock/Timer Cards</span>${luxToggle('d-rbg', d.hideRightBg)}</div><div class="control-row"><span>Charging Edge Glow</span>${luxToggle('d-chg', d.chargingGlow)}</div><div class="control-row"><span>Screen Brightness</span><input type="range" id="d-br" min="-0.05" max="1" step="0.05" value="${d.brightness}"/></div><div class="control-row"><span>Night Dim Mode</span>${luxToggle('d-aod', d.aodMode)}</div><div class="control-row"><span>Rotation</span><select id="d-or" class="glass-select"><option value="AUTO" ${d.orientation === 'AUTO' ? 'selected' : ''}>Auto</option><option value="LANDSCAPE" ${d.orientation === 'LANDSCAPE' ? 'selected' : ''}>Landscape</option><option value="PORTRAIT" ${d.orientation === 'PORTRAIT' ? 'selected' : ''}>Portrait</option></select></div></div>`;
            document.getElementById('d-ca').onchange = e => { d.chargeAlarmPct = parseInt(e.target.value, 10); SB.saveState(); };
            document.getElementById('d-rbg').addEventListener('change', e => { d.hideRightBg = e.target.checked; SB.applyVisualStyles(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); });
            document.getElementById('d-chg').addEventListener('change', e => { d.chargingGlow = e.target.checked; updateChargingGlow(); SB.saveState(); });
            document.getElementById('d-br').addEventListener('input', e => { d.brightness = parseFloat(e.target.value); SB.applyVisualStyles(); });
            document.getElementById('d-aod').addEventListener('change', e => { d.aodMode = e.target.checked; SB.applyVisualStyles(); SB.updateTimeAtmosphere(); SB.saveState(); });
            document.getElementById('d-or').addEventListener('change', e => { d.orientation = e.target.value; SB.applyVisualStyles(); SB.saveState(); });
        } else if (activeSettingsId === 'spotify') {
            body.innerHTML = `<div class="control-group"><p class="s-hint" style="margin-bottom:10px;">Redirect URI: <code>standby://spotify-callback</code></p><div class="control-row"><span>Client ID</span><input id="sp-cid" class="glass-input" style="min-width:220px;" value="${SB.escapeHtml(st.spotify.clientId)}"/></div><div style="display:flex;gap:10px;margin-top:12px;"><button class="lux-btn lux-btn-accent" id="sp-go">Connect Spotify</button><button class="lux-btn lux-btn-danger" id="sp-out">Disconnect</button></div></div>`;
            document.getElementById('sp-go').addEventListener('click', () => { st.spotify.clientId = document.getElementById('sp-cid').value.trim(); SB.saveState(); SB.startSpotifyPKCE(); });
            document.getElementById('sp-out').addEventListener('click', () => { st.spotify.accessToken = ''; st.spotify.refreshToken = ''; SB.Playback.connected = false; SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsId === 'backup') {
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Reduce Animations (Battery Saver)</span>${luxToggle('p-rm', st.display.reducedMotion)}</div><div class="control-row"><span>Low-Power Blur Mode</span>${luxToggle('p-pm', st.display.performanceMode)}</div></div><div class="control-group"><textarea id="bk-txt" class="glass-input" style="width:100%;height:110px;font-family:monospace;font-size:11px;">${SB.escapeHtml(JSON.stringify(st, null, 2))}</textarea><div style="display:flex;gap:10px;margin-top:12px;"><button class="lux-btn lux-btn-accent" id="bk-rst">Restore Backup</button><button class="lux-btn lux-btn-danger" id="bk-fac">Reset Defaults</button></div></div>`;
            document.getElementById('p-rm').addEventListener('change', e => { st.display.reducedMotion = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('p-pm').addEventListener('change', e => { st.display.performanceMode = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('bk-rst').addEventListener('click', () => { try { SB.State = SB.deepMerge(JSON.parse(JSON.stringify(SB.DEFAULT_STATE)), JSON.parse(document.getElementById('bk-txt').value)); SB.applyVisualStyles(); SB.initWorkspaceLayouts(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); SB.showToast('Backup restored ✓'); } catch (e) {} });
            document.getElementById('bk-fac').addEventListener('click', () => { const sp = SB.State.spotify; SB.State = JSON.parse(JSON.stringify(SB.DEFAULT_STATE)); SB.State.spotify = sp; SB.applyVisualStyles(); SB.initWorkspaceLayouts(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); renderSettingsUI(); });
        }
    }

    function runLiquidTimeBootSplash() {
        const sp = document.getElementById('boot-splash');
        if (!sp) return;
        const now = new Date();
        const handDeg = ((now.getHours() % 12) * 30 + now.getMinutes() * 0.5).toFixed(1);
        sp.innerHTML = `
            <div class="boot-stage">
                <div class="boot-shockwave"></div>
                <div class="boot-aurora"></div>
                <svg class="boot-ring-svg" viewBox="0 0 180 180">
                    <circle class="boot-ring-track" cx="90" cy="90" r="82"/>
                    <circle class="boot-ring-arc" cx="90" cy="90" r="82"/>
                </svg>
                <div class="boot-logo-wrap">
                    <img src="standby_logo.png" alt="StandBy" class="splash-logo"/>
                    <div class="boot-clock-hand" style="--target-deg:${handDeg}deg;"></div>
                    <div class="boot-center-cap"></div>
                </div>
            </div>
            <div class="splash-wordmark boot-wordmark">STANDBY</div>`;
        setTimeout(() => {
            sp.classList.add('boot-exit');
            setTimeout(() => sp.remove(), 650);
        }, 1650);
    }

    window.handleNativeBackPress = function () {
        if (!document.getElementById('settings-centre-modal').classList.contains('hidden')) { closeSettings(); return true; }
        const spSheet = document.getElementById('sp-sheet-backdrop');
        if (spSheet && !spSheet.classList.contains('hidden')) { spSheet.classList.add('hidden'); return true; }
        if (!document.getElementById('track-detail-modal').classList.contains('hidden')) { document.getElementById('track-detail-modal').classList.add('hidden'); return true; }
        if (isOverviewOpen) { closeGlobalOverview(); return true; }
        return false;
    };
    window.onNativeResume = function () { refreshNotifications(); renderStopwatchStage(true); if (SB.updateBatteryTelemetry) SB.updateBatteryTelemetry(); updateChargingGlow(); SB.pollSpotify(); };

    function bootStandBy() {
        runLiquidTimeBootSplash();
        SB.loadState();
        SB.applyVisualStyles();
        SB.updateTimeAtmosphere();
        if (SB.initBrowserTabs) SB.initBrowserTabs();
        setupNavigation();
        if (SB.initWorkspaceLayouts) SB.initWorkspaceLayouts();
        if (SB.initDeskFeatures) SB.initDeskFeatures();
        SB.switchNavigation(SB.State.navigation.activePanel, SB.State.navigation.activePanel === 'left' ? SB.State.navigation.leftSlide : SB.State.navigation.rightSlide);
        SB.renderMusicPlayer();
        renderClockStage();
        renderStopwatchStage(true);
        refreshNotifications();
        updateChargingGlow();
        SB.renderAtmosphereLoop();
        SB.pollSpotify();

        setInterval(() => {
            renderClockStage();
            if (SB.Playback.isPlaying && SB.Playback.progressMs < SB.Playback.durationMs) { SB.Playback.progressMs += 1000; SB.updateLiveProgressDOM(); }
        }, 1000);
        setInterval(() => { if (getSwStatus().running) renderStopwatchStage(false); }, 50);
        setInterval(() => { SB.pollSpotify(); }, 2000);
        setInterval(() => { if (SB.updateBatteryTelemetry) SB.updateBatteryTelemetry(); updateChargingGlow(); }, 4000);
        setInterval(SB.updateTimeAtmosphere, 60000);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootStandBy);
    else bootStandBy();
})(window.SB = window.SB || {});
