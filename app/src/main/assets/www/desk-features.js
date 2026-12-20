(function (SB) {
    'use strict';

    SB.COMPANIONS = [
        { id: 'none', name: 'Off' },
        { id: 'dragon', name: 'Dragon' },
        { id: 'cat', name: 'Cyber Cat' },
        { id: 'bot', name: 'Mini Cube Bot' },
        { id: 'astro', name: 'Astronaut' },
        { id: 'fox', name: 'Origami Fox' },
        { id: 'slime', name: 'Pixel Slime' },
        { id: 'ember', name: 'Spirit Ember' },
        { id: 'planet', name: 'Ringed Planet' }
    ];

    SB.LIVING_EFFECTS = [
        { id: 'OFF', name: 'Off (Pure Background)' },
        { id: 'RAINY_GLASS', name: 'Rainy Cyber Glass' },
        { id: 'STARFIELD_WARP', name: '3D Starfield Warp' },
        { id: 'BREATHING_ORB', name: '4-7-8 Breathing Orb' },
        { id: 'AUTO_WEATHER', name: 'Sync With Live Weather' }
    ];

    SB.POMO_PRESETS = [
        { id: '25_5', label: '25 / 5', focusMin: 25, breakMin: 5 },
        { id: '50_10', label: '50 / 10', focusMin: 50, breakMin: 10 },
        { id: '90_20', label: '90 / 20', focusMin: 90, breakMin: 20 },
        { id: '15_3', label: '15 / 3', focusMin: 15, breakMin: 3 }
    ];

    SB.WeatherData = { tempC: null, code: 0, desc: 'Clear', aqi: null, sunrise: '', sunset: '' };
    SB.BatteryInfo = { percentage: 100, isCharging: false, tempC: 30, currentMa: 0, watts: 0 };
    SB.BatteryHistory = [];

    let pomo = { presetIdx: 0, phase: 'FOCUS', running: false, remainingSec: 25 * 60 };
    let sleepTimer = { active: false, remainingSec: 0, totalSec: 0, origVol: 60 };
    let audioCtx = null, ambNodes = {}, ambMasterGain = null;
    let islandVisible = false, islandExpanded = false, islandHideTimer = null;
    let companionExcitedUntil = 0, lastChargeChimePct = -1, lastAlarmTriggeredDate = '', flipWasBlackout = false;
    let cardFlip = false, cardIdx = 0;

    // 1. DESK COMPANION CHARACTERS (Includes Black + Purple Glowing Dragon)
    function companionSVG(id, playing, sleeping) {
        const zzz = sleeping ? `<text x="50" y="14" fill="#A8D8FF" font-size="9" font-family="monospace">Zzz</text>` : '';
        if (id === 'dragon') {
            const eyeGlow = sleeping ? `<line x1="23" y1="30" x2="29" y2="30" stroke="#C7A7FF" stroke-width="2"/><line x1="35" y1="30" x2="41" y2="30" stroke="#C7A7FF" stroke-width="2"/>` : `<circle cx="26" cy="29" r="2.6" fill="#D8B4FE"/><circle cx="38" cy="29" r="2.6" fill="#D8B4FE"/>`;
            const wings = playing ? `<path d="M16 34 L3 18 L14 44 Z" fill="#181226" stroke="#A855F7" stroke-width="1.6"/><path d="M48 34 L61 18 L50 44 Z" fill="#181226" stroke="#A855F7" stroke-width="1.6"/>` : `<path d="M18 36 L8 28 L16 44 Z" fill="#141020" stroke="#9333EA" stroke-width="1.4"/><path d="M46 36 L56 28 L48 44 Z" fill="#141020" stroke="#9333EA" stroke-width="1.4"/>`;
            return `<svg viewBox="0 0 64 64" width="62" height="62" style="filter:drop-shadow(0 0 10px rgba(168,85,247,0.75));">${wings}<path d="M22 20 L16 8 L27 16 Z" fill="#14101E" stroke="#C084FC" stroke-width="1.4"/><path d="M42 20 L48 8 L37 16 Z" fill="#14101E" stroke="#C084FC" stroke-width="1.4"/><ellipse cx="32" cy="40" rx="14" ry="13" fill="#0B0912" stroke="#9333EA" stroke-width="1.6"/><circle cx="32" cy="28" r="12" fill="#09070F" stroke="#A855F7" stroke-width="1.6"/>${eyeGlow}<path d="M28 34 L30 36 L34 36 L36 34" fill="none" stroke="#C084FC" stroke-width="1.3"/><path d="M44 45 Q58 48 56 36" fill="none" stroke="#A855F7" stroke-width="2.2" stroke-linecap="round"/>${zzz}</svg>`;
        }
        if (id === 'cat') {
            const hp = playing ? `<path d="M16 28 A16 16 0 0 1 48 28" fill="none" stroke="var(--accent-primary)" stroke-width="2.8"/><rect x="12" y="25" width="5" height="9" rx="2" fill="var(--accent-primary)"/><rect x="47" y="25" width="5" height="9" rx="2" fill="var(--accent-primary)"/>` : '';
            return `<svg viewBox="0 0 64 64" width="58" height="58"><polygon points="18,24 22,10 30,20" fill="#181924" stroke="var(--accent-primary)" stroke-width="1.5"/><polygon points="46,24 42,10 34,20" fill="#181924" stroke="var(--accent-primary)" stroke-width="1.5"/><circle cx="32" cy="34" r="15" fill="#14151E" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>${sleeping ? '<line x1="24" y1="33" x2="29" y2="33" stroke="#FFF" stroke-width="1.6"/><line x1="35" y1="33" x2="40" y2="33" stroke="#FFF" stroke-width="1.6"/>' : '<circle cx="26" cy="33" r="2.2" fill="var(--accent-ice)"/><circle cx="38" cy="33" r="2.2" fill="var(--accent-ice)"/>'}${hp}${zzz}</svg>`;
        }
        if (id === 'bot') {
            const face = playing ? `<text x="20" y="37" fill="#75E6F7" font-size="11" font-weight="700">♫ ♫</text>` : (sleeping ? `<text x="22" y="37" fill="#9EA3B2" font-size="11">- _ -</text>` : `<circle cx="25" cy="33" r="2.3" fill="#A8E6CF"/><circle cx="39" cy="33" r="2.3" fill="#A8E6CF"/>`);
            return `<svg viewBox="0 0 64 64" width="58" height="58"><line x1="32" y1="10" x2="32" y2="18" stroke="var(--accent-primary)" stroke-width="2"/><circle cx="32" cy="8" r="3" fill="var(--accent-primary)"/><rect x="14" y="18" width="36" height="30" rx="9" fill="#141620" stroke="rgba(255,255,255,0.3)" stroke-width="1.6"/><rect x="19" y="23" width="26" height="18" rx="5" fill="#090A10"/>${face}${zzz}</svg>`;
        }
        if (id === 'astro') {
            return `<svg viewBox="0 0 64 64" width="58" height="58"><rect x="20" y="38" width="24" height="16" rx="7" fill="#E2E4EC"/><circle cx="32" cy="26" r="14" fill="#F4F5FA"/><rect x="22" y="19" width="20" height="12" rx="6" fill="#121420" stroke="var(--art-glow)" stroke-width="2"/>${playing ? '<circle cx="49" cy="42" r="6" fill="#111" stroke="var(--accent-primary)" stroke-width="2"/>' : ''}${zzz}</svg>`;
        }
        if (id === 'fox') {
            return `<svg viewBox="0 0 64 64" width="58" height="58"><polygon points="16,26 20,10 30,22" fill="none" stroke="#FF8A50" stroke-width="1.8"/><polygon points="48,26 44,10 34,22" fill="none" stroke="#FF8A50" stroke-width="1.8"/><polygon points="16,26 48,26 32,48" fill="rgba(255,138,80,0.14)" stroke="#FF8A50" stroke-width="1.8"/><circle cx="27" cy="31" r="1.8" fill="#FFF"/><circle cx="37" cy="31" r="1.8" fill="#FFF"/>${zzz}</svg>`;
        }
        if (id === 'slime') {
            return `<svg viewBox="0 0 64 64" width="58" height="58"><path d="M14 46 Q14 20 32 20 Q50 20 50 46 Q32 52 14 46 Z" fill="rgba(168,230,207,0.3)" stroke="#A8E6CF" stroke-width="2"/><circle cx="26" cy="34" r="2.2" fill="#FFF"/><circle cx="38" cy="34" r="2.2" fill="#FFF"/>${zzz}</svg>`;
        }
        if (id === 'ember') {
            return `<svg viewBox="0 0 64 64" width="58" height="58" style="filter:drop-shadow(0 0 10px rgba(255,140,60,0.65));"><path d="M32 10 Q46 26 44 42 Q32 54 20 42 Q18 26 32 10 Z" fill="#FF7B3A" stroke="#FFD166" stroke-width="1.5"/><circle cx="28" cy="36" r="2" fill="#1A0B04"/><circle cx="36" cy="36" r="2" fill="#1A0B04"/>${zzz}</svg>`;
        }
        if (id === 'planet') {
            return `<svg viewBox="0 0 64 64" width="58" height="58"><circle cx="32" cy="32" r="13" fill="var(--accent-primary)" opacity="0.85"/><ellipse cx="32" cy="32" rx="26" ry="7" fill="none" stroke="var(--accent-ice)" stroke-width="2" transform="rotate(-18 32 32)"/></svg>`;
        }
        return '';
    }

    SB.renderCompanion = function () {
        const mount = document.getElementById('desk-companion-mount');
        if (!mount) return;
        const cid = (SB.State.companion && SB.State.companion.id) || 'dragon';
        if (cid === 'none') { mount.classList.add('hidden'); return; }
        mount.classList.remove('hidden');
        const hr = new Date().getHours();
        const sleeping = (!SB.Playback.isPlaying && (hr >= 23 || hr < 6)) || SB.State.display.aodMode;
        const excited = Date.now() < companionExcitedUntil;
        mount.classList.toggle('sleeping', sleeping && !excited);
        mount.innerHTML = companionSVG(cid, SB.Playback.isPlaying || excited, sleeping && !excited);
        mount.onclick = (e) => {
            e.stopPropagation();
            companionExcitedUntil = Date.now() + 2600;
            SB.haptic('LIGHT');
            SB.renderCompanion();
            const cName = (SB.COMPANIONS.find(c => c.id === cid) || {}).name || 'Companion';
            SB.showToast(`${cName} says hi!`);
        };
    };

    // 2. PROCEDURAL OFFLINE AMBIENT SOUNDSCAPE MIXER
    function ensureAudioCtx() {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        if (!ambMasterGain) { ambMasterGain = audioCtx.createGain(); ambMasterGain.gain.value = 1.0; ambMasterGain.connect(audioCtx.destination); }
    }
    function setSoundLayer(key, vol0to100) {
        if (!SB.State.ambientSounds) SB.State.ambientSounds = { rain: 0, brown: 0, crackle: 0, ocean: 0 };
        SB.State.ambientSounds[key] = vol0to100;
        if (vol0to100 <= 0) {
            if (ambNodes[key]) { try { ambNodes[key].src.stop(); } catch (e) {} delete ambNodes[key]; }
            return;
        }
        ensureAudioCtx();
        if (!ambNodes[key]) {
            const len = audioCtx.sampleRate * 3;
            const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
            const data = buf.getChannelData(0);
            let lastOut = 0;
            for (let i = 0; i < len; i++) {
                const white = Math.random() * 2 - 1;
                if (key === 'brown') { lastOut = (lastOut + 0.02 * white) / 1.02; data[i] = lastOut * 3.2; }
                else if (key === 'crackle') { data[i] = Math.random() > 0.996 ? (Math.random() * 2 - 1) * 0.9 : white * 0.02; }
                else { data[i] = white * 0.35; }
            }
            const src = audioCtx.createBufferSource(); src.buffer = buf; src.loop = true;
            const filter = audioCtx.createBiquadFilter();
            filter.type = key === 'rain' ? 'bandpass' : 'lowpass';
            filter.frequency.value = key === 'rain' ? 1100 : (key === 'ocean' ? 420 : (key === 'crackle' ? 2800 : 280));
            const gain = audioCtx.createGain();
            src.connect(filter); filter.connect(gain); gain.connect(ambMasterGain);
            src.start();
            ambNodes[key] = { src, gain };
        }
        ambNodes[key].gain.gain.value = (vol0to100 / 100) * 0.45;
    }

    // 3. POMODORO STUDIO (Right Slide 3)
    function formatPomo(sec) {
        const m = Math.floor(sec / 60), s = sec % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    SB.togglePomodoro = function () { pomo.running = !pomo.running; SB.renderPomodoroStage(); SB.renderDynamicIsland(); };
    SB.renderPomodoroStage = function () {
        const stage = document.getElementById('pomodoro-stage');
        if (!stage) return;
        const preset = SB.POMO_PRESETS[pomo.presetIdx] || SB.POMO_PRESETS[0];
        const amb = SB.State.ambientSounds || { rain: 0, brown: 0, crackle: 0, ocean: 0 };
        stage.innerHTML = `
            <div style="width:100%;display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:11px;letter-spacing:0.18em;color:var(--accent-primary);">POMODORO // ${pomo.phase}</span>
                <span style="font-size:11px;color:var(--color-secondary);">Preset: ${preset.label}m</span>
            </div>
            <div class="pomo-preset-row">
                ${SB.POMO_PRESETS.map((p, i) => `<button class="sp-chip ${pomo.presetIdx === i ? 'active' : ''}" data-pp="${i}">${p.label}</button>`).join('')}
            </div>
            <div style="text-align:center;">
                <div id="pomo-digits" class="clock-digits" style="font-size:clamp(46px,9vw,78px);">${formatPomo(pomo.remainingSec)}</div>
                <div style="display:flex;gap:10px;justify-content:center;margin-top:10px;">
                    <button class="lux-btn lux-btn-accent" id="pomo-pp">${pomo.running ? 'Pause' : 'Start'}</button>
                    <button class="lux-btn" id="pomo-rst">Reset</button>
                    <button class="lux-btn" id="pomo-swp">${pomo.phase === 'FOCUS' ? 'Break →' : 'Focus →'}</button>
                </div>
            </div>
            <div class="control-group" style="width:100%;margin-bottom:0;">
                <div style="font-size:11px;letter-spacing:0.14em;color:var(--accent-ice);margin-bottom:8px;">AMBIENT SOUND MIXER (WORKS WITH SPOTIFY)</div>
                ${[['rain', 'Cozy Rain'], ['brown', 'Brown Noise'], ['crackle', 'Vinyl Crackle'], ['ocean', 'Ocean Waves']].map(([k, lbl]) => `
                <div class="control-row" style="margin-bottom:7px;"><span>${lbl}</span><input type="range" min="0" max="100" value="${amb[k] || 0}" data-amb="${k}" style="width:130px;"/></div>`).join('')}
            </div>`;

        stage.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => {
            pomo.presetIdx = parseInt(b.dataset.pp, 10);
            pomo.running = false; pomo.phase = 'FOCUS';
            pomo.remainingSec = SB.POMO_PRESETS[pomo.presetIdx].focusMin * 60;
            SB.haptic(); SB.renderPomodoroStage();
        });
        document.getElementById('pomo-pp').onclick = () => { SB.haptic(); SB.togglePomodoro(); };
        document.getElementById('pomo-rst').onclick = () => {
            pomo.running = false;
            const pr = SB.POMO_PRESETS[pomo.presetIdx];
            pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60;
            SB.haptic(); SB.renderPomodoroStage();
        };
        document.getElementById('pomo-swp').onclick = () => {
            pomo.running = false;
            pomo.phase = pomo.phase === 'FOCUS' ? 'BREAK' : 'FOCUS';
            const pr = SB.POMO_PRESETS[pomo.presetIdx];
            pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60;
            SB.haptic(); SB.renderPomodoroStage();
        };
        stage.querySelectorAll('[data-amb]').forEach(sl => sl.oninput = (e) => {
            setSoundLayer(sl.dataset.amb, parseInt(e.target.value, 10));
            SB.saveState();
        });
    };

    // 4. MATTE TABLET iOS DYNAMIC ISLAND (Tucked away until touched near camera or event!)
    SB.wakeDynamicIsland = function (autoHideMs = 6000) {
        const el = document.getElementById('dynamic-island');
        if (!el) return;
        islandVisible = true;
        SB.renderDynamicIsland();
        clearTimeout(islandHideTimer);
        if (!islandExpanded && autoHideMs > 0) {
            islandHideTimer = setTimeout(() => {
                if (!islandExpanded) SB.hideDynamicIsland();
            }, autoHideMs);
        }
    };
    SB.hideDynamicIsland = function () {
        islandVisible = false; islandExpanded = false;
        const el = document.getElementById('dynamic-island');
        if (el) { el.classList.add('island-hidden'); el.classList.remove('island-expanded'); }
    };

    function batterySparklineSVG() {
        const pts = SB.BatteryHistory.slice(-14);
        if (pts.length < 2) return '';
        const max = Math.max(5, ...pts);
        const poly = pts.map((v, i) => `${(i / (pts.length - 1) * 58).toFixed(1)},${(16 - (v / max) * 14).toFixed(1)}`).join(' ');
        return `<svg viewBox="0 0 60 18" width="54" height="14" style="stroke:#4ADE80;fill:none;stroke-width:1.6;"><polyline points="${poly}"/></svg>`;
    }

    function getNextTimetableText() {
        const items = (SB.State.desk && SB.State.desk.timetable) || [];
        if (!items.length) return '';
        const now = new Date(), curMin = now.getHours() * 60 + now.getMinutes();
        const sorted = items.map(x => {
            const [hh, mm] = (x.time || '00:00').split(':').map(n => parseInt(n, 10) || 0);
            return { ...x, mins: hh * 60 + mm };
        }).sort((a, b) => a.mins - b.mins);
        const next = sorted.find(x => x.mins >= curMin) || sorted[0];
        const diff = next.mins >= curMin ? (next.mins - curMin) : (1440 - curMin + next.mins);
        const h = Math.floor(diff / 60), m = diff % 60;
        return `${next.title} · in ${h > 0 ? h + 'h ' : ''}${m}m`;
    }

    SB.renderDynamicIsland = function () {
        const el = document.getElementById('dynamic-island');
        if (!el) return;
        el.classList.toggle('island-hidden', !islandVisible);
        el.classList.toggle('island-expanded', islandExpanded);
        if (!islandVisible) return;

        const p = SB.Playback, b = SB.BatteryInfo, w = SB.WeatherData;
        const pct = p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0;
        const rightTag = pomo.running ? `⏱ ${formatPomo(pomo.remainingSec)}` : (sleepTimer.active ? `🌙 ${Math.ceil(sleepTimer.remainingSec / 60)}m` : (w.tempC !== null ? `${Math.round(w.tempC)}°C` : `${b.percentage}%`));

        if (!islandExpanded) {
            el.innerHTML = `
                <div class="di-compact-row">
                    <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                        <img src="${p.artworkUrl || 'standby_logo.png'}" style="width:28px;height:28px;border-radius:8px;object-fit:cover;"/>
                        <span style="font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px;">${SB.escapeHtml(p.title)}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
                        <span style="font-size:11px;color:#A8D8FF;">${rightTag}</span>
                        <div class="eq-bars ${p.isPlaying ? 'playing' : ''}" style="height:12px;"><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>
                    </div>
                </div>`;
            el.onclick = (e) => { e.stopPropagation(); islandExpanded = true; clearTimeout(islandHideTimer); SB.haptic(); SB.renderDynamicIsland(); };
            return;
        }

        const sticky = (SB.State.desk && SB.State.desk.stickyNote) || '';
        const cards = (SB.State.desk && SB.State.desk.flashcards) || [];
        const activeCard = cards.length ? cards[cardIdx % cards.length] : null;
        const nextEvt = getNextTimetableText();
        const rainOn = (SB.State.ambientSounds && SB.State.ambientSounds.rain > 0);

        el.innerHTML = `
            <div style="display:flex;align-items:center;gap:12px;">
                <img src="${p.artworkUrl || 'standby_logo.png'}" style="width:52px;height:52px;border-radius:12px;object-fit:cover;"/>
                <div style="flex:1;min-width:0;">
                    <div style="font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(p.title)}</div>
                    <div style="font-size:11.5px;color:#9EA3B2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(p.artist)}</div>
                </div>
                <button class="lux-icon-btn" id="di-close" style="width:28px;height:28px;">✕</button>
            </div>
            <div class="progress-rail" style="height:4px;margin:10px 0 6px;"><div class="progress-fill" style="width:${pct.toFixed(1)}%;"></div></div>
            <div style="display:flex;justify-content:center;gap:14px;margin:6px 0;">
                <button class="lux-icon-btn" id="di-prev">${SB.SVG.prev}</button>
                <button class="lux-icon-btn active-state" id="di-pp" style="width:42px;height:42px;">${p.isPlaying ? SB.SVG.pause : SB.SVG.play}</button>
                <button class="lux-icon-btn" id="di-next">${SB.SVG.next}</button>
                <button class="lux-icon-btn ${p.liked ? 'active-state' : ''}" id="di-like">${p.liked ? SB.SVG.heartFill : SB.SVG.heart}</button>
            </div>
            <div class="di-chip-row">
                ${w.tempC !== null ? `<span class="di-chip">☁ ${Math.round(w.tempC)}°C ${SB.escapeHtml(w.desc)}${w.aqi ? ' · AQI ' + w.aqi : ''}</span>` : ''}
                <span class="di-chip">${b.isCharging ? '⚡' : '🔋'} ${b.percentage}% · ${b.tempC}°C${b.watts > 0 ? ' · ' + b.watts + 'W' : ''} ${batterySparklineSVG()}</span>
                ${nextEvt ? `<span class="di-chip">📅 ${SB.escapeHtml(nextEvt)}</span>` : ''}
            </div>
            <div class="di-chip-row">
                <button class="di-chip btn ${pomo.running ? 'active' : ''}" id="di-pomo">⏱ ${formatPomo(pomo.remainingSec)} ${pomo.running ? 'Pause' : 'Focus'}</button>
                <button class="di-chip btn ${sleepTimer.active ? 'active' : ''}" id="di-sleep">🌙 ${sleepTimer.active ? Math.ceil(sleepTimer.remainingSec / 60) + 'm' : 'Sleep Timer'}</button>
                <button class="di-chip btn ${rainOn ? 'active' : ''}" id="di-rain">🌧 Rain ${rainOn ? 'On' : 'Off'}</button>
            </div>
            ${sticky ? `<div style="margin-top:9px;padding:7px 11px;border-radius:12px;background:#171820;font-size:11.5px;color:#E8D3A6;">📌 ${SB.escapeHtml(sticky)}</div>` : ''}
            ${activeCard ? `<div id="di-card" style="margin-top:8px;padding:7px 11px;border-radius:12px;background:#141722;font-size:11.5px;color:#A8D8FF;cursor:pointer;">🎓 ${cardFlip ? 'A: ' + SB.escapeHtml(activeCard.a) : 'Q: ' + SB.escapeHtml(activeCard.q)} <span style="opacity:0.5;">(tap to flip)</span></div>` : ''}`;

        el.onclick = (e) => e.stopPropagation();
        document.getElementById('di-close').onclick = () => SB.hideDynamicIsland();
        document.getElementById('di-prev').onclick = () => SB.handleMusicCommand('prev');
        document.getElementById('di-pp').onclick = () => { SB.handleMusicCommand('playpause'); setTimeout(SB.renderDynamicIsland, 120); };
        document.getElementById('di-next').onclick = () => SB.handleMusicCommand('next');
        document.getElementById('di-like').onclick = () => { SB.handleMusicCommand('like'); setTimeout(SB.renderDynamicIsland, 120); };
        document.getElementById('di-pomo').onclick = () => SB.togglePomodoro();
        document.getElementById('di-sleep').onclick = () => {
            const nextMin = !sleepTimer.active ? 15 : (sleepTimer.totalSec === 900 ? 30 : (sleepTimer.totalSec === 1800 ? 45 : 0));
            SB.setSleepTimer(nextMin);
            SB.renderDynamicIsland();
        };
        document.getElementById('di-rain').onclick = () => { setSoundLayer('rain', rainOn ? 0 : 45); SB.saveState(); SB.renderPomodoroStage(); SB.renderDynamicIsland(); };
        const fc = document.getElementById('di-card');
        if (fc) fc.onclick = () => { cardFlip = !cardFlip; SB.renderDynamicIsland(); };
    };

    // 5. LIVE WEATHER & AQI (Open-Meteo, Zero API Key)
    SB.refreshWeather = async function () {
        if (!navigator.onLine) return;
        const wCfg = (SB.State.weather) || { city: 'Mumbai', lat: 19.076, lon: 72.8777 };
        try {
            if (wCfg.city && (!wCfg.lastCity || wCfg.lastCity !== wCfg.city)) {
                const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(wCfg.city)}&count=1`).then(r => r.json());
                if (geo && geo.results && geo.results[0]) {
                    wCfg.lat = geo.results[0].latitude; wCfg.lon = geo.results[0].longitude; wCfg.lastCity = wCfg.city;
                    SB.saveState();
                }
            }
            const [wRes, aRes] = await Promise.all([
                fetch(`https://api.open-meteo.com/v1/forecast?latitude=${wCfg.lat}&longitude=${wCfg.lon}&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto`).then(r => r.json()),
                fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${wCfg.lat}&longitude=${wCfg.lon}&current=us_aqi`).then(r => r.json()).catch(() => null)
            ]);
            if (wRes && wRes.current) {
                const wc = wRes.current.weather_code;
                SB.WeatherData.tempC = wRes.current.temperature_2m;
                SB.WeatherData.code = wc;
                SB.WeatherData.desc = wc >= 80 ? 'Storm' : (wc >= 51 ? 'Rain' : (wc >= 45 ? 'Fog' : (wc >= 1 ? 'Cloudy' : 'Clear')));
                if (wRes.daily) { SB.WeatherData.sunrise = (wRes.daily.sunrise && wRes.daily.sunrise[0]) || ''; SB.WeatherData.sunset = (wRes.daily.sunset && wRes.daily.sunset[0]) || ''; }
            }
            if (aRes && aRes.current) SB.WeatherData.aqi = aRes.current.us_aqi;
        } catch (e) {}
    };

    // 6. LIVING CANVAS EFFECTS (Rainy Glass, Starfield Warp, Breathing Orb — toggleable in Settings!)
    const drops = Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), sp: 0.008 + Math.random() * 0.015, len: 10 + Math.random() * 18 }));
    const stars = Array.from({ length: 85 }, () => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.random() }));
    let orbPhase = 0;

    SB.drawLivingCanvasEffects = function (ctx, w, h) {
        let mode = (SB.State.display && SB.State.display.livingEffect) || 'OFF';
        if (mode === 'OFF' || SB.State.display.aodMode || SB.State.display.reducedMotion) return;
        if (mode === 'AUTO_WEATHER') {
            mode = (SB.WeatherData.code >= 51) ? 'RAINY_GLASS' : 'STARFIELD_WARP';
        }
        if (mode === 'RAINY_GLASS') {
            ctx.save(); ctx.strokeStyle = 'rgba(180,220,255,0.28)'; ctx.lineWidth = 1.2;
            drops.forEach(d => {
                d.y += d.sp; if (d.y > 1) { d.y = -0.05; d.x = Math.random(); }
                ctx.beginPath(); ctx.moveTo(d.x * w, d.y * h); ctx.lineTo(d.x * w - 2, d.y * h + d.len); ctx.stroke();
            });
            ctx.restore();
        } else if (mode === 'STARFIELD_WARP') {
            ctx.save(); const spd = SB.Playback.isPlaying ? 0.016 : 0.004;
            stars.forEach(s => {
                s.z -= spd; if (s.z <= 0.02) { s.z = 1; s.x = (Math.random() - 0.5) * 2; s.y = (Math.random() - 0.5) * 2; }
                const px = (s.x / s.z) * (w * 0.45) + w * 0.5, py = (s.y / s.z) * (h * 0.45) + h * 0.5;
                if (px >= 0 && px <= w && py >= 0 && py <= h) {
                    const r = (1 - s.z) * 2.2;
                    ctx.fillStyle = `rgba(220,232,255,${(1 - s.z).toFixed(2)})`;
                    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
                }
            });
            ctx.restore();
        } else if (mode === 'BREATHING_ORB') {
            orbPhase += 0.018;
            const radius = (Math.min(w, h) * 0.22) * (0.75 + 0.35 * Math.sin(orbPhase));
            const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, radius);
            g.addColorStop(0, 'rgba(168,216,255,0.22)'); g.addColorStop(1, 'transparent');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, radius, 0, Math.PI * 2); ctx.fill();
        }
    };

    // 7. SLEEP TIMER, SUNRISE ALARM, SENSORS, MULTI-FINGER, EDGE LIGHTING & PIXEL ORBIT
    SB.setSleepTimer = function (mins) {
        if (!mins || mins <= 0) { sleepTimer.active = false; sleepTimer.remainingSec = 0; return; }
        sleepTimer.active = true;
        sleepTimer.totalSec = mins * 60;
        sleepTimer.remainingSec = mins * 60;
        sleepTimer.origVol = (window.AndroidBridge && window.AndroidBridge.getMediaVolumePercent) ? window.AndroidBridge.getMediaVolumePercent() : 60;
        SB.showToast(`Sleep timer: ${mins}m`);
    };

    SB.flashEdgeNotification = function (pkg) {
        const rim = document.getElementById('charging-rim');
        if (!rim) return;
        const p = String(pkg || '').toLowerCase();
        let col = 'rgba(199,167,255,0.68)';
        if (p.includes('whatsapp')) col = 'rgba(37,211,102,0.75)';
        else if (p.includes('instagram')) col = 'rgba(225,48,108,0.75)';
        else if (p.includes('gmail') || p.includes('mail')) col = 'rgba(96,165,250,0.75)';
        else if (p.includes('dialer') || p.includes('telecom')) col = 'rgba(56,189,248,0.85)';
        document.documentElement.style.setProperty('--edge-color', col);
        rim.classList.remove('edge-alert');
        void rim.offsetWidth;
        rim.classList.add('edge-alert');
    };

    SB.syncSensorsNative = function () {
        const s = (SB.State.sensors) || {};
        if (window.AndroidBridge && window.AndroidBridge.configureSensors) {
            window.AndroidBridge.configureSensors(!!s.airWave, !!s.deskTap, !!s.autoNight, !!s.flipFaceDown);
        }
    };

    window.onNativeSensorEvent = function (type) {
        if (type === 'AIR_WAVE') {
            companionExcitedUntil = Date.now() + 2500;
            if (SB.State.display.aodMode) {
                SB.State.display.aodMode = false; SB.applyVisualStyles(); SB.showToast('Screen Awakened');
            } else {
                SB.handleMusicCommand('next'); SB.wakeDynamicIsland(4500); SB.showToast('Wave: Next Track');
            }
            SB.renderCompanion();
        } else if (type === 'DESK_TAP') {
            SB.handleMusicCommand('playpause'); SB.wakeDynamicIsland(4000);
        } else if (type === 'LIGHT_DARK') {
            SB.State.display.reducedBrightness = true; SB.applyVisualStyles(); SB.showToast('Auto Night Dim');
        } else if (type === 'LIGHT_BRIGHT') {
            SB.State.display.reducedBrightness = false; SB.State.display.aodMode = false; SB.applyVisualStyles();
        } else if (type === 'FLIP_DOWN') {
            flipWasBlackout = true;
            if (SB.Playback.isPlaying) SB.handleMusicCommand('pause');
            SB.State.display.aodMode = true; SB.applyVisualStyles();
        } else if (type === 'FLIP_UP' && flipWasBlackout) {
            flipWasBlackout = false;
            SB.State.display.aodMode = false; SB.applyVisualStyles();
        }
    };

    window.onWebRemoteCommand = function (action, payload) {
        if (action === 'playpause') SB.handleMusicCommand('playpause');
        else if (action === 'next') SB.handleMusicCommand('next');
        else if (action === 'prev') SB.handleMusicCommand('prev');
        else if (action === 'dim_toggle') { SB.State.display.aodMode = !SB.State.display.aodMode; SB.applyVisualStyles(); }
        else if (action === 'pomo_toggle') { SB.switchNavigation('right', 3); SB.togglePomodoro(); }
        else if (action === 'next_layout') {
            const cur = (SB.State.workspace && SB.State.workspace.layoutId) || 'ORIGINAL';
            const idx = (SB.WORKSPACE_LAYOUTS.findIndex(x => x.id === cur) + 1) % SB.WORKSPACE_LAYOUTS.length;
            SB.setWorkspaceLayout(SB.WORKSPACE_LAYOUTS[idx].id);
        } else if (action === 'sticky') {
            if (!SB.State.desk) SB.State.desk = { timetable: [], flashcards: [], stickyNote: '' };
            SB.State.desk.stickyNote = payload; SB.saveState();
            SB.wakeDynamicIsland(8000); SB.showToast('Sticky Note Updated');
        } else if (action === 'flashcard') {
            const [q, a] = String(payload || '').split('::');
            if (!SB.State.desk) SB.State.desk = { timetable: [], flashcards: [], stickyNote: '' };
            if (q) SB.State.desk.flashcards.push({ q: q.trim(), a: (a || '').trim() });
            SB.saveState(); SB.wakeDynamicIsland(7000); SB.showToast('Flashcard Added');
        }
    };

    SB.tickDeskFeatures = function () {
        // Pomodoro 1s tick
        if (pomo.running) {
            pomo.remainingSec--;
            if (pomo.remainingSec <= 0) {
                pomo.phase = pomo.phase === 'FOCUS' ? 'BREAK' : 'FOCUS';
                const pr = SB.POMO_PRESETS[pomo.presetIdx];
                pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60;
                if (window.AndroidBridge && window.AndroidBridge.playChimeTone) window.AndroidBridge.playChimeTone();
                SB.showToast(`${pomo.phase} Started!`);
                SB.wakeDynamicIsland(7000);
            }
            const pd = document.getElementById('pomo-digits');
            if (pd) pd.textContent = formatPomo(pomo.remainingSec);
        }

        // Sleep Fade-Out 1s tick
        if (sleepTimer.active) {
            sleepTimer.remainingSec--;
            if (sleepTimer.remainingSec <= 60 && sleepTimer.remainingSec > 0) {
                const ratio = sleepTimer.remainingSec / 60;
                if (ambMasterGain) ambMasterGain.gain.value = ratio;
                if (window.AndroidBridge && window.AndroidBridge.setMediaVolumePercent) window.AndroidBridge.setMediaVolumePercent(Math.max(1, Math.round(sleepTimer.origVol * ratio)));
            }
            if (sleepTimer.remainingSec <= 0) {
                sleepTimer.active = false;
                if (SB.Playback.isPlaying) SB.handleMusicCommand('pause');
                Object.keys(ambNodes).forEach(k => setSoundLayer(k, 0));
                SB.State.display.aodMode = true; SB.applyVisualStyles();
                SB.showToast('Sleep Timer Complete');
            }
        }

        // Sunrise Alarm Check
        const al = SB.State.alarm || {};
        const sunOv = document.getElementById('sunrise-overlay');
        if (al.enabled && al.time) {
            const now = new Date();
            const [ah, am] = al.time.split(':').map(n => parseInt(n, 10) || 0);
            const nowMin = now.getHours() * 60 + now.getMinutes();
            const alMin = ah * 60 + am;
            const diff = alMin - nowMin;
            if (sunOv) sunOv.style.opacity = (diff >= 0 && diff <= 15) ? String(((15 - diff) / 15) * 0.85) : '0';
            const todayKey = now.toDateString() + ':' + al.time;
            if (diff === 0 && lastAlarmTriggeredDate !== todayKey) {
                lastAlarmTriggeredDate = todayKey;
                SB.State.display.aodMode = false; SB.applyVisualStyles();
                if (window.AndroidBridge && window.AndroidBridge.playChimeTone) window.AndroidBridge.playChimeTone();
                if (!SB.Playback.isPlaying) SB.handleMusicCommand('playpause');
                SB.wakeDynamicIsland(12000); SB.showToast('Good Morning! Sunrise Alarm');
            }
        } else if (sunOv) sunOv.style.opacity = '0';

        // Refresh expanded dynamic island clock/progress
        if (islandVisible) SB.renderDynamicIsland();
    };

    SB.updateBatteryTelemetry = function () {
        if (window.AndroidBridge && window.AndroidBridge.getDeviceBatteryJson) {
            try {
                SB.BatteryInfo = JSON.parse(window.AndroidBridge.getDeviceBatteryJson());
                SB.BatteryHistory.push(SB.BatteryInfo.watts || (SB.BatteryInfo.isCharging ? 5 : 0));
                if (SB.BatteryHistory.length > 20) SB.BatteryHistory.shift();
                const target = (SB.State.display && SB.State.display.chargeAlarmPct) || 0;
                if (target > 0 && SB.BatteryInfo.isCharging && SB.BatteryInfo.percentage >= target && lastChargeChimePct !== target) {
                    lastChargeChimePct = target;
                    if (window.AndroidBridge.playChimeTone) window.AndroidBridge.playChimeTone();
                    SB.showToast(`Battery reached ${target}% ⚡`);
                    SB.wakeDynamicIsland(7000);
                }
                if (!SB.BatteryInfo.isCharging) lastChargeChimePct = -1;
            } catch (e) {}
        }
    };

    SB.initDeskFeatures = function () {
        const camZone = document.getElementById('camera-wake-zone');
        if (camZone) {
            const wake = (e) => { e.stopPropagation(); SB.haptic('LIGHT'); SB.wakeDynamicIsland(7000); };
            camZone.addEventListener('click', wake);
            camZone.addEventListener('touchstart', wake, { passive: true });
        }
        document.addEventListener('click', () => {
            if (islandExpanded) { islandExpanded = false; SB.wakeDynamicIsland(4000); }
        });

        // Multi-finger gestures: 2-finger tap = Play/Pause, 3-finger tap = Blackout
        const root = document.getElementById('spatial-root');
        if (root) {
            let maxFingers = 0;
            root.addEventListener('touchstart', (e) => { maxFingers = Math.max(maxFingers, e.touches.length); }, { passive: true });
            root.addEventListener('touchend', (e) => {
                if (e.touches.length === 0 && maxFingers >= 2) {
                    if (maxFingers === 2) { SB.haptic(); SB.handleMusicCommand('playpause'); SB.wakeDynamicIsland(3500); }
                    else if (maxFingers >= 3) { SB.haptic('STRONG'); SB.State.display.aodMode = !SB.State.display.aodMode; SB.applyVisualStyles(); }
                    maxFingers = 0;
                } else if (e.touches.length === 0) maxFingers = 0;
            }, { passive: true });
        }

        // OLED Pixel Orbit every 60s
        setInterval(() => {
            if (SB.State.display && SB.State.display.oledOrbit) {
                const ox = Math.floor((Math.random() - 0.5) * 6), oy = Math.floor((Math.random() - 0.5) * 6);
                document.documentElement.style.setProperty('--oled-shift-x', ox + 'px');
                document.documentElement.style.setProperty('--oled-shift-y', oy + 'px');
            }
            if (SB.State.desk && SB.State.desk.flashcards && SB.State.desk.flashcards.length > 1) {
                cardIdx = (cardIdx + 1) % SB.State.desk.flashcards.length; cardFlip = false;
            }
            SB.renderCompanion();
        }, 60000);

        if (SB.State.webRemote && SB.State.webRemote.enabled && window.AndroidBridge && window.AndroidBridge.startWebRemote) {
            window.AndroidBridge.startWebRemote();
        }
        SB.syncSensorsNative();
        SB.renderPomodoroStage();
        SB.renderCompanion();
        SB.refreshWeather();
        SB.updateBatteryTelemetry();
        setInterval(SB.tickDeskFeatures, 1000);
        setInterval(SB.refreshWeather, 900000);
    };
})(window.SB = window.SB || {});
