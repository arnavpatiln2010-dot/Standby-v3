(function (SB) {
    'use strict';

    SB.SVG = {
        play: '<svg viewBox="0 0 24 24"><polygon points="7,5 20,12 7,19"/></svg>',
        pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>',
        prev: '<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="6" y2="18"/><polygon points="18,6 9,12 18,18" fill="currentColor" stroke="none"/></svg>',
        next: '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="18" y2="18"/><polygon points="6,6 15,12 6,18" fill="currentColor" stroke="none"/></svg>',
        shuffle: '<svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4"/><path d="M3 7h4c2.8 0 4.3 1.8 5.8 4.8s3 4.8 5.8 4.8H21"/><path d="M17 13l4 4-4 4"/><path d="M3 17h4c2 0 3.3-.9 4.5-2.6"/><path d="M12.5 9.6C13.7 7.9 15 7 17 7h4"/></svg>',
        smartShuffle: '<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M6.2 1.8l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z"/><path d="M17 4l4 3.6-4 3.6"/><path d="M4 8.2h3.5c2.6 0 4 1.6 5.4 4.3s2.8 4.3 5.4 4.3H21"/><path d="M17 13.4l4 3.6-4 3.6"/><path d="M4 17h3.5c1.9 0 3.1-.8 4.2-2.3"/><path d="M12.8 10.1c1.1-1.5 2.4-2.5 4.2-2.5h4"/></svg>',
        smartIcon: '<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 2l1.9 5.3L19.2 9l-5.3 1.9L12 16.2l-1.9-5.3L4.8 9l5.3-1.7z"/><path fill="currentColor" stroke="none" d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>',
        repeat: '<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
        heart: '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
        heartFill: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
        plusCircle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
        checkCircle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#1ED760" stroke="none"/><polyline points="8 12.5 11 15.5 16.5 9.5" stroke="#08120B" stroke-width="2.2" fill="none"/></svg>',
        speaker: '<svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="14" r="3"/><circle cx="12" cy="7" r="1" fill="currentColor" stroke="none"/></svg>',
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

    SB.getPackSVGs = function () {
        const bp = (SB.State.material && SB.State.material.buttonPack) || 'LIQUID_GLASS';
        if (bp === 'HARDWARE_ORANGE') {
            return {
                ...SB.SVG,
                play: '<svg viewBox="0 0 24 24"><polygon points="7,4 20,12 7,20" fill="currentColor" stroke="none"/><rect x="3" y="9" width="2" height="6" fill="currentColor" stroke="none" opacity="0.65"/></svg>',
                pause: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="5" height="16" fill="currentColor" stroke="none"/><rect x="14" y="4" width="5" height="16" fill="currentColor" stroke="none"/></svg>',
                prev: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="3" height="14" fill="currentColor" stroke="none"/><polygon points="19,5 9,12 19,19" fill="currentColor" stroke="none"/></svg>',
                next: '<svg viewBox="0 0 24 24"><rect x="17" y="5" width="3" height="14" fill="currentColor" stroke="none"/><polygon points="5,5 15,12 5,19" fill="currentColor" stroke="none"/></svg>',
                queue: '<svg viewBox="0 0 24 24" stroke-linecap="square" stroke-linejoin="miter"><path d="M3 6h18M3 12h11M3 18h9"/><rect x="15" y="13" width="6" height="6" fill="currentColor" stroke="none"/></svg>'
            };
        }
        if (bp === 'SATIN_ICE') {
            return {
                ...SB.SVG,
                play: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.3"/><polygon points="10,8 17,12 10,16" fill="currentColor" stroke="none"/></svg>',
                pause: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="10" y1="8.5" x2="10" y2="15.5" stroke="currentColor" stroke-width="2"/><line x1="14" y1="8.5" x2="14" y2="15.5" stroke="currentColor" stroke-width="2"/></svg>',
                prev: '<svg viewBox="0 0 24 24" stroke-width="1.5"><polyline points="13 6 7 12 13 18"/><polyline points="18 6 12 12 18 18"/></svg>',
                next: '<svg viewBox="0 0 24 24" stroke-width="1.5"><polyline points="11 6 17 12 11 18"/><polyline points="6 6 12 12 6 18"/></svg>',
                queue: '<svg viewBox="0 0 24 24" stroke-width="1.4"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="14" y2="12"/><line x1="4" y1="17" x2="11" y2="17"/><polyline points="16 13 20 16 16 19"/></svg>'
            };
        }
        if (bp === 'VELVET_CHAMPAGNE') {
            return {
                ...SB.SVG,
                play: '<svg viewBox="0 0 24 24"><polygon points="8,5 19,12 8,19" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
                pause: '<svg viewBox="0 0 24 24"><rect x="7" y="5" width="3.2" height="14" rx="1.6" fill="currentColor" stroke="none"/><rect x="13.8" y="5" width="3.2" height="14" rx="1.6" fill="currentColor" stroke="none"/></svg>',
                prev: '<svg viewBox="0 0 24 24" stroke-width="1.5"><line x1="6" y1="6" x2="6" y2="18"/><polygon points="18,6 9,12 18,18" fill="none" stroke="currentColor"/></svg>',
                next: '<svg viewBox="0 0 24 24" stroke-width="1.5"><line x1="18" y1="6" x2="18" y2="18"/><polygon points="6,6 15,12 6,18" fill="none" stroke="currentColor"/></svg>'
            };
        }
        if (bp === 'SWISS_HAIRLINE') {
            return {
                ...SB.SVG,
                play: '<svg viewBox="0 0 24 24"><polygon points="7,4 20,12 7,20" fill="currentColor" stroke="none"/></svg>',
                pause: '<svg viewBox="0 0 24 24"><rect x="7" y="5" width="3" height="14" fill="currentColor" stroke="none"/><rect x="14" y="5" width="3" height="14" fill="currentColor" stroke="none"/></svg>',
                prev: '<svg viewBox="0 0 24 24" stroke-width="1.4" stroke-linecap="square"><line x1="19" y1="12" x2="6" y2="12"/><polyline points="12 6 6 12 12 18"/></svg>',
                next: '<svg viewBox="0 0 24 24" stroke-width="1.4" stroke-linecap="square"><line x1="5" y1="12" x2="18" y2="12"/><polyline points="12 6 18 12 12 18"/></svg>'
            };
        }
        if (bp === 'DARK_PEBBLE') {
            return {
                ...SB.SVG,
                play: '<svg viewBox="0 0 24 24"><path d="M8 6.4c0-1.1 1.2-1.8 2.1-1.2l9.2 5.6c.9.5.9 1.9 0 2.4l-9.2 5.6c-.9.6-2.1-.1-2.1-1.2V6.4z" fill="currentColor" stroke="none"/></svg>',
                pause: '<svg viewBox="0 0 24 24"><rect x="6.5" y="5" width="4.4" height="14" rx="2.2" fill="currentColor" stroke="none"/><rect x="13.1" y="5" width="4.4" height="14" rx="2.2" fill="currentColor" stroke="none"/></svg>',
                prev: '<svg viewBox="0 0 24 24" stroke-width="2.4"><line x1="6" y1="6.5" x2="6" y2="17.5"/><polygon points="18,6.5 9.5,12 18,17.5" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/></svg>',
                next: '<svg viewBox="0 0 24 24" stroke-width="2.4"><line x1="18" y1="6.5" x2="18" y2="17.5"/><polygon points="6,6.5 14.5,12 6,17.5" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/></svg>'
            };
        }
        return SB.SVG;
    };

    SB.MUSIC_LAYOUTS = [
        {id:'CINEMATIC_IMMERSION',name:'Cinematic Immersion'},{id:'MINIMAL_MONOLITH',name:'Minimal Monolith'},
        {id:'FLOATING_GLASS',name:'Floating Glass'},{id:'CINEMA_STAGE',name:'Cinema Stage'},
        {id:'LIVING_ARTWORK',name:'Living Artwork'},{id:'LIQUID_ATMOSPHERE',name:'Liquid Atmosphere'},
        {id:'SPATIAL_FLOATING',name:'Spatial Floating'},{id:'VINYL_EXPERIENCE',name:'Vinyl Turntable'},
        {id:'JAPANESE_EDITORIAL',name:'Japanese Editorial'},{id:'PRECISION_HARDWARE',name:'Hardware Deck'},
        {id:'PRISM_VEIL',name:'Prism Veil'},{id:'KINETIC_TAPE',name:'Cassette Tape'},
        {id:'AMBIENT_ZEN',name:'Ambient Zen'},{id:'NEURAL_GLASS',name:'Neural Wave'},
        {id:'QUANTUM_DISC',name:'Quantum Disc'},{id:'ECLIPSE_HORIZON',name:'Eclipse Halo'}
    ];
    SB.CLOCK_LAYOUTS = [
        {id:'MINIMAL_FLOW',name:'Minimal Flow'},{id:'DIGITAL_GRID',name:'Digital Grid'},
        {id:'ORBITAL_CLOCK',name:'Orbital Ring'},{id:'GLASS_CLOCK',name:'Glass Card'},
        {id:'TYPOGRAPHIC',name:'Typographic'},{id:'ANALOG_MINIMAL',name:'Analog Watch'},
        {id:'LIQUID_PILL',name:'Liquid Pill'},{id:'DUAL_INFO',name:'Dual Telemetry'},
        {id:'NEON_RING',name:'Neon Ring'},{id:'FUTURISTIC_BARS',name:'Progress Bars'},
        {id:'SUBTLE_BEAM',name:'Horizon Beam'},{id:'CORNER_STYLE',name:'Corner Editorial'},
        {id:'FLIP_CLOCK',name:'Flip Clock'},{id:'NIXIE_GLOW',name:'Nixie Tube'},
        {id:'WORD_EDITORIAL',name:'Editorial Italic'},{id:'SOLAR_ARC',name:'Solar Arc'},
        {id:'STACKED_BRUTALIST',name:'Stacked Bold'},{id:'MATRIX_PULSE',name:'Matrix Pulse'},
        {id:'RADAR_SWEEP',name:'Radar Sweep'},{id:'GLASS_MONOLITH',name:'Tall Monolith'},
        {id:'HORIZON_SPLIT',name:'Horizon Split'},{id:'CHRONO_LUXURY',name:'Swiss Luxury'}
    ];
    SB.STOPWATCH_LAYOUTS = [
        {id:'CHRONOGRAPH_PRO',name:'Chronograph Dial'},{id:'ORBITAL_TIMER',name:'Orbital Dot'},
        {id:'DIGITAL_MONOLITH',name:'Tall Monolith'},{id:'LIQUID_CHRONO',name:'Liquid Pill'},
        {id:'MECHANICAL_DECK',name:'Hardware Deck'},{id:'LINEAR_TIMELINE',name:'Linear Track'},
        {id:'ECLIPSE_CHRONO',name:'Eclipse Ring'},{id:'SPLIT_PRECISION',name:'Split Lap Card'},
        {id:'FLIP_CHRONO',name:'Flip Counter'},{id:'NIXIE_CHRONO',name:'Nixie Tube'},
        {id:'RADAR_CHRONO',name:'Radar Sweep'},{id:'NEON_TELEMETRY',name:'F1 Telemetry'},
        {id:'MINIMAL_VAPOR',name:'Clean Minimal'},{id:'MATRIX_CHRONO',name:'Matrix Terminal'},
        {id:'HORIZON_PULSE',name:'Horizon Beam'},{id:'DUAL_RING',name:'Dual Rings'},
        {id:'GLASS_CARDS',name:'Digit Cards'},{id:'STUDIO_TAPE',name:'Studio Reels'}
    ];
    SB.MATERIAL_STYLES = [
        {id:'LIQUID_GLASS',name:'Liquid Glass',alpha:0.36,blur:24,border:0.55,spec:0.62,shadow:0.44},
        {id:'FROSTED_GLASS',name:'Frosted Glass',alpha:0.52,blur:36,border:0.45,spec:0.30,shadow:0.40},
        {id:'MATTE_GLASS',name:'Matte Glass',alpha:0.65,blur:18,border:0.18,spec:0.08,shadow:0.48},
        {id:'CRYSTAL',name:'Crystal',alpha:0.16,blur:10,border:0.88,spec:0.95,shadow:0.36},
        {id:'SATIN',name:'Satin',alpha:0.70,blur:18,border:0.38,spec:0.42,shadow:0.45},
        {id:'CERAMIC',name:'Ceramic',alpha:0.88,blur:8,border:0.35,spec:0.50,shadow:0.52},
        {id:'OBSIDIAN',name:'Obsidian',alpha:0.94,blur:8,border:0.30,spec:0.72,shadow:0.56},
        {id:'TITANIUM',name:'Titanium',alpha:0.82,blur:10,border:0.65,spec:0.50,shadow:0.50},
        {id:'SOFT_ACRYLIC',name:'Soft Acrylic',alpha:0.48,blur:30,border:0.32,spec:0.25,shadow:0.38},
        {id:'HOLOGRAPHIC',name:'Holographic',alpha:0.34,blur:20,border:0.85,spec:0.94,shadow:0.42},
        {id:'WASHI_PAPER',name:'Washi Paper',alpha:0.86,blur:6,border:0.40,spec:0.15,shadow:0.48},
        {id:'LINEN_PARCHMENT',name:'Linen Paper',alpha:0.88,blur:6,border:0.42,spec:0.18,shadow:0.48},
        {id:'CARBON_WEAVE',name:'Carbon Weave',alpha:0.90,blur:6,border:0.48,spec:0.40,shadow:0.52},
        {id:'BRUSHED_BRASS',name:'Brushed Brass',alpha:0.85,blur:8,border:0.68,spec:0.65,shadow:0.50},
        {id:'ROSE_COPPER',name:'Rose Copper',alpha:0.85,blur:8,border:0.62,spec:0.60,shadow:0.50},
        {id:'MIDNIGHT_MARBLE',name:'Dark Marble',alpha:0.92,blur:8,border:0.42,spec:0.55,shadow:0.54},
        {id:'LIQUID_MERCURY',name:'Mercury',alpha:0.86,blur:10,border:0.80,spec:0.92,shadow:0.50},
        {id:'AURORA_VELVET',name:'Aurora Velvet',alpha:0.78,blur:20,border:0.45,spec:0.35,shadow:0.48},
        {id:'SMOKED_AMBER',name:'Smoked Amber',alpha:0.58,blur:22,border:0.56,spec:0.58,shadow:0.46},
        {id:'ARCTIC_ICE',name:'Arctic Ice',alpha:0.44,blur:28,border:0.74,spec:0.76,shadow:0.40},
        {id:'NEUMORPHIC_SLATE',name:'Soft Slate',alpha:0.92,blur:6,border:0.16,spec:0.22,shadow:0.52},
        {id:'CRT_SCANLINE',name:'Scanline',alpha:0.84,blur:12,border:0.62,spec:0.50,shadow:0.52},
        {id:'RAW_CONCRETE',name:'Concrete',alpha:0.90,blur:4,border:0.36,spec:0.12,shadow:0.50},
        {id:'LEATHER_GRAIN',name:'Leather',alpha:0.92,blur:4,border:0.44,spec:0.20,shadow:0.54},
        {id:'PRISMATIC_OPAL',name:'Opal',alpha:0.76,blur:18,border:0.64,spec:0.72,shadow:0.46},
        {id:'STARFIELD_NEBULA',name:'Nebula',alpha:0.90,blur:12,border:0.46,spec:0.48,shadow:0.54},
        {id:'SMOKED_GLASS',name:'Smoked Glass',alpha:0.56,blur:26,border:0.26,spec:0.28,shadow:0.50},
        {id:'IRIDESCENT_PEARL',name:'Pearl',alpha:0.48,blur:22,border:0.65,spec:0.72,shadow:0.44},
        {id:'DEEP_SAPPHIRE',name:'Sapphire',alpha:0.76,blur:18,border:0.58,spec:0.56,shadow:0.50},
        {id:'EMERALD_VELVET',name:'Emerald',alpha:0.78,blur:18,border:0.54,spec:0.50,shadow:0.50},
        {id:'FROSTED_ROSE',name:'Frosted Rose',alpha:0.54,blur:34,border:0.52,spec:0.36,shadow:0.44},
        {id:'BRUSHED_STEEL',name:'Brushed Steel',alpha:0.86,blur:8,border:0.68,spec:0.62,shadow:0.50},
        {id:'MATTE_ONYX',name:'Matte Onyx',alpha:0.98,blur:0,border:0.12,spec:0.05,shadow:0.56},
        {id:'PRISM_QUARTZ',name:'Prism Quartz',alpha:0.44,blur:14,border:0.68,spec:0.76,shadow:0.44},
        {id:'DARK_WALNUT',name:'Dark Walnut',alpha:0.90,blur:4,border:0.40,spec:0.24,shadow:0.54},
        {id:'VOID_GLASS',name:'Void Glass',alpha:0.26,blur:12,border:0.44,spec:0.20,shadow:0.42}
    ];
    SB.BACKGROUND_STYLES = [
        {id:'ARTWORK_BLUR',name:'Artwork Blur'},{id:'EXTRACTED_COLOR_BLUR',name:'Colour Glow'},
        {id:'DREAMY_DIFFUSION',name:'Dreamy Mist'},{id:'DARK_GLASS',name:'Dark Glass'},
        {id:'LIVING_GRADIENT',name:'Living Gradient'},{id:'TEXTURED_WASHI',name:'Washi Paper'},
        {id:'GRID_BLUEPRINT',name:'Blueprint Grid'},{id:'CANVAS_PAINT',name:'Canvas Texture'},
        {id:'CRUMPLED_KRAFT',name:'Kraft Paper'},{id:'VELVET_NOISE',name:'Velvet Grain'},
        {id:'NEON_GRID',name:'Neon Grid'},{id:'FROSTED_GRAIN',name:'Frosted Grain'},
        {id:'SILK_RIPPLE',name:'Silk Ripple'},{id:'CARBON_MESH',name:'Carbon Mesh'},
        {id:'OBSIDIAN_SLATE',name:'Obsidian Slate'}
    ];
    SB.FONT_CHOICES = [
        {id:'Space Grotesk',label:'Space Grotesk',cat:'Modern Sans',stack:"'Space Grotesk', sans-serif",scale:1.0},
        {id:'Inter',label:'Inter',cat:'Clean Sans',stack:"'Inter', sans-serif",scale:0.98},
        {id:'Outfit',label:'Outfit',cat:'Rounded',stack:"'Outfit', sans-serif",scale:1.02},
        {id:'Sora',label:'Sora',cat:'Futuristic',stack:"'Sora', sans-serif",scale:0.96},
        {id:'Manrope',label:'Manrope',cat:'Geometric',stack:"'Manrope', sans-serif",scale:0.98},
        {id:'Plus Jakarta Sans',label:'Jakarta Sans',cat:'Crisp Display',stack:"'Plus Jakarta Sans', sans-serif",scale:0.98},
        {id:'DM Sans',label:'DM Sans',cat:'Friendly',stack:"'DM Sans', sans-serif",scale:1.0},
        {id:'Urbanist',label:'Urbanist',cat:'Tall Sleek',stack:"'Urbanist', sans-serif",scale:1.04},
        {id:'JetBrains Mono',label:'JetBrains Mono',cat:'Tech Mono',stack:"'JetBrains Mono', monospace",scale:0.92},
        {id:'Space Mono',label:'Space Mono',cat:'Sci-Fi Mono',stack:"'Space Mono', monospace",scale:0.90},
        {id:'IBM Plex Mono',label:'IBM Plex Mono',cat:'Terminal',stack:"'IBM Plex Mono', monospace",scale:0.92},
        {id:'Playfair Display',label:'Playfair',cat:'Editorial Serif',stack:"'Playfair Display', Georgia, serif",scale:1.05},
        {id:'system-ui',label:'Device System',cat:'Offline Default',stack:"system-ui, -apple-system, Roboto, sans-serif",scale:0.98},
        {id:'serif',label:'Classic Serif',cat:'Offline Book',stack:"Georgia, 'Times New Roman', serif",scale:1.02},
        {id:'monospace',label:'Monospace',cat:'Offline Code',stack:"'Courier New', monospace",scale:0.92}
    ];
    SB.COLOR_PRESETS = [
        {name:'White',hex:'#FFFFFF'},{name:'Soft White',hex:'#E8E6ED'},{name:'Silver',hex:'#BFC2CC'},
        {name:'Lavender',hex:'#C7A7FF'},{name:'Ice Blue',hex:'#A8D8FF'},{name:'Cyan',hex:'#75E6F7'},
        {name:'Rose',hex:'#F2B5D0'},{name:'Champagne',hex:'#E8D3A6'},{name:'Mint',hex:'#A8E6CF'},{name:'Coral',hex:'#FF9D91'}
    ];
    SB.BUILTIN_SCENES = [
        {id:'MUSIC_SCENE',name:'Music Focus',desc:'Vibrant album glow & glass cards',musicLayout:0,clockLayout:3,swLayout:0,materialId:'LIQUID_GLASS',bgStyle:'EXTRACTED_COLOR_BLUR',reducedMotion:false},
        {id:'NIGHT_SCENE',name:'Night Desk',desc:'Dark obsidian & warm flip clock',musicLayout:12,clockLayout:12,swLayout:8,materialId:'OBSIDIAN',bgStyle:'DARK_GLASS',reducedMotion:true},
        {id:'FOCUS_SCENE',name:'Calm Study',desc:'Washi texture & dual clock',musicLayout:1,clockLayout:7,swLayout:0,materialId:'WASHI_PAPER',bgStyle:'TEXTURED_WASHI',reducedMotion:false},
        {id:'MINIMAL_SCENE',name:'Pure Minimal',desc:'Clean ceramic & quiet type',musicLayout:1,clockLayout:4,swLayout:2,materialId:'CERAMIC',bgStyle:'DARK_GLASS',reducedMotion:true}
    ];

    SB.DEFAULT_STATE = {
        workspace: { layoutId: 'ORIGINAL', pipPrimary: 'left' },
        island: { finish: 'satin', size: 'standard', align: 'center', visibility: 'camera', autoHideSec: 6, focusShield: false, carousel: true, radialFan: true, gooeySplit: true, chargingMorph: true, liquidSpill: true },
        sensors: { airWave: true, deskTap: true, gyroParallax: true, flipFaceDown: false, waveSens: 0.75, tapSens: 0.75 },
        gestureMap: { doubleWave: 'next', waveHold: 'prev', deskTap: 'playpause', twoFinger: 'playpause' },
        weather: { city: 'Mumbai', lat: 19.076, lon: 72.8777, lastCity: '' },
        alarm: { enabled: false, time: '07:00' },
        ambientSounds: { rain: 0, brown: 0, crackle: 0, ocean: 0 },
        webRemote: { enabled: false },
        desk: { stickyNote: '', timetable: [] },
        navigation: { activePanel: 'left', leftSlide: 1, rightSlide: 1, panelWidthPct: 92, gesturesEnabled: true, cornerSensitivity: 'MEDIUM', cornerAnim: 'RECOIL', cornerShape: 'CHEVRON', showCornerIndicators: true, haptics: 'LIGHT', animSpeed: 0.38, layoutLocked: false, forceSinglePanelOnTablet: false },
        music: { layoutIndex: 0, backgroundStyle: 'EXTRACTED_COLOR_BLUR', bgBlur: 'MEDIUM', artworkExpanded: false, hideTemplate: false, hidePhoto: false, showLyrics: false, showVolume: false },
        material: { styleId: 'LIQUID_GLASS', buttonPack: 'LIQUID_GLASS', alpha: 0.42, blur: 24, borderAlpha: 0.45, specular: 0.58, shadow: 0.44, accentColor: '#C7A7FF' },
        clock: { layoutIndex: 12, use24Hour: false, showSeconds: false, fontWeight: 600, digitSpacingEm: 0.02, opacity: 1.0, dateFormat: 'FULL' },
        pomodoro: { layoutIndex: 0, spatial3D: true },
        fonts: { appFont: 'Space Grotesk', colorClock: '#FFFFFF', colorTitle: '#FFFFFF', colorArtist: '#BFC2CC', colorDate: '#C7A7FF', colorSecondary: '#9EA3B2' },
        stopwatch: { layoutIndex: 8 },
        scenes: { activeSceneId: 'MUSIC_SCENE', autoTimeAtmosphere: true, customScenes: [] },
        notifications: { enabled: true, privacyMode: 'ICON_ONLY', blockedPackages: [] },
        display: { brightness: -1, orientation: 'AUTO', aodMode: false, reducedBrightness: false, reducedMotion: false, performanceMode: false, hideLeftBg: false, hideRightBg: false, livingEffect: 'OFF', oledOrbit: true, bootAnim: 'SHEEN', gestureUndo: true },
        overviewToolbar: [
            { id: 'guide', label: 'Guide', svg: 'alerts' }, { id: 'design', label: 'Design', svg: 'layout' },
            { id: 'island', label: 'Island', svg: 'display' }, { id: 'sensors', label: 'Sensors', svg: 'timers' },
            { id: 'tools', label: 'Remote', svg: 'clock' }, { id: 'system', label: 'Settings', svg: 'settings' }
        ],
        spotify: { clientId: '', accessToken: '', refreshToken: '', tokenExpiry: 0, codeVerifier: '' }
    };
    SB.State = JSON.parse(JSON.stringify(SB.DEFAULT_STATE));
    SB.Playback = {
        connected: false, offlineMode: false, isPlaying: false, trackId: '', trackUri: '',
        artistId: '', albumId: '', isEpisode: false,
        contextUri: '', contextName: '', contextTracks: [], contextTrackUris: new Set(),
        smartAddedUris: new Set(), isSmartRec: false,
        title: 'StandBy Spatial Audio', artist: 'Play Spotify (Online or Offline) · Hold Screen for Settings',
        album: 'Ambient Edition', artworkUrl: '', progressMs: 0, durationMs: 210000,
        shuffle: false, smartShuffle: false, repeatMode: 'off', liked: false,
        deviceName: 'No Active Device', queue: [], dominantColors: ['#1b402d', '#141e30', '#231538'],
        lyricsTrackKey: '', syncedLyrics: [], plainLyrics: ''
    };

    let isOverviewOpen = false, isSettingsOpen = false;
    let activeSettingsFolder = 'guide';
    let activeSubFolder = null;
    let widgetSubTab = 'music';
    let ActiveNotifications = [], lastNotifId = '';
    let localSw = { running: false, baseNow: 0, accMs: 0, lastLapMs: 0, laps: [] };
    let lastSwLayout = -1, lastSwLaps = -1, lastSwRun = null, lastSwBgHidden = null;
    let bgArtImg = null, bgPhase = 0, loadedContextUri = '';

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
                delete p.overviewToolbar; delete p.companion;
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
        SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState();
    }

    function toggleLeftPanelBg(e) { if (e) e.stopPropagation(); SB.State.display.hideLeftBg = !SB.State.display.hideLeftBg; SB.haptic(); SB.applyVisualStyles(); SB.renderMusicPlayer(); SB.saveState(); }
    function toggleRightPanelBg(e) { if (e) e.stopPropagation(); SB.State.display.hideRightBg = !SB.State.display.hideRightBg; SB.haptic(); SB.applyVisualStyles(); renderClockStage(); renderStopwatchStage(true); if (SB.renderPomodoroStage) SB.renderPomodoroStage(); SB.saveState(); }
    function leftBgBtnHTML() { return `<div class="left-util-bar"><button class="lux-icon-btn ${SB.State.display.hideLeftBg ? 'active-state' : ''}" data-lbg="1" title="Hide Card Background">${SB.SVG.bgToggle}</button></div>`; }
    function rightBgBtnHTML() { return `<div class="right-util-bar"><button class="lux-icon-btn ${SB.State.display.hideRightBg ? 'active-state' : ''}" data-rbg="1" title="Hide Card Background">${SB.SVG.bgToggle}</button></div>`; }
    SB.toggleLeftPanelBg = toggleLeftPanelBg; SB.toggleRightPanelBg = toggleRightPanelBg; SB.rightBgBtnHTML = rightBgBtnHTML;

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

        const foundFont = SB.FONT_CHOICES.find(x => x.id === f.appFont) || SB.FONT_CHOICES[0];
        const masterStack = foundFont.stack;
        const fontScale = foundFont.scale || 1.0;
        r.style.setProperty('--font-app', masterStack);
        r.style.setProperty('--font-scale', fontScale);

        let fontStyleTag = document.getElementById('sb-unified-font-style');
        if (!fontStyleTag) { fontStyleTag = document.createElement('style'); fontStyleTag.id = 'sb-unified-font-style'; document.head.appendChild(fontStyleTag); }
        fontStyleTag.textContent = `html, body, button, input, select, textarea, .track-title, .track-artist, .clock-digits, .clock-date-line, .lux-btn, .s-nav-item, .toolbar-item, .sp-chip, .b-nav-btn { font-family: ${masterStack} !important; }`;

        r.style.setProperty('--color-clock', f.colorClock); r.style.setProperty('--color-title', f.colorTitle); r.style.setProperty('--color-artist', f.colorArtist); r.style.setProperty('--color-date', f.colorDate); r.style.setProperty('--color-secondary', f.colorSecondary);
        r.style.setProperty('--clock-weight', c.fontWeight); r.style.setProperty('--clock-spacing', c.digitSpacingEm + 'em'); r.style.setProperty('--clock-opacity', c.opacity);

        SB.MATERIAL_STYLES.forEach(ms => document.body.classList.remove('mat-' + ms.id));
        document.body.classList.add('mat-' + (m.styleId || 'LIQUID_GLASS'));

        (SB.BUTTON_PACKS || []).forEach(bp => document.body.classList.remove('btn-pack-' + bp.id));
        document.body.classList.add('btn-pack-' + (m.buttonPack || 'LIQUID_GLASS'));

        ['RECOIL', 'CHEVRON', 'MORPH', 'DRAW', 'ROTATE', 'BREATHE'].forEach(a => document.body.classList.remove('arrow-anim-' + a));
        document.body.classList.add('arrow-anim-' + (n.cornerAnim || 'RECOIL'));

        document.body.classList.toggle('reduced-motion', !!SB.State.display.reducedMotion);
        document.body.classList.toggle('force-single-panel', !!n.forceSinglePanelOnTablet);
        document.body.classList.toggle('aod-dim-mode', !!SB.State.display.aodMode);

        const lp = document.getElementById('left-panel'); if (lp) lp.classList.toggle('frameless-left', !!SB.State.display.hideLeftBg);
        const rp = document.getElementById('right-panel'); if (rp) rp.classList.toggle('frameless-right', !!SB.State.display.hideRightBg);

        const tex = document.getElementById('texture-overlay');
        if (tex) { tex.className = `bg-${SB.State.music.backgroundStyle}`; tex.classList.toggle('active', ['TEXTURED_WASHI', 'GRID_BLUEPRINT', 'CANVAS_PAINT', 'CRUMPLED_KRAFT', 'VELVET_NOISE', 'NEON_GRID', 'FROSTED_GRAIN', 'SILK_RIPPLE', 'CARBON_MESH', 'OBSIDIAN_SLATE'].includes(SB.State.music.backgroundStyle)); }

        const sz = ({ LOW: '44px', MEDIUM: '58px', HIGH: '80px' })[n.cornerSensitivity] || '58px';
        document.querySelectorAll('.corner-zone').forEach(el => { el.style.width = sz; el.style.height = sz; el.classList.toggle('show-indicators', !!n.showCornerIndicators); });

        buildCornerArrowIcons();

        if (window.AndroidBridge) {
            if (window.AndroidBridge.setWindowBrightness) window.AndroidBridge.setWindowBrightness(SB.State.display.aodMode ? 0.04 : SB.State.display.brightness);
            if (window.AndroidBridge.setScreenOrientation) window.AndroidBridge.setScreenOrientation(SB.State.display.orientation);
        }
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
            const st = (lid === 'CINEMA_AMBIENT') ? 'ARTWORK_BLUR' : SB.State.music.backgroundStyle;
            const cols = SB.Playback.dominantColors;
            bgPhase += (SB.Playback.isPlaying && !SB.State.display.reducedMotion) ? 0.009 : 0.0018;
            ctx.save();
            if (st === 'ARTWORK_BLUR' && bgArtImg) {
                const bmap = { LOW: '12px', MEDIUM: '26px', HIGH: '48px' };
                ctx.filter = `blur(${bmap[SB.State.music.bgBlur] || '26px'}) brightness(0.38) saturate(150%)`;
                ctx.drawImage(bgArtImg, -w * 0.1, -h * 0.1, w * 1.2, h * 1.2);
            } else if (st === 'DARK_GLASS') {
                const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#040407'); g.addColorStop(0.5, '#0c0c15'); g.addColorStop(1, '#020204');
                ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            } else {
                const count = st === 'DREAMY_DIFFUSION' ? 3 : 2;
                for (let i = 0; i < count; i++) {
                    const x = w * (0.5 + Math.sin(bgPhase + i * 2.1) * 0.32), y = h * (0.5 + Math.cos(bgPhase * 0.8 + i * 1.8) * 0.28);
                    const g = ctx.createRadialGradient(x, y, 8, x, y, w * 0.78);
                    g.addColorStop(0, cols[i % cols.length]); g.addColorStop(1, 'transparent'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
                }
            }
            ctx.restore();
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

    function syncCornerVisibility() { document.body.classList.toggle('corners-hidden', isOverviewOpen || isSettingsOpen); }

    function getArrowSvgForShape(shape) {
        switch (shape) {
            case 'POINTER': return `<svg class="corner-arrow-svg c-main" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,6 18,9 9,18"/></svg><svg class="corner-arrow-svg c-echo" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,6 18,9 9,18"/></svg>`;
            case 'BRACKET': return `<svg class="corner-arrow-svg c-main" viewBox="0 0 24 24"><polyline class="ca-head" points="16 6 6 6 6 16"/></svg><svg class="corner-arrow-svg c-echo" viewBox="0 0 24 24"><polyline points="16 6 6 6 6 16"/></svg>`;
            case 'DOUBLE': return `<svg class="corner-arrow-svg c-main" viewBox="0 0 24 24"><polyline class="ca-head" points="14 6 6 6 6 14"/><polyline points="19 11 11 11 11 19" opacity="0.6"/></svg><svg class="corner-arrow-svg c-echo" viewBox="0 0 24 24"><polyline points="14 6 6 6 6 14"/></svg>`;
            case 'DOT': return `<svg class="corner-arrow-svg c-main" viewBox="0 0 24 24" fill="currentColor"><circle cx="7" cy="7" r="2.2"/><circle cx="12" cy="7" r="1.8"/><circle cx="7" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.5"/><circle cx="16" cy="16" r="1.4"/></svg><svg class="corner-arrow-svg c-echo" viewBox="0 0 24 24" fill="currentColor"><circle cx="7" cy="7" r="2.4"/></svg>`;
            case 'CAPSULE': return `<div style="width:24px;height:24px;border-radius:99px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center;"><svg class="corner-arrow-svg c-main" viewBox="0 0 24 24" style="position:static;width:13px;height:13px;"><polyline class="ca-head" points="15 7 7 7 7 15"/></svg></div><svg class="corner-arrow-svg c-echo" viewBox="0 0 24 24"><polyline points="15 7 7 7 7 15"/></svg>`;
            default: return `<svg class="corner-arrow-svg c-main" viewBox="0 0 24 24"><path class="ca-shaft" d="M16 16 L7 7"/><polyline class="ca-head" points="14 7 7 7 7 14"/></svg><svg class="corner-arrow-svg c-echo" viewBox="0 0 24 24"><polyline points="14 7 7 7 7 14"/></svg>`;
        }
    }

    function buildCornerArrowIcons() {
        const defs = { 'corner-tl': 0, 'corner-tr': 90, 'corner-br': 180, 'corner-bl': 270 };
        const shape = (SB.State.navigation && SB.State.navigation.cornerShape) || 'CHEVRON';
        const inner = getArrowSvgForShape(shape);
        Object.keys(defs).forEach(id => {
            const el = document.getElementById(id); if (!el) return;
            el.innerHTML = `<div class="corner-arrow-wrap" style="--c-rot:${defs[id]}deg;">${inner}</div>`;
        });
    }

    function triggerCornerArrowAnim(el) {
        if (!el || (SB.State.display && SB.State.display.reducedMotion)) return;
        el.classList.remove('arrow-fired'); void el.offsetWidth; el.classList.add('arrow-fired');
        setTimeout(() => el.classList.remove('arrow-fired'), 560);
    }

    function openGlobalOverview() {
        isOverviewOpen = true; syncCornerVisibility(); SB.haptic('STRONG');
        document.getElementById('spatial-root').classList.add('overview-zoomed');
        document.getElementById('global-overview-hud').classList.remove('hidden');
        const tb = document.getElementById('overview-toolbar');
        tb.innerHTML = SB.State.overviewToolbar.map(i => `<button class="toolbar-item" data-ov="${i.id}">${SB.SVG[i.svg] || SB.SVG.settings}<span>${i.label}</span></button>`).join('');
        tb.querySelectorAll('.toolbar-item').forEach(btn => btn.addEventListener('click', (e) => {
            e.stopPropagation(); const act = btn.dataset.ov; closeGlobalOverview();
            SB.openSettings(act);
        }));
    }
    function closeGlobalOverview() {
        isOverviewOpen = false; syncCornerVisibility(); SB.haptic('LIGHT');
        document.getElementById('spatial-root').classList.remove('overview-zoomed');
        document.getElementById('global-overview-hud').classList.add('hidden');
    }

    function setupNavigation() {
        buildCornerArrowIcons();
        const bindCorner = (id, panel, slide) => {
            const el = document.getElementById(id); if (!el) return;
            el.addEventListener('click', () => { triggerCornerArrowAnim(el); SB.switchNavigation(panel, slide); });
        };
        bindCorner('corner-tl', 'left', 1); bindCorner('corner-bl', 'left', 2);
        bindCorner('corner-tr', 'right', 1); bindCorner('corner-br', 'right', 2);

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

    function artHTML(c = '', s = '') {
        if (SB.State.music.hidePhoto) return '';
        return `<div class="artwork-box ${c} ${SB.State.music.artworkExpanded ? 'expanded' : ''}" data-action="toggle-art" style="${s}"><img src="${SB.Playback.artworkUrl || 'standby_logo.png'}" alt="Art"/></div>`;
    }
    function eqHTML() { return `<div class="eq-bars ${SB.Playback.isPlaying ? 'playing' : ''}"><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>`; }
    function cornerLayoutBtn() {
        if (SB.State.navigation.layoutLocked || SB.State.display.hideLeftBg) return '';
        return `<button class="layout-corner-btn" data-util="next-layout" title="Switch Music Layout">${SB.SVG.layout}<span>${SB.State.music.layoutIndex + 1}/${SB.MUSIC_LAYOUTS.length}</span></button>`;
    }
    function utilBarHTML() {
        const S = SB.getPackSVGs();
        const vol = (window.AndroidBridge && window.AndroidBridge.getMediaVolumePercent) ? window.AndroidBridge.getMediaVolumePercent() : 65;
        const devActive = SB.Playback.deviceName && SB.Playback.deviceName !== 'No Active Device';
        return `<div class="player-util-bar">${SB.State.music.showVolume ? `<div class="vol-capsule">${S.vol}<input type="range" id="live-vol-slider" min="0" max="100" value="${vol}"/></div>` : ''}<button class="lux-icon-btn ${devActive ? 'sp-connect-on' : ''}" data-util="devices" title="Spotify Connect">${S.speaker}</button><button class="lux-icon-btn ${SB.State.music.showVolume ? 'active-state' : ''}" data-util="volume">${S.vol}</button><button class="lux-icon-btn ${SB.State.music.showLyrics ? 'active-state' : ''}" data-util="lyrics">${S.lyrics}</button><button class="lux-icon-btn ${SB.State.music.hidePhoto ? 'active-state' : ''}" data-util="hide-photo">${SB.State.music.hidePhoto ? S.photoOff : S.photo}</button><button class="lux-icon-btn" data-util="hide-tpl">${S.eyeOff}</button></div>`;
    }
    function lyricsHTML() {
        if (!SB.State.music.showLyrics) return ''; const p = SB.Playback;
        const shareBtn = (p.syncedLyrics.length || p.plainLyrics) ? `<button class="sp-chip" id="lyr-share-btn" style="margin-bottom:10px;font-size:11px;">Share Quote Card</button>` : '';
        const inner = p.syncedLyrics.length
            ? p.syncedLyrics.map((l, i) => `<div class="lyric-line" data-lidx="${i}" data-lms="${Math.floor(l.ms)}" style="cursor:pointer;">${SB.escapeHtml(l.text)}</div>`).join('')
            : (p.plainLyrics ? p.plainLyrics.split('\n').map(l => `<div class="lyric-line active-lyric" style="font-size:16px;">${SB.escapeHtml(l)}</div>`).join('') : `<div style="margin-top:32%;color:var(--color-secondary);font-size:13px;">${navigator.onLine ? 'Searching lyrics...' : 'Offline.'}</div>`);
        return `<div class="lyrics-overlay-panel" id="live-lyrics-box">${shareBtn}${inner}</div>`;
    }

    function contextBadgeHTML() {
        const p = SB.Playback;
        const pills = [];
        if (p.contextName) {
            pills.push(`<button type="button" class="sp-context-pill" data-action="open-ctx">${SB.SVG.music}<span>${SB.escapeHtml(p.contextName)}</span></button>`);
        }
        if (p.isSmartRec) {
            const addQuick = (p.contextUri && p.contextUri.includes(':playlist:')) ? `<span class="sp-smart-add" id="mp-add-smart-pl" title="Add to Playlist">+ Add</span>` : '';
            pills.push(`<span class="sp-smart-badge">${SB.SVG.smartIcon}<span>Smart Shuffle</span>${addQuick}</span>`);
        }
        return pills.length ? `<div class="sp-meta-pills">${pills.join('')}</div>` : '';
    }

    function transportHTML(cpt = false) {
        const p = SB.Playback, S = SB.getPackSVGs();
        const isSmart = !!(p.smartShuffle || (SB.isSmartShuffleActive && SB.isSmartShuffleActive()));
        const shufOn = !!(p.shuffle || isSmart);
        const repOn = p.repeatMode && p.repeatMode !== 'off';
        return `<div class="transport-row">
            <button class="ctrl-btn ${p.liked ? 'sp-liked-btn' : ''}" data-mctrl="like" title="${p.liked ? 'Saved · Add to Playlist' : 'Save to Liked Songs'}">${p.liked ? S.checkCircle : S.plusCircle}</button>
            ${!cpt ? `<button class="ctrl-btn sp-shuf-btn ${shufOn ? 'sp-shuf-active' : ''}" data-mctrl="shuffle" title="${isSmart ? 'Smart Shuffle On' : (p.shuffle ? 'Shuffle On' : 'Shuffle Off')}">${isSmart ? SB.SVG.smartShuffle : SB.SVG.shuffle}${shufOn ? '<span class="sp-dot"></span>' : ''}</button>` : ''}
            ${p.isEpisode ? `<button class="ctrl-btn" data-mctrl="back15" title="-15s" style="font-size:10px;font-weight:700;">-15</button>` : `<button class="ctrl-btn" data-mctrl="prev">${S.prev}</button>`}
            <button class="ctrl-btn primary-play" data-mctrl="playpause">${p.isPlaying ? S.pause : S.play}</button>
            ${p.isEpisode ? `<button class="ctrl-btn" data-mctrl="fwd15" title="+15s" style="font-size:10px;font-weight:700;">+15</button>` : `<button class="ctrl-btn" data-mctrl="next">${S.next}</button>`}
            ${!cpt ? `<button class="ctrl-btn sp-shuf-btn ${repOn ? 'sp-shuf-active' : ''}" data-mctrl="repeat">${S.repeat}${repOn ? '<span class="sp-dot"></span>' : ''}${p.repeatMode === 'track' ? '<span style="position:absolute;font-size:8px;font-weight:800;">1</span>' : ''}</button>` : ''}
            <button class="ctrl-btn" data-mctrl="queue">${S.queue}</button>
        </div>`;
    }
    function progressHTML() { const p = SB.Playback, pct = p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0; return `<div style="width:100%;"><div class="progress-rail" data-action="seek"><div class="progress-fill" id="live-progress-fill" style="width:${pct.toFixed(1)}%;"></div></div><div class="time-row"><span id="live-elapsed">${SB.formatTimeMs(p.progressMs)}</span><span id="live-remaining">-${SB.formatTimeMs(Math.max(0, p.durationMs - p.progressMs))}</span></div></div>`; }

    SB.updateLiveProgressDOM = function () {
        const fill = document.getElementById('live-progress-fill'), el = document.getElementById('live-elapsed'), rem = document.getElementById('live-remaining');
        if (fill && el && rem) { const p = SB.Playback; fill.style.width = (p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0).toFixed(1) + '%'; el.textContent = SB.formatTimeMs(p.progressMs); rem.textContent = '-' + SB.formatTimeMs(Math.max(0, p.durationMs - p.progressMs)); }
        const ratio = SB.Playback.durationMs > 0 ? Math.max(0, Math.min(1, SB.Playback.progressMs / SB.Playback.durationMs)) : 0;
        const lReel = document.getElementById('tape-reel-l'), rReel = document.getElementById('tape-reel-r');
        if (lReel && rReel) { lReel.style.setProperty('--spool-size', (68 - ratio * 22).toFixed(1) + '%'); rReel.style.setProperty('--spool-size', (46 + ratio * 22).toFixed(1) + '%'); }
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
        const ctxHtml = contextBadgeHTML();
        const hdr = `${cornerLayoutBtn()}${utilBarHTML()}${leftBgBtnHTML()}${lyricsHTML()}`;
        const ratio = p.durationMs > 0 ? Math.max(0, Math.min(1, p.progressMs / p.durationMs)) : 0;
        let html = '';
        if (SB.State.music.hidePhoto) html = `<div class="glass-surface" style="width:100%;height:100%;padding:26px;display:flex;flex-direction:column;justify-content:space-between;text-align:center;">${hdr}<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding-top:32px;">${eqHTML()}${ctxHtml}<div style="font-size:clamp(26px,5vw,38px);max-width:92%;">${tHtml}</div><div style="font-size:16px;">${aHtml}</div>${alHtml}</div><div style="display:flex;flex-direction:column;gap:14px;">${progressHTML()}${transportHTML()}</div></div>`;
        else switch (layout.id) {
            case 'CINEMATIC_IMMERSION': html = `<div class="glass-surface" style="width:100%;height:100%;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;align-items:center;gap:20px;flex:1;padding-top:30px;">${artHTML('', 'width:170px;height:170px;flex-shrink:0;border-radius:24px;')}<div style="flex:1;min-width:0;"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">${eqHTML()}<span style="font-size:10px;letter-spacing:0.2em;color:var(--accent-primary);">${p.offlineMode ? 'OFFLINE' : 'STANDBY'}</span></div>${ctxHtml}<div style="font-size:24px;margin-bottom:5px;">${tHtml}</div><div style="font-size:15px;margin-bottom:4px;">${aHtml}</div>${alHtml}</div></div><div style="display:flex;flex-direction:column;gap:13px;">${progressHTML()}${transportHTML()}</div></div>`; break;
            case 'MINIMAL_MONOLITH': html = `<div class="glass-surface" style="width:330px;max-width:96%;height:96%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="padding-top:38px;">${artHTML('', 'width:100%;aspect-ratio:1/1;border-radius:20px;')}</div><div>${ctxHtml}<div style="font-size:19px;">${tHtml}</div><div style="font-size:13px;margin-top:3px;">${aHtml}</div></div>${progressHTML()}${transportHTML(true)}</div>`; break;
            case 'FLOATING_GLASS': html = `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;position:relative;">${hdr}<div class="glass-surface" style="padding:12px;margin-top:32px;">${artHTML('', 'width:158px;height:158px;')}</div><div class="glass-surface" style="width:94%;padding:14px 20px;text-align:center;">${ctxHtml}<div style="font-size:20px;">${tHtml}</div><div style="font-size:13px;margin:4px 0 10px;">${aHtml}</div>${progressHTML()}</div><div class="glass-surface" style="padding:10px 18px;border-radius:999px;">${transportHTML()}</div></div>`; break;
            case 'CINEMA_STAGE': html = `<div class="glass-surface" style="width:100%;height:100%;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:grid;grid-template-columns:156px 1fr;gap:22px;align-items:center;flex:1;padding-top:32px;">${artHTML('', 'width:156px;height:156px;border-radius:22px;')}<div style="display:flex;flex-direction:column;gap:8px;min-width:0;"><div style="display:flex;align-items:center;gap:8px;">${eqHTML()}<span style="font-size:10px;letter-spacing:0.22em;color:var(--accent-ice);">CINEMA STAGE</span></div>${ctxHtml}<div style="font-size:23px;">${tHtml}</div><div style="font-size:14px;">${aHtml}</div>${alHtml}</div></div><div style="display:flex;flex-direction:column;gap:12px;padding-top:8px;border-top:1px solid rgba(199,167,255,0.22);">${progressHTML()}${transportHTML()}</div></div>`; break;
            case 'LIVING_ARTWORK': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;align-items:center;justify-content:space-around;">${hdr}${artHTML('breathing-art', 'width:190px;height:190px;border-radius:28px;margin-top:30px;')}<div style="text-align:center;width:92%;">${ctxHtml}<div style="font-size:21px;">${tHtml}</div><div style="font-size:14px;margin-top:4px;">${aHtml}</div></div><div style="width:92%;">${progressHTML()}</div>${transportHTML()}</div>`; break;
            case 'LIQUID_ATMOSPHERE': html = `<div class="glass-surface" style="width:100%;height:100%;border-radius:46px 20px 46px 20px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;justify-content:space-between;align-items:center;padding-top:34px;"><div style="max-width:60%;">${ctxHtml}<div style="font-size:22px;">${tHtml}</div><div style="font-size:14px;margin-top:5px;">${aHtml}</div>${alHtml}</div>${artHTML('', 'width:134px;height:134px;border-radius:38% 62% 55% 45%;')}</div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'SPATIAL_FLOATING': html = `<div style="width:100%;height:100%;display:grid;grid-template-columns:1fr 1.2fr;gap:14px;align-items:center;position:relative;">${hdr}<div class="glass-surface" style="height:92%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;">${artHTML('', 'width:150px;height:150px;')}<div style="margin-top:10px;">${eqHTML()}</div></div><div class="glass-surface" style="height:92%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;padding-top:48px;"><div><div style="font-size:10px;letter-spacing:0.18em;color:var(--accent-primary);">${SB.escapeHtml(p.deviceName)}</div>${ctxHtml}<div style="font-size:21px;margin-top:6px;">${tHtml}</div><div style="font-size:14px;margin-top:4px;">${aHtml}</div></div>${progressHTML()}${transportHTML(true)}</div></div>`; break;
            case 'VINYL_EXPERIENCE': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:grid;grid-template-columns:192px 1fr;gap:18px;align-items:center;">${hdr}<div style="position:relative;width:184px;height:184px;display:flex;align-items:center;justify-content:center;margin-top:20px;"><div class="${p.isPlaying ? 'spinning' : 'spinning paused-spin'}" style="width:180px;height:180px;border-radius:50%;background:repeating-radial-gradient(circle,#0c0c10 0,#0c0c10 4px,#1f1f2b 5px,#0c0c10 6px);box-shadow:0 18px 40px #000,0 0 28px var(--art-glow);display:flex;align-items:center;justify-content:center;border:2px solid #353544;">${artHTML('', 'width:78px;height:78px;border-radius:50%;')}</div><div style="position:absolute;top:10px;right:4px;width:5px;height:82px;background:linear-gradient(#f0f2f7,#666);transform-origin:top center;transform:rotate(${p.isPlaying ? '22deg' : '4deg'});transition:transform 0.5s ease;border-radius:4px;"></div></div><div style="display:flex;flex-direction:column;gap:8px;min-width:0;padding-top:30px;">${ctxHtml}<div style="font-size:21px;">${tHtml}</div><div style="font-size:13px;">${aHtml}</div>${progressHTML()}${transportHTML(true)}</div></div>`; break;
            case 'JAPANESE_EDITORIAL': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:grid;grid-template-columns:36px 1fr 150px;gap:16px;align-items:stretch;">${hdr}<div style="border-right:1px solid rgba(255,255,255,0.16);writing-mode:vertical-rl;font-size:11px;letter-spacing:0.26em;color:var(--accent-primary);display:flex;align-items:center;justify-content:space-between;padding-right:6px;padding-top:34px;"><span>音楽・スタンバイ</span><span>ED-09</span></div><div style="display:flex;flex-direction:column;justify-content:space-between;padding-top:34px;"><div>${ctxHtml}<div style="font-size:22px;font-weight:700;">${tHtml}</div><div style="font-size:13px;margin-top:4px;">${aHtml}</div>${alHtml}</div>${progressHTML()}${transportHTML(true)}</div><div style="display:flex;align-items:center;justify-content:center;padding-top:26px;">${artHTML('', 'width:142px;height:180px;border-radius:14px;')}</div></div>`; break;
            case 'PRECISION_HARDWARE': html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;gap:16px;align-items:center;padding-top:38px;">${artHTML('', 'width:108px;height:108px;border-radius:12px;')}<div style="flex:1;min-width:0;">${ctxHtml}<div style="font-size:17px;">${tHtml}</div><div style="font-size:12px;margin-top:4px;">${aHtml}</div><div style="margin-top:10px;display:flex;gap:3px;height:9px;">${Array.from({ length: 16 }).map((_, i) => `<div style="flex:1;background:${p.isPlaying && i < 12 ? (i > 12 ? '#FF9D91' : i > 9 ? '#E8D3A6' : '#A8E6CF') : 'rgba(255,255,255,0.08)'};border-radius:2px;"></div>`).join('')}</div></div></div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'PRISM_VEIL': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;box-shadow:-8px 0 32px rgba(242,181,208,0.22),8px 0 32px rgba(117,230,247,0.22);display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;align-items:center;gap:18px;padding-top:34px;">${artHTML('', 'width:142px;height:142px;box-shadow:-4px -4px 0 rgba(199,167,255,0.45),4px 4px 0 rgba(117,230,247,0.45);')}<div style="flex:1;min-width:0;">${ctxHtml}<div style="font-size:21px;margin-top:4px;">${tHtml}</div><div style="font-size:13px;margin-top:4px;">${aHtml}</div></div></div>${progressHTML()}${transportHTML()}</div>`; break;
            case 'KINETIC_TAPE': {
                const lSpool = (68 - ratio * 22).toFixed(1), rSpool = (46 + ratio * 22).toFixed(1), spinCls = p.isPlaying ? 'spinning' : 'spinning paused-spin';
                html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">${hdr}<div class="cassette-shell"><span class="cassette-screw tl"></span><span class="cassette-screw tr"></span><span class="cassette-screw bl"></span><span class="cassette-screw br"></span><div class="cassette-label"><div class="cassette-label-top"><span>${SB.escapeHtml(p.contextName || 'SIDE A · TYPE II CHROME')}</span><span>${p.isSmartRec ? '✦ SMART SHUFFLE' : SB.formatTimeMs(p.durationMs)}</span></div><div class="cassette-window"><div id="tape-reel-l" class="tape-reel" style="--spool-size:${lSpool}%;"><div class="tape-wound"></div><div class="tape-hub ${spinCls}"><span></span><span></span><span></span></div></div><div class="cassette-center-art">${artHTML('', 'width:58px;height:58px;border-radius:8px;')}</div><div id="tape-reel-r" class="tape-reel" style="--spool-size:${rSpool}%;"><div class="tape-wound"></div><div class="tape-hub ${spinCls}"><span></span><span></span><span></span></div></div></div><div class="cassette-label-meta"><div style="font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${tHtml}</div><div style="font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${aHtml}</div></div></div><div class="cassette-bridge"><span class="tape-pin"></span><span class="tape-ribbon ${p.isPlaying ? 'moving' : ''}"></span><span class="tape-head"></span><span class="tape-pin"></span></div></div>${progressHTML()}${transportHTML()}</div>`; break;
            }
            case 'AMBIENT_ZEN': html = `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;position:relative;">${hdr}<div style="padding:12px;border-radius:50%;border:1px solid rgba(199,167,255,0.42);box-shadow:0 0 36px var(--art-glow);margin-top:26px;">${artHTML('breathing-art', 'width:138px;height:138px;border-radius:50%;')}</div><div style="text-align:center;">${ctxHtml}<div style="font-size:20px;font-weight:300;">${tHtml}</div><div style="font-size:12.5px;opacity:0.78;margin-top:4px;">${aHtml}</div></div><div style="width:74%;">${progressHTML()}</div>${transportHTML(true)}</div>`; break;
            case 'NEURAL_GLASS': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:flex;gap:14px;align-items:center;padding-top:34px;">${artHTML('', 'width:108px;height:108px;border-radius:18px;')}<div>${ctxHtml}<div style="font-size:20px;">${tHtml}</div><div style="font-size:13px;margin-top:4px;">${aHtml}</div><div style="margin-top:6px;">${eqHTML()}</div></div></div><svg viewBox="0 0 300 45" style="width:100%;height:40px;stroke:var(--accent-primary);fill:none;stroke-width:1.8;"><path d="M 0 22 Q 35 4, 70 22 T 140 22 T 210 22 T 280 22 L 300 22"/><circle cx="70" cy="22" r="3.5" fill="#75E6F7"/><circle cx="140" cy="22" r="3.5" fill="#C7A7FF"/><circle cx="210" cy="22" r="3.5" fill="#F2B5D0"/></svg>${progressHTML()}${transportHTML()}</div>`; break;
            case 'QUANTUM_DISC': { const dash = (ratio * 534).toFixed(1); html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:grid;grid-template-columns:188px 1fr;gap:16px;align-items:center;">${hdr}<div style="position:relative;width:182px;height:182px;display:flex;align-items:center;justify-content:center;margin-top:20px;"><svg viewBox="0 0 200 200" style="position:absolute;inset:0;transform:rotate(-90deg);"><circle cx="100" cy="100" r="85" stroke="rgba(255,255,255,0.12)" stroke-width="6" fill="none"/><circle cx="100" cy="100" r="85" stroke="var(--accent-primary)" stroke-width="6" fill="none" stroke-dasharray="${dash} 534" stroke-linecap="round"/></svg>${artHTML('', 'width:126px;height:126px;border-radius:50%;')}</div><div style="display:flex;flex-direction:column;gap:8px;min-width:0;padding-top:32px;">${ctxHtml}<div style="font-size:21px;">${tHtml}</div><div style="font-size:13px;">${aHtml}</div>${progressHTML()}${transportHTML(true)}</div></div>`; break; }
            case 'ECLIPSE_HORIZON': html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(circle at 50% 34%, var(--art-glow), #030306 70%);">${hdr}<div style="display:flex;justify-content:center;padding-top:28px;"><div style="width:142px;height:142px;border-radius:50%;box-shadow:0 0 46px 10px var(--art-glow);display:flex;align-items:center;justify-content:center;">${artHTML('', 'width:136px;height:136px;border-radius:50%;')}</div></div><div style="text-align:center;">${ctxHtml}<div style="font-size:21px;">${tHtml}</div><div style="font-size:13px;margin-top:3px;">${aHtml}</div></div>${progressHTML()}${transportHTML()}</div>`; break;
        }
        stage.innerHTML = html;
        const ab = stage.querySelector('[data-action="toggle-art"]'); if (ab) ab.addEventListener('click', (e) => { e.stopPropagation(); SB.State.music.artworkExpanded = !SB.State.music.artworkExpanded; ab.classList.toggle('expanded', SB.State.music.artworkExpanded); SB.haptic(); });
        stage.querySelectorAll('[data-action="track-info"]').forEach(el => el.addEventListener('click', () => SB.openTrackModal('info')));
        const ctxBtn = stage.querySelector('[data-action="open-ctx"]');
        if (ctxBtn) ctxBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (p.contextUri && p.contextUri.includes(':playlist:')) {
                const pid = p.contextUri.split(':')[2];
                if (pid && SB.openPlaylistById) SB.openPlaylistById(pid);
            } else if (p.contextUri && p.contextUri.includes(':collection') && SB.openLikedSongs) {
                SB.openLikedSongs();
            } else {
                SB.switchNavigation('left', 2);
            }
        });
        const addSmartBtn = document.getElementById('mp-add-smart-pl');
        if (addSmartBtn) addSmartBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            if (!p.contextUri || !p.contextUri.includes(':playlist:') || !p.trackUri) return;
            const pid = p.contextUri.split(':')[2];
            if (SB.addTrackToPlaylistDirect) {
                const ok = await SB.addTrackToPlaylistDirect(pid, { id: p.trackId, uri: p.trackUri, name: p.title, artist: p.artist, album: { name: p.album, images: [{ url: p.artworkUrl }] }, duration_ms: p.durationMs, artists: [{ name: p.artist }] });
                if (ok) {
                    p.isSmartRec = false;
                    if (p.smartAddedUris) p.smartAddedUris.delete(p.trackUri);
                    SB.showToast(`Added to ${p.contextName || 'playlist'} ✓`);
                    SB.renderMusicPlayer();
                }
            }
        });

        const rail = stage.querySelector('[data-action="seek"]'); if (rail) rail.addEventListener('click', (e) => { const rect = rail.getBoundingClientRect(); const pos = Math.floor(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * SB.Playback.durationMs); SB.Playback.progressMs = pos; SB.spotifySeek(pos); SB.renderMusicPlayer(); SB.haptic(); });
        const lb = stage.querySelector('[data-lbg]'); if (lb) lb.addEventListener('click', toggleLeftPanelBg);
        stage.querySelectorAll('[data-mctrl]').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); SB.haptic(); SB.handleMusicCommand(btn.dataset.mctrl); }));
        stage.querySelectorAll('[data-util]').forEach(btn => btn.addEventListener('click', (e) => {
            e.stopPropagation(); SB.haptic(); const u = btn.dataset.util;
            if (u === 'next-layout') { SB.cycleMusicLayout(1); return; }
            if (u === 'devices') { if (SB.openDevicesSheet) SB.openDevicesSheet(); return; }
            if (u === 'hide-tpl') SB.State.music.hideTemplate = !SB.State.music.hideTemplate;
            else if (u === 'hide-photo') SB.State.music.hidePhoto = !SB.State.music.hidePhoto;
            else if (u === 'lyrics') { SB.State.music.showLyrics = !SB.State.music.showLyrics; if (SB.State.music.showLyrics && SB.fetchSyncedLyrics) SB.fetchSyncedLyrics(SB.Playback.title, SB.Playback.artist); }
            else if (u === 'volume') SB.State.music.showVolume = !SB.State.music.showVolume;
            SB.renderMusicPlayer(); SB.saveState();
        }));

        stage.querySelectorAll('[data-lms]').forEach(line => line.addEventListener('click', (e) => {
            e.stopPropagation();
            const ms = parseInt(line.dataset.lms, 10) || 0;
            SB.Playback.progressMs = ms; SB.spotifySeek(ms); SB.updateLiveProgressDOM(); SB.haptic('LIGHT');
        }));
        const lyrShare = document.getElementById('lyr-share-btn');
        if (lyrShare) lyrShare.addEventListener('click', (e) => { e.stopPropagation(); SB.openTrackModal('lyric_card'); });

        const vs = document.getElementById('live-vol-slider'); if (vs) vs.addEventListener('input', (e) => { const pct = parseInt(e.target.value, 10); if (window.AndroidBridge && window.AndroidBridge.setMediaVolumePercent) window.AndroidBridge.setMediaVolumePercent(pct); if (navigator.onLine && SB.State.spotify.accessToken) SB.spotifyFetch(`/me/player/volume?volume_percent=${pct}`, { method: 'PUT' }); });
        if (SB.State.music.showLyrics) SB.syncActiveLyricLine();
    };

    SB.openTrackModal = async function (mode) {
        const modal = document.getElementById('track-detail-modal'), title = document.getElementById('modal-title'), body = document.getElementById('modal-body-content'); modal.classList.remove('hidden');
        const p = SB.Playback;
        if (mode === 'lyric_card') {
            title.textContent = 'Lyric Quote Card';
            const active = document.querySelector('#live-lyrics-box .lyric-line.active-lyric');
            const quote = (active && active.textContent) || (p.syncedLyrics[0] && p.syncedLyrics[0].text) || p.title;
            body.innerHTML = `<div style="padding:22px;border-radius:20px;background:linear-gradient(145deg,${(p.dominantColors && p.dominantColors[0]) || '#261C45'},#0C0E14);border:1px solid rgba(255,255,255,0.18);"><div style="display:flex;gap:12px;align-items:center;margin-bottom:16px;"><img src="${p.artworkUrl || 'standby_logo.png'}" style="width:48px;height:48px;border-radius:10px;object-fit:cover;"/><div><div style="font-weight:700;font-size:14px;">${SB.escapeHtml(p.title)}</div><div style="font-size:12px;color:rgba(255,255,255,0.75);">${SB.escapeHtml(p.artist)}</div></div></div><div style="font-size:21px;font-weight:700;line-height:1.35;color:#FFF;">“${SB.escapeHtml(quote)}”</div><div style="margin-top:16px;font-size:10px;letter-spacing:0.2em;color:#1ED760;">STANDBY · SPOTIFY</div></div>`;
        } else if (mode === 'queue') {
            title.textContent = 'Queue';
            body.innerHTML = !p.queue.length
                ? `<p style="color:var(--color-secondary);font-size:13px;">No upcoming tracks in queue.</p>`
                : p.queue.map((t, i) => `<div class="track-list-row" data-qplay="${SB.escapeHtml(t.uri || '')}"><div style="flex:1;"><div style="font-size:14px;font-weight:600;">${i + 1}. ${SB.escapeHtml(t.name)}</div><div style="font-size:12px;color:var(--color-secondary);">${SB.escapeHtml(t.artist)}</div></div><button class="lux-icon-btn" data-rmq="${i}">✕</button></div>`).join('');
            body.querySelectorAll('[data-rmq]').forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); p.queue.splice(parseInt(b.dataset.rmq, 10), 1); SB.openTrackModal('queue'); }));
            body.querySelectorAll('[data-qplay]').forEach(r => r.addEventListener('click', async () => {
                if (r.dataset.qplay) { await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris: [r.dataset.qplay] }) }); modal.classList.add('hidden'); setTimeout(SB.pollSpotify, 350); }
            }));
        } else {
            title.textContent = 'About Track & Artist';
            body.innerHTML = `<div style="display:flex;gap:14px;align-items:center;margin-bottom:14px;"><img src="${p.artworkUrl || 'standby_logo.png'}" style="width:82px;height:82px;border-radius:14px;object-fit:cover;"/><div><div style="font-size:17px;font-weight:600;">${SB.escapeHtml(p.title)}</div><div style="font-size:13px;color:var(--color-artist);margin-top:4px;">${SB.escapeHtml(p.artist)}</div><div style="font-size:11px;color:var(--color-secondary);margin-top:4px;">${SB.escapeHtml(p.album)}</div></div></div><div class="control-group"><div class="control-row"><span>Playing From</span><strong>${SB.escapeHtml(p.contextName || 'Single Track')}</strong></div><div class="control-row"><span>Sync Engine</span><strong>${p.offlineMode ? 'Offline MediaSession' : 'Hybrid Instant + Spotify API'}</strong></div><div class="control-row"><span>Device</span><strong>${SB.escapeHtml(p.deviceName)}</strong></div></div><div id="ar-bio-slot" style="font-size:12px;color:var(--color-secondary);"></div>`;
            if (navigator.onLine && SB.State.spotify.accessToken && p.artistId) {
                const ar = await SB.spotifyFetch(`/artists/${p.artistId}`);
                const slot = document.getElementById('ar-bio-slot');
                if (ar && slot) {
                    const img = ((ar.images || [])[0] || {}).url || '';
                    slot.innerHTML = `<div class="control-group" style="display:flex;gap:12px;align-items:center;">${img ? `<img src="${img}" style="width:54px;height:54px;border-radius:50%;object-fit:cover;"/>` : ''}<div><strong style="color:#FFF;font-size:14px;">About ${SB.escapeHtml(ar.name)}</strong><div class="s-hint">${ar.followers && ar.followers.total ? ar.followers.total.toLocaleString() + ' followers' : ''} ${(ar.genres && ar.genres.length) ? '· ' + SB.escapeHtml(ar.genres.slice(0, 3).join(', ')) : ''}</div></div></div>`;
                }
            }
        }
    };

    const REDIRECT_URI = 'standby://spotify-callback';
    const SCOPES = 'user-read-playback-state user-modify-playback-state user-read-currently-playing user-read-recently-played user-library-read user-library-modify playlist-read-private playlist-read-collaborative playlist-modify-public playlist-modify-private user-top-read user-follow-read';
    SB.startSpotifyPKCE = async function () {
        const cid = (SB.State.spotify.clientId || '').trim(); if (!cid) { if (SB.openSettings) SB.openSettings('system'); return; }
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
            const res = await fetch(`https://api.spotify.com/v1${ep}`, { cache: 'no-store', ...opts, headers: { Authorization: `Bearer ${SB.State.spotify.accessToken}`, 'Content-Type': 'application/json', ...(opts.headers || {}) } });
            if (res.status === 204) return { ok: true }; return res.ok ? res.json().catch(() => ({ ok: true })) : null;
        } catch (e) { return null; }
    };

    async function syncContextMetadata(ctx) {
        if (!ctx || !ctx.uri || ctx.uri === loadedContextUri) return;
        loadedContextUri = ctx.uri;
        SB.Playback.contextUri = ctx.uri;
        const parts = ctx.uri.split(':');
        if (parts[1] === 'playlist' && parts[2]) {
            const [pl, rawItems] = await Promise.all([
                SB.spotifyFetch(`/playlists/${parts[2]}?fields=name`),
                SB.fetchPlaylistItemsApi ? SB.fetchPlaylistItemsApi(parts[2]) : []
            ]);
            if (pl && pl.name) SB.Playback.contextName = pl.name;
            const tracks = (rawItems || []).map(r => (r && (r.item || r.track || r))).filter(t => t && t.uri && t.name);
            if (tracks.length) {
                SB.Playback.contextTracks = tracks;
                SB.Playback.contextTrackUris = new Set(tracks.map(t => t.uri));
            }
        } else if (parts[1] === 'album' && parts[2]) {
            const al = await SB.spotifyFetch(`/albums/${parts[2]}`);
            if (al && al.name) {
                SB.Playback.contextName = al.name;
                const tracks = ((al.tracks && al.tracks.items) || []).map(t => ({ ...t, album: { id: al.id, name: al.name, images: al.images } }));
                SB.Playback.contextTracks = tracks;
                SB.Playback.contextTrackUris = new Set(tracks.map(t => t.uri));
            }
        } else if (parts[1] === 'collection') {
            SB.Playback.contextName = 'Liked Songs';
            const lk = await SB.spotifyFetch('/me/tracks?limit=50');
            const tracks = ((lk && lk.items) || []).map(x => x.track || x.item).filter(Boolean);
            SB.Playback.contextTracks = tracks;
            SB.Playback.contextTrackUris = new Set(tracks.map(t => t.uri));
        } else if (parts[1] === 'artist' && parts[2]) {
            const ar = await SB.spotifyFetch(`/artists/${parts[2]}`);
            if (ar && ar.name) SB.Playback.contextName = ar.name;
        }
        SB.renderMusicPlayer();
    }

    window.onNativeMediaUpdate = function (jsonStr) {
        try {
            const loc = JSON.parse(jsonStr || '{}');
            if (!loc || !loc.available) return;
            const isOnlineSpotify = !!(navigator.onLine && SB.State.spotify.accessToken);
            const changedTitle = (loc.title || '') !== SB.Playback.title;
            SB.Playback.isPlaying = !!loc.isPlaying;
            if (typeof loc.progressMs === 'number') SB.Playback.progressMs = loc.progressMs;
            if (typeof loc.durationMs === 'number' && loc.durationMs > 0) SB.Playback.durationMs = loc.durationMs;

            if (!isOnlineSpotify || changedTitle) {
                SB.Playback.offlineMode = !isOnlineSpotify;
                if (loc.title) SB.Playback.title = loc.title;
                if (loc.artist !== undefined) SB.Playback.artist = loc.artist;
                if (loc.album !== undefined) SB.Playback.album = loc.album;
                if (!isOnlineSpotify && loc.artworkDataUrl) {
                    SB.Playback.artworkUrl = loc.artworkDataUrl;
                    SB.extractColors(SB.Playback.artworkUrl);
                }
                SB.renderMusicPlayer();
                if (SB.State.island && SB.State.island.visibility === 'always' && SB.Playback.isPlaying && SB.wakeDynamicIsland) {
                    SB.wakeDynamicIsland(0);
                }
                if (isOnlineSpotify && changedTitle) setTimeout(SB.pollSpotify, 220);
            } else {
                SB.renderMusicPlayer();
            }
        } catch (e) {}
    };

    SB.pollOfflineMedia = function () {
        if (!window.AndroidBridge || !window.AndroidBridge.getOfflineMediaStateJson) return false;
        try {
            const loc = JSON.parse(window.AndroidBridge.getOfflineMediaStateJson()); if (!loc || !loc.available) return false;
            SB.Playback.offlineMode = true; SB.Playback.isPlaying = !!loc.isPlaying; SB.Playback.progressMs = loc.progressMs || 0; SB.Playback.durationMs = loc.durationMs || 200000; SB.Playback.deviceName = loc.packageName === 'com.spotify.music' ? 'Spotify (Offline)' : 'This Device';
            const key = `LOCAL::${loc.title}::${loc.artist}`;
            if (key !== SB.Playback.trackId) {
                SB.Playback.trackId = key; SB.Playback.trackUri = ''; SB.Playback.title = loc.title || 'Playing Offline'; SB.Playback.artist = loc.artist || ''; SB.Playback.album = loc.album || ''; SB.Playback.artworkUrl = loc.artworkDataUrl || ''; SB.extractColors(SB.Playback.artworkUrl); SB.renderMusicPlayer();
                if (SB.wakeDynamicIsland && (loc.isPlaying || (SB.State.island && SB.State.island.visibility === 'always'))) SB.wakeDynamicIsland(4000);
            } else SB.updateLiveProgressDOM();
            return true;
        } catch (e) { return false; }
    };

    SB.pollSpotify = async function () {
        if (navigator.onLine && SB.State.spotify.accessToken) {
            const d = await SB.spotifyFetch('/me/player?additional_types=track,episode');
            if (d && d.item) {
                SB.Playback.connected = true; SB.Playback.offlineMode = false;
                SB.Playback.isPlaying = !!d.is_playing;
                SB.Playback.progressMs = d.progress_ms || 0;
                SB.Playback.durationMs = d.item.duration_ms || 200000;

                const realSmart = !!d.smart_shuffle;
                const appSmart = !!(SB.isSmartShuffleActive && SB.isSmartShuffleActive());
                if (realSmart && SB.setSmartShuffleActive) SB.setSmartShuffleActive(true);
                SB.Playback.smartShuffle = realSmart || appSmart;
                SB.Playback.shuffle = !!d.shuffle_state || SB.Playback.smartShuffle;
                SB.Playback.repeatMode = d.repeat_state || 'off';
                SB.Playback.deviceName = (d.device && d.device.name) || 'Spotify Connect';
                SB.Playback.isEpisode = d.currently_playing_type === 'episode';

                if (d.context && d.context.uri) {
                    syncContextMetadata(d.context);
                }

                const tid = d.item.id || '';
                const tUri = d.item.uri || '';
                const art = ((d.item.album && d.item.album.images && d.item.album.images[0]) || (d.item.images && d.item.images[0]) || {}).url || '';
                const newArtist = d.item.artists ? d.item.artists.map(a => a.name).join(', ') : ((d.item.show && d.item.show.name) || '');
                SB.Playback.trackUri = tUri;
                SB.Playback.artistId = (d.item.artists && d.item.artists[0] && d.item.artists[0].id) || '';
                SB.Playback.albumId = (d.item.album && d.item.album.id) || '';

                const inCtx = !!(SB.Playback.contextTrackUris && SB.Playback.contextTrackUris.has(tUri));
                const inSmart = !!(SB.Playback.smartAddedUris && SB.Playback.smartAddedUris.has(tUri));
                SB.Playback.isSmartRec = inSmart || (SB.Playback.smartShuffle && SB.Playback.contextTrackUris && SB.Playback.contextTrackUris.size > 0 && !inCtx);

                if (tid !== SB.Playback.trackId) {
                    SB.Playback.trackId = tid;
                    SB.Playback.title = d.item.name || 'Track';
                    SB.Playback.artist = newArtist;
                    SB.Playback.album = (d.item.album && d.item.album.name) || (d.item.show && d.item.show.publisher) || '';
                    SB.Playback.artworkUrl = art;
                    SB.extractColors(art);
                    if (SB.State.music.showLyrics) SB.fetchSyncedLyrics(SB.Playback.title, SB.Playback.artist);
                    if (tid && !SB.Playback.isEpisode) {
                        let lk = await SB.spotifyFetch(`/me/tracks/contains?ids=${tid}`);
                        if (!Array.isArray(lk) && tUri) lk = await SB.spotifyFetch(`/me/library/contains?uris=${encodeURIComponent(tUri)}`);
                        if (Array.isArray(lk)) SB.Playback.liked = !!lk[0];
                    }
                    SB.renderMusicPlayer();
                    if (SB.wakeDynamicIsland && d.is_playing) SB.wakeDynamicIsland(4000);
                } else {
                    SB.renderMusicPlayer();
                    SB.updateLiveProgressDOM();
                }
                return;
            }
        }
        const offOk = SB.pollOfflineMedia();
        if (!offOk && !SB.Playback.isPlaying && SB.Playback.title === 'StandBy Spatial Audio' && SB.hideDynamicIsland) {
            SB.hideDynamicIsland(true);
        }
    };

    SB.spotifySeek = async (ms) => {
        if (SB.Playback.offlineMode || !navigator.onLine || !SB.State.spotify.accessToken) {
            if (window.AndroidBridge && window.AndroidBridge.sendOfflineMediaCommand) window.AndroidBridge.sendOfflineMediaCommand('SEEK', ms);
            return;
        }
        const ok = await SB.spotifyFetch(`/me/player/seek?position_ms=${ms}`, { method: 'PUT' });
        if (!ok && window.AndroidBridge && window.AndroidBridge.sendOfflineMediaCommand) window.AndroidBridge.sendOfflineMediaCommand('SEEK', ms);
    };

    SB.handleMusicCommand = async function (cmd) {
        const p = SB.Playback, useOff = p.offlineMode || !navigator.onLine || !SB.State.spotify.accessToken, sendLoc = (c) => window.AndroidBridge && window.AndroidBridge.sendOfflineMediaCommand && window.AndroidBridge.sendOfflineMediaCommand(c, 0);
        if (cmd === 'playpause' || cmd === 'pause' || cmd === 'play') {
            p.isPlaying = cmd === 'pause' ? false : (cmd === 'play' ? true : !p.isPlaying); SB.renderMusicPlayer();
            if (useOff) sendLoc(p.isPlaying ? 'PLAY' : 'PAUSE');
            else {
                const r = await SB.spotifyFetch(p.isPlaying ? '/me/player/play' : '/me/player/pause', { method: 'PUT' });
                if (!r) sendLoc(p.isPlaying ? 'PLAY' : 'PAUSE');
                setTimeout(SB.pollSpotify, 350);
            }
        } else if (cmd === 'next') {
            if (useOff) { sendLoc('NEXT'); setTimeout(SB.pollOfflineMedia, 300); }
            else { const r = await SB.spotifyFetch('/me/player/next', { method: 'POST' }); if (!r) sendLoc('NEXT'); setTimeout(SB.pollSpotify, 320); setTimeout(SB.pollSpotify, 900); }
        } else if (cmd === 'prev') {
            if (useOff) { sendLoc('PREV'); setTimeout(SB.pollOfflineMedia, 300); }
            else { const r = await SB.spotifyFetch('/me/player/previous', { method: 'POST' }); if (!r) sendLoc('PREV'); setTimeout(SB.pollSpotify, 320); setTimeout(SB.pollSpotify, 900); }
        } else if (cmd === 'back15' || cmd === 'fwd15') {
            const target = Math.max(0, Math.min(p.durationMs, p.progressMs + (cmd === 'fwd15' ? 15000 : -15000)));
            p.progressMs = target; SB.spotifySeek(target); SB.updateLiveProgressDOM();
        } else if (cmd === 'shuffle') {
            const curSmart = !!(p.smartShuffle || (SB.isSmartShuffleActive && SB.isSmartShuffleActive()));
            if (!p.shuffle && !curSmart) {
                p.shuffle = true; p.smartShuffle = false; p.isSmartRec = false;
                if (SB.setSmartShuffleActive) SB.setSmartShuffleActive(false);
                SB.renderMusicPlayer();
                await SB.spotifyFetch('/me/player/shuffle?state=true', { method: 'PUT' });
                SB.showToast('Shuffle On');
            } else if (p.shuffle && !curSmart) {
                if (SB.runSmartShuffle) {
                    const ok = await SB.runSmartShuffle(null, true);
                    if (!ok) {
                        p.shuffle = false; p.smartShuffle = false;
                        await SB.spotifyFetch('/me/player/shuffle?state=false', { method: 'PUT' });
                        SB.renderMusicPlayer();
                    }
                }
            } else {
                p.shuffle = false; p.smartShuffle = false; p.isSmartRec = false;
                if (p.smartAddedUris) p.smartAddedUris.clear();
                if (SB.setSmartShuffleActive) SB.setSmartShuffleActive(false);
                SB.renderMusicPlayer();
                await SB.spotifyFetch('/me/player/shuffle?state=false', { method: 'PUT' });
                // Restore original playlist context if we switched to Smart Shuffle URIs earlier
                if (p.contextUri && p.contextTrackUris && p.contextTrackUris.has(p.trackUri)) {
                    await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ context_uri: p.contextUri, offset: { uri: p.trackUri }, position_ms: p.progressMs || 0 }) });
                }
                SB.showToast('Shuffle Off');
            }
        } else if (cmd === 'repeat') {
            const ms = ['off', 'context', 'track']; p.repeatMode = ms[(ms.indexOf(p.repeatMode) + 1) % 3]; SB.renderMusicPlayer();
            await SB.spotifyFetch(`/me/player/repeat?state=${p.repeatMode}`, { method: 'PUT' });
        } else if (cmd === 'like') {
            if (!p.liked) {
                p.liked = true; SB.renderMusicPlayer();
                if (p.trackId && !p.offlineMode) {
                    const r = await SB.spotifyFetch(`/me/tracks?ids=${p.trackId}`, { method: 'PUT' });
                    if (!r && p.trackUri) await SB.spotifyFetch(`/me/library?uris=${encodeURIComponent(p.trackUri)}`, { method: 'PUT' });
                }
                SB.showToast('Saved to Liked Songs ✓');
            } else if (p.trackUri && SB.openAddToPlaylistPicker) {
                SB.openAddToPlaylistPicker({ id: p.trackId, uri: p.trackUri, name: p.title, artist: p.artist, image: p.artworkUrl });
            } else {
                p.liked = false; SB.renderMusicPlayer();
                if (p.trackId && !p.offlineMode) await SB.spotifyFetch(`/me/tracks?ids=${p.trackId}`, { method: 'DELETE' });
            }
        } else if (cmd === 'queue') {
            const qd = await SB.spotifyFetch('/me/player/queue');
            if (qd && Array.isArray(qd.queue)) p.queue = qd.queue.map(x => ({ name: x.name, artist: (x.artists || []).map(a => a.name).join(', '), uri: x.uri }));
            SB.openTrackModal('queue');
        }
    };

    function renderClockStage() {
        const stage = document.getElementById('clock-stage'); if (!stage) return;
        const idx = SB.State.clock.layoutIndex % SB.CLOCK_LAYOUTS.length, id = (SB.CLOCK_LAYOUTS[idx] || SB.CLOCK_LAYOUTS[0]).id;
        const { now, hh, hhClean, mm, ss, ampm, is24, sec, dName, mName, dNum, yr, dLine, main, ampmBadge } = getClockParts();
        const hideBg = !!SB.State.display.hideRightBg;
        const cornerBtn = ((SB.State.navigation.layoutLocked || hideBg) ? '' : `<button class="layout-corner-btn" data-cnext="1" title="Switch Clock Face">${SB.SVG.layout}<span>${idx + 1}/${SB.CLOCK_LAYOUTS.length}</span></button>`) + rightBgBtnHTML();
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
            case 'WORD_EDITORIAL': html = `<div class="glass-surface" style="width:92%;padding:28px;display:flex;flex-direction:column;gap:8px;"><div style="font-size:11px;letter-spacing:0.3em;color:var(--accent-primary);">STANDBY EDITION · ${dName}</div><div class="clock-digits" style="font-family:'Playfair Display',serif;font-size:clamp(54px,11vw,104px);font-style:italic;">${main}${ampmBadge}</div><div style="height:1px;background:linear-gradient(90deg,var(--accent-primary),transparent);margin:6px 0;"></div><div class="clock-date-line" style="font-size:12px;">${mName} ${dNum}, ${yr}</div></div>`; break;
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
        const hdr = ((SB.State.navigation.layoutLocked || bgH) ? '' : `<button class="layout-corner-btn" data-swnext="1" title="Switch Stopwatch Face">${SB.SVG.layout}<span>${idx + 1}/${SB.STOPWATCH_LAYOUTS.length}</span></button>`) + rightBgBtnHTML();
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
            case 'CHRONOGRAPH_PRO': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:34px;position:relative;width:176px;height:176px;border-radius:50%;border:2px solid rgba(255,255,255,0.16);display:flex;flex-direction:column;align-items:center;justify-content:center;">${Array.from({ length: 12 }).map((_, i) => `<div style="position:absolute;inset:5px;transform:rotate(${i * 30}deg);"><div style="width:2px;height:7px;background:rgba(199,167,255,0.6);margin:0 auto;"></div></div>`).join('')}<div style="position:absolute;inset:10px;transform:rotate(${secAngle}deg);"><div style="width:2px;height:12px;background:#75E6F7;margin:0 auto;border-radius:2px;box-shadow:0 0 8px #75E6F7;"></div></div><div class="clock-digits" style="font-size:26px;">${mainStr}</div><div style="font-size:10px;color:var(--accent-ice);margin-top:4px;">LAP ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'ORBITAL_TIMER': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:36px;position:relative;width:166px;height:166px;border-radius:50%;border:1px dashed rgba(199,167,255,0.45);display:flex;flex-direction:column;align-items:center;justify-content:center;"><div style="position:absolute;inset:0;transform:rotate(${secAngle}deg);"><div style="width:12px;height:12px;border-radius:50%;background:var(--accent-primary);margin:-6px auto 0;box-shadow:0 0 14px var(--accent-primary);"></div></div><div class="clock-digits" style="font-size:27px;">${mainStr}</div><div style="font-size:10px;color:var(--color-secondary);margin-top:4px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'DIGITAL_MONOLITH': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;">${hdr}<div style="margin-top:38px;text-align:center;line-height:0.92;"><div class="clock-digits" style="font-size:52px;">${sMM}</div><div class="clock-digits" style="font-size:52px;color:var(--accent-primary);">${sSS}</div><div class="clock-digits" style="font-size:24px;color:var(--accent-ice);">.${sCS}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'LIQUID_CHRONO': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;border-radius:46px 18px 46px 18px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;padding:18px;border-radius:999px;background:rgba(199,167,255,0.08);border:1px solid rgba(199,167,255,0.28);text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:44px;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:var(--accent-ice);margin-top:4px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'MECHANICAL_DECK': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.14);border-radius:16px;padding:16px;"><div style="display:flex;justify-content:space-between;font-size:10px;letter-spacing:0.16em;color:${st.running ? '#4ADE80' : '#E8D3A6'};margin-bottom:6px;"><span>● DECK ${st.running ? 'RUNNING' : 'STANDBY'}</span><span>CH-01</span></div><div id="sw-live-main" class="clock-digits" style="font-size:44px;text-align:center;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:var(--color-secondary);text-align:center;margin-top:6px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'LINEAR_TIMELINE': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:40px;"><div id="sw-live-main" class="clock-digits" style="font-size:clamp(42px,8vw,68px);text-align:center;">${mainStr}</div><div style="display:flex;justify-content:space-between;font-size:10px;color:var(--color-secondary);margin:10px 0 4px;"><span>00s</span><span id="sw-live-sub">Lap: ${lapStr}</span><span>60s</span></div><div class="progress-rail" style="height:10px;"><div id="sw-live-bar" class="progress-fill" style="width:${((st.elapsedMs % 60000) / 600).toFixed(1)}%;"></div></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'ECLIPSE_CHRONO': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;background:radial-gradient(circle at 50% 38%, rgba(199,167,255,0.2), #030306 72%);">${hdr}<div style="margin-top:36px;width:168px;height:168px;border-radius:50%;box-shadow:0 0 38px 6px var(--art-glow),inset 0 0 24px rgba(0,0,0,0.9);border:1.5px solid rgba(255,255,255,0.28);display:flex;flex-direction:column;align-items:center;justify-content:center;"><div class="clock-digits" style="font-size:28px;">${mainStr}</div><div style="font-size:10px;color:var(--accent-primary);margin-top:4px;">LAP ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'SPLIT_PRECISION': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:40px;display:grid;grid-template-columns:1.25fr 0.75fr;gap:12px;align-items:center;"><div style="padding:14px;border-radius:16px;background:rgba(255,255,255,0.04);"><div style="font-size:10px;color:var(--accent-primary);letter-spacing:0.14em;">TOTAL TIME</div><div id="sw-live-main" class="clock-digits" style="font-size:38px;margin-top:4px;">${mainStr}</div></div><div style="padding:14px;border-radius:16px;background:rgba(255,255,255,0.04);"><div style="font-size:10px;color:var(--accent-ice);">CURRENT LAP</div><div id="sw-live-sub" style="font-size:18px;font-weight:700;margin-top:4px;">${lapStr}</div><div style="font-size:10px;color:#A8E6CF;margin-top:4px;">Best: ${bestLapMs ? SB.formatChronoMs(bestLapMs) : '--'}</div></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'FLIP_CHRONO': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:42px;text-align:center;"><div class="flip-row">${sHH ? `<div class="flip-card" style="min-width:62px;padding:12px 8px;"><div class="clock-digits" style="font-size:34px;">${sHH}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">HR</div></div>` : ''}<div class="flip-card" style="min-width:62px;padding:12px 8px;"><div class="clock-digits" style="font-size:34px;">${sMM}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">MIN</div></div><div class="flip-card" style="min-width:62px;padding:12px 8px;"><div class="clock-digits" style="font-size:34px;">${sSS}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">SEC</div></div><div class="flip-card" style="min-width:52px;padding:12px 8px;"><div class="clock-digits" style="font-size:28px;color:var(--accent-primary);">${sCS}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">CS</div></div></div><div id="sw-live-sub" style="font-size:11px;color:var(--accent-ice);margin-top:10px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'NIXIE_CHRONO': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:44px;text-align:center;"><div id="sw-live-main" class="nixie-tube clock-digits" style="display:inline-block;font-size:40px;padding:14px 22px;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:#FFB35C;margin-top:8px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'RADAR_CHRONO': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:38px;width:170px;height:170px;border-radius:50%;border:2px solid rgba(199,167,255,0.45);position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;"><div class="radar-sweep-cone" style="${st.running ? '' : 'animation-play-state:paused;'}"></div><div id="sw-live-main" class="clock-digits" style="font-size:26px;z-index:2;">${mainStr}</div><div id="sw-live-sub" style="font-size:10px;color:var(--accent-ice);z-index:2;margin-top:4px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'NEON_TELEMETRY': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;"><div style="display:flex;justify-content:space-between;font-size:10px;letter-spacing:0.16em;color:#75E6F7;margin-bottom:6px;"><span>F1 PIT TELEMETRY</span><span>LAPS: ${st.laps.length}</span></div><div id="sw-live-main" class="clock-digits" style="font-size:48px;color:#FFFFFF;text-shadow:0 0 18px rgba(117,230,247,0.45);">${mainStr}</div><div style="display:flex;gap:10px;margin-top:8px;font-size:11px;"><span class="lap-badge-best">BEST ${bestLapMs ? SB.formatChronoMs(bestLapMs) : '--:--'}</span><span id="sw-live-sub" style="color:var(--accent-ice);">CUR ${lapStr}</span></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'MINIMAL_VAPOR': html = `<div style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">${hdr}<div style="margin-top:44px;text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:clamp(46px,9vw,78px);font-weight:200;">${mainStr}</div><div style="width:60%;height:1px;background:linear-gradient(90deg,transparent,var(--accent-primary),transparent);margin:10px auto;"></div><div id="sw-live-sub" style="font-size:11px;color:var(--color-secondary);">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'MATRIX_CHRONO': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;"><div style="font-size:10px;color:#A8E6CF;letter-spacing:0.16em;">SYS.CHRONO // ${st.running ? 'ACTIVE' : 'IDLE'}</div><div id="sw-live-main" class="clock-digits" style="font-size:44px;color:#A8E6CF;margin:6px 0;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:#75E6F7;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'HORIZON_PULSE': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:40px;text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:48px;">${mainStr}</div><div class="progress-rail" style="height:4px;margin:10px 0;"><div id="sw-live-bar" class="progress-fill" style="width:${((st.elapsedMs % 60000) / 600).toFixed(1)}%;"></div></div><div id="sw-live-sub" style="font-size:12px;color:var(--accent-primary);">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'DUAL_RING': { const d1 = (((st.elapsedMs % 60000) / 60000) * 440).toFixed(1), d2 = (((st.elapsedMs % 1000) / 1000) * 352).toFixed(1); html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:36px;position:relative;width:168px;height:168px;display:flex;flex-direction:column;align-items:center;justify-content:center;"><svg viewBox="0 0 170 170" style="position:absolute;inset:0;transform:rotate(-90deg);"><circle cx="85" cy="85" r="70" stroke="rgba(255,255,255,0.08)" stroke-width="5" fill="none"/><circle cx="85" cy="85" r="70" stroke="var(--accent-primary)" stroke-width="5" fill="none" stroke-dasharray="${d1} 440"/><circle cx="85" cy="85" r="56" stroke="rgba(255,255,255,0.08)" stroke-width="4" fill="none"/><circle cx="85" cy="85" r="56" stroke="var(--accent-ice)" stroke-width="4" fill="none" stroke-dasharray="${d2} 352"/></svg><div class="clock-digits" style="font-size:22px;">${mainStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break; }
            case 'GLASS_CARDS': html = `<div style="width:100%;height:100%;padding:16px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">${hdr}<div style="margin-top:44px;display:grid;grid-template-columns:${sHH ? '1fr ' : ''}1fr 1fr 1fr;gap:10px;text-align:center;">${sHH ? `<div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;">${sHH}</div></div>` : ''}<div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;">${sMM}</div></div><div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;">${sSS}</div></div><div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;color:var(--accent-primary);">${sCS}</div></div></div><div style="text-align:center;font-size:11px;color:var(--color-secondary);">Lap: ${lapStr}</div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
            case 'STUDIO_TAPE': html = `<div class="glass-surface sw-shell" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:38px;background:rgba(0,0,0,0.45);border:1px solid rgba(255,255,255,0.14);border-radius:16px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;"><div class="tape-hub ${st.running ? 'spinning' : 'spinning paused-spin'}" style="width:36px;height:36px;"><span></span><span></span><span></span></div><div style="text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:32px;letter-spacing:0.06em;">${mainStr}</div><div id="sw-live-sub" style="font-size:10px;color:#E8D3A6;">TIMECODE · ${lapStr}</div></div><div class="tape-hub ${st.running ? 'spinning' : 'spinning paused-spin'}" style="width:36px;height:36px;"><span></span><span></span><span></span></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`; break;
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
            if (top && top.id !== lastNotifId) { lastNotifId = top.id; if (SB.flashEdgeNotification) SB.flashEdgeNotification(top); }
            renderAmbientNotifications();
        } catch (e) {}
    };
    function refreshNotifications() { if (window.AndroidBridge && window.AndroidBridge.getActiveNotificationsJson) { try { ActiveNotifications = JSON.parse(window.AndroidBridge.getActiveNotificationsJson() || '[]'); } catch (e) {} } renderAmbientNotifications(); }
    function renderAmbientNotifications() {
        const bar = document.getElementById('ambient-notification-bar'); if (!bar || !SB.State.notifications.enabled || !ActiveNotifications.length) { if (bar) bar.innerHTML = ''; return; }
        const mode = SB.State.notifications.privacyMode, top = ActiveNotifications[0];
        const txt = mode === 'ICON_ONLY' ? `${ActiveNotifications.length} Alerts` : (mode === 'FULL' ? `${SB.escapeHtml(top.title)}: ${SB.escapeHtml(top.text)}` : `${SB.escapeHtml(top.appName)} · ${SB.escapeHtml(top.title)}`);
        bar.innerHTML = `<div class="notif-pill" id="n-pill"><span style="color:var(--accent-primary);">◉</span><span style="max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${txt}</span><button id="n-dism" style="background:none;border:none;color:var(--color-secondary);font-size:12px;cursor:pointer;">✕</button></div>`;
        document.getElementById('n-pill').onclick = () => SB.openSettings('system');
        document.getElementById('n-dism').onclick = (e) => { e.stopPropagation(); if (window.AndroidBridge && window.AndroidBridge.dismissNotification) window.AndroidBridge.dismissNotification(top.id); setTimeout(refreshNotifications, 250); };
    }

    const FOLDERS = [
        { id: 'guide', label: 'Quick Guide', icon: 'alerts', desc: 'Gesture shortcuts & feature handbook' },
        { id: 'design', label: 'Design Studio', icon: 'layout', desc: 'Layouts, widget faces, button packs, fonts & glass' },
        { id: 'island', label: 'Island & Motion', icon: 'display', desc: 'Dynamic Island, boot animation & living canvas' },
        { id: 'sensors', label: 'Sensors & Touch', icon: 'timers', desc: 'Air Wave, desk tap, action mapping & arrow shapes' },
        { id: 'tools', label: 'Tools & Remote', icon: 'clock', desc: 'Co-Pilot Jam remote, schedule & sunrise alarm' },
        { id: 'system', label: 'System', icon: 'settings', desc: 'Spotify account, alerts, battery & reset' }
    ];

    function luxToggle(id, checked) { return `<label class="lux-switch"><input type="checkbox" id="${id}" ${checked ? 'checked' : ''}/><span class="lux-switch-track"></span></label>`; }
    function swatchesHTML(key, cur) { return `<div class="color-swatch-row">${SB.COLOR_PRESETS.map(p => `<div class="color-dot ${cur.toUpperCase() === p.hex ? 'active' : ''}" data-ck="${key}" data-cv="${p.hex}" style="background:${p.hex};"></div>`).join('')}<input type="color" class="glass-input" style="width:34px;height:26px;padding:1px;" data-cp="${key}" value="${cur}"/></div>`; }
    function bindSwatches(el) {
        const set = (k, v) => { if (k === 'accentColor') SB.State.material.accentColor = v; else SB.State.fonts[k] = v; SB.applyVisualStyles(); SB.saveState(); };
        el.querySelectorAll('[data-ck]').forEach(d => d.addEventListener('click', () => { set(d.dataset.ck, d.dataset.cv); renderSettingsUI(); }));
        el.querySelectorAll('[data-cp]').forEach(i => i.addEventListener('input', () => set(i.dataset.cp, i.value)));
    }
    const pvWrap = (fn, kind, id) => fn ? fn(kind, id) : '<div class="pv-frame"></div>';

    function renderPillPicker(dataKey, options, selectedVal) {
        return `<div class="pill-choice-row" data-picker-key="${dataKey}">${options.map(o => `<button type="button" class="sp-chip ${o.id === selectedVal ? 'active' : ''}" data-opt-id="${o.id}">${o.name}</button>`).join('')}</div>`;
    }

    function actionSelectHTML(key, currentVal) {
        const opts = (SB.GESTURE_ACTIONS || []).map(a => `<option value="${a.id}" ${a.id === currentVal ? 'selected' : ''}>${a.name}</option>`).join('');
        return `<select class="glass-input s-action-select" data-gmap="${key}">${opts}</select>`;
    }

    SB.openSettings = function (folderId = 'guide', subId = null) {
        activeSettingsFolder = FOLDERS.some(f => f.id === folderId) ? folderId : 'guide';
        activeSubFolder = subId;
        isSettingsOpen = true; syncCornerVisibility();
        document.getElementById('settings-centre-modal').classList.remove('hidden');
        renderSettingsUI();
    };
    function closeSettings() {
        isSettingsOpen = false; SB.isSensorTesterOpen = false; SB.syncSensorsNative(); syncCornerVisibility();
        document.getElementById('settings-centre-modal').classList.add('hidden');
        SB.saveState();
    }

    function renderSettingsUI() {
        SB.isSensorTesterOpen = (activeSettingsFolder === 'sensors');
        SB.syncSensorsNative();

        const sb = document.getElementById('settings-sidebar');
        sb.innerHTML = `<div class="s-group-lbl">STANDBY SETTINGS</div>` + FOLDERS.map(f =>
            `<button class="s-nav-item ${f.id === activeSettingsFolder ? 'active' : ''}" data-sfolder="${f.id}">
                ${SB.SVG[f.icon] || ''}<span>${f.label}</span>
            </button>`
        ).join('');
        sb.querySelectorAll('[data-sfolder]').forEach(b => b.addEventListener('click', () => {
            activeSettingsFolder = b.dataset.sfolder; activeSubFolder = null; SB.haptic(); renderSettingsUI();
        }));

        const folderObj = FOLDERS.find(x => x.id === activeSettingsFolder) || FOLDERS[0];
        document.getElementById('settings-section-title').textContent = activeSubFolder ? activeSubFolder.toUpperCase().replace(/_/g, ' ') : folderObj.label;
        const descEl = document.getElementById('settings-section-desc'); if (descEl) descEl.textContent = folderObj.desc;
        const prevWrap = document.getElementById('settings-preview-wrap'); if (prevWrap) prevWrap.classList.add('hidden');

        const body = document.getElementById('settings-section-body'), st = SB.State;
        const wPv = SB.getWidgetPreviewThumb, lPv = SB.getLayoutPreviewThumb;

        if (activeSettingsFolder === 'guide') {
            if (SB.renderQuickGuide) SB.renderQuickGuide(body);
        } else if (activeSettingsFolder === 'design') {
            if (!activeSubFolder) {
                body.innerHTML = `
                    <div class="s-folder-grid">
                        <button class="s-folder-card" data-open-sub="workspace">
                            <div class="s-folder-ico">${SB.SVG.layout}</div>
                            <div><strong>Screen Modes</strong><div class="s-hint">Dual, 3D Coverflow, Horizon Tide &amp; Nothing OS</div></div>
                        </button>
                        <button class="s-folder-card" data-open-sub="widgets">
                            <div class="s-folder-ico">${SB.SVG.music}</div>
                            <div><strong>Widget Faces</strong><div class="s-hint">Music (16), Clock (22), Stopwatch (18) &amp; Focus (4)</div></div>
                        </button>
                        <button class="s-folder-card" data-open-sub="buttons">
                            <div class="s-folder-ico">${SB.SVG.materials}</div>
                            <div><strong>Button Packs</strong><div class="s-hint">6 distinct button shapes &amp; custom icon packs</div></div>
                        </button>
                        <button class="s-folder-card" data-open-sub="fonts">
                            <div class="s-folder-ico">${SB.SVG.clock}</div>
                            <div><strong>Typeface &amp; Colors</strong><div class="s-hint">Fonts previewed in their own font + accents</div></div>
                        </button>
                        <button class="s-folder-card" data-open-sub="glass">
                            <div class="s-folder-ico">${SB.SVG.scenes}</div>
                            <div><strong>Card Glass &amp; Backgrounds</strong><div class="s-hint">Transparency, materials &amp; textures</div></div>
                        </button>
                    </div>`;
                body.querySelectorAll('[data-open-sub]').forEach(b => b.onclick = () => { activeSubFolder = b.dataset.openSub; SB.haptic(); renderSettingsUI(); });
            } else if (activeSubFolder === 'workspace') {
                const curWs = (st.workspace && st.workspace.layoutId) || 'ORIGINAL';
                body.innerHTML = `
                    <button class="s-back-btn" id="s-sub-back">${SB.SVG.back}<span>Back to Design</span></button>
                    ${curWs === 'FULLSCREEN_PIP' ? `<div class="control-group"><div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.layout}</span><div><strong>Full-Screen Main Card</strong><div class="s-hint">Swap which screen is large vs. corner PiP.</div></div></div><button class="lux-btn lux-btn-accent" id="ws-pip-swap">Swap Main ↔ Mini</button></div></div>` : ''}
                    <div class="studio-grid">${(SB.WORKSPACE_LAYOUTS || []).map((l, i) => `<div class="studio-card pv-card ${curWs === l.id ? 'selected' : ''}" data-wsl="${l.id}">${pvWrap(lPv, 'workspace', l.id)}<div class="pv-title">#${i + 1} · ${l.name}</div><div class="pv-sub">${l.desc}</div></div>`).join('')}</div>`;
                document.getElementById('s-sub-back').onclick = () => { activeSubFolder = null; renderSettingsUI(); };
                body.querySelectorAll('[data-wsl]').forEach(c => c.onclick = () => {
                    if (SB.animateLayoutTransition) SB.animateLayoutTransition(() => SB.setWorkspaceLayout(c.dataset.wsl));
                    else SB.setWorkspaceLayout(c.dataset.wsl);
                    renderSettingsUI();
                });
                const swp = document.getElementById('ws-pip-swap'); if (swp) swp.onclick = () => { st.workspace.pipPrimary = st.workspace.pipPrimary === 'left' ? 'right' : 'left'; SB.applyWorkspaceLayout(); SB.saveState(); };
            } else if (activeSubFolder === 'widgets') {
                const pIdx = (st.pomodoro && st.pomodoro.layoutIndex) || 0;
                const tabs = [['music', 'Music (16)'], ['clock', 'Clock (22)'], ['stopwatch', 'Stopwatch (18)'], ['pomodoro', 'Focus (4)']];
                let subHtml = '';
                if (widgetSubTab === 'music') {
                    subHtml = `<div class="control-group"><div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.photo}</span><div><strong>Hide Album Cover</strong><div class="s-hint">Shows larger song title instead of cover photo.</div></div></div>${luxToggle('m-hp', st.music.hidePhoto)}</div></div>
                        <div class="studio-grid">${SB.MUSIC_LAYOUTS.map((l, i) => `<div class="studio-card pv-card ${st.music.layoutIndex === i ? 'selected' : ''}" data-ml="${i}">${pvWrap(wPv, 'music', l.id)}<div class="pv-title">#${i + 1} · ${l.name}</div></div>`).join('')}</div>`;
                } else if (widgetSubTab === 'clock') {
                    subHtml = `<div class="control-group">
                        <div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.clock}</span><span>24-Hour Time</span></div>${luxToggle('c-24', st.clock.use24Hour)}</div>
                        <div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.timers}</span><span>Show Seconds</span></div>${luxToggle('c-sec', st.clock.showSeconds)}</div>
                        <div class="control-row"><div><strong>Date Style</strong></div>${renderPillPicker('c-df', [{id:'FULL',name:'Full'},{id:'COMPACT',name:'Short'},{id:'ISO',name:'Numeric'}], st.clock.dateFormat || 'FULL')}</div>
                        <div class="control-row"><span>Digit Weight</span><input type="range" id="c-wt" min="200" max="700" step="100" value="${st.clock.fontWeight}"/></div>
                    </div>
                    <div class="studio-grid">${SB.CLOCK_LAYOUTS.map((l, i) => `<div class="studio-card pv-card ${st.clock.layoutIndex === i ? 'selected' : ''}" data-cl="${i}">${pvWrap(wPv, 'clock', l.id)}<div class="pv-title">#${i + 1} · ${l.name}</div></div>`).join('')}</div>`;
                } else if (widgetSubTab === 'stopwatch') {
                    subHtml = `<div class="studio-grid">${SB.STOPWATCH_LAYOUTS.map((l, i) => `<div class="studio-card pv-card ${st.stopwatch.layoutIndex === i ? 'selected' : ''}" data-swl="${i}">${pvWrap(wPv, 'stopwatch', l.id)}<div class="pv-title">#${i + 1} · ${l.name}</div></div>`).join('')}</div>`;
                } else {
                    subHtml = `<div class="studio-grid">${(SB.POMODORO_LAYOUTS || []).map((l, i) => `<div class="studio-card pv-card ${pIdx === i ? 'selected' : ''}" data-pl="${i}">${pvWrap(wPv, 'pomodoro', l.id)}<div class="pv-title">#${i + 1} · ${l.name}</div></div>`).join('')}</div>`;
                }
                body.innerHTML = `<button class="s-back-btn" id="s-sub-back">${SB.SVG.back}<span>Back to Design</span></button><div class="sp-filter-row" style="margin-bottom:14px;">${tabs.map(([k, lbl]) => `<button class="sp-chip ${widgetSubTab === k ? 'active' : ''}" data-wtab="${k}">${lbl}</button>`).join('')}</div>${subHtml}`;
                document.getElementById('s-sub-back').onclick = () => { activeSubFolder = null; renderSettingsUI(); };
                body.querySelectorAll('[data-wtab]').forEach(b => b.onclick = () => { widgetSubTab = b.dataset.wtab; SB.haptic('LIGHT'); renderSettingsUI(); });
                if (widgetSubTab === 'music') {
                    document.getElementById('m-hp').onchange = e => { st.music.hidePhoto = e.target.checked; SB.renderMusicPlayer(); SB.saveState(); };
                    body.querySelectorAll('[data-ml]').forEach(x => x.onclick = () => { st.music.layoutIndex = parseInt(x.dataset.ml, 10); SB.renderMusicPlayer(); SB.saveState(); renderSettingsUI(); });
                } else if (widgetSubTab === 'clock') {
                    document.getElementById('c-24').onchange = e => { st.clock.use24Hour = e.target.checked; renderClockStage(); SB.saveState(); };
                    document.getElementById('c-sec').onchange = e => { st.clock.showSeconds = e.target.checked; renderClockStage(); SB.saveState(); };
                    body.querySelectorAll('[data-picker-key="c-df"] button').forEach(b => b.onclick = () => { st.clock.dateFormat = b.dataset.optId; renderClockStage(); SB.saveState(); renderSettingsUI(); });
                    document.getElementById('c-wt').oninput = e => { st.clock.fontWeight = parseInt(e.target.value, 10); SB.applyVisualStyles(); };
                    body.querySelectorAll('[data-cl]').forEach(x => x.onclick = () => { st.clock.layoutIndex = parseInt(x.dataset.cl, 10); renderClockStage(); SB.saveState(); renderSettingsUI(); });
                } else if (widgetSubTab === 'stopwatch') {
                    body.querySelectorAll('[data-swl]').forEach(x => x.onclick = () => { st.stopwatch.layoutIndex = parseInt(x.dataset.swl, 10); renderStopwatchStage(true); SB.saveState(); renderSettingsUI(); });
                } else {
                    body.querySelectorAll('[data-pl]').forEach(x => x.onclick = () => { if (!st.pomodoro) st.pomodoro = {}; st.pomodoro.layoutIndex = parseInt(x.dataset.pl, 10); if (SB.renderPomodoroStage) SB.renderPomodoroStage(); SB.saveState(); renderSettingsUI(); });
                }
            } else if (activeSubFolder === 'buttons') {
                const curBp = st.material.buttonPack || 'LIQUID_GLASS';
                body.innerHTML = `
                    <button class="s-back-btn" id="s-sub-back">${SB.SVG.back}<span>Back to Design</span></button>
                    <div class="studio-grid">${(SB.BUTTON_PACKS || []).map(bp => `<div class="studio-card pv-card ${curBp === bp.id ? 'selected' : ''}" data-bp="${bp.id}">${pvWrap(lPv, 'btnpack', bp.id)}<div class="pv-title">${bp.name}</div><div class="pv-sub">${bp.desc}</div></div>`).join('')}</div>`;
                document.getElementById('s-sub-back').onclick = () => { activeSubFolder = null; renderSettingsUI(); };
                body.querySelectorAll('[data-bp]').forEach(c => c.onclick = () => {
                    st.material.buttonPack = c.dataset.bp;
                    SB.applyVisualStyles();
                    SB.renderMusicPlayer();
                    renderClockStage();
                    renderStopwatchStage(true);
                    SB.saveState();
                    renderSettingsUI();
                });
            } else if (activeSubFolder === 'fonts') {
                const masterFont = st.fonts.appFont || 'Space Grotesk';
                body.innerHTML = `
                    <button class="s-back-btn" id="s-sub-back">${SB.SVG.back}<span>Back to Design</span></button>
                    <div class="control-group">
                        <div class="s-card-title">APP TYPEFACE (RENDERED IN ACTUAL FONT)</div>
                        <div class="custom-picker-grid">${SB.FONT_CHOICES.map(f => `
                            <button type="button" class="font-option-card ${masterFont === f.id ? 'selected' : ''}" data-fnt-id="${f.id}" style="font-family:${f.stack};">
                                <span style="font-size:15px;font-weight:600;">${f.label}</span>
                                <span style="font-size:10px;opacity:0.6;font-family:sans-serif;">${f.cat} · 10:42 PM</span>
                            </button>`).join('')}
                        </div>
                    </div>
                    <div class="control-group">
                        <div class="s-card-title">ACCENT &amp; CLOCK COLOURS</div>
                        <div class="control-row"><span>Accent Colour</span></div>${swatchesHTML('accentColor', st.material.accentColor)}
                        <div class="control-row" style="margin-top:10px;"><span>Clock Digits Colour</span></div>${swatchesHTML('colorClock', st.fonts.colorClock)}
                    </div>`;
                document.getElementById('s-sub-back').onclick = () => { activeSubFolder = null; renderSettingsUI(); };
                body.querySelectorAll('[data-fnt-id]').forEach(b => b.onclick = () => {
                    st.fonts.appFont = b.dataset.fntId;
                    SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); renderSettingsUI();
                });
                bindSwatches(body);
            } else if (activeSubFolder === 'glass') {
                body.innerHTML = `
                    <button class="s-back-btn" id="s-sub-back">${SB.SVG.back}<span>Back to Design</span></button>
                    <div class="control-group">
                        <div class="s-card-title">CARD TRANSPARENCY &amp; RIM</div>
                        <div class="control-row"><span>Card Fill Opacity (${Math.round(st.material.alpha * 100)}%)</span><input type="range" id="m-a" min="0.1" max="0.95" step="0.02" value="${st.material.alpha}"/></div>
                        <div class="control-row"><span>Rim Glow (${Math.round(st.material.borderAlpha * 100)}%)</span><input type="range" id="m-br" min="0.05" max="1" step="0.05" value="${st.material.borderAlpha}"/></div>
                        <div class="studio-grid" style="margin-top:12px;margin-bottom:0;">${SB.MATERIAL_STYLES.map(m => `<div class="studio-card pv-card ${st.material.styleId === m.id ? 'selected' : ''}" data-mt="${m.id}">${pvWrap(wPv, 'material', m.id)}<div class="pv-title">${m.name}</div></div>`).join('')}</div>
                    </div>
                    <div class="control-group">
                        <div class="s-card-title">BACKGROUND TEXTURES &amp; QUICK PRESETS</div>
                        <div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.display}</span><span>Time-of-Day Atmosphere</span></div>${luxToggle('c-atmo', st.scenes.autoTimeAtmosphere)}</div>
                        <div class="studio-grid" style="margin-top:10px;">${SB.BACKGROUND_STYLES.map(b => `<div class="studio-card pv-card ${st.music.backgroundStyle === b.id ? 'selected' : ''}" data-bg="${b.id}">${pvWrap(wPv, 'bg', b.id)}<div class="pv-title">${b.name}</div></div>`).join('')}</div>
                        <div class="studio-grid" style="margin-bottom:10px;">${SB.BUILTIN_SCENES.map(s => `<div class="studio-card ${st.scenes.activeSceneId === s.id ? 'selected' : ''}" data-sc="${s.id}"><strong>${s.name}</strong><div class="s-hint">${s.desc}</div></div>`).join('')}</div>
                        <button class="lux-btn lux-btn-accent" id="add-sc">+ Save Current Look</button>
                    </div>`;
                document.getElementById('s-sub-back').onclick = () => { activeSubFolder = null; renderSettingsUI(); };
                document.getElementById('m-a').oninput = e => { st.material.alpha = parseFloat(e.target.value); SB.applyVisualStyles(); };
                document.getElementById('m-br').oninput = e => { st.material.borderAlpha = parseFloat(e.target.value); SB.applyVisualStyles(); };
                body.querySelectorAll('[data-mt]').forEach(x => x.onclick = () => { const m = SB.MATERIAL_STYLES.find(v => v.id === x.dataset.mt); Object.assign(st.material, { styleId: m.id, alpha: m.alpha, blur: m.blur, borderAlpha: m.border, specular: m.spec, shadow: m.shadow }); SB.applyVisualStyles(); SB.saveState(); renderSettingsUI(); });
                document.getElementById('c-atmo').onchange = e => { st.scenes.autoTimeAtmosphere = e.target.checked; SB.updateTimeAtmosphere(); SB.saveState(); };
                body.querySelectorAll('[data-bg]').forEach(x => x.onclick = () => { st.music.backgroundStyle = x.dataset.bg; SB.applyVisualStyles(); SB.saveState(); renderSettingsUI(); });
                body.querySelectorAll('[data-sc]').forEach(x => x.onclick = () => { applyScene(x.dataset.sc); renderSettingsUI(); });
                document.getElementById('add-sc').onclick = () => { st.scenes.customScenes.push({ id: 'CUSTOM_' + Date.now(), name: 'Preset ' + (st.scenes.customScenes.length + 1), musicLayout: st.music.layoutIndex, clockLayout: st.clock.layoutIndex, swLayout: st.stopwatch.layoutIndex, materialId: st.material.styleId, bgStyle: st.music.backgroundStyle, accent: st.material.accentColor }); SB.saveState(); SB.showToast('Preset saved ✓'); };
            }
        } else if (activeSettingsFolder === 'island') {
            const isl = st.island || {}, curBoot = st.display.bootAnim || 'SHEEN', fx = st.display.livingEffect || 'OFF';
            body.innerHTML = `
                <div class="control-group">
                    <div class="s-card-title">DYNAMIC ISLAND FEATURES</div>
                    <div class="control-row"><div><strong>Swipeable Carousel</strong><div class="s-hint">Swipe up on pill: Music ↔ Sun/Moon ↔ Device ↔ Note.</div></div>${luxToggle('i-car', isl.carousel !== false)}</div>
                    <div class="control-row"><div><strong>Hold-and-Glide Quick Fan</strong><div class="s-hint">Hold pill 0.4s &amp; slide onto Dim, Modes, Rain or Focus.</div></div>${luxToggle('i-fan', isl.radialFan !== false)}</div>
                    <div class="control-row"><div><strong>Gooey Split Bubble</strong><div class="s-hint">Focus timer buds out beside the Island like liquid.</div></div>${luxToggle('i-goo', isl.gooeySplit !== false)}</div>
                    <div class="control-row"><div><strong>Top-Bezel Liquid Glow Spill</strong><div class="s-hint">Soft ambient album glow spills downward from top bezel.</div></div>${luxToggle('i-spl', isl.liquidSpill !== false)}</div>
                    <div class="control-row"><div><strong>Charging Morph Inside Island</strong><div class="s-hint">Stretches with live wattage &amp; ETA when plugged in.</div></div>${luxToggle('i-chg', isl.chargingMorph !== false)}</div>
                    <div class="control-row"><div><strong>Focus Shield (Hold Alerts)</strong><div class="s-hint">Silently stores incoming alerts in the Island Vault.</div></div>${luxToggle('i-shd', !!isl.focusShield)}</div>
                    <div class="control-row"><div><strong>Position</strong></div>${renderPillPicker('i-al', [{id:'center',name:'Center'},{id:'left',name:'Left'},{id:'right',name:'Right'}], isl.align || 'center')}</div>
                    <div class="control-row"><div><strong>Visibility</strong></div>${renderPillPicker('i-vis', [{id:'camera',name:'Auto-Hide'},{id:'always',name:'Show While Active'}], isl.visibility || 'camera')}</div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">STARTUP LOGO ANIMATION (CLICK TO TEST)</div>
                    <div class="studio-grid" style="margin-bottom:0;">${(SB.BOOT_ANIMATIONS || []).map(b => `<div class="studio-card pv-card ${curBoot === b.id ? 'selected' : ''}" data-ba="${b.id}">${pvWrap(lPv, 'boot', b.id)}<div class="pv-title">${b.name}</div><div class="pv-sub">${b.desc}</div></div>`).join('')}</div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">CANVAS PARTICLES EFFECT</div>
                    <div class="studio-grid" style="margin-bottom:0;">${(SB.LIVING_EFFECTS || []).map(e => `<div class="studio-card ${fx === e.id ? 'selected' : ''}" data-fx="${e.id}"><strong>${e.name}</strong></div>`).join('')}</div>
                </div>`;
            const updIsl = () => { SB.applyIslandClasses(); SB.wakeDynamicIsland(5000); SB.saveState(); };
            [['i-car', 'carousel'], ['i-fan', 'radialFan'], ['i-goo', 'gooeySplit'], ['i-spl', 'liquidSpill'], ['i-chg', 'chargingMorph'], ['i-shd', 'focusShield']].forEach(([eid, key]) => {
                document.getElementById(eid).onchange = e => { st.island[key] = e.target.checked; updIsl(); };
            });
            body.querySelectorAll('[data-picker-key="i-al"] button').forEach(b => b.onclick = () => { st.island.align = b.dataset.optId; updIsl(); renderSettingsUI(); });
            body.querySelectorAll('[data-picker-key="i-vis"] button').forEach(b => b.onclick = () => { st.island.visibility = b.dataset.optId; updIsl(); renderSettingsUI(); });
            body.querySelectorAll('[data-ba]').forEach(c => c.onclick = () => {
                st.display.bootAnim = c.dataset.ba; SB.saveState(); renderSettingsUI();
                const box = c.querySelector('.anim-pv-box'); if (box) { box.classList.remove('anim-preview-fire'); void box.offsetWidth; box.classList.add('anim-preview-fire'); }
            });
            body.querySelectorAll('[data-fx]').forEach(c => c.onclick = () => { st.display.livingEffect = c.dataset.fx; SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsFolder === 'sensors') {
            const s = st.sensors || {}, n = st.navigation, gm = st.gestureMap || { doubleWave: 'next', waveHold: 'prev', deskTap: 'playpause', twoFinger: 'playpause' };
            const curShape = n.cornerShape || 'CHEVRON', curArrAnim = n.cornerAnim || 'RECOIL';
            const wPct = Math.round((s.waveSens || 0.75) * 100), tPct = Math.round((s.tapSens || 0.75) * 100);
            body.innerHTML = `
                <div class="control-group">
                    <div class="s-card-title">LIVE SENSOR TESTER &amp; CALIBRATION</div>
                    <div class="s-hint" style="margin-bottom:10px;">Lower sensitivity prevents accidental triggers from room shadows or light desk bumps.</div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:10px;">
                        <div style="padding:10px;border-radius:12px;background:rgba(0,0,0,0.3);"><div style="font-size:11px;color:var(--accent-ice);margin-bottom:5px;">Light Sensor Level</div><div class="progress-rail" style="height:8px;"><div id="st-lux-bar" class="progress-fill" style="width:75%;"></div></div></div>
                        <div style="padding:10px;border-radius:12px;background:rgba(0,0,0,0.3);"><div style="font-size:11px;color:var(--accent-primary);margin-bottom:5px;">Desk Vibration Peak</div><div class="progress-rail" style="height:8px;"><div id="st-tap-bar" class="progress-fill" style="width:8%;"></div></div></div>
                    </div>
                    <div id="st-det-badge" style="font-size:12px;font-weight:600;color:#A7F3D0;min-height:18px;">Listening to sensors...</div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">SENSOR ENABLE &amp; SENSITIVITY</div>
                    <div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.display}</span><div><strong>Wave Over Camera</strong><div class="s-hint">Double wave &amp; Wave-Hold gestures.</div></div></div>${luxToggle('sn-w', !!s.airWave)}</div>
                    <div class="control-row"><span>Wave Sensitivity (<strong id="ws-val">${wPct}%</strong>)</span><input type="range" id="sn-ws" min="0.2" max="1.5" step="0.05" value="${s.waveSens || 0.75}"/></div>
                    <div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.timers}</span><div><strong>Double-Tap Desk</strong><div class="s-hint">Tap twice gently beside tablet.</div></div></div>${luxToggle('sn-t', !!s.deskTap)}</div>
                    <div class="control-row"><span>Desk Tap Sensitivity (<strong id="ts-val">${tPct}%</strong>)</span><input type="range" id="sn-ts" min="0.2" max="1.5" step="0.05" value="${s.tapSens || 0.75}"/></div>
                    <div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.eyeOff}</span><div><strong>Flip Face-Down Pause</strong><div class="s-hint">Pauses music when placed face-down; resumes when lifted.</div></div></div>${luxToggle('sn-f', !!s.flipFaceDown)}</div>
                    <div class="control-row"><div><strong>3-Second Gesture Undo Pill</strong><div class="s-hint">Allows 1-tap undo after any gesture fires.</div></div>${luxToggle('sn-un', st.display.gestureUndo !== false)}</div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">SENSOR ACTION MAPPING</div>
                    <div class="s-hint" style="margin-bottom:12px;">Choose exactly what each sensor gesture controls:</div>
                    <div class="control-row"><span>Double Wave (Over Camera)</span>${actionSelectHTML('doubleWave', gm.doubleWave || 'next')}</div>
                    <div class="control-row"><span>Wave &amp; Hold (~1s)</span>${actionSelectHTML('waveHold', gm.waveHold || 'prev')}</div>
                    <div class="control-row"><span>Double-Tap Desk</span>${actionSelectHTML('deskTap', gm.deskTap || 'playpause')}</div>
                    <div class="control-row"><span>2-Finger Screen Tap</span>${actionSelectHTML('twoFinger', gm.twoFinger || 'playpause')}</div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">CORNER ARROW SHAPES</div>
                    <div class="studio-grid" style="margin-bottom:12px;">${(SB.ARROW_SHAPES || []).map(a => `<div class="studio-card pv-card ${curShape === a.id ? 'selected' : ''}" data-ash="${a.id}">${pvWrap(lPv, 'arrowshape', a.id)}<div class="pv-title">${a.name}</div></div>`).join('')}</div>
                    <div class="s-card-title">CORNER ARROW ANIMATION (CLICK TO TEST)</div>
                    <div class="studio-grid" style="margin-bottom:0;">${(SB.CORNER_ANIMATIONS || []).map(a => `<div class="studio-card pv-card ${curArrAnim === a.id ? 'selected' : ''}" data-ca="${a.id}">${pvWrap(lPv, 'arrow', a.id)}<div class="pv-title">${a.name}</div></div>`).join('')}</div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">TOUCH SENSITIVITY &amp; LOCK</div>
                    <div class="control-row"><span>Show Corner Arrows</span>${luxToggle('n-i', n.showCornerIndicators)}</div>
                    <div class="control-row"><span>Lock Panel Layout Buttons</span>${luxToggle('n-l', n.layoutLocked)}</div>
                    <div class="control-row"><span>Corner Touch Area</span>${renderPillPicker('n-s', [{id:'LOW',name:'Small'},{id:'MEDIUM',name:'Medium'},{id:'HIGH',name:'Large'}], n.cornerSensitivity || 'MEDIUM')}</div>
                </div>`;
            window.onSensorTesterSample = (luxP, tapP) => {
                const lb = document.getElementById('st-lux-bar'), tb = document.getElementById('st-tap-bar');
                if (lb) lb.style.width = luxP + '%'; if (tb) tb.style.width = tapP + '%';
            };
            window.onSensorTesterDetected = (msg) => {
                const b = document.getElementById('st-det-badge');
                if (b) { b.textContent = msg; setTimeout(() => { if (b) b.textContent = 'Listening to sensors...'; }, 2200); }
            };
            const syncS = () => { SB.syncSensorsNative(); SB.saveState(); };
            document.getElementById('sn-w').onchange = e => { st.sensors.airWave = e.target.checked; syncS(); };
            document.getElementById('sn-ws').oninput = e => { st.sensors.waveSens = parseFloat(e.target.value); const v = document.getElementById('ws-val'); if (v) v.textContent = Math.round(st.sensors.waveSens * 100) + '%'; syncS(); };
            document.getElementById('sn-t').onchange = e => { st.sensors.deskTap = e.target.checked; syncS(); };
            document.getElementById('sn-ts').oninput = e => { st.sensors.tapSens = parseFloat(e.target.value); const v = document.getElementById('ts-val'); if (v) v.textContent = Math.round(st.sensors.tapSens * 100) + '%'; syncS(); };
            document.getElementById('sn-f').onchange = e => { st.sensors.flipFaceDown = e.target.checked; syncS(); };
            document.getElementById('sn-un').onchange = e => { st.display.gestureUndo = e.target.checked; SB.saveState(); };
            body.querySelectorAll('[data-gmap]').forEach(sel => sel.onchange = () => {
                if (!st.gestureMap) st.gestureMap = {};
                st.gestureMap[sel.dataset.gmap] = sel.value;
                SB.saveState(); SB.showToast('Sensor action updated ✓');
            });
            body.querySelectorAll('[data-ash]').forEach(c => c.onclick = () => { st.navigation.cornerShape = c.dataset.ash; buildCornerArrowIcons(); SB.saveState(); renderSettingsUI(); });
            body.querySelectorAll('[data-ca]').forEach(c => c.onclick = () => {
                st.navigation.cornerAnim = c.dataset.ca; SB.applyVisualStyles(); SB.saveState(); renderSettingsUI();
                const box = c.querySelector('.anim-pv-box'); if (box) { box.classList.remove('anim-preview-fire'); void box.offsetWidth; box.classList.add('anim-preview-fire'); }
            });
            document.getElementById('n-i').onchange = e => { n.showCornerIndicators = e.target.checked; SB.applyVisualStyles(); SB.saveState(); };
            document.getElementById('n-l').onchange = e => { n.layoutLocked = e.target.checked; SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); };
            body.querySelectorAll('[data-picker-key="n-s"] button').forEach(b => b.onclick = () => { n.cornerSensitivity = b.dataset.optId; SB.applyVisualStyles(); SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsFolder === 'tools') {
            const wr = st.webRemote || { enabled: false }, dk = st.desk || { stickyNote: '', timetable: [] }, w = st.weather || { city: 'Mumbai' }, al = st.alarm || { enabled: false, time: '07:00' };
            let diag = { url: '', hasWifi: true, cellularOnly: false };
            if (window.AndroidBridge && window.AndroidBridge.getNetworkDiagnosticsJson) { try { diag = JSON.parse(window.AndroidBridge.getNetworkDiagnosticsJson()); } catch (e) {} }
            const qrSvg = (wr.enabled && diag.url && SB.generateQrSvg) ? SB.generateQrSvg(diag.url) : '';
            body.innerHTML = `
                <div class="control-group">
                    <div class="s-card-title">CO-PILOT PHONE REMOTE &amp; JAM QUEUE</div>
                    <div class="control-row"><div><strong>Phone Remote Deck</strong><div class="s-hint">${wr.enabled ? (diag.url ? `Open <strong style="color:var(--accent-ice);">${SB.escapeHtml(diag.url)}</strong> (use <b>http://</b>)` : 'Connect tablet and phone to the same Wi-Fi.') : 'Turn ON to control playback, view lyrics &amp; queue songs from phone.'}</div></div>${luxToggle('wr-en', !!wr.enabled)}</div>
                    ${qrSvg ? `<div style="display:flex;align-items:center;gap:16px;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.08);">${qrSvg}<div><div class="s-hint">Scan with phone camera to open your live remote over <strong>http://</strong>.</div><button class="lux-btn" id="wr-copy" style="margin-top:8px;">Copy Link</button></div></div>` : ''}
                </div>
                <div class="control-group">
                    <div class="s-card-title">DESK STICKY NOTE</div>
                    <div style="display:flex;gap:8px;"><input id="dk-st" class="glass-input" style="flex:1;" value="${SB.escapeHtml(dk.stickyNote || '')}" placeholder="Shown inside Dynamic Island..."/><button class="lux-btn lux-btn-accent" id="dk-st-s">Pin Note</button></div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">SUNRISE WAKE ALARM &amp; SLEEP</div>
                    <div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.clock}</span><div><strong>Sunrise Alarm</strong><div class="s-hint">Warms the screen 15m before wake time.</div></div></div>${luxToggle('al-en', !!al.enabled)}</div>
                    <div class="control-row"><span>Wake Time</span><input type="time" id="al-tm" class="glass-input" value="${SB.escapeHtml(al.time || '07:00')}"/></div>
                    <div class="control-row"><div><strong>Sleep Timer</strong></div><div style="display:flex;gap:6px;flex-wrap:wrap;">${[0, 15, 30, 45, 60].map(m => `<button class="lux-btn" data-slp="${m}">${m === 0 ? 'Off' : m + 'm'}</button>`).join('')}</div></div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">CITY &amp; DAILY SCHEDULE</div>
                    <div style="display:flex;gap:8px;margin-bottom:12px;"><input id="w-city" class="glass-input" style="flex:1;" value="${SB.escapeHtml(w.city || '')}" placeholder="City for sunrise &amp; sunset"/><button class="lux-btn lux-btn-accent" id="w-save">Save</button></div>
                    <div style="display:flex;gap:8px;margin-bottom:8px;"><input type="time" id="tt-t" class="glass-input" value="18:00"/><input id="tt-n" class="glass-input" style="flex:1;" placeholder="Gym / Study"/><button class="lux-btn lux-btn-accent" id="tt-add">Add</button></div>
                    ${dk.timetable.map((x, i) => `<div class="control-row"><span><strong>${SB.escapeHtml(x.time)}</strong> · ${SB.escapeHtml(x.title)}</span><button class="lux-icon-btn" style="width:26px;height:26px;" data-dtt="${i}">✕</button></div>`).join('')}
                </div>`;
            document.getElementById('wr-en').onchange = e => { st.webRemote.enabled = e.target.checked; if (window.AndroidBridge) { e.target.checked ? window.AndroidBridge.startWebRemote() : window.AndroidBridge.stopWebRemote(); } SB.saveState(); renderSettingsUI(); };
            const cpBtn = document.getElementById('wr-copy'); if (cpBtn && diag.url) cpBtn.onclick = async () => { try { await navigator.clipboard.writeText(diag.url); SB.showToast('Copied ' + diag.url); } catch (e) {} };
            document.getElementById('dk-st-s').onclick = () => { st.desk.stickyNote = document.getElementById('dk-st').value.trim(); SB.saveState(); SB.wakeDynamicIsland(6000, true); SB.showToast('Sticky note saved'); };
            document.getElementById('al-en').onchange = e => { st.alarm.enabled = e.target.checked; SB.saveState(); };
            document.getElementById('al-tm').onchange = e => { st.alarm.time = e.target.value; SB.saveState(); };
            body.querySelectorAll('[data-slp]').forEach(b => b.onclick = () => SB.setSleepTimer(parseInt(b.dataset.slp, 10)));
            document.getElementById('w-save').onclick = () => { st.weather.city = document.getElementById('w-city').value.trim(); st.weather.lastCity = ''; SB.saveState(); SB.refreshWeather(); SB.showToast('City saved ✓'); };
            document.getElementById('tt-add').onclick = () => { const n = document.getElementById('tt-n').value.trim(); if (n) { st.desk.timetable.push({ time: document.getElementById('tt-t').value, title: n }); SB.saveState(); renderSettingsUI(); } };
            body.querySelectorAll('[data-dtt]').forEach(b => b.onclick = () => { st.desk.timetable.splice(parseInt(b.dataset.dtt, 10), 1); SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsFolder === 'system') {
            const ok = window.AndroidBridge && window.AndroidBridge.isNotificationAccessGranted && window.AndroidBridge.isNotificationAccessGranted();
            const d = st.display, b = SB.BatteryInfo || { percentage: 100, tempC: 30, watts: 0 };
            body.innerHTML = `
                <div class="control-group">
                    <div class="s-card-title">SPOTIFY ACCOUNT</div>
                    <div class="control-row"><span>Client ID</span><input id="sp-cid" class="glass-input" style="min-width:210px;" value="${SB.escapeHtml(st.spotify.clientId)}"/></div>
                    <div style="display:flex;gap:10px;margin-top:10px;"><button class="lux-btn lux-btn-accent" id="sp-go">Connect Spotify</button><button class="lux-btn lux-btn-danger" id="sp-out">Disconnect</button></div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">OFFLINE TRACK MIRRORING &amp; ALERTS</div>
                    <div class="control-row"><div class="row-lbl"><span class="row-ico">${SB.SVG.alerts}</span><div><strong>Notification Access</strong><div class="s-hint">Mirrors offline Spotify songs, instant 0ms sync &amp; edge alerts.</div></div></div><button class="lux-btn lux-btn-accent" id="n-perm">${ok ? 'Granted ✓' : 'Allow Access'}</button></div>
                    <div class="control-row"><span>Show Alert Pill</span>${luxToggle('n-en', st.notifications.enabled)}</div>
                    <div class="control-row"><span>Alert Preview</span>${renderPillPicker('n-pr', [{id:'ICON_ONLY',name:'Icon'},{id:'TITLE_ONLY',name:'Title'},{id:'FULL',name:'Full Text'}], st.notifications.privacyMode || 'ICON_ONLY')}</div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">SCREEN, BATTERY &amp; CARD BACKGROUNDS</div>
                    <div class="control-row"><span>Battery Status</span><strong>${b.percentage}% · ${b.tempC}°C</strong></div>
                    <div class="control-row"><span>Hide Left Card Background</span>${luxToggle('d-lbg', !!d.hideLeftBg)}</div>
                    <div class="control-row"><span>Hide Right Card Background</span>${luxToggle('d-rbg', !!d.hideRightBg)}</div>
                    <div class="control-row"><span>OLED Burn-In Shift</span>${luxToggle('d-orb', !!d.oledOrbit)}</div>
                    <div class="control-row"><span>Brightness</span><input type="range" id="d-br" min="-0.05" max="1" step="0.05" value="${d.brightness}"/></div>
                    <div class="control-row"><span>Night Dim Mode</span>${luxToggle('d-aod', d.aodMode)}</div>
                    <div class="control-row"><span>Orientation</span>${renderPillPicker('d-or', [{id:'AUTO',name:'Auto'},{id:'LANDSCAPE',name:'Landscape'},{id:'PORTRAIT',name:'Portrait'}], d.orientation || 'AUTO')}</div>
                </div>
                <div class="control-group">
                    <div class="s-card-title">PERFORMANCE &amp; RESET</div>
                    <div class="control-row"><span>Reduce Animations</span>${luxToggle('p-rm', d.reducedMotion)}</div>
                    <div class="control-row"><span>Low-Power Performance Mode</span>${luxToggle('p-pm', d.performanceMode)}</div>
                    <textarea id="bk-txt" class="glass-input" style="width:100%;height:80px;font-family:monospace;font-size:10px;margin-top:10px;">${SB.escapeHtml(JSON.stringify(st, null, 2))}</textarea>
                    <div style="display:flex;gap:10px;margin-top:10px;"><button class="lux-btn lux-btn-accent" id="bk-rst">Restore Backup</button><button class="lux-btn lux-btn-danger" id="bk-fac">Factory Reset</button></div>
                </div>`;
            document.getElementById('sp-go').onclick = () => { st.spotify.clientId = document.getElementById('sp-cid').value.trim(); SB.saveState(); SB.startSpotifyPKCE(); };
            document.getElementById('sp-out').onclick = () => { st.spotify.accessToken = ''; st.spotify.refreshToken = ''; SB.Playback.connected = false; SB.saveState(); renderSettingsUI(); };
            document.getElementById('n-perm').onclick = () => window.AndroidBridge && window.AndroidBridge.openNotificationAccessSettings();
            document.getElementById('n-en').onchange = e => { st.notifications.enabled = e.target.checked; renderAmbientNotifications(); SB.saveState(); };
            body.querySelectorAll('[data-picker-key="n-pr"] button').forEach(b => b.onclick = () => { st.notifications.privacyMode = b.dataset.optId; renderAmbientNotifications(); SB.saveState(); renderSettingsUI(); });
            document.getElementById('d-lbg').onchange = () => toggleLeftPanelBg();
            document.getElementById('d-rbg').onchange = () => toggleRightPanelBg();
            document.getElementById('d-orb').onchange = e => { d.oledOrbit = e.target.checked; SB.saveState(); };
            document.getElementById('d-br').oninput = e => { d.brightness = parseFloat(e.target.value); SB.applyVisualStyles(); };
            document.getElementById('d-aod').onchange = e => { d.aodMode = e.target.checked; SB.applyVisualStyles(); SB.updateTimeAtmosphere(); SB.saveState(); };
            body.querySelectorAll('[data-picker-key="d-or"] button').forEach(b => b.onclick = () => { d.orientation = b.dataset.optId; SB.applyVisualStyles(); SB.saveState(); renderSettingsUI(); });
            document.getElementById('p-rm').onchange = e => { d.reducedMotion = e.target.checked; SB.applyVisualStyles(); SB.saveState(); };
            document.getElementById('p-pm').onchange = e => { d.performanceMode = e.target.checked; SB.applyVisualStyles(); SB.saveState(); };
            document.getElementById('bk-rst').onclick = () => { try { SB.State = SB.deepMerge(JSON.parse(JSON.stringify(SB.DEFAULT_STATE)), JSON.parse(document.getElementById('bk-txt').value)); SB.applyVisualStyles(); SB.initWorkspaceLayouts(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); SB.showToast('Backup restored ✓'); } catch (e) {} };
            document.getElementById('bk-fac').onclick = () => { const sp = SB.State.spotify; SB.State = JSON.parse(JSON.stringify(SB.DEFAULT_STATE)); SB.State.spotify = sp; SB.applyVisualStyles(); SB.initWorkspaceLayouts(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); renderSettingsUI(); };
        }
    }

    function runBootSplash() {
        const sp = document.getElementById('boot-splash'); if (!sp) return;
        const mode = (SB.State.display && SB.State.display.bootAnim) || 'SHEEN';
        const now = new Date(), handDeg = ((now.getHours() % 12) * 30 + now.getMinutes() * 0.5).toFixed(1);
        sp.className = 'boot-mode-' + mode;
        sp.innerHTML = `<div class="boot-stage"><div class="boot-frame-lines"></div><div class="boot-logo-wrap"><img src="standby_logo.png" alt="StandBy" class="splash-logo"/><div class="boot-sheen-bar"></div>${mode === 'HOROLOGY' ? `<div class="boot-clock-hand" style="--target-deg:${handDeg}deg;"></div><div class="boot-center-cap"></div>` : ''}</div></div><div class="splash-wordmark boot-wordmark">STANDBY</div>`;
        setTimeout(() => { sp.classList.add('boot-exit'); setTimeout(() => sp.remove(), 600); }, 1450);
    }

    window.handleNativeBackPress = function () {
        const smModal = document.getElementById('screen-mode-picker-modal');
        if (smModal && !smModal.classList.contains('hidden')) { smModal.classList.add('hidden'); return true; }
        if (!document.getElementById('settings-centre-modal').classList.contains('hidden')) {
            if (activeSubFolder) { activeSubFolder = null; renderSettingsUI(); return true; }
            closeSettings(); return true;
        }
        const spSheet = document.getElementById('sp-sheet-backdrop'); if (spSheet && !spSheet.classList.contains('hidden')) { spSheet.classList.add('hidden'); return true; }
        if (!document.getElementById('track-detail-modal').classList.contains('hidden')) { document.getElementById('track-detail-modal').classList.add('hidden'); return true; }
        if (isOverviewOpen) { closeGlobalOverview(); return true; }
        return false;
    };
    window.onNativeResume = function () { refreshNotifications(); renderStopwatchStage(true); if (SB.updateBatteryTelemetry) SB.updateBatteryTelemetry(); SB.pollSpotify(); };

    function bootStandBy() {
        SB.loadState();
        runBootSplash();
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
        SB.renderAtmosphereLoop();
        SB.pollSpotify();
        setInterval(() => { renderClockStage(); if (SB.Playback.isPlaying && SB.Playback.progressMs < SB.Playback.durationMs) { SB.Playback.progressMs += 1000; SB.updateLiveProgressDOM(); } }, 1000);
        setInterval(() => { if (getSwStatus().running) renderStopwatchStage(false); }, 50);
        setInterval(() => { SB.pollSpotify(); }, 1800);
        setInterval(() => { if (SB.updateBatteryTelemetry) SB.updateBatteryTelemetry(); }, 4000);
        setInterval(SB.updateTimeAtmosphere, 60000);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootStandBy);
    else bootStandBy();
})(window.SB = window.SB || {});
