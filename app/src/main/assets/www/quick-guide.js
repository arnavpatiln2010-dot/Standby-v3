(function (SB) {
    'use strict';

    let activeCat = 'all';
    let openCardId = 'map';

    const QG_ICONS = {
        display: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
        alerts: '<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
        music: '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
        settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        chevron: '<svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>'
    };

    SB.getWidgetPreviewThumb = function (kind, id) {
        const blk = (s) => `<div style="border-radius:4px;background:rgba(255,255,255,0.16);${s}"></div>`;
        const art = (s = '') => `<div style="border-radius:5px;background:linear-gradient(135deg,#34D399,#7C3AED);${s}"></div>`;
        let inner = '';

        if (kind === 'music') {
            switch (id) {
                case 'VINYL_EXPERIENCE':
                    inner = `<div style="display:flex;align-items:center;gap:8px;"><div style="width:32px;height:32px;border-radius:50%;background:repeating-radial-gradient(circle,#111 0 2px,#2b2b36 3px);border:1px solid #E8D3A6;display:flex;align-items:center;justify-content:center;">${art('width:12px;height:12px;border-radius:50%;')}</div><div style="display:flex;flex-direction:column;gap:3px;">${blk('width:36px;height:5px;')}${blk('width:24px;height:3px;opacity:0.6;')}</div></div>`;
                    break;
                case 'KINETIC_TAPE':
                    inner = `<div style="width:74%;height:68%;border-radius:6px;border:1px solid rgba(255,255,255,0.3);padding:4px 8px;display:flex;align-items:center;justify-content:space-between;background:rgba(0,0,0,0.4);"><div style="width:14px;height:14px;border-radius:50%;border:2px dashed #C7A7FF;"></div>${art('width:14px;height:14px;border-radius:3px;')}<div style="width:14px;height:14px;border-radius:50%;border:2px dashed #A8D8FF;"></div></div>`;
                    break;
                case 'MINIMAL_MONOLITH':
                    inner = `<div style="width:34px;height:90%;border-radius:6px;border:1px solid rgba(255,255,255,0.28);padding:3px;display:flex;flex-direction:column;gap:3px;">${art('width:100%;height:24px;')}${blk('width:80%;height:4px;')}</div>`;
                    break;
                case 'FLOATING_GLASS':
                    inner = `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;">${art('width:20px;height:20px;border-radius:5px;')}${blk('width:48px;height:8px;border-radius:4px;')}${blk('width:34px;height:6px;border-radius:99px;')}</div>`;
                    break;
                case 'SPATIAL_FLOATING':
                    inner = `<div style="display:flex;gap:5px;width:76%;height:72%;">${blk('flex:1;')}${blk('flex:1.2;')}</div>`;
                    break;
                case 'JAPANESE_EDITORIAL':
                    inner = `<div style="display:flex;align-items:center;gap:6px;"><div style="width:4px;height:28px;border-right:1px solid #C7A7FF;"></div>${blk('width:22px;height:12px;')}${art('width:22px;height:28px;')}</div>`;
                    break;
                case 'PRECISION_HARDWARE':
                    inner = `<div style="display:flex;flex-direction:column;gap:4px;width:76%;"><div style="display:flex;gap:5px;align-items:center;">${art('width:16px;height:16px;')}${blk('flex:1;height:6px;')}</div><div style="display:flex;gap:2px;height:5px;"><span style="flex:1;background:#A8E6CF;"></span><span style="flex:1;background:#E8D3A6;"></span><span style="flex:1;background:#FF9D91;"></span></div></div>`;
                    break;
                case 'AMBIENT_ZEN':
                    inner = `<div style="padding:4px;border-radius:50%;border:1px solid #C7A7FF;">${art('width:24px;height:24px;border-radius:50%;')}</div>`;
                    break;
                case 'QUANTUM_DISC':
                    inner = `<div style="width:30px;height:30px;border-radius:50%;border:2.5px solid #C7A7FF;display:flex;align-items:center;justify-content:center;">${art('width:18px;height:18px;border-radius:50%;')}</div>`;
                    break;
                case 'ECLIPSE_HORIZON':
                    inner = `<div style="width:28px;height:28px;border-radius:50%;box-shadow:0 0 14px #C7A7FF;display:flex;align-items:center;justify-content:center;">${art('width:24px;height:24px;border-radius:50%;')}</div>`;
                    break;
                case 'PRISM_VEIL':
                    inner = `${art('width:28px;height:28px;box-shadow:-3px -3px 0 rgba(199,167,255,0.5),3px 3px 0 rgba(117,230,247,0.5);')}`;
                    break;
                case 'NEURAL_GLASS':
                    inner = `<svg viewBox="0 0 80 26" style="width:76%;height:26px;stroke:#C7A7FF;fill:none;stroke-width:1.8;"><path d="M0 13 Q14 2 28 13 T56 13 T80 13"/><circle cx="28" cy="13" r="2.5" fill="#75E6F7"/></svg>`;
                    break;
                case 'CINEMA_STAGE':
                    inner = `<div style="display:flex;flex-direction:column;gap:4px;width:82%;"><div style="display:flex;gap:6px;align-items:center;">${art('width:20px;height:20px;')}${blk('flex:1;height:6px;')}</div><div style="height:2px;background:rgba(199,167,255,0.5);"></div></div>`;
                    break;
                case 'LIQUID_ATMOSPHERE':
                    inner = `<div style="display:flex;align-items:center;justify-content:space-between;width:78%;">${blk('width:30px;height:8px;')}${art('width:24px;height:24px;border-radius:38% 62% 55% 45%;')}</div>`;
                    break;
                case 'LIVING_ARTWORK':
                    inner = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;">${art('width:28px;height:28px;border-radius:8px;')}${blk('width:40px;height:4px;')}</div>`;
                    break;
                default:
                    inner = `<div style="display:flex;align-items:center;gap:7px;width:80%;">${art('width:24px;height:24px;')}<div style="flex:1;display:flex;flex-direction:column;gap:4px;">${blk('width:90%;height:5px;')}${blk('width:60%;height:3px;opacity:0.6;')}</div></div>`;
            }
            return `<div class="pv-frame">${inner}</div>`;
        }

        if (kind === 'clock') {
            switch (id) {
                case 'FLIP_CLOCK':
                    inner = `<div style="display:flex;gap:4px;"><span style="padding:4px 6px;border-radius:4px;background:#1a1c24;border:1px solid rgba(255,255,255,0.22);font-size:12px;font-weight:700;">10</span><span style="padding:4px 6px;border-radius:4px;background:#1a1c24;border:1px solid rgba(255,255,255,0.22);font-size:12px;font-weight:700;">42</span></div>`;
                    break;
                case 'NIXIE_GLOW':
                    inner = `<div style="display:flex;gap:4px;color:#FFB35C;text-shadow:0 0 8px #FF8723;font-weight:700;font-size:13px;"><span style="padding:3px 5px;border-radius:6px 6px 2px 2px;border:1px solid rgba(255,175,95,0.5);">10</span>:<span style="padding:3px 5px;border-radius:6px 6px 2px 2px;border:1px solid rgba(255,175,95,0.5);">42</span></div>`;
                    break;
                case 'ANALOG_MINIMAL':
                case 'CHRONO_LUXURY':
                    inner = `<div style="width:32px;height:32px;border-radius:50%;border:1.5px solid ${id === 'CHRONO_LUXURY' ? '#E8D3A6' : '#FFF'};position:relative;"><div style="position:absolute;left:50%;bottom:50%;width:1.5px;height:9px;background:#FFF;transform:rotate(-35deg);transform-origin:bottom;"></div><div style="position:absolute;left:50%;bottom:50%;width:1.5px;height:12px;background:#C7A7FF;transform:rotate(55deg);transform-origin:bottom;"></div></div>`;
                    break;
                case 'ORBITAL_CLOCK':
                case 'NEON_RING':
                case 'RADAR_SWEEP':
                    inner = `<div style="width:34px;height:34px;border-radius:50%;border:${id === 'ORBITAL_CLOCK' ? '1px dashed' : '2px solid'} var(--accent-primary);display:flex;align-items:center;justify-content:center;font-size:8.5px;font-weight:700;">10:42</div>`;
                    break;
                case 'SOLAR_ARC':
                    inner = `<svg viewBox="0 0 60 32" style="width:54px;height:28px;"><path d="M8 26 A22 18 0 0 1 52 26" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5" stroke-dasharray="2 2"/><circle cx="38" cy="11" r="3" fill="#C7A7FF"/></svg>`;
                    break;
                case 'STACKED_BRUTALIST':
                    inner = `<div style="line-height:0.85;font-size:13px;font-weight:800;text-align:center;">10<br/><span style="color:#C7A7FF;">42</span></div>`;
                    break;
                case 'WORD_EDITORIAL':
                    inner = `<span style="font-family:Georgia,serif;font-style:italic;font-size:15px;">10:42</span>`;
                    break;
                case 'MATRIX_PULSE':
                    inner = `<span style="font-family:monospace;font-size:13px;color:#A8E6CF;font-weight:700;">10:42</span>`;
                    break;
                case 'LIQUID_PILL':
                    inner = `<div style="padding:4px 12px;border-radius:99px;border:1px solid rgba(255,255,255,0.28);font-size:12px;font-weight:700;">10:42</div>`;
                    break;
                case 'DIGITAL_GRID':
                    inner = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;"><span style="padding:3px 6px;background:rgba(255,255,255,0.1);border-radius:4px;font-size:11px;font-weight:700;">10</span><span style="padding:3px 6px;background:rgba(255,255,255,0.1);border-radius:4px;font-size:11px;font-weight:700;">42</span></div>`;
                    break;
                case 'SUBTLE_BEAM':
                    inner = `<div style="text-align:center;"><div style="font-size:13px;font-weight:700;">10:42</div><div style="width:44px;height:1.5px;background:linear-gradient(90deg,transparent,#C7A7FF,transparent);margin-top:3px;"></div></div>`;
                    break;
                case 'GLASS_MONOLITH':
                    inner = `<div style="padding:4px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);line-height:0.95;font-size:11px;font-weight:700;">10<br/>42</div>`;
                    break;
                default:
                    inner = `<span style="font-size:15px;font-weight:700;letter-spacing:0.04em;">10:42</span>`;
            }
            return `<div class="pv-frame">${inner}</div>`;
        }

        if (kind === 'stopwatch') {
            switch (id) {
                case 'CHRONOGRAPH_PRO':
                case 'ORBITAL_TIMER':
                case 'RADAR_CHRONO':
                case 'ECLIPSE_CHRONO':
                case 'DUAL_RING':
                    inner = `<div style="width:34px;height:34px;border-radius:50%;border:2px solid ${id === 'DUAL_RING' ? '#75E6F7' : '#C7A7FF'};display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;">00:12</div>`;
                    break;
                case 'FLIP_CHRONO':
                case 'GLASS_CARDS':
                    inner = `<div style="display:flex;gap:3px;"><span style="padding:3px 5px;background:rgba(255,255,255,0.12);border-radius:4px;font-size:10px;font-weight:700;">00</span><span style="padding:3px 5px;background:rgba(255,255,255,0.12);border-radius:4px;font-size:10px;font-weight:700;">12</span><span style="padding:3px 5px;background:rgba(199,167,255,0.25);border-radius:4px;font-size:10px;font-weight:700;">45</span></div>`;
                    break;
                case 'NIXIE_CHRONO':
                    inner = `<span style="color:#FFB35C;text-shadow:0 0 8px #FF8723;font-weight:700;font-size:12px;">00:12.4</span>`;
                    break;
                case 'DIGITAL_MONOLITH':
                    inner = `<div style="line-height:0.88;font-size:11px;font-weight:800;text-align:center;">00<br/><span style="color:#C7A7FF;">12</span></div>`;
                    break;
                case 'SPLIT_PRECISION':
                    inner = `<div style="display:flex;gap:4px;width:78%;"><div style="flex:1;padding:4px;background:rgba(255,255,255,0.08);border-radius:4px;font-size:9px;text-align:center;">01:14</div><div style="flex:0.8;padding:4px;background:rgba(168,216,255,0.15);border-radius:4px;font-size:9px;text-align:center;">+08</div></div>`;
                    break;
                case 'NEON_TELEMETRY':
                    inner = `<div style="text-align:center;"><div style="font-size:11px;font-weight:700;color:#75E6F7;">00:12.4</div><span style="font-size:7px;padding:1px 5px;border:1px solid #A8E6CF;border-radius:99px;color:#A8E6CF;">BEST</span></div>`;
                    break;
                case 'STUDIO_TAPE':
                    inner = `<div style="display:flex;align-items:center;gap:6px;"><div style="width:12px;height:12px;border-radius:50%;border:2px solid #FFF;"></div><span style="font-size:10px;font-weight:700;">00:12</span><div style="width:12px;height:12px;border-radius:50%;border:2px solid #FFF;"></div></div>`;
                    break;
                default:
                    inner = `<div style="text-align:center;"><div style="font-size:12px;font-weight:700;">00:12.45</div><div style="width:48px;height:3px;border-radius:99px;background:linear-gradient(90deg,#C7A7FF,#75E6F7);margin:3px auto 0;"></div></div>`;
            }
            return `<div class="pv-frame">${inner}</div>`;
        }

        if (kind === 'pomodoro') {
            if (id === 'FLIP_FOCUS_DESK') inner = `<div style="display:flex;gap:4px;"><span style="padding:4px 7px;border-radius:4px;background:#1a1c24;border:1px solid rgba(255,255,255,0.2);font-size:12px;font-weight:700;">25</span><span style="padding:4px 7px;border-radius:4px;background:#1a1c24;border:1px solid rgba(199,167,255,0.4);font-size:12px;font-weight:700;">00</span></div>`;
            else if (id === 'DEEP_WORK_BEAM') inner = `<div style="width:76%;text-align:center;"><div style="font-size:12px;font-weight:700;">25:00</div><div style="height:4px;border-radius:99px;background:linear-gradient(90deg,#C7A7FF 65%,rgba(255,255,255,0.14) 65%);margin-top:4px;"></div></div>`;
            else if (id === 'ZEN_BREATHE_FOCUS') inner = `<div style="width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,rgba(168,216,255,0.38),transparent);border:1px solid #A8D8FF;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;">25:00</div>`;
            else inner = `<div style="width:34px;height:34px;border-radius:50%;border:2.5px solid #C7A7FF;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;">25:00</div>`;
            return `<div class="pv-frame">${inner}</div>`;
        }

        if (kind === 'material') {
            const matLook = {
                LIQUID_GLASS: 'linear-gradient(145deg,rgba(255,255,255,0.25),rgba(32,42,78,0.65));border:1px solid rgba(255,255,255,0.55)',
                FROSTED_GLASS: 'linear-gradient(160deg,rgba(220,234,255,0.35),rgba(48,58,82,0.7));border:1px solid rgba(255,255,255,0.45)',
                MATTE_GLASS: 'rgba(26,28,38,0.85);border:1px solid rgba(255,255,255,0.18)',
                CRYSTAL: 'linear-gradient(135deg,rgba(255,255,255,0.35),rgba(120,210,255,0.2));border:1.5px solid #FFF',
                SATIN: 'linear-gradient(155deg,#2a2d3a,#14161e);border:1px solid rgba(255,255,255,0.32)',
                CERAMIC: 'linear-gradient(155deg,#38353b,#1e1c20);border:1px solid rgba(255,255,255,0.28)',
                OBSIDIAN: 'linear-gradient(160deg,#121318,#050507);border:1px solid rgba(255,255,255,0.26)',
                MATTE_ONYX: '#060608;border:1px solid rgba(255,255,255,0.16)',
                TITANIUM: 'linear-gradient(135deg,#434956,#22262e);border:1px solid rgba(220,230,245,0.5)',
                SOFT_ACRYLIC: 'linear-gradient(145deg,rgba(200,210,240,0.24),rgba(40,46,68,0.55));border:1px solid rgba(255,255,255,0.28)',
                HOLOGRAPHIC: 'linear-gradient(135deg,rgba(199,167,255,0.48),rgba(117,230,247,0.4),rgba(242,181,208,0.48));border:1px solid rgba(255,255,255,0.65)',
                WASHI_PAPER: 'repeating-linear-gradient(18deg,rgba(255,245,225,0.08) 0 1px,transparent 1px 4px),#2a2620;border:1px solid rgba(232,218,195,0.45)',
                LINEN_PARCHMENT: 'repeating-linear-gradient(0deg,rgba(245,235,210,0.06) 0 1px,transparent 1px 3px),#302c25;border:1px solid rgba(232,218,195,0.45)',
                CARBON_WEAVE: 'repeating-linear-gradient(45deg,#252730 0 3px,#111217 3px 6px);border:1px solid rgba(180,188,204,0.42)',
                BRUSHED_BRASS: 'linear-gradient(135deg,#735e32,#2b2210);border:1px solid #E8D3A6',
                ROSE_COPPER: 'linear-gradient(135deg,#75424b,#291519);border:1px solid #F2B5D0',
                MIDNIGHT_MARBLE: 'radial-gradient(circle at 30% 30%,rgba(255,255,255,0.18),transparent 50%),#12141c;border:1px solid rgba(255,255,255,0.34)',
                LIQUID_MERCURY: 'linear-gradient(135deg,#8d96a8,#2d323e);border:1px solid #E2E8F0',
                AURORA_VELVET: 'radial-gradient(circle at 20% 25%,rgba(52,211,153,0.45),transparent 55%),#12201d;border:1px solid #6EE7B7',
                SMOKED_AMBER: 'linear-gradient(145deg,#66411c,#1e1308);border:1px solid #FBBF24',
                ARCTIC_ICE: 'linear-gradient(145deg,#285582,#102036);border:1px solid #A8D8FF',
                NEUMORPHIC_SLATE: '#222530;box-shadow:3px 3px 6px #07080b,-2px -2px 5px rgba(80,86,110,0.35);border:none',
                CRT_SCANLINE: 'repeating-linear-gradient(0deg,rgba(117,230,247,0.14) 0 1px,#0b1014 1px 3px);border:1px solid #75E6F7',
                RAW_CONCRETE: 'linear-gradient(145deg,#3e4044,#242629);border:1px solid rgba(255,255,255,0.28)',
                LEATHER_GRAIN: 'linear-gradient(145deg,#472c20,#1c100b);border:1px solid #C89B7B',
                PRISMATIC_OPAL: 'linear-gradient(135deg,rgba(242,181,208,0.38),rgba(168,216,255,0.38));border:1px solid rgba(255,255,255,0.6)',
                STARFIELD_NEBULA: 'radial-gradient(circle at 70% 30%,rgba(139,92,246,0.45),transparent 50%),#0e0c1a;border:1px solid #C7A7FF',
                SMOKED_GLASS: 'linear-gradient(155deg,rgba(80,84,96,0.38),rgba(12,13,18,0.85));border:1px solid rgba(255,255,255,0.24)',
                IRIDESCENT_PEARL: 'linear-gradient(135deg,rgba(255,240,245,0.36),rgba(200,235,255,0.32));border:1px solid rgba(255,255,255,0.6)',
                DEEP_SAPPHIRE: 'linear-gradient(145deg,#1d3f7a,#09142b);border:1px solid #60A5FA',
                EMERALD_VELVET: 'linear-gradient(145deg,#165941,#072117);border:1px solid #34D399',
                FROSTED_ROSE: 'linear-gradient(145deg,rgba(242,181,208,0.34),rgba(58,28,44,0.65));border:1px solid #F2B5D0',
                BRUSHED_STEEL: 'linear-gradient(90deg,#3d434f,#575e6e,#323741);border:1px solid #CBD5E1',
                PRISM_QUARTZ: 'linear-gradient(135deg,rgba(199,167,255,0.3),rgba(255,255,255,0.16));border:1px solid rgba(255,255,255,0.58)',
                DARK_WALNUT: 'linear-gradient(150deg,#4a3020,#1f120b);border:1px solid #B88B68',
                VOID_GLASS: 'rgba(6,7,10,0.45);border:1px dashed rgba(255,255,255,0.32)'
            };
            const css = matLook[id] || 'rgba(28,32,48,0.5);border:1px solid rgba(255,255,255,0.3)';
            return `<div class="pv-frame"><div style="width:74%;height:70%;border-radius:10px;background:${css};"></div></div>`;
        }

        if (kind === 'bg') {
            const bgMap = {
                ARTWORK_BLUR: 'radial-gradient(circle at 30% 30%,#34D399,#4C1D95)',
                EXTRACTED_COLOR_BLUR: 'radial-gradient(circle at 70% 30%,#C7A7FF,#0F172A)',
                DREAMY_DIFFUSION: 'radial-gradient(circle,#F2B5D0,#1E1B4B)',
                DARK_GLASS: 'linear-gradient(135deg,#050508,#141624)',
                LIVING_GRADIENT: 'linear-gradient(135deg,#0ea5e9,#8b5cf6)',
                TEXTURED_WASHI: 'repeating-linear-gradient(18deg,rgba(255,245,220,0.1) 0 1px,#1b1915 1px 4px)',
                GRID_BLUEPRINT: 'linear-gradient(rgba(199,167,255,0.22) 1px,transparent 1px),linear-gradient(90deg,rgba(199,167,255,0.22) 1px,transparent 1px)',
                CANVAS_PAINT: 'linear-gradient(135deg,#2a2634,#14121b)',
                CRUMPLED_KRAFT: 'linear-gradient(135deg,#332a20,#1a140e)',
                VELVET_NOISE: 'radial-gradient(circle,#2f213d,#0c0812)',
                NEON_GRID: 'linear-gradient(rgba(117,230,247,0.24) 1px,transparent 1px),linear-gradient(90deg,rgba(117,230,247,0.24) 1px,transparent 1px)',
                FROSTED_GRAIN: 'linear-gradient(135deg,#232938,#11141c)',
                SILK_RIPPLE: 'repeating-radial-gradient(circle at 50% 50%,rgba(255,255,255,0.08) 0 2px,#10121a 2px 6px)',
                CARBON_MESH: 'repeating-linear-gradient(45deg,#20222b 0 3px,#0e1015 3px 6px)',
                OBSIDIAN_SLATE: 'linear-gradient(135deg,#181920 25%,#0b0c10 25%,#0b0c10 50%,#181920 50%)'
            };
            const bgCss = bgMap[id] || 'linear-gradient(135deg,#181924,#090a0f)';
            return `<div class="pv-frame" style="background:${bgCss};background-size:${id.includes('GRID') ? '10px 10px' : 'cover'};"></div>`;
        }

        return `<div class="pv-frame"></div>`;
    };

    function injectStyles() {
        if (document.getElementById('qg-styles')) return;
        const st = document.createElement('style');
        st.id = 'qg-styles';
        st.textContent = `
            .qg-wrap { display: flex; flex-direction: column; gap: 16px; padding-bottom: 12px; }
            .qg-hero { padding: 18px 20px; border-radius: 20px; background: linear-gradient(135deg, rgba(199,167,255,0.16), rgba(117,230,247,0.08)); border: 1px solid rgba(199,167,255,0.32); display: flex; align-items: center; justify-content: space-between; gap: 14px; }
            .qg-chips { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 2px; }
            .qg-chip { padding: 8px 15px; border-radius: 999px; font-size: 12px; font-weight: 500; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: #D8DBE6; cursor: pointer; white-space: nowrap; transition: all 0.2s; }
            .qg-chip.active { background: var(--accent-primary); border-color: var(--accent-primary); color: #0B0B10; font-weight: 700; }
            .qg-card { border-radius: 20px; background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.1); overflow: hidden; transition: border-color 0.25s, background 0.25s; }
            .qg-card.open { border-color: rgba(199,167,255,0.48); background: rgba(255,255,255,0.055); }
            .qg-head { display: flex; align-items: center; gap: 14px; padding: 16px 18px; cursor: pointer; }
            .qg-icon { width: 40px; height: 40px; border-radius: 13px; background: rgba(199,167,255,0.14); border: 1px solid rgba(199,167,255,0.28); display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: var(--accent-primary); }
            .qg-icon svg { width: 19px; height: 19px; stroke: currentColor; fill: none; stroke-width: 1.8; }
            .qg-title { font-size: 14.5px; font-weight: 600; color: #FFF; letter-spacing: -0.01em; }
            .qg-sub { font-size: 12px; color: var(--color-secondary); margin-top: 3px; line-height: 1.45; }
            .qg-chev-pill { margin-left: auto; width: 30px; height: 30px; border-radius: 50%; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: #D4D8E8; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: transform 0.28s cubic-bezier(0.16,1,0.3,1), background 0.2s, border-color 0.2s, color 0.2s; }
            .qg-chev-pill svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
            .qg-card.open .qg-chev-pill { transform: rotate(180deg); background: rgba(199,167,255,0.22); border-color: rgba(199,167,255,0.5); color: #FFF; }
            .qg-body { display: none; padding: 16px 18px 18px; border-top: 1px solid rgba(255,255,255,0.07); }
            .qg-card.open .qg-body { display: flex; flex-direction: column; gap: 10px; }
            .qg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(195px, 1fr)); gap: 12px; }
            .qg-tile { padding: 14px; border-radius: 14px; background: rgba(0,0,0,0.34); border: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; gap: 7px; }
            .qg-key { align-self: flex-start; padding: 3px 9px; border-radius: 7px; background: rgba(199,167,255,0.16); border: 1px solid rgba(199,167,255,0.34); color: #EAE0FF; font-size: 11px; font-weight: 600; }
            .qg-val { font-size: 12.2px; color: #D4D7E2; line-height: 1.52; }
            .qg-step { display: flex; align-items: flex-start; gap: 12px; padding: 12px 14px; border-radius: 14px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.06); }
            .qg-num { width: 24px; height: 24px; border-radius: 8px; background: rgba(199,167,255,0.22); color: var(--accent-primary); font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
        `;
        document.head.appendChild(st);
    }

    const CARDS = [
        {
            id: 'map', cat: 'basics', iconSvg: QG_ICONS.display, title: 'Screen Map & Navigation',
            sub: 'Corners, swipes & quick settings access',
            html: `
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Corner Arrows:</strong> Tap extreme corners — Top-Left for Music Player, Bottom-Left for Spotify, Top-Right for Clock, Bottom-Right for Stopwatch.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Hide Card Background:</strong> Tap the dashed square button at the bottom-left of any screen to turn its card completely transparent.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Command Deck (0.7s Hold):</strong> Press and hold anywhere near the middle of the screen to open the Command Deck &amp; Settings.</div></div>`
        },
        {
            id: 'controls', cat: 'basics', iconSvg: QG_ICONS.alerts, title: 'Dynamic Island, Air Wave & Desk Tap',
            sub: 'Touchless gestures & custom sensor mapping',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Dynamic Island</div><div class="qg-val">Swipe <strong>Up</strong> to flip pages, <strong>Down</strong> to expand, <strong>Left/Right</strong> to skip songs, or tap the <strong>Modes</strong> icon to switch screen layouts.</div></div>
                    <div class="qg-tile"><div class="qg-key">Hold Pill (0.4s)</div><div class="qg-val">Hold the compact Dynamic Island and slide your finger onto <strong>Dim</strong>, <strong>Modes</strong>, <strong>Rain</strong>, or <strong>Focus</strong>.</div></div>
                    <div class="qg-tile"><div class="qg-key">Air Wave &amp; Desk Tap</div><div class="qg-val">Wave twice over the camera, hold palm for ~1s, or double-tap the desk. Customize every sensor action inside <strong>Sensors &amp; Touch</strong>.</div></div>
                    <div class="qg-tile"><div class="qg-key">3-Second Undo</div><div class="qg-val">Every hands-free gesture displays a 3-second <strong>Undo</strong> pill in case of an accidental trigger.</div></div>
                </div>`
        },
        {
            id: 'spotify', cat: 'spotify', iconSvg: QG_ICONS.music, title: 'Spotify Player, Smart Shuffle & Lyrics',
            sub: '3-state Shuffle, Playlists, Connect & Queue',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Shuffle + Smart Shuffle</div><div class="qg-val">Tap the Spotify Shuffle button to cycle <strong>Off → Shuffle → Smart Shuffle ✨</strong> (auto-queues matching discovery songs).</div></div>
                    <div class="qg-tile"><div class="qg-key">+ → ✓ Save &amp; Playlists</div><div class="qg-val">Tap <strong>+</strong> to save to Liked Songs (turns green <strong>✓</strong>); tap <strong>✓</strong> to add/remove from any playlist or create a new one.</div></div>
                    <div class="qg-tile"><div class="qg-key">Tap-to-Seek Lyrics</div><div class="qg-val">Open Lyrics on the player and tap any line to jump straight to that moment in the song.</div></div>
                    <div class="qg-tile"><div class="qg-key">Connect &amp; Library</div><div class="qg-val">Switch speakers/phones via Connect, pin up to 4 playlists in Your Library, and browse Podcasts &amp; Top Stats.</div></div>
                </div>`
        },
        {
            id: 'extras', cat: 'extras', iconSvg: QG_ICONS.settings, title: 'Co-Pilot Jam Remote & Focus Audio',
            sub: 'Phone browser remote, Jam queue & chimes',
            html: `
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Phone Remote &amp; Jam Queue:</strong> Enable Co-Pilot in <strong>Tools &amp; Remote</strong>, scan the QR code on any phone on the same Wi-Fi to control playback, see live lyrics, and search/queue Spotify tracks!</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Focus &amp; 360° Sound:</strong> Turn on 360° 3D Audio in the Pomodoro Ambient Mixer and hear a gentle chime when Focus or Break finishes.</div></div>`
        }
    ];

    SB.renderQuickGuide = function (container) {
        injectStyles();
        const cats = [['all', 'All'], ['basics', 'Navigation & Sensors'], ['spotify', 'Spotify & Player'], ['extras', 'Remote & Focus']];
        const visible = activeCat === 'all' ? CARDS : CARDS.filter(c => c.cat === activeCat);
        container.innerHTML = `
            <div class="qg-wrap">
                <div class="qg-hero"><div><strong style="font-size:15.5px;">Quick Guide</strong><div class="qg-sub">Organized walkthrough of gestures, Spotify features &amp; phone remote.</div></div></div>
                <div class="qg-chips">${cats.map(([id, lbl]) => `<button class="qg-chip ${activeCat === id ? 'active' : ''}" data-qg-cat="${id}">${lbl}</button>`).join('')}</div>
                ${visible.map(c => `
                    <div class="qg-card ${openCardId === c.id ? 'open' : ''}" data-qg-card="${c.id}">
                        <div class="qg-head">
                            <div class="qg-icon">${c.iconSvg}</div>
                            <div style="min-width:0;"><div class="qg-title">${c.title}</div><div class="qg-sub">${c.sub}</div></div>
                            <span class="qg-chev-pill">${QG_ICONS.chevron}</span>
                        </div>
                        <div class="qg-body">${c.html}</div>
                    </div>`).join('')}
            </div>`;
        container.querySelectorAll('[data-qg-cat]').forEach(ch => ch.onclick = () => {
            activeCat = ch.dataset.qgCat;
            const list = activeCat === 'all' ? CARDS : CARDS.filter(c => c.cat === activeCat);
            if (!list.some(x => x.id === openCardId)) openCardId = list[0] ? list[0].id : '';
            SB.renderQuickGuide(container);
        });
        container.querySelectorAll('.qg-head').forEach(hd => hd.onclick = () => {
            const id = hd.parentElement.dataset.qgCard;
            openCardId = openCardId === id ? '' : id;
            SB.renderQuickGuide(container);
        });
    };
})(window.SB = window.SB || {});
