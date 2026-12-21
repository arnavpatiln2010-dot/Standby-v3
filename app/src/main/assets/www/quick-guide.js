(function (SB) {
    'use strict';

    let activeCat = 'all';
    let openCardId = 'map';

    function injectStyles() {
        if (document.getElementById('qg-styles')) return;
        const st = document.createElement('style');
        st.id = 'qg-styles';
        st.textContent = `
            .qg-wrap { display: flex; flex-direction: column; gap: 11px; }
            .qg-hero { padding: 14px 16px; border-radius: 18px; background: linear-gradient(135deg, rgba(199,167,255,0.16), rgba(117,230,247,0.08)); border: 1px solid rgba(199,167,255,0.32); display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
            .qg-chips { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; }
            .qg-chip { padding: 6px 12px; border-radius: 999px; font-size: 11.5px; font-weight: 500; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: #D8DBE6; cursor: pointer; white-space: nowrap; }
            .qg-chip.active { background: var(--accent-primary); border-color: var(--accent-primary); color: #0B0B10; font-weight: 700; }
            .qg-card { border-radius: 18px; background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.1); overflow: hidden; }
            .qg-card.open { border-color: rgba(199,167,255,0.45); background: rgba(255,255,255,0.05); }
            .qg-head { display: flex; align-items: center; gap: 12px; padding: 13px 15px; cursor: pointer; }
            .qg-icon { width: 34px; height: 34px; border-radius: 11px; background: rgba(199,167,255,0.14); border: 1px solid rgba(199,167,255,0.28); display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: var(--accent-primary); }
            .qg-icon svg { width: 17px; height: 17px; stroke: currentColor; fill: none; stroke-width: 1.8; }
            .qg-title { font-size: 13.5px; font-weight: 600; color: #FFF; }
            .qg-sub { font-size: 11px; color: var(--color-secondary); margin-top: 2px; line-height: 1.35; }
            .qg-chev { margin-left: auto; font-size: 12px; color: var(--accent-primary); transition: transform 0.2s ease; }
            .qg-card.open .qg-chev { transform: rotate(90deg); }
            .qg-body { display: none; padding: 0 15px 15px; border-top: 1px solid rgba(255,255,255,0.06); }
            .qg-card.open .qg-body { display: block; padding-top: 12px; }

            .qg-tablet { position: relative; border-radius: 16px; border: 1.5px solid rgba(255,255,255,0.22); background: #0a0b10; padding: 24px 12px 22px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
            .qg-cam-pill { position: absolute; top: 6px; left: 50%; transform: translateX(-50%); padding: 2px 12px; border-radius: 999px; background: #191a22; border: 1px solid rgba(168,216,255,0.35); font-size: 9px; color: #A8D8FF; }
            .qg-dock-pill { position: absolute; bottom: 5px; left: 50%; transform: translateX(-50%); padding: 2px 14px; border-radius: 999px; background: rgba(199,167,255,0.18); font-size: 9px; color: #E8DCFF; }
            .qg-zone { padding: 14px 8px; border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px dashed rgba(255,255,255,0.18); text-align: center; font-size: 11px; font-weight: 600; color: #FFF; }
            .qg-corner-tag { position: absolute; font-size: 8.5px; color: var(--accent-primary); font-weight: 700; letter-spacing: 0.04em; }
            .qg-tl { top: 6px; left: 10px; } .qg-tr { top: 6px; right: 10px; }
            .qg-bl { bottom: 6px; left: 10px; } .qg-br { bottom: 6px; right: 10px; }

            .qg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(156px, 1fr)); gap: 8px; }
            .qg-tile { padding: 9px 10px; border-radius: 12px; background: rgba(0,0,0,0.32); border: 1px solid rgba(255,255,255,0.08); }
            .qg-key { display: inline-block; padding: 2px 7px; border-radius: 6px; background: rgba(199,167,255,0.16); border: 1px solid rgba(199,167,255,0.34); color: #EAE0FF; font-size: 10.5px; font-weight: 600; margin-bottom: 4px; }
            .qg-val { font-size: 11.5px; color: #D4D7E2; line-height: 1.32; }
            .qg-flow { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin: 4px 0 10px; }
            .qg-flow-box { padding: 6px 10px; border-radius: 10px; background: rgba(117,230,247,0.11); border: 1px solid rgba(117,230,247,0.32); font-size: 11px; font-weight: 600; color: #DCF7FF; }
            .qg-step { display: flex; align-items: flex-start; gap: 10px; padding: 8px 10px; border-radius: 12px; background: rgba(0,0,0,0.28); margin-bottom: 7px; }
            .qg-num { width: 22px; height: 22px; border-radius: 7px; background: rgba(199,167,255,0.22); color: var(--accent-primary); font-size: 10.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
            .qg-island-demo { margin: 4px 0 10px; padding: 10px 14px; border-radius: 22px; background: #0c0c0f; border: 1px solid rgba(255,255,255,0.13); display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11.5px; }
        `;
        document.head.appendChild(st);
    }

    const CARDS = [
        {
            id: 'map', cat: 'basics', iconSvg: SB.SVG.display, title: 'How StandBy Is Laid Out',
            sub: 'Your whole desk screen at a glance',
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
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>First time:</strong> Allow Notification Access &amp; sign into Spotify once so offline tracks, edge alerts, and playlists work automatically.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Hold the middle (0.7s)</strong> anywhere on screen to open the 2-row Command Deck.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Top-left corner button</strong> on Music, Clock, or Stopwatch cycles styles on the spot.</div></div>`
        },
        {
            id: 'controls', cat: 'basics', iconSvg: SB.SVG.alerts, title: 'Touch, Corner & Air Gestures',
            sub: 'Fast gestures for across the desk',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Swipe Up / Down</div><div class="qg-val">Move between slides on the Left or Right side.</div></div>
                    <div class="qg-tile"><div class="qg-key">2-Finger Tap</div><div class="qg-val">Play or Pause music instantly without aiming.</div></div>
                    <div class="qg-tile"><div class="qg-key">Wave Over Top</div><div class="qg-val">Uses your Tab A7 light sensor to skip songs hands-free.</div></div>
                    <div class="qg-tile"><div class="qg-key">Double-Tap Desk</div><div class="qg-val">Gentle tap on the desk triggers Play / Pause.</div></div>
                    <div class="qg-tile"><div class="qg-key">Flip Face-Down</div><div class="qg-val">Pauses music; flip face-up to resume playback cleanly.</div></div>
                </div>`
        },
        {
            id: 'music', cat: 'music', iconSvg: SB.SVG.music, title: 'Using the Music Player',
            sub: 'Lyrics, artwork modes, volume & quick seeking',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Tap Album Art</div><div class="qg-val">Expands the cover artwork bigger. Tap again to shrink.</div></div>
                    <div class="qg-tile"><div class="qg-key">Tap Track Title</div><div class="qg-val">Opens track info (mode, album &amp; active device).</div></div>
                    <div class="qg-tile"><div class="qg-key">Tap Progress Bar</div><div class="qg-val">Jumps directly to any part of the song.</div></div>
                    <div class="qg-tile"><div class="qg-key">Top-Right Icons</div><div class="qg-val">Volume slider, live synced Lyrics, Hide Photo, and Pure Art mode.</div></div>
                    <div class="qg-tile"><div class="qg-key">Pure Art Mode</div><div class="qg-val">Hides all buttons for a clean breathing artwork frame.</div></div>
                    <div class="qg-tile"><div class="qg-key">Offline Playback</div><div class="qg-val">Play downloaded songs in Spotify: StandBy mirrors title, art &amp; controls without internet.</div></div>
                </div>`
        },
        {
            id: 'spotify', cat: 'music', iconSvg: SB.SVG.queue, title: 'Using the Built-In Spotify App',
            sub: 'Browse, search, Smart Shuffle & adding to playlists',
            html: `
                <div class="qg-flow">
                    <span class="qg-flow-box">Home</span>
                    <span class="qg-flow-box">Search</span>
                    <span class="qg-flow-box">Your Library</span>
                    <span class="qg-flow-box">+ Create</span>
                    <span class="qg-flow-box">Mini Player</span>
                </div>
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Tap + on any song</strong> to open the Add-to-Playlist picker: save to Liked Songs, tap New Playlist, or drop it into any playlist you own.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Tap the 3 dots on any song</strong> for Queue, Album, Artist, Song Radio, Remove, or Copy Link.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Smart Shuffle (sparkle icon)</strong> mixes recommended songs between tracks of your playlist.</div></div>
                <div class="qg-step"><div class="qg-num">4</div><div class="qg-val"><strong>Inside your own playlists:</strong> use the chip bar to + Add songs, toggle Edit (shows minus buttons to remove), rename details, or Sort.</div></div>
                <div class="qg-step"><div class="qg-num">5</div><div class="qg-val"><strong>Mini-player pill:</strong> shows track, device, speaker switcher (transfers playback), +, and Play/Pause.</div></div>`
        },
        {
            id: 'island', cat: 'island', iconSvg: SB.SVG.display, title: 'Using the Matte Dynamic Island',
            sub: 'Hidden above camera until touched or triggered',
            html: `
                <div class="qg-island-demo">
                    <span>Now Playing</span>
                    <span style="color:#A8D8FF;font-size:10.5px;">26C · 82% · 24:10</span>
                </div>
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Reveal:</strong> Touch the top-center edge near the tablet camera. It slides down cleanly and auto-hides when idle.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Tap to expand</strong> into the Live Activity card with music scrubber, Weather &amp; AQI, Battery graph, Next Timetable event, Pomodoro, and Sleep Timer.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Tabs inside Island:</strong> Live activity, Vault (held notifications), Sketch (fingertip scratchpad), and Calc (study calculator).</div></div>
                <div class="qg-step"><div class="qg-num">4</div><div class="qg-val"><strong>Sticky Notes &amp; Flashcards:</strong> Notes beamed from your laptop appear inside; tap any flashcard to flip between Question and Answer.</div></div>`
        },
        {
            id: 'time', cat: 'focus', iconSvg: SB.SVG.clock, title: 'Clock, Stopwatch & Pomodoro Focus',
            sub: 'Slide vertically through all 4 right-side screens',
            html: `
                <div class="qg-flow">
                    <span class="qg-flow-box">Clock</span><span>↓</span>
                    <span class="qg-flow-box">Stopwatch</span><span>↓</span>
                    <span class="qg-flow-box">Pomodoro</span><span>↓</span>
                    <span class="qg-flow-box">Lap History</span>
                </div>
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Clock Card</div><div class="qg-val">Tap top-left badge to switch clock faces. Bottom-left icon hides the card background.</div></div>
                    <div class="qg-tile"><div class="qg-key">Stopwatch</div><div class="qg-val">Keeps counting accurately in background. Runs over 1s auto-save to History on Reset.</div></div>
                    <div class="qg-tile"><div class="qg-key">Pomodoro Sets</div><div class="qg-val">Pick 25/5, 50/10, 90/20, or 15/3. Chimes and switches Focus and Break automatically.</div></div>
                    <div class="qg-tile"><div class="qg-key">Ambient Mixer</div><div class="qg-val">Slide Cozy Rain, Brown Noise, Vinyl Crackle, or Ocean Waves underneath Spotify.</div></div>
                </div>`
        },
        {
            id: 'companion', cat: 'extras', iconSvg: SB.SVG.scenes, title: 'Your Desk Companion & Study Growth',
            sub: 'Dragon and pets grow across your 6-hour daily target',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Study Evolution</div><div class="qg-val">Grows from Baby to Young, Teen, Adult, and Apex as your Stopwatch and Pomodoro hours build up.</div></div>
                    <div class="qg-tile"><div class="qg-key">Interactive Pet</div><div class="qg-val">Tap to pet, double-tap for its signature power move, or drag and drop it onto any card edge.</div></div>
                    <div class="qg-tile"><div class="qg-key">Living Poses</div><div class="qg-val">Switches smoothly between Idle, Fly, Sleep, Music vibe, Power trick, and Apex forms.</div></div>
                    <div class="qg-tile"><div class="qg-key">Custom Images</div><div class="qg-val">Drop transparent PNGs into companions/ to see your real 3D Dragon and mascots animate live.</div></div>
                </div>`
        },
        {
            id: 'remote', cat: 'extras', iconSvg: SB.SVG.settings, title: 'Laptop Web Remote & Night Routine',
            sub: 'From bedside sleep timer to morning sunrise & Wi-Fi control',
            html: `
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Sleep Timer:</strong> Start 15m to 60m inside the Island: volume gently fades out, music pauses, and ambient sounds turn off without screen dimming.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Sunrise Alarm:</strong> Screen warms like dawn 15m before wake time, plays a gentle chime, and starts your morning music.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Edge Alerts:</strong> Incoming apps flash colored rim lighting (WhatsApp green, Instagram rose, Calls blue). Tap dismiss directly from StandBy.</div></div>
                <div class="qg-step"><div class="qg-num">4</div><div class="qg-val"><strong>Laptop Web Remote:</strong> Open the phone URL (port 8080) on any laptop on your Wi-Fi to control playback, switch layouts, or beam sticky notes and flashcards.</div></div>`
        }
    ];

    SB.renderQuickGuide = function (container) {
        injectStyles();
        const cats = [['all', 'All'], ['basics', 'Start & Controls'], ['music', 'Music & Spotify'], ['island', 'Island'], ['focus', 'Time & Focus'], ['extras', 'Pets & Remote']];
        const visible = activeCat === 'all' ? CARDS : CARDS.filter(c => c.cat === activeCat);

        container.innerHTML = `
            <div class="qg-wrap">
                <div class="qg-hero">
                    <div>
                        <strong style="font-size:15px;">How to Use StandBy</strong>
                        <div class="qg-sub">Visual handbook of every screen, gesture, and feature.</div>
                    </div>
                    <span style="font-size:11px;padding:4px 10px;border-radius:999px;border:1px solid rgba(199,167,255,0.4);color:var(--accent-primary);">App Guide</span>
                </div>
                <div class="qg-chips">${cats.map(([id, lbl]) => `<button class="qg-chip ${activeCat === id ? 'active' : ''}" data-qg-cat="${id}">${lbl}</button>`).join('')}</div>
                ${visible.map(c => `
                    <div class="qg-card ${openCardId === c.id ? 'open' : ''}" data-qg-card="${c.id}">
                        <div class="qg-head">
                            <div class="qg-icon">${c.iconSvg}</div>
                            <div style="min-width:0;"><div class="qg-title">${c.title}</div><div class="qg-sub">${c.sub}</div></div>
                            <span class="qg-chev">-></span>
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
