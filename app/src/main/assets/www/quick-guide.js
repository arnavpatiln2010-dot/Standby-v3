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
            .qg-icon { width: 34px; height: 34px; border-radius: 11px; background: rgba(199,167,255,0.14); border: 1px solid rgba(199,167,255,0.28); display: flex; align-items: center; justify-content: center; font-size: 15px; flex-shrink: 0; }
            .qg-title { font-size: 13.5px; font-weight: 600; color: #FFF; }
            .qg-sub { font-size: 11px; color: var(--color-secondary); margin-top: 2px; line-height: 1.35; }
            .qg-chev { margin-left: auto; font-size: 12px; color: var(--accent-primary); transition: transform 0.2s ease; }
            .qg-card.open .qg-chev { transform: rotate(90deg); }
            .qg-body { display: none; padding: 0 15px 15px; border-top: 1px solid rgba(255,255,255,0.06); }
            .qg-card.open .qg-body { display: block; padding-top: 12px; }

            /* Mini Visual Tablet Map */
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
            .qg-pill-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
            .qg-tag { padding: 4px 9px; border-radius: 999px; font-size: 10.5px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.11); color: #E6E9F2; }
            .qg-island-demo { margin: 4px 0 10px; padding: 10px 14px; border-radius: 22px; background: #0c0c0f; border: 1px solid rgba(255,255,255,0.13); display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11.5px; }
        `;
        document.head.appendChild(st);
    }

    const CARDS = [
        {
            id: 'map', cat: 'basics', icon: '🗺', title: 'How StandBy Is Laid Out',
            sub: 'Your whole desk screen at a glance',
            html: `
                <div class="qg-tablet">
                    <span class="qg-corner-tag qg-tl">TL: Player</span>
                    <span class="qg-corner-tag qg-tr">TR: Clock</span>
                    <span class="qg-corner-tag qg-bl">BL: Spotify</span>
                    <span class="qg-corner-tag qg-br">BR: Timer</span>
                    <div class="qg-cam-pill">Touch camera → Island</div>
                    <div class="qg-zone">♫ LEFT SIDE<div class="qg-sub">Player ↕ Spotify App</div></div>
                    <div class="qg-zone">◷ RIGHT SIDE<div class="qg-sub">Clock ↕ Timer ↕ Focus ↕ History</div></div>
                    <div class="qg-dock-pill">Auto-hides after 4s · touch edge to wake</div>
                </div>
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>First time:</strong> Allow Notification Access &amp; sign into Spotify once so offline tracks, edge alerts, and playlists work automatically.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Hold the middle (0.7s)</strong> anywhere on screen to zoom out into the <strong>Global Overview</strong> bar.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Top-left corner button</strong> on Music, Clock, or Stopwatch cycles styles on the spot (e.g. <code>1/16</code>, <code>1/22</code>).</div></div>`
        },
        {
            id: 'controls', cat: 'basics', icon: '✋', title: 'Everyday Touch & Hands-Free Controls',
            sub: 'Fast gestures for dark rooms and across the desk',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Swipe ↑ / ↓</div><div class="qg-val">Move between slides on the Left or Right side.</div></div>
                    <div class="qg-tile"><div class="qg-key">2-Finger Tap</div><div class="qg-val">Play or Pause music instantly without aiming.</div></div>
                    <div class="qg-tile"><div class="qg-key">3-Finger Tap</div><div class="qg-val">Instant OLED Blackout (tap 3 fingers again to wake).</div></div>
                    <div class="qg-tile"><div class="qg-key">Wave Over Top</div><div class="qg-val">Skips to the next song — or wakes a dimmed night screen.</div></div>
                    <div class="qg-tile"><div class="qg-key">Double-Tap Desk</div><div class="qg-val">Gentle shake on desk toggles Play / Pause.</div></div>
                    <div class="qg-tile"><div class="qg-key">Flip Face-Down</div><div class="qg-val">Pauses music &amp; blacks out screen; flip up to resume.</div></div>
                </div>`
        },
        {
            id: 'music', cat: 'music', icon: '🎧', title: 'Using the Music Player',
            sub: 'Lyrics, artwork modes, volume & quick seeking',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Tap Album Art</div><div class="qg-val">Expands the cover artwork bigger. Tap again to shrink.</div></div>
                    <div class="qg-tile"><div class="qg-key">Tap Track Title</div><div class="qg-val">Opens track info (mode, album &amp; active device).</div></div>
                    <div class="qg-tile"><div class="qg-key">Tap Progress Bar</div><div class="qg-val">Jumps directly to any part of the song.</div></div>
                    <div class="qg-tile"><div class="qg-key">Top-Right Icons</div><div class="qg-val">Volume slider · Live synced Lyrics · Hide Photo · Pure Art mode.</div></div>
                    <div class="qg-tile"><div class="qg-key">Pure Art Eye Icon</div><div class="qg-val">Hides all buttons for a clean breathing album-art frame.</div></div>
                    <div class="qg-tile"><div class="qg-key">Offline Playback</div><div class="qg-val">Play downloaded songs in Spotify — StandBy mirrors title, art &amp; controls with no internet.</div></div>
                </div>`
        },
        {
            id: 'spotify', cat: 'music', icon: '♫', title: 'Using the Built-In Spotify App',
            sub: 'Browse, search, Smart Shuffle & adding to playlists',
            html: `
                <div class="qg-flow">
                    <span class="qg-flow-box">Home</span>
                    <span class="qg-flow-box">Search</span>
                    <span class="qg-flow-box">Your Library</span>
                    <span class="qg-flow-box">+ Create</span>
                    <span class="qg-flow-box">Mini Player</span>
                </div>
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Tap <code>+</code> on any song</strong> to open the clean Add-to-Playlist popup: save to <strong>Liked Songs</strong>, tap <strong>New playlist</strong>, or drop it straight into any playlist you own.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Tap <code>⋮</code> on any song</strong> for Queue, Album, Artist, Song Radio, Remove (in your own playlists), or Copy Link.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Smart Shuffle (✨)</strong> next to Play mixes fresh recommended songs between every 2 tracks of your playlist.</div></div>
                <div class="qg-step"><div class="qg-num">4</div><div class="qg-val"><strong>Inside your own playlists:</strong> use the chip bar to <strong>+ Add</strong> songs, toggle <strong>Edit</strong> (shows <code>−</code> to remove), <strong>Name &amp; details</strong>, or <strong>Sort</strong>.</div></div>
                <div class="qg-step"><div class="qg-num">5</div><div class="qg-val"><strong>Mini-player pill (bottom-right):</strong> shows track, device, speaker switcher (transfers playback between devices), <code>+</code>, and Play/Pause.</div></div>`
        },
        {
            id: 'island', cat: 'island', icon: '◉', title: 'Using the Matte Dynamic Island',
            sub: 'Lives hidden above the camera until you need it',
            html: `
                <div class="qg-island-demo">
                    <span>♫ <strong>Now Playing</strong></span>
                    <span style="color:#A8D8FF;font-size:10.5px;">26°C · ⚡ 82% · 24:10</span>
                </div>
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Reveal:</strong> Touch the top-center edge near the tablet camera. It slides down cleanly (and also peeks out briefly when songs change, timers finish, or notes arrive).</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Tap the pill to expand</strong> into a Live Activity card with music controls, Weather &amp; AQI, Battery °C/W graph, Next Timetable item, Pomodoro toggle, Sleep Timer, and Rain sound toggle.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Sticky Notes &amp; Flashcards:</strong> notes beamed from your laptop appear inside; tap any flashcard to flip between Question and Answer.</div></div>
                <div class="qg-step"><div class="qg-num">4</div><div class="qg-val"><strong>Hide:</strong> Tap <code>✕</code> or tap anywhere outside the island — it tucks completely back into the camera bezel.</div></div>`
        },
        {
            id: 'time', cat: 'focus', icon: '◷', title: 'Clock, Stopwatch & Pomodoro Focus',
            sub: 'Slide vertically through all 4 right-side screens',
            html: `
                <div class="qg-flow">
                    <span class="qg-flow-box">Clock</span><span>↓</span>
                    <span class="qg-flow-box">Stopwatch</span><span>↓</span>
                    <span class="qg-flow-box">Pomodoro</span><span>↓</span>
                    <span class="qg-flow-box">Lap History</span>
                </div>
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Clock Card</div><div class="qg-val">Tap top-left badge to switch clock faces. Bottom-left icon hides the dark card background.</div></div>
                    <div class="qg-tile"><div class="qg-key">Stopwatch</div><div class="qg-val">Keeps counting accurately even if you switch apps. Runs over 1s auto-save to History on Reset.</div></div>
                    <div class="qg-tile"><div class="qg-key">Pomodoro Sets</div><div class="qg-val">Pick <strong>25/5</strong>, <strong>50/10</strong>, <strong>90/20</strong>, or <strong>15/3</strong>. Plays a chime &amp; flips Focus ↔ Break automatically.</div></div>
                    <div class="qg-tile"><div class="qg-key">Ambient Mixer</div><div class="qg-val">Slide Cozy Rain, Brown Noise, Vinyl Crackle, or Ocean Waves right underneath Spotify (works offline).</div></div>
                </div>`
        },
        {
            id: 'companion', cat: 'extras', icon: '🐉', title: 'Your Desk Companion & Special Layouts',
            sub: 'How the pet, 2×2 Quad, PiP & auto-hiding dock behave',
            html: `
                <div class="qg-grid">
                    <div class="qg-tile"><div class="qg-key">Dragon &amp; Pets</div><div class="qg-val">Wakes &amp; dances (Dragon flares purple wings) while music plays. Curls up sleeping late at night. Tap it to say hi!</div></div>
                    <div class="qg-tile"><div class="qg-key">2×2 Quad (#6)</div><div class="qg-val">Shows 4 tiles live at once. <strong>Double-tap</strong> any tile to expand full-screen; double-tap again to shrink back.</div></div>
                    <div class="qg-tile"><div class="qg-key">PiP Mode (#11)</div><div class="qg-val">One screen fills 100%, the other floats in the corner. Tap <strong>Swap PiP</strong> in the top bar to switch them.</div></div>
                    <div class="qg-tile"><div class="qg-key">Auto-Hide Dock</div><div class="qg-val">Disappears completely after 4s so the screen takes its space. Touch the bottom edge to slide it back up.</div></div>
                </div>`
        },
        {
            id: 'night', cat: 'extras', icon: '🌙', title: 'Night Routine, Alerts & Web Remote',
            sub: 'From bedtime fade-out to morning sunrise & laptop control',
            html: `
                <div class="qg-step"><div class="qg-num">1</div><div class="qg-val"><strong>Bedtime:</strong> Start a Sleep Fade-Out Timer (15–60m) inside the Island — during the final 60s, volume gently fades out, music pauses, and the OLED dims while Pixel-Orbit shifts 2–3px/min to prevent burn-in.</div></div>
                <div class="qg-step"><div class="qg-num">2</div><div class="qg-val"><strong>Morning:</strong> Sunrise Alarm warms the screen like dawn 15m before wake time, plays a chime, and wakes your music &amp; weather briefing.</div></div>
                <div class="qg-step"><div class="qg-num">3</div><div class="qg-val"><strong>Edge Alerts:</strong> Incoming apps flash colored screen rims (WhatsApp green, Instagram rose, Calls blue). Tap <code>✕</code> on the alert pill to dismiss it right from StandBy.</div></div>
                <div class="qg-step"><div class="qg-num">4</div><div class="qg-val"><strong>Laptop Web Remote:</strong> Open the phone's <code>http://IP:8080</code> link on any laptop/phone on the same Wi-Fi to control music, switch layouts, start Pomodoro, or beam live Sticky Notes &amp; Study Flashcards onto your screen.</div></div>`
        }
    ];

    SB.renderQuickGuide = function (container) {
        injectStyles();
        const cats = [['all', 'All'], ['basics', 'Start & Controls'], ['music', 'Music & Spotify'], ['island', 'Island'], ['focus', 'Time & Focus'], ['extras', 'Pets & Night']];
        const visible = activeCat === 'all' ? CARDS : CARDS.filter(c => c.cat === activeCat);

        container.innerHTML = `
            <div class="qg-wrap">
                <div class="qg-hero">
                    <div>
                        <strong style="font-size:15px;">How to Use StandBy</strong>
                        <div class="qg-sub">Simple visual handbook of every gesture, screen &amp; daily feature.</div>
                    </div>
                    <span class="qg-tag" style="color:var(--accent-primary);border-color:rgba(199,167,255,0.4);">App Guide</span>
                </div>
                <div class="qg-chips">${cats.map(([id, lbl]) => `<button class="qg-chip ${activeCat === id ? 'active' : ''}" data-qg-cat="${id}">${lbl}</button>`).join('')}</div>
                ${visible.map(c => `
                    <div class="qg-card ${openCardId === c.id ? 'open' : ''}" data-qg-card="${c.id}">
                        <div class="qg-head">
                            <div class="qg-icon">${c.icon}</div>
                            <div style="min-width:0;"><div class="qg-title">${c.title}</div><div class="qg-sub">${c.sub}</div></div>
                            <span class="qg-chev">▸</span>
                        </div>
                        <div class="qg-body">${c.html}</div>
                    </div>`).join('')}
            </div>`;

        container.querySelectorAll('[data-qg-cat]').forEach(ch => ch.onclick = () => {
            activeCat = ch.dataset.qgCat;
            openCardId = (activeCat === 'all' ? CARDS[0] : (CARDS.find(x => x.cat === activeCat) || CARDS[0])).id;
            SB.haptic('LIGHT'); SB.renderQuickGuide(container);
        });
        container.querySelectorAll('.qg-head').forEach(hd => hd.onclick = () => {
            const id = hd.parentElement.dataset.qgCard;
            openCardId = openCardId === id ? '' : id;
            SB.haptic('LIGHT'); SB.renderQuickGuide(container);
        });
    };
})(window.SB = window.SB || {});
