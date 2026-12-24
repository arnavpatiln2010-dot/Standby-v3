(function (SB) {
    'use strict';

    let activeCat = 'all';
    let openCardId = 'map';

    // Individual Visual Preview Generator for Music (16), Clock (22), Stopwatch (18), Pomodoro (4), Materials & Backgrounds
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
                    inner = `<div style="display:flex;gap:5px;width:76%;height:72%;">${blk('flex:1;display:flex;align-items:center;justify-content:center;')}${blk('flex:1.2;')}</div>`;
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
            const m = (SB.MATERIAL_STYLES || []).find(x => x.id === id) || { alpha: 0.4, border: 0.4 };
            return `<div class="pv-frame"><div style="width:74%;height:70%;border-radius:9px;background:rgba(28,32,48,${m.alpha});border:1.5px solid rgba(255,255,255,${m.border});box-shadow:inset 0 1px 0 rgba(255,255,255,${m.spec || 0.3});"></div></div>`;
        }

        if (kind === 'bg') {
            const bgMap = {
                ARTWORK_BLUR: 'radial-gradient(circle at 30% 30%,#34D399,#4C1D95)',
                EXTRACTED_COLOR_BLUR: 'radial-gradient(circle at 70% 30%,#C7A7FF,#0F172A)',
                DREAMY_DIFFUSION: 'radial-gradient(circle,#F2B5D0,#1E1B4B)',
                DARK_GLASS: 'linear-gradient(135deg,#050508,#141624)',
                LIVING_GRADIENT: 'linear-gradient(135deg,#0ea5e9,#8b5cf6)',
                NEON_GRID: 'linear-gradient(rgba(117,230,247,0.22) 1px,transparent 1px),linear-gradient(90deg,rgba(117,230,247,0.22) 1px,transparent 1px)',
                GRID_BLUEPRINT: 'linear-gradient(rgba(199,167,255,0.2) 1px,transparent 1px),linear-gradient(90deg,rgba(199,167,255,0.2) 1px,transparent 1px)'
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
            .qg-wrap { display: flex; flex-direction: column; gap: 12px; }
            .qg-hero { padding: 16px 18px; border-radius: 18px; background: linear-gradient(135deg, rgba(199,167,255,0.16), rgba(117,230,247,0.08)); border: 1px solid rgba(199,167,255,0.32); display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
            .qg-chips { display: flex; gap: 7px; overflow-x: auto; padding-bottom: 4px; }
            .qg-chip { padding: 7px 13px; border-radius: 999px; font-size: 11.5px; font-weight: 500; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: #D8DBE6; cursor: pointer; white-space: nowrap; }
            .qg-chip.active { background: var(--accent-primary); border-color: var(--accent-primary); color: #0B0B10; font-weight: 700; }
            .qg-card { border-radius: 18px; background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.1); overflow: hidden; }
            .qg-card.open { border-color: rgba(199,167,255,0.45); background: rgba(255,255,255,0.055); }
            .qg-head { display: flex; align-items: center; gap: 12px; padding: 14px 16px; cursor: pointer; }
            .qg-icon { width: 34px; height: 34px; border-radius: 11px; background: rgba(199,167,255,0.14); border: 1px solid rgba(199,167,255,0.28); display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: var(--accent-primary); }
            .qg-icon svg { width: 17px; height: 17px; stroke: currentColor; fill: none; stroke-width: 1.8; }
            .qg-title { font-size: 13.5px; font-weight: 600; color: #FFF; }
            .qg-sub { font-size: 11.5px; color: var(--color-secondary); margin-top: 2px; line-height: 1.35; }
            .qg-chev { margin-left: auto; font-size: 12px; color: var(--accent-primary); transition: transform 0.2s ease; }
            .qg-card.open .qg-chev { transform: rotate(90deg); }
            .qg-body { display: none; padding: 0 16px 16px; border-top: 1px solid rgba(255,255,255,0.06); }
            .qg-card.open .qg-body { display: block; padding-top: 12px; }
            .qg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 9px; }
            .qg-tile { padding: 10px 11px; border-radius: 12px; background: rgba(0,0,0,0.32); border: 1px solid rgba(255,255,255,0.08); }
            .qg-key { display: inline-block; padding: 2px 8px; border-radius: 6px; background: rgba(199,167,255,0.16); border: 1px solid rgba(199,167,255,0.34); color: #EAE0FF; font-size: 10.5px; font-weight: 600; margin-bottom: 5px; }
            .qg-val { font-size: 11.5px; color: #D4D7E2; line-height: 1.38; }
            .qg-step { display: flex; align-items: flex-start; gap: 10px; padding: 9px 11px; border-radius: 12px; background: rgba(0,0,0,0.28); margin-bottom: 7px; }
            .qg-num { width: 22px; height: 22px; border-radius: 7px; background: rgba(199,167,255,0.22); color: var(--accent-primary); font-size: 10.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
        `;
        document.head.appendChild(st);
    }

    const CARDS = [
        {
            id: 'map', cat: 'basics', iconSvg: SB.SVG.display, title: 'Getting Started & visionOS Mode',
            sub: 'Floating windows, side rail & quick shortcuts',
            html: `
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>visionOS Spatial Mode:</strong> Tap the floating left pill rail to switch apps, tap the bottom <strong>grabber bar (—)</strong> to bring a window forward, or drag the <strong>right-edge Immersion Dial</strong>.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Orb Launcher / Command Deck:</strong> Hold the center of the screen (0.7s) to open the quick command deck, or tap <strong>Home</strong> on the visionOS rail for circular glass orbs.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Hide BG &amp; Layout Button:</strong> Tapping the bottom-left <strong>Hide BG</strong> button on either panel hides both the card background and its slide layout switcher cleanly.</div></div>`
        },
        {
            id: 'controls', cat: 'basics', iconSvg: SB.SVG.alerts, title: 'Air Wave & Desk Tap Gestures',
            sub: 'Hands-free music control on your Galaxy Tab A7',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Double Wave (Over Camera)</div><div class="qg-val">Wave your hand twice 3–8 cm above the top-center camera bezel for <strong>Next Song</strong>.</div></div>
                    <div class="qg-tile"><div class="qg-key">Wave &amp; Hold (~1s)</div><div class="qg-val">Hold your palm over the camera bezel for ~1s then pull away for <strong>Previous Song</strong>.</div></div>
                    <div class="qg-tile"><div class="qg-key">Double-Tap Desk</div><div class="qg-val">Tap twice gently on the desk beside your tablet to <strong>Play / Pause</strong>.</div></div>
                    <div class="qg-tile"><div class="qg-key">Corner Arrows</div><div class="qg-val">Tap screen corners to jump directly to Player, Spotify, Clock, or Stopwatch.</div></div>
                </div>`
        },
        {
            id: 'remote', cat: 'extras', iconSvg: SB.SVG.settings, title: 'Phone Web Remote & Night Mode',
            sub: 'QR code remote, calm chimes & sunrise alarm',
            html: `
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Phone Remote:</strong> Enable in <strong>Settings → Phone Remote &amp; Notes</strong>, then scan the QR code or open the <strong>http://</strong> link (not https://) on the same Wi-Fi.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Focus &amp; Mindfulness Break:</strong> Pomodoro plays a calm synthesized chime when Focus or Break ends, and blooms an animated Mindfulness Lotus during breaks.</div></div>`
        }
    ];

    SB.renderQuickGuide = function (container) {
        injectStyles();
        const cats = [['all', 'All'], ['basics', 'Start & Gestures'], ['extras', 'Remote & Focus']];
        const visible = activeCat === 'all' ? CARDS : CARDS.filter(c => c.cat === activeCat);
        container.innerHTML = `
            <div class="qg-wrap">
                <div class="qg-hero"><div><strong style="font-size:15px;">Quick Guide</strong><div class="qg-sub">Simple guide to gestures, visionOS windows &amp; phone remote.</div></div></div>
                <div class="qg-chips">${cats.map(([id, lbl]) => `<button class="qg-chip ${activeCat === id ? 'active' : ''}" data-qg-cat="${id}">${lbl}</button>`).join('')}</div>
                ${visible.map(c => `<div class="qg-card ${openCardId === c.id ? 'open' : ''}" data-qg-card="${c.id}"><div class="qg-head"><div class="qg-icon">${c.iconSvg}</div><div><div class="qg-title">${c.title}</div><div class="qg-sub">${c.sub}</div></div><span class="qg-chev">▸</span></div><div class="qg-body">${c.html}</div></div>`).join('')}
            </div>`;
        container.querySelectorAll('[data-qg-cat]').forEach(ch => ch.onclick = () => { activeCat = ch.dataset.qgCat; openCardId = visible[0] ? visible[0].id : 'map'; SB.renderQuickGuide(container); });
        container.querySelectorAll('.qg-head').forEach(hd => hd.onclick = () => { const id = hd.parentElement.dataset.qgCard; openCardId = openCardId === id ? '' : id; SB.renderQuickGuide(container); });
    };
})(window.SB = window.SB || {});
