(function (SB) {
    'use strict';

    let activeCat = 'all';
    let openCardId = 'map';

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

            .qg-tablet { position: relative; border-radius: 16px; border: 1.5px solid rgba(255,255,255,0.22); background: #0a0b10; padding: 26px 12px 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
            .qg-cam-pill { position: absolute; top: 6px; left: 50%; transform: translateX(-50%); padding: 2px 12px; border-radius: 999px; background: #191a22; border: 1px solid rgba(168,216,255,0.35); font-size: 9px; color: #A8D8FF; }
            .qg-dock-pill { position: absolute; bottom: 5px; left: 50%; transform: translateX(-50%); padding: 2px 14px; border-radius: 999px; background: rgba(199,167,255,0.18); font-size: 9px; color: #E8DCFF; }
            .qg-zone { padding: 14px 8px; border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px dashed rgba(255,255,255,0.18); text-align: center; font-size: 11px; font-weight: 600; color: #FFF; }
            .qg-corner-tag { position: absolute; font-size: 8.5px; color: var(--accent-primary); font-weight: 700; letter-spacing: 0.04em; }
            .qg-tl { top: 6px; left: 10px; } .qg-tr { top: 6px; right: 10px; }
            .qg-bl { bottom: 6px; left: 10px; } .qg-br { bottom: 6px; right: 10px; }

            .qg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 9px; }
            .qg-tile { padding: 10px 11px; border-radius: 12px; background: rgba(0,0,0,0.32); border: 1px solid rgba(255,255,255,0.08); }
            .qg-key { display: inline-block; padding: 2px 8px; border-radius: 6px; background: rgba(199,167,255,0.16); border: 1px solid rgba(199,167,255,0.34); color: #EAE0FF; font-size: 10.5px; font-weight: 600; margin-bottom: 5px; }
            .qg-val { font-size: 11.5px; color: #D4D7E2; line-height: 1.38; }
            .qg-flow { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin: 4px 0 10px; }
            .qg-flow-box { padding: 6px 10px; border-radius: 10px; background: rgba(117,230,247,0.11); border: 1px solid rgba(117,230,247,0.32); font-size: 11px; font-weight: 600; color: #DCF7FF; }
            .qg-step { display: flex; align-items: flex-start; gap: 10px; padding: 9px 11px; border-radius: 12px; background: rgba(0,0,0,0.28); margin-bottom: 7px; }
            .qg-num { width: 22px; height: 22px; border-radius: 7px; background: rgba(199,167,255,0.22); color: var(--accent-primary); font-size: 10.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
            .qg-island-demo { margin: 4px 0 10px; padding: 10px 16px; border-radius: 999px; background: #0c0c0f; border: 1px solid rgba(255,255,255,0.14); display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11.5px; }
        `;
        document.head.appendChild(st);
    }

    const CARDS = [
        {
            id: 'map', cat: 'basics', iconSvg: SB.SVG.display, title: 'Screen Map & Basics',
            sub: 'Where everything lives on your screen',
            html: `
                <div class="qg-tablet">
                    <span class="qg-corner-tag qg-tl">TL: Player</span>
                    <span class="qg-corner-tag qg-tr">TR: Clock</span>
                    <span class="qg-corner-tag qg-bl">BL: Spotify</span>
                    <span class="qg-corner-tag qg-br">BR: Timer</span>
                    <div class="qg-cam-pill">Touch camera -> Island</div>
                    <div class="qg-zone">LEFT SIDE<div class="qg-sub">Player &amp; Spotify App</div></div>
                    <div class="qg-zone">RIGHT SIDE<div class="qg-sub">Clock, Timer &amp; Focus</div></div>
                    <div class="qg-dock-pill">Auto-hides after 4s; touch edge to wake</div>
                </div>
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>First setup:</strong> Allow Notification Access (Alerts &amp; Sync) &amp; sign into Spotify once so offline tracks, edge alerts, and playlists work automatically.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Hold the middle (0.7s)</strong> anywhere on screen to open the Command Deck &amp; Settings.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Top-left card button</strong> on Music, Clock, Stopwatch, or Focus cycles styles right on the spot.</div></div>`
        },
        {
            id: 'controls', cat: 'basics', iconSvg: SB.SVG.alerts, title: 'Touch, Corner & Air Wave Gestures',
            sub: 'Hands-free controls tuned for your Galaxy Tab A7',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Double Wave (Over Camera)</div><div class="qg-val">Wave hand twice 3–8cm over the top-center camera bezel to skip to the <strong>Next Song</strong>.</div></div>
                    <div class="qg-tile"><div class="qg-key">Wave &amp; Hold (~1s)</div><div class="qg-val">Hold palm over the camera bezel for ~1s then pull away to go to the <strong>Previous Song</strong>.</div></div>
                    <div class="qg-tile"><div class="qg-key">Double-Tap Desk</div><div class="qg-val">Tap twice gently on the desk beside your tablet to <strong>Play / Pause</strong> music.</div></div>
                    <div class="qg-tile"><div class="qg-key">2-Finger Tap</div><div class="qg-val">Tap anywhere with 2 fingers to Play or Pause instantly.</div></div>
                    <div class="qg-tile"><div class="qg-key">Swipe Up / Down</div><div class="qg-val">Move between slides on the Left or Right side.</div></div>
                    <div class="qg-tile"><div class="qg-key">Flip Face-Down</div><div class="qg-val">Pauses music when placed face-down; lift back up to resume.</div></div>
                </div>`
        },
        {
            id: 'music', cat: 'music', iconSvg: SB.SVG.music, title: 'Music Player & Spotify',
            sub: 'Lyrics, cassette tape, Smart Shuffle & playlists',
            html: `
                <div class="qg-flow">
                    <span class="qg-flow-box">Home</span>
                    <span class="qg-flow-box">Search</span>
                    <span class="qg-flow-box">Your Library</span>
                    <span class="qg-flow-box">+ Create</span>
                </div>
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Tap Album Art</div><div class="qg-val">Expands the cover artwork bigger. Tap again to shrink.</div></div>
                    <div class="qg-tile"><div class="qg-key">Top-Right Icons</div><div class="qg-val">Volume slider, live synced Lyrics, Hide Photo, and Pure Art mode.</div></div>
                    <div class="qg-tile"><div class="qg-key">Tap + on Any Song</div><div class="qg-val">Save to Liked Songs, create a playlist, or add to an existing playlist.</div></div>
                    <div class="qg-tile"><div class="qg-key">Offline Playback</div><div class="qg-val">Play downloaded songs in Spotify: StandBy mirrors title, art &amp; controls without internet.</div></div>
                </div>`
        },
        {
            id: 'island', cat: 'island', iconSvg: SB.SVG.display, title: 'Using the Dynamic Island',
            sub: 'Sleek floating capsule above the camera bezel',
            html: `
                <div class="qg-island-demo">
                    <span>♫ Now Playing</span>
                    <span style="color:#A8D8FF;font-size:10.5px;">26°C · 82% · 24:10</span>
                </div>
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Reveal &amp; Swipe:</strong> Touch near the top camera bezel to reveal. Swipe left/right on the compact pill to skip tracks, or swipe down to expand.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Expanded Card:</strong> Scrub track progress, view Weather &amp; AQI, Live Wattage, Next Timetable item, Pomodoro, Sleep Timer &amp; Sticky Notes.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Tabs:</strong> Switch between <strong>Live</strong>, <strong>Vault</strong> (Focus Shield notifications), and <strong>Calc</strong> (quick calculator).</div></div>`
        },
        {
            id: 'time', cat: 'focus', iconSvg: SB.SVG.clock, title: 'Clock, Stopwatch & Pomodoro Focus',
            sub: '22 Clocks, 18 Stopwatch faces & 4 Focus styles',
            html: `
                <div class="qg-flow">
                    <span class="qg-flow-box">Clock</span><span>↓</span>
                    <span class="qg-flow-box">Stopwatch</span><span>↓</span>
                    <span class="qg-flow-box">Pomodoro Focus</span><span>↓</span>
                    <span class="qg-flow-box">Lap History</span>
                </div>
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Pomodoro Focus</div><div class="qg-val">4 visual styles + 25/5, 50/10, 90/20 presets. Plays a calm synthesized chime when focus or break ends.</div></div>
                    <div class="qg-tile"><div class="qg-key">Ambient Mixer</div><div class="qg-val">Blend Rain, Brown Noise, Vinyl Crackle, or Ocean Waves under your music.</div></div>
                    <div class="qg-tile"><div class="qg-key">Stopwatch</div><div class="qg-val">18 unique faces. Runs accurately in background and auto-saves sessions over 1s on Reset.</div></div>
                </div>`
        },
        {
            id: 'remote', cat: 'extras', iconSvg: SB.SVG.settings, title: 'Phone Web Remote & Night Routine',
            sub: 'QR code remote control, sunrise alarm & sleep timer',
            html: `
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Phone Web Remote:</strong> Turn it ON in Settings → Phone Remote &amp; Notes, then scan the QR code or open the <strong>http://</strong> link (not https://) on the same Wi-Fi.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Remote Controls:</strong> Control playback, volume, brightness, switch screens &amp; animated layouts, control Pomodoro/Stopwatch, and pin Sticky Notes.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Sleep &amp; Sunrise:</strong> Sleep Timer gently fades volume out; Sunrise Alarm warms the screen 15 minutes before wake-up.</div></div>`
        }
    ];

    SB.renderQuickGuide = function (container) {
        injectStyles();
        const cats = [['all', 'All'], ['basics', 'Start & Gestures'], ['music', 'Music & Spotify'], ['island', 'Island'], ['focus', 'Time & Focus'], ['extras', 'Remote & Night']];
        const visible = activeCat === 'all' ? CARDS : CARDS.filter(c => c.cat === activeCat);

        container.innerHTML = `
            <div class="qg-wrap">
                <div class="qg-hero">
                    <div>
                        <strong style="font-size:15px;">How to Use StandBy</strong>
                        <div class="qg-sub">Quick interactive handbook for every gesture, layout &amp; feature.</div>
                    </div>
                    <span style="font-size:11px;padding:4px 11px;border-radius:999px;border:1px solid rgba(199,167,255,0.4);color:var(--accent-primary);">App Guide</span>
                </div>
                <div class="qg-chips">${cats.map(([id, lbl]) => `<button class="qg-chip ${activeCat === id ? 'active' : ''}" data-qg-cat="${id}">${lbl}</button>`).join('')}</div>
                ${visible.map(c => `
                    <div class="qg-card ${openCardId === c.id ? 'open' : ''}" data-qg-card="${c.id}">
                        <div class="qg-head">
                            <div class="qg-icon">${c.iconSvg}</div>
                            <div style="min-width:0;"><div class="qg-title">${c.title}</div><div class="qg-sub">${c.sub}</div></div>
                            <span class="qg-chev">▸</span>
                        </div>
                        <div class="qg-body">${c.html}</div>
                    </div>`).join('')}
            </div>`;

        container.querySelectorAll('[data-qg-cat]').forEach(ch => ch.onclick = () => {
            activeCat = ch.dataset.qgCat;
            openCardId = (activeCat === 'all' ? CARDS[0] : (CARDS.find(x => x.cat === activeCat) || CARDS[0])).id;
            SB.haptic('LIGHT');
            SB.renderQuickGuide(container);
        });
        container.querySelectorAll('.qg-head').forEach(hd => hd.onclick = () => {
            const id = hd.parentElement.dataset.qgCard;
            openCardId = openCardId === id ? '' : id;
            SB.haptic('LIGHT');
            SB.renderQuickGuide(container);
        });
    };
})(window.SB = window.SB || {});
