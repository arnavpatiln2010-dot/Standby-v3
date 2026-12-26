(function (SB) {
    'use strict';

    const I = {
        prev: '<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="6" y2="18"/><polygon points="18,6 9,12 18,18" fill="currentColor" stroke="none"/></svg>',
        next: '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="18" y2="18"/><polygon points="6,6 15,12 6,18" fill="currentColor" stroke="none"/></svg>',
        play: '<svg viewBox="0 0 24 24"><polygon points="7,5 20,12 7,19" fill="currentColor" stroke="none"/></svg>',
        pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.5" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1.5" fill="currentColor" stroke="none"/></svg>',
        x: '<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
        shield: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z"/></svg>',
        cloud: '<svg viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
        bolt: '<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
        clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
        drop: '<svg viewBox="0 0 24 24"><path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.4 0z"/></svg>',
        moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
        note: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="14" y2="13"/></svg>',
        cal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
        layout: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
    };

    SB.LIVING_EFFECTS = [
        { id: 'OFF', name: 'Off' }, { id: 'RAINY_GLASS', name: 'Rainy Glass' },
        { id: 'STARFIELD_WARP', name: '3D Starfield' }, { id: 'BREATHING_ORB', name: 'Breathing Orb' },
        { id: 'AUTO_WEATHER', name: 'Weather Sync' }
    ];
    SB.POMO_PRESETS = [
        { id: '25_5', label: '25 / 5', focusMin: 25, breakMin: 5 },
        { id: '50_10', label: '50 / 10', focusMin: 50, breakMin: 10 },
        { id: '90_20', label: '90 / 20', focusMin: 90, breakMin: 20 },
        { id: '15_3', label: '15 / 3', focusMin: 15, breakMin: 3 }
    ];
    SB.POMODORO_LAYOUTS = [
        { id: 'ORBIT_FOCUS_RING', name: 'Orbit Focus Ring' }, { id: 'FLIP_FOCUS_DESK', name: 'Flip-Card Focus' },
        { id: 'DEEP_WORK_BEAM', name: 'Deep-Work Timeline' }, { id: 'ZEN_BREATHE_FOCUS', name: 'Breathe & Focus Zen' }
    ];
    SB.CORNER_ANIMATIONS = [
        { id: 'RECOIL', name: 'Kinetic Recoil Nudge' }, { id: 'CHEVRON', name: 'Double-Chevron Glide' },
        { id: 'MORPH', name: 'Bracket → Arrow Morph' }, { id: 'DRAW', name: 'Precision Stroke Draw' },
        { id: 'ROTATE', name: 'Cockpit Micro-Rotate' }, { id: 'BREATHE', name: 'Subtle Breathing Drift' }
    ];
    SB.BOOT_ANIMATIONS = [
        { id: 'SHEEN', name: 'Quiet Aluminum Sheen', desc: 'Subtle silver reflection sweep' },
        { id: 'HOROLOGY', name: 'Horology Single-Tick', desc: 'Watch hand glides cleanly to real time' },
        { id: 'RACK_FOCUS', name: 'Cinema Rack-Focus', desc: 'Soft blur pulls into crisp focus' },
        { id: 'APERTURE', name: 'Aperture Iris Reveal', desc: 'Hairline frame opens into app' },
        { id: 'CONTINUITY', name: 'Editorial Continuity', desc: 'Calm centered emblem dissolves smoothly' }
    ];
    SB.GESTURE_ACTIONS = [
        { id: 'none', name: 'Do Nothing (Off)' },
        { id: 'next', name: 'Next Song' },
        { id: 'prev', name: 'Previous Song' },
        { id: 'playpause', name: 'Play / Pause' },
        { id: 'aod', name: 'Toggle Night Dim' },
        { id: 'next_layout', name: 'Next Screen Mode' },
        { id: 'wake_island', name: 'Wake Dynamic Island' },
        { id: 'pomo_toggle', name: 'Start / Pause Focus' }
    ];

    SB.WeatherData = { tempC: null, code: 0, desc: 'Clear', aqi: null };
    SB.BatteryInfo = { percentage: 100, isCharging: false, tempC: 30, currentMa: 0, watts: 0 };
    SB.BatteryHistory = [];
    SB.FocusVault = [];

    let pomo = { presetIdx: 0, phase: 'FOCUS', running: false, remainingSec: 25 * 60, sessionsDone: 0 };
    let sleepTimer = { active: false, remainingSec: 0, totalSec: 0, origVol: 60 };
    let audioCtx = null, ambNodes = {}, ambMasterGain = null, orbitAngle = 0, audioUnlocked = false;
    let islandVisible = false, islandExpanded = false, islandHideTimer = null, islandTab = 'main', islandCarouselPage = 0, radialOpen = false;
    let lastRenderedIslandMode = '', calcExpr = '0', flipWasPlaying = false;
    let wasChargingState = null, chargeMorphActive = false, chargeMorphTimer = null;
    let ignoreNextIslandClickUntil = 0, lastUndoHistory = null, lastModeBtnTap = 0, latestJamResults = [];

    function isMediaOrActivityActive() {
        const p = SB.Playback || {};
        const mediaLive = !!(p.isPlaying || (p.title && p.title !== 'StandBy Spatial Audio'));
        return mediaLive || pomo.running || sleepTimer.active || chargeMorphActive;
    }

    SB.getAstroInfo = function () {
        const w = (SB.State.weather) || { lat: 19.076, lon: 72.8777 };
        const lat = Number(w.lat || 19.076), lon = Number(w.lon || 72.8777);
        const now = new Date(), start = new Date(now.getFullYear(), 0, 0);
        const doy = Math.floor((now - start) / 86400000), rad = Math.PI / 180;
        const gamma = (2 * Math.PI / 365) * (doy - 1 + (now.getHours() - 12) / 24);
        const eqtime = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
        const decl = 0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma) - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma);
        const cosH = Math.max(-0.99, Math.min(0.99, (Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl))) - Math.tan(lat * rad) * Math.tan(decl)));
        const ha = Math.acos(cosH) / rad, tzOffsetMin = -now.getTimezoneOffset();
        const srMin = Math.round(720 - 4 * (lon + ha) - eqtime + tzOffsetMin);
        const ssMin = Math.round(720 - 4 * (lon - ha) - eqtime + tzOffsetMin);
        const fmtMin = (m) => { const mm = ((m % 1440) + 1440) % 1440, h24 = Math.floor(mm / 60), h12 = h24 % 12 || 12; return `${h12}:${String(mm % 60).padStart(2, '0')} ${h24 >= 12 ? 'PM' : 'AM'}`; };
        const curMin = now.getHours() * 60 + now.getMinutes(), isDay = curMin >= srMin && curMin < ssMin;
        const diffMin = isDay ? (ssMin - curMin) : (curMin < srMin ? (srMin - curMin) : (1440 - curMin + srMin));
        const nextEventLabel = `${isDay ? 'Sunset' : 'Sunrise'} in ${Math.floor(diffMin / 60)}h ${diffMin % 60}m`;
        const synodic = 29.53058867, daysSince = (now.getTime() - Date.UTC(2024, 0, 11, 11, 57, 0)) / 86400000;
        const age = ((daysSince % synodic) + synodic) % synodic, phaseRatio = age / synodic;
        const illumPct = Math.round(((1 - Math.cos(phaseRatio * 2 * Math.PI)) / 2) * 100);
        let moonName = 'New Moon';
        if (phaseRatio > 0.03 && phaseRatio < 0.22) moonName = 'Waxing Crescent';
        else if (phaseRatio < 0.28) moonName = 'First Quarter';
        else if (phaseRatio < 0.47) moonName = 'Waxing Gibbous';
        else if (phaseRatio < 0.53) moonName = 'Full Moon';
        else if (phaseRatio < 0.72) moonName = 'Waning Gibbous';
        else if (phaseRatio < 0.78) moonName = 'Last Quarter';
        else if (phaseRatio <= 0.97) moonName = 'Waning Crescent';
        return { sunriseStr: fmtMin(srMin), sunsetStr: fmtMin(ssMin), isDay, nextEventLabel, moonName, illumPct };
    };

    function ensureAudioCtx() {
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
            if (!ambMasterGain) { ambMasterGain = audioCtx.createGain(); ambMasterGain.gain.value = 1.0; ambMasterGain.connect(audioCtx.destination); }
            if (!audioUnlocked && audioCtx.state === 'running') {
                const b = audioCtx.createBuffer(1, 1, 22050), s = audioCtx.createBufferSource();
                s.buffer = b; s.connect(audioCtx.destination); s.start(0);
                audioUnlocked = true;
            }
        } catch (e) {}
    }

    SB.playCalmChime = function (kind) {
        try {
            ensureAudioCtx();
            if (audioCtx && audioCtx.state === 'running') {
                const now = audioCtx.currentTime;
                const notes = kind === 'break_end' ? [783.99, 587.33, 523.25] : [523.25, 659.25, 783.99, 987.77];
                notes.forEach((freq, idx) => {
                    const start = now + idx * 0.24;
                    const osc1 = audioCtx.createOscillator(), osc2 = audioCtx.createOscillator(), gain = audioCtx.createGain(), filter = audioCtx.createBiquadFilter(), subGain = audioCtx.createGain();
                    osc1.type = 'sine'; osc2.type = 'triangle';
                    osc1.frequency.setValueAtTime(freq, start); osc2.frequency.setValueAtTime(freq * 2, start);
                    filter.type = 'lowpass'; filter.frequency.setValueAtTime(1650, start);
                    gain.gain.setValueAtTime(0.0001, start); gain.gain.linearRampToValueAtTime(0.22, start + 0.08); gain.gain.exponentialRampToValueAtTime(0.0008, start + 2.1);
                    subGain.gain.value = 0.16;
                    osc1.connect(filter); osc2.connect(subGain); subGain.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
                    osc1.start(start); osc2.start(start); osc1.stop(start + 2.2); osc2.stop(start + 2.2);
                });
                return;
            }
        } catch (e) {}
        if (window.AndroidBridge && window.AndroidBridge.playChimeTone) window.AndroidBridge.playChimeTone();
    };

    SB.setSoundLayer = function (key, vol0to100) {
        if (!SB.State.ambientSounds) SB.State.ambientSounds = { rain: 0, brown: 0, crackle: 0, ocean: 0 };
        SB.State.ambientSounds[key] = vol0to100;
        if (vol0to100 <= 0) {
            if (ambNodes[key]) { try { ambNodes[key].src.stop(); } catch (e) {} delete ambNodes[key]; }
            return;
        }
        try {
            ensureAudioCtx();
            if (!ambNodes[key]) {
                const len = audioCtx.sampleRate * 3, buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate), data = buf.getChannelData(0);
                let lastOut = 0;
                for (let i = 0; i < len; i++) {
                    const white = Math.random() * 2 - 1;
                    if (key === 'brown') { lastOut = (lastOut + 0.02 * white) / 1.02; data[i] = lastOut * 3.4; }
                    else if (key === 'crackle') data[i] = Math.random() > 0.996 ? (Math.random() * 2 - 1) * 0.9 : white * 0.03;
                    else data[i] = white * 0.55;
                }
                const src = audioCtx.createBufferSource(); src.buffer = buf; src.loop = true;
                const filter = audioCtx.createBiquadFilter();
                filter.type = key === 'rain' ? 'bandpass' : 'lowpass';
                filter.frequency.value = key === 'rain' ? 1200 : (key === 'ocean' ? 460 : (key === 'crackle' ? 2800 : 300));
                const gain = audioCtx.createGain();
                let panner = null;
                if (audioCtx.createPanner) {
                    panner = audioCtx.createPanner(); panner.panningModel = 'HRTF';
                    src.connect(filter); filter.connect(gain); gain.connect(panner); panner.connect(ambMasterGain);
                } else { src.connect(filter); filter.connect(gain); gain.connect(ambMasterGain); }
                src.start();
                ambNodes[key] = { src, gain, panner };
            }
            ambNodes[key].gain.gain.value = (vol0to100 / 100) * 0.9;
        } catch (e) {}
    };

    function stepSpatialAudioOrbit() {
        const use3D = !(SB.State.pomodoro && SB.State.pomodoro.spatial3D === false);
        const keys = Object.keys(ambNodes); if (!keys.length) return;
        orbitAngle += 0.028;
        keys.forEach((k, idx) => {
            const node = ambNodes[k]; if (!node || !node.panner) return;
            const ang = use3D ? (orbitAngle + idx * 1.57) : 0;
            const x = use3D ? Math.cos(ang) * 1.4 : 0, z = use3D ? Math.sin(ang) * 1.4 : 0;
            if (node.panner.positionX) { node.panner.positionX.value = x; node.panner.positionZ.value = z; }
            else if (node.panner.setPosition) node.panner.setPosition(x, 0, z);
        });
    }

    function formatPomo(sec) { return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
    SB.togglePomodoro = function () { ensureAudioCtx(); pomo.running = !pomo.running; SB.renderPomodoroStage(); if (pomo.running) SB.wakeDynamicIsland(); else if (!isMediaOrActivityActive()) SB.hideDynamicIsland(); };
    SB.cyclePomodoroLayout = function (d = 1) {
        if (SB.State.navigation && SB.State.navigation.layoutLocked) return;
        if (!SB.State.pomodoro) SB.State.pomodoro = { layoutIndex: 0, spatial3D: true };
        const len = SB.POMODORO_LAYOUTS.length;
        SB.State.pomodoro.layoutIndex = ((SB.State.pomodoro.layoutIndex || 0) + d + len) % len;
        SB.haptic(); SB.renderPomodoroStage(); SB.saveState();
    };

    SB.renderPomodoroStage = function () {
        const stage = document.getElementById('pomodoro-stage'); if (!stage) return;
        if (!SB.State.pomodoro) SB.State.pomodoro = { layoutIndex: 0, spatial3D: true };
        const amb = SB.State.ambientSounds || { rain: 0, brown: 0, crackle: 0, ocean: 0 };
        const pr = SB.POMO_PRESETS[pomo.presetIdx] || SB.POMO_PRESETS[0];
        const totalSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60;
        const pct = totalSec > 0 ? Math.max(0, Math.min(1, 1 - (pomo.remainingSec / totalSec))) : 0;
        const lIdx = (SB.State.pomodoro.layoutIndex || 0) % SB.POMODORO_LAYOUTS.length;
        const lid = SB.POMODORO_LAYOUTS[lIdx].id;
        const locked = SB.State.navigation && SB.State.navigation.layoutLocked, hideBg = !!(SB.State.display && SB.State.display.hideRightBg);
        const is3D = SB.State.pomodoro.spatial3D !== false;

        const cornerBtn = (locked || hideBg) ? '' : `<button class="layout-corner-btn" id="pomo-next-l" title="Switch Focus Layout">${SB.SVG.layout}<span>${lIdx + 1}/${SB.POMODORO_LAYOUTS.length}</span></button>`;
        const bgBtn = SB.rightBgBtnHTML ? SB.rightBgBtnHTML() : '';
        const presetsRow = `<div class="pomo-preset-row">${SB.POMO_PRESETS.map((p, i) => `<button class="sp-chip ${pomo.presetIdx === i ? 'active' : ''}" data-pp="${i}">${p.label}</button>`).join('')}</div>`;
        const ctrlRow = `<div class="pomo-ctrl-row" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><button class="lux-btn lux-btn-accent" id="pomo-pp">${pomo.running ? 'Pause' : 'Start'}</button><button class="lux-btn" id="pomo-rst">Reset</button><button class="lux-btn" id="pomo-swp">${pomo.phase === 'FOCUS' ? 'Break' : 'Focus'}</button></div>`;
        const mixerCard = `<div class="control-group pomo-mixer-box" style="width:100%;margin-bottom:0;padding:12px 14px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span style="font-size:10px;letter-spacing:0.14em;color:var(--accent-ice);">AMBIENT SOUND MIXER</span><button class="sp-chip ${is3D ? 'active' : ''}" id="pomo-3d-btn" style="padding:3px 9px;font-size:10px;">360° 3D ${is3D ? 'On' : 'Off'}</button></div>${[['rain', 'Rain'], ['brown', 'Brown Noise'], ['crackle', 'Vinyl Crackle'], ['ocean', 'Ocean Waves']].map(([k, lbl]) => `<div class="control-row" style="margin-bottom:6px;font-size:12px;"><span>${lbl}</span><input type="range" min="0" max="100" value="${amb[k] || 0}" data-amb="${k}" style="width:120px;"/></div>`).join('')}</div>`;

        let coreHtml = '';
        if (lid === 'FLIP_FOCUS_DESK') {
            const [pm, ps] = formatPomo(pomo.remainingSec).split(':');
            coreHtml = `<div class="pomo-hero-wrap" style="text-align:center;"><div style="font-size:10.5px;letter-spacing:0.18em;color:${pomo.phase === 'FOCUS' ? 'var(--accent-primary)' : '#A8E6CF'};margin-bottom:8px;">${pomo.phase} SESSION</div><div class="flip-row"><div class="flip-card pomo-flip-card"><div id="pomo-mm" class="clock-digits pomo-digits-flip">${pm}</div></div><div class="flip-card pomo-flip-card"><div id="pomo-ss" class="clock-digits pomo-digits-flip" style="color:${pomo.phase === 'FOCUS' ? 'var(--accent-primary)' : '#A8E6CF'};">${ps}</div></div></div></div>`;
        } else if (lid === 'DEEP_WORK_BEAM') {
            const eta = new Date(Date.now() + pomo.remainingSec * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            coreHtml = `<div class="pomo-hero-wrap" style="width:100%;text-align:center;"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--color-secondary);margin-bottom:4px;"><span>${pomo.phase}</span><span>Ends ${eta}</span></div><div id="pomo-digits" class="clock-digits pomo-digits-lg">${formatPomo(pomo.remainingSec)}</div><div class="progress-rail" style="height:8px;margin-top:10px;"><div id="pomo-beam-fill" class="progress-fill" style="width:${(pct * 100).toFixed(1)}%;"></div></div></div>`;
        } else if (lid === 'ZEN_BREATHE_FOCUS') {
            coreHtml = `<div class="pomo-hero-wrap" style="display:flex;flex-direction:column;align-items:center;gap:8px;"><div class="pomo-zen-orb ${pomo.running ? 'breathing-art' : ''}"><div id="pomo-digits" class="clock-digits pomo-digits-md">${formatPomo(pomo.remainingSec)}</div><span style="font-size:10px;letter-spacing:0.2em;color:var(--accent-ice);">${pomo.phase}</span></div></div>`;
        } else {
            const dash = (pct * 440).toFixed(1);
            const dots = Array.from({ length: 4 }).map((_, i) => `<span style="width:7px;height:7px;border-radius:50%;background:${i < (pomo.sessionsDone % 4) ? 'var(--accent-primary)' : 'rgba(255,255,255,0.2)'};"></span>`).join('');
            coreHtml = `<div class="pomo-hero-wrap" style="display:flex;flex-direction:column;align-items:center;gap:6px;"><div class="pomo-ring-box"><svg viewBox="0 0 160 160" style="position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);"><circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.1)" stroke-width="6" fill="none"/><circle id="pomo-ring-arc" cx="80" cy="80" r="70" stroke="${pomo.phase === 'FOCUS' ? 'var(--accent-primary)' : '#A8E6CF'}" stroke-width="6" fill="none" stroke-dasharray="${dash} 440" stroke-linecap="round"/></svg><div id="pomo-digits" class="clock-digits pomo-digits-md">${formatPomo(pomo.remainingSec)}</div><span style="font-size:9.5px;letter-spacing:0.16em;color:var(--color-secondary);">${pomo.phase}</span></div><div class="pomo-dots-row" style="display:flex;gap:6px;align-items:center;">${dots}</div></div>`;
        }

        stage.innerHTML = `${cornerBtn}${bgBtn}<div class="pomo-top-label" style="width:100%;text-align:right;font-size:10.5px;letter-spacing:0.16em;color:var(--accent-primary);">${SB.POMODORO_LAYOUTS[lIdx].name.toUpperCase()}</div>${presetsRow}${coreHtml}${ctrlRow}${mixerCard}`;

        const nl = document.getElementById('pomo-next-l'); if (nl) nl.onclick = (e) => { e.stopPropagation(); SB.cyclePomodoroLayout(1); };
        const rb = stage.querySelector('[data-rbg]'); if (rb && SB.toggleRightPanelBg) rb.onclick = SB.toggleRightPanelBg;
        const b3d = document.getElementById('pomo-3d-btn'); if (b3d) b3d.onclick = () => { SB.State.pomodoro.spatial3D = !is3D; SB.saveState(); SB.renderPomodoroStage(); };
        stage.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => { pomo.presetIdx = parseInt(b.dataset.pp, 10); pomo.running = false; pomo.phase = 'FOCUS'; pomo.remainingSec = SB.POMO_PRESETS[pomo.presetIdx].focusMin * 60; SB.haptic(); SB.renderPomodoroStage(); });
        document.getElementById('pomo-pp').onclick = () => { SB.haptic(); SB.togglePomodoro(); };
        document.getElementById('pomo-rst').onclick = () => { pomo.running = false; pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60; SB.haptic(); SB.renderPomodoroStage(); };
        document.getElementById('pomo-swp').onclick = () => { pomo.running = false; pomo.phase = pomo.phase === 'FOCUS' ? 'BREAK' : 'FOCUS'; pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60; SB.haptic(); SB.renderPomodoroStage(); };
        stage.querySelectorAll('[data-amb]').forEach(sl => sl.oninput = (e) => { SB.setSoundLayer(sl.dataset.amb, parseInt(e.target.value, 10)); SB.saveState(); });
    };

    function patchPomodoroLive() {
        const str = formatPomo(pomo.remainingSec), pd = document.getElementById('pomo-digits'); if (pd) pd.textContent = str;
        const [pm, ps] = str.split(':'), mm = document.getElementById('pomo-mm'), ss = document.getElementById('pomo-ss');
        if (mm) mm.textContent = pm; if (ss) ss.textContent = ps;
        const pr = SB.POMO_PRESETS[pomo.presetIdx] || SB.POMO_PRESETS[0], totalSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60;
        const pct = totalSec > 0 ? Math.max(0, Math.min(1, 1 - (pomo.remainingSec / totalSec))) : 0;
        const arc = document.getElementById('pomo-ring-arc'); if (arc) arc.setAttribute('stroke-dasharray', (pct * 440).toFixed(1) + ' 440');
        const beam = document.getElementById('pomo-beam-fill'); if (beam) beam.style.width = (pct * 100).toFixed(1) + '%';
    }

    function applyIslandClasses() {
        const el = document.getElementById('dynamic-island'), cam = document.getElementById('camera-wake-zone'), spill = document.getElementById('di-liquid-spill');
        if (!el) return;
        const cfg = SB.State.island || { finish: 'satin', size: 'standard', align: 'center', visibility: 'camera', autoHideSec: 6, liquidSpill: true };
        ['matte', 'satin', 'glass', 'stealth'].forEach(f => el.classList.remove('di-finish-' + f));
        ['compact', 'standard', 'wide'].forEach(s => el.classList.remove('di-size-' + s));
        ['center', 'left', 'right'].forEach(a => { el.classList.remove('di-align-' + a); if (cam) cam.classList.remove('di-align-' + a); if (spill) spill.classList.remove('di-align-' + a); });
        el.classList.add('di-finish-' + (cfg.finish || 'satin'), 'di-size-' + (cfg.size || 'standard'), 'di-align-' + (cfg.align || 'center'));
        if (cam) cam.classList.add('di-align-' + (cfg.align || 'center'));
        if (spill) { spill.classList.add('di-align-' + (cfg.align || 'center')); spill.classList.toggle('hidden', !(islandVisible && cfg.liquidSpill !== false)); }
    }
    SB.applyIslandClasses = applyIslandClasses;

    SB.wakeDynamicIsland = function (autoHideMs, forceManual = false) {
        const el = document.getElementById('dynamic-island'); if (!el) return;
        // Never auto-show an empty black island when nothing is playing unless user manually tapped wake zone
        if (!forceManual && !isMediaOrActivityActive()) {
            SB.hideDynamicIsland(true);
            return;
        }
        const cfg = SB.State.island || { autoHideSec: 6 };
        islandVisible = true; applyIslandClasses(); SB.renderDynamicIsland(true);
        clearTimeout(islandHideTimer);
        const ms = autoHideMs !== undefined ? autoHideMs : ((cfg.autoHideSec || 6) * 1000);
        if (!islandExpanded && !radialOpen && ms > 0 && (cfg.visibility !== 'always' || !isMediaOrActivityActive())) {
            islandHideTimer = setTimeout(() => { if (!islandExpanded && !radialOpen) SB.hideDynamicIsland(true); }, ms);
        }
    };

    SB.hideDynamicIsland = function (forceHide = false) {
        const cfg = SB.State.island || { visibility: 'camera' };
        islandExpanded = false; radialOpen = false; lastRenderedIslandMode = '';
        if (!forceHide && cfg.visibility === 'always' && isMediaOrActivityActive()) {
            SB.renderDynamicIsland(true);
            return;
        }
        islandVisible = false;
        const el = document.getElementById('dynamic-island'), spill = document.getElementById('di-liquid-spill');
        if (el) {
            el.classList.add('island-hidden');
            el.classList.remove('island-expanded', 'di-charge-morph');
            el.innerHTML = '';
        }
        if (spill) spill.classList.add('hidden');
    };

    SB.triggerChargingMorphDemo = function () {
        chargeMorphActive = true;
        SB.wakeDynamicIsland(4200, true);
        clearTimeout(chargeMorphTimer);
        chargeMorphTimer = setTimeout(() => { chargeMorphActive = false; if (isMediaOrActivityActive()) SB.renderDynamicIsland(true); else SB.hideDynamicIsland(true); }, 4000);
    };

    function batterySparklineSVG() {
        const pts = SB.BatteryHistory.slice(-14); if (pts.length < 2) return '';
        const max = Math.max(5, ...pts);
        return '<svg viewBox="0 0 60 18" width="48" height="14" style="stroke:#4ADE80;fill:none;stroke-width:1.6;"><polyline points="' + pts.map((v, i) => (i / (pts.length - 1) * 58).toFixed(1) + ',' + (16 - (v / max) * 14).toFixed(1)).join(' ') + '"/></svg>';
    }
    function getNextTimetableText() {
        const items = (SB.State.desk && SB.State.desk.timetable) || []; if (!items.length) return '';
        const now = new Date(), curMin = now.getHours() * 60 + now.getMinutes();
        const sorted = items.map(x => { const [hh, mm] = (x.time || '00:00').split(':').map(n => parseInt(n, 10) || 0); return { ...x, mins: hh * 60 + mm }; }).sort((a, b) => a.mins - b.mins);
        const next = sorted.find(x => x.mins >= curMin) || sorted[0];
        const diff = next.mins >= curMin ? (next.mins - curMin) : (1440 - curMin + next.mins);
        return next.title + ' · ' + Math.floor(diff / 60) + 'h ' + (diff % 60) + 'm';
    }
    function patchIslandLiveValues() {
        const p = SB.Playback, b = SB.BatteryInfo;
        const pf = document.getElementById('di-prog-fill'); if (pf) pf.style.width = (p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0).toFixed(1) + '%';
        const pl = document.getElementById('di-pomo-lbl'); if (pl) pl.textContent = formatPomo(pomo.remainingSec) + (pomo.running ? ' Pause' : ' Focus');
        const bl = document.getElementById('di-batt-lbl'); if (bl) bl.textContent = b.percentage + '% · ' + b.tempC + '°C';
        const rt = document.getElementById('di-compact-right'); if (rt) rt.textContent = pomo.running ? formatPomo(pomo.remainingSec) : (sleepTimer.active ? Math.ceil(sleepTimer.remainingSec / 60) + 'm' : (SB.WeatherData.tempC !== null ? Math.round(SB.WeatherData.tempC) + '°' : b.percentage + '%'));
        const pb = document.getElementById('di-split-pomo'); if (pb) pb.textContent = formatPomo(pomo.remainingSec);
    }

    function compactCarouselHTML() {
        const p = SB.Playback, b = SB.BatteryInfo, w = SB.WeatherData, astro = SB.getAstroInfo();
        const sticky = (SB.State.desk && SB.State.desk.stickyNote) || '';
        const cfg = SB.State.island || { carousel: true, gooeySplit: true };
        const page = cfg.carousel === false ? 0 : (islandCarouselPage % 4);
        const splitBubble = (pomo.running && cfg.gooeySplit !== false) ? `<div class="di-detached-bubble di-gooey-active"><span id="di-split-pomo">${formatPomo(pomo.remainingSec)}</span></div>` : '';

        const modePickBtn = `<button type="button" class="di-compact-mode-btn" id="di-open-modes" title="Switch Screen Mode">${I.layout}</button>`;

        let leftHtml = '', rightHtml = '';
        if (page === 1) {
            leftHtml = `<span class="di-page-ico">${astro.isDay ? '☀' : '☾'}</span><div class="di-mini-text"><span class="di-mini-title">${astro.nextEventLabel}</span><span class="di-mini-sub">${astro.moonName} (${astro.illumPct}%)</span></div>`;
            rightHtml = `<span class="di-stat-pill">${astro.isDay ? astro.sunsetStr : astro.sunriseStr}</span>`;
        } else if (page === 2) {
            leftHtml = `<span class="di-page-ico">${I.bolt}</span><div class="di-mini-text"><span class="di-mini-title">${b.percentage}% · ${b.tempC}°C</span><span class="di-mini-sub">${navigator.onLine ? 'Online Ready' : 'Offline Mode'}</span></div>`;
            rightHtml = `<span class="di-stat-pill">${b.watts > 0 ? b.watts + 'W' : 'StandBy'}</span>`;
        } else if (page === 3) {
            leftHtml = `<span class="di-page-ico">${I.note}</span><div class="di-mini-text"><span class="di-mini-title">${SB.escapeHtml(sticky || 'No pinned sticky note')}</span><span class="di-mini-sub">Desk Sticky Note</span></div>`;
            rightHtml = `<span class="di-stat-pill">Note</span>`;
        } else {
            const subTxt = p.isSmartRec ? '✦ Smart Shuffle' : (p.contextName || p.artist || (w.tempC !== null ? Math.round(w.tempC) + '°C · ' + w.desc : 'StandBy'));
            leftHtml = `<img src="${p.artworkUrl || 'standby_logo.png'}" class="di-mini-art ${p.isPlaying ? 'di-art-pulse' : ''}"/><div class="di-mini-text"><span class="di-mini-title">${SB.escapeHtml(p.title)}</span><span class="di-mini-sub" style="color:${p.isSmartRec ? '#1ED760' : '#A8B0C4'};">${SB.escapeHtml(subTxt)}</span></div>`;
            rightHtml = `<span id="di-compact-right" class="di-stat-pill">${pomo.running ? formatPomo(pomo.remainingSec) : (w.tempC !== null ? Math.round(w.tempC) + '°' : b.percentage + '%')}</span><div class="eq-bars ${p.isPlaying ? 'playing' : ''}" style="height:14px;"><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>`;
        }
        return `<div class="di-capsule-shell"><div class="di-compact-row"><div class="di-left-cluster">${leftHtml}</div><div class="di-right-cluster">${modePickBtn}${rightHtml}</div></div>${splitBubble}</div>`;
    }

    function handleModeBtnTrigger(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        const now = Date.now();
        if (now - lastModeBtnTap < 350) return;
        lastModeBtnTap = now;
        ignoreNextIslandClickUntil = now + 600;
        SB.haptic('LIGHT');
        if (SB.openScreenModePicker) SB.openScreenModePicker();
    }

    SB.renderDynamicIsland = function (force) {
        const el = document.getElementById('dynamic-island'); if (!el) return;
        applyIslandClasses();
        el.classList.toggle('island-hidden', !islandVisible);
        el.classList.toggle('island-expanded', islandExpanded);
        el.classList.toggle('di-playing-aura', !!SB.Playback.isPlaying);
        el.classList.toggle('di-charge-morph', !!chargeMorphActive);
        if (!islandVisible) return;

        if (chargeMorphActive) {
            const b = SB.BatteryInfo || { percentage: 80, watts: 15, tempC: 31 };
            const etaMins = Math.max(2, Math.round((100 - b.percentage) * 0.9));
            el.innerHTML = `<div class="di-compact-row" style="gap:12px;"><div class="di-left-cluster"><span class="di-charge-orb">${I.bolt}</span><div class="di-mini-text"><span class="di-mini-title" style="color:#A7F3D0;">${b.percentage}% · ${b.watts > 0 ? b.watts + 'W Charging' : 'Charger Connected'}</span><span class="di-mini-sub">~${etaMins}m to full · ${b.tempC}°C</span></div></div><span class="di-stat-pill" style="color:#A7F3D0;background:rgba(52,211,153,0.18);">⚡</span></div>`;
            return;
        }

        const modeKey = islandExpanded ? ('exp:' + islandTab) : ('compact:' + islandCarouselPage + ':' + (pomo.running ? '1' : '0') + ':' + (SB.Playback.isSmartRec ? '1' : '0'));
        if (!force && lastRenderedIslandMode === modeKey) { patchIslandLiveValues(); return; }
        lastRenderedIslandMode = modeKey;

        const p = SB.Playback, b = SB.BatteryInfo, w = SB.WeatherData, astro = SB.getAstroInfo();
        const pct = p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0;

        if (!islandExpanded) {
            el.innerHTML = compactCarouselHTML();
            const mb = document.getElementById('di-open-modes');
            if (mb) {
                mb.addEventListener('touchend', handleModeBtnTrigger, { passive: false });
                mb.addEventListener('click', handleModeBtnTrigger);
            }
            el.onclick = (e) => {
                if (e.target && e.target.closest && e.target.closest('#di-open-modes')) { handleModeBtnTrigger(e); return; }
                if (radialOpen || Date.now() < ignoreNextIslandClickUntil) { e.stopPropagation(); return; }
                e.stopPropagation(); islandExpanded = true; clearTimeout(islandHideTimer); SB.haptic(); SB.renderDynamicIsland(true);
            };
            return;
        }

        const rainOn = !!(SB.State.ambientSounds && SB.State.ambientSounds.rain > 0);
        const shieldOn = !!(SB.State.island && SB.State.island.focusShield);
        const tabRow = '<div class="di-tab-bar"><div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            [['main', 'Live'], ['vault', 'Vault (' + SB.FocusVault.length + ')'], ['calc', 'Calc']].map(([k, lbl]) => '<button class="di-chip btn ' + (islandTab === k ? 'active' : '') + '" data-ditab="' + k + '">' + lbl + '</button>').join('') +
            '</div><button class="lux-icon-btn" id="di-close" style="width:30px;height:30px;">' + I.x + '</button></div>';

        let bodyHtml = '';
        if (islandTab === 'vault') {
            bodyHtml = '<div class="control-row" style="margin-bottom:10px;color:#F5F6FA;"><span>Focus Shield (hold alerts silently)</span><button class="di-chip btn ' + (shieldOn ? 'active' : '') + '" id="di-shield-tog">' + I.shield + '<span>' + (shieldOn ? 'Shield On' : 'Shield Off') + '</span></button></div>' +
                (SB.FocusVault.length ? SB.FocusVault.slice(0, 6).map(n => '<div class="di-vault-row"><strong>' + SB.escapeHtml(n.appName) + '</strong><span>' + SB.escapeHtml(n.title) + '</span></div>').join('') + '<button class="di-chip btn" id="di-vault-clr">Clear Vault</button>' : '<div style="font-size:12.5px;color:#9EA4B8;padding:12px 4px;">No held notifications in vault.</div>');
        } else if (islandTab === 'calc') {
            const keys = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '.', '+', '='];
            bodyHtml = '<div id="di-calc-disp" class="di-calc-screen">' + SB.escapeHtml(calcExpr) + '</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">' + keys.map(k => '<button class="di-chip btn" style="justify-content:center;padding:9px;' + (k === '=' ? 'grid-column:span 4;background:rgba(199,167,255,0.28);' : '') + '" data-ck="' + k + '">' + k + '</button>').join('') + '</div>';
        } else {
            const sticky = (SB.State.desk && SB.State.desk.stickyNote) || '', nextEvt = getNextTimetableText();
            bodyHtml = `
                <div class="di-hero-strip">
                    <img src="${p.artworkUrl || 'standby_logo.png'}" style="width:52px;height:52px;border-radius:14px;object-fit:cover;flex-shrink:0;"/>
                    <div style="flex:1;min-width:0;"><div style="font-size:14px;font-weight:600;color:#FFF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(p.title)}</div><div style="font-size:11.5px;color:#B2B8C8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(p.artist)}</div></div>
                    <div style="display:flex;gap:6px;flex-shrink:0;"><button class="lux-icon-btn" id="di-prev" style="width:32px;height:32px;">${I.prev}</button><button class="lux-icon-btn active-state" id="di-pp" style="width:38px;height:38px;">${p.isPlaying ? I.pause : I.play}</button><button class="lux-icon-btn" id="di-next" style="width:32px;height:32px;">${I.next}</button></div>
                </div>
                <div class="progress-rail" id="di-seek-rail" style="height:5px;margin:10px 0 4px;cursor:pointer;"><div class="progress-fill" id="di-prog-fill" style="width:${pct.toFixed(1)}%;"></div></div>
                <div class="di-chip-row">
                    ${w.tempC !== null ? '<span class="di-chip">' + I.cloud + '<span>' + Math.round(w.tempC) + '°C ' + SB.escapeHtml(w.desc) + (w.aqi ? ' · AQI ' + w.aqi : '') + '</span></span>' : ''}
                    <span class="di-chip"><span>${astro.isDay ? '☀' : '☾'} ${astro.nextEventLabel}</span></span>
                    <span class="di-chip">${I.bolt}<span id="di-batt-lbl">${b.percentage}% · ${b.tempC}°C</span>${batterySparklineSVG()}</span>
                    ${nextEvt ? '<span class="di-chip">' + I.cal + '<span>' + SB.escapeHtml(nextEvt) + '</span></span>' : ''}
                </div>
                <div class="di-chip-row">
                    <button class="di-chip btn ${pomo.running ? 'active' : ''}" id="di-pomo">${I.clock}<span id="di-pomo-lbl">${formatPomo(pomo.remainingSec)} ${pomo.running ? 'Pause' : 'Focus'}</span></button>
                    <button class="di-chip btn" id="di-open-modes-exp">${I.layout}<span>Screen Modes</span></button>
                    <button class="di-chip btn ${sleepTimer.active ? 'active' : ''}" id="di-sleep">${I.moon}<span>${sleepTimer.active ? Math.ceil(sleepTimer.remainingSec / 60) + 'm' : 'Sleep'}</span></button>
                    <button class="di-chip btn ${rainOn ? 'active' : ''}" id="di-rain">${I.drop}<span>Rain</span></button>
                </div>
                ${sticky ? '<div class="di-sticky-card">' + I.note + '<span style="flex:1;color:#FFF4D6;">' + SB.escapeHtml(sticky) + '</span><button class="lux-icon-btn" id="di-clr-sticky" style="width:22px;height:22px;border:none;background:rgba(255,255,255,0.08);">' + I.x + '</button></div>' : ''}`;
        }

        el.innerHTML = tabRow + bodyHtml;
        el.onclick = (e) => e.stopPropagation();
        document.getElementById('di-close').onclick = () => SB.hideDynamicIsland(true);
        el.querySelectorAll('[data-ditab]').forEach(b => b.onclick = () => { islandTab = b.dataset.ditab; SB.haptic('LIGHT'); SB.renderDynamicIsland(true); });

        if (islandTab === 'calc') {
            el.querySelectorAll('[data-ck]').forEach(btn => btn.onclick = () => {
                const k = btn.dataset.ck;
                if (k === 'C') calcExpr = '0';
                else if (k === '=') { try { calcExpr = String(Function('"use strict";return (' + calcExpr.replace(/[^0-9+\-*/.()]/g, '') + ')')()); } catch (e) { calcExpr = 'Err'; } }
                else calcExpr = (calcExpr === '0' || calcExpr === 'Err') ? k : (calcExpr + k);
                const d = document.getElementById('di-calc-disp'); if (d) d.textContent = calcExpr;
            });
        } else if (islandTab === 'vault') {
            document.getElementById('di-shield-tog').onclick = () => { if (!SB.State.island) SB.State.island = {}; SB.State.island.focusShield = !SB.State.island.focusShield; SB.saveState(); SB.renderDynamicIsland(true); };
            const clr = document.getElementById('di-vault-clr'); if (clr) clr.onclick = () => { SB.FocusVault = []; SB.renderDynamicIsland(true); };
        } else {
            document.getElementById('di-prev').onclick = () => SB.handleMusicCommand('prev');
            document.getElementById('di-pp').onclick = () => { SB.handleMusicCommand('playpause'); setTimeout(() => SB.renderDynamicIsland(true), 120); };
            document.getElementById('di-next').onclick = () => SB.handleMusicCommand('next');
            document.getElementById('di-pomo').onclick = () => { SB.togglePomodoro(); SB.renderDynamicIsland(true); };
            const mExp = document.getElementById('di-open-modes-exp');
            if (mExp) mExp.onclick = handleModeBtnTrigger;
            document.getElementById('di-sleep').onclick = () => { const n = !sleepTimer.active ? 15 : (sleepTimer.totalSec === 900 ? 30 : (sleepTimer.totalSec === 1800 ? 45 : 0)); SB.setSleepTimer(n); SB.renderDynamicIsland(true); };
            document.getElementById('di-rain').onclick = () => { const next = rainOn ? 0 : 65; SB.setSoundLayer('rain', next); SB.saveState(); SB.renderPomodoroStage(); SB.renderDynamicIsland(true); };
            const rail = document.getElementById('di-seek-rail');
            if (rail) rail.onclick = (e) => { const r = rail.getBoundingClientRect(), pos = Math.floor(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * SB.Playback.durationMs); SB.Playback.progressMs = pos; SB.spotifySeek(pos); patchIslandLiveValues(); SB.haptic(); };
            const clrSticky = document.getElementById('di-clr-sticky');
            if (clrSticky) clrSticky.onclick = () => { SB.State.desk.stickyNote = ''; SB.saveState(); SB.renderDynamicIsland(true); };
        }
    };

    function openIslandRadialFan() {
        const cfg = SB.State.island || { radialFan: true };
        if (cfg.radialFan === false || islandExpanded) return;
        radialOpen = true; clearTimeout(islandHideTimer); SB.haptic('STRONG');
        let fan = document.getElementById('di-radial-fan');
        if (!fan) { fan = document.createElement('div'); fan.id = 'di-radial-fan'; fan.className = 'di-radial-fan'; document.body.appendChild(fan); }
        fan.classList.remove('hidden');
        fan.innerHTML = `<button class="di-fan-orb" data-fan="aod">${I.moon}<span>Dim</span></button><button class="di-fan-orb" data-fan="modes">${I.layout}<span>Modes</span></button><button class="di-fan-orb" data-fan="rain">${I.drop}<span>Rain</span></button><button class="di-fan-orb" data-fan="pomo">${I.clock}<span>Focus</span></button>`;
    }
    function closeIslandRadialFan(selectedAct) {
        radialOpen = false; ignoreNextIslandClickUntil = Date.now() + 450;
        const fan = document.getElementById('di-radial-fan'); if (fan) fan.classList.add('hidden');
        if (selectedAct === 'aod') { SB.State.display.aodMode = !SB.State.display.aodMode; SB.applyVisualStyles(); SB.saveState(); }
        else if (selectedAct === 'modes') { if (SB.openScreenModePicker) SB.openScreenModePicker(); }
        else if (selectedAct === 'rain') { const on = !!(SB.State.ambientSounds && SB.State.ambientSounds.rain > 0); SB.setSoundLayer('rain', on ? 0 : 65); SB.saveState(); SB.renderPomodoroStage(); }
        else if (selectedAct === 'pomo') SB.togglePomodoro();
    }

    SB.generateQrSvg = function (text) {
        try {
            const bytes = Array.from(new TextEncoder().encode(String(text || '')));
            const vers = [{ v: 2, sz: 25, data: 34, ec: 10, align: [18] }, { v: 3, sz: 29, data: 55, ec: 15, align: [22] }, { v: 4, sz: 33, data: 80, ec: 20, align: [26] }];
            const cfg = vers.find(x => bytes.length + 2 <= x.data); if (!cfg) return '';
            const n = cfg.sz, mod = Array.from({ length: n }, () => new Array(n).fill(null)), res = Array.from({ length: n }, () => new Array(n).fill(false));
            const putFinder = (r0, c0) => { for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) { const r = r0 + dr, c = c0 + dc; if (r < 0 || r >= n || c < 0 || c >= n) continue; res[r][c] = true; const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6; mod[r][c] = (inBox && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4))) ? 1 : 0; } };
            putFinder(0, 0); putFinder(0, n - 7); putFinder(n - 7, 0);
            for (const a of cfg.align) for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) { res[a + dr][a + dc] = true; mod[a + dr][a + dc] = (Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0)) ? 1 : 0; }
            for (let i = 8; i < n - 8; i++) { res[6][i] = res[i][6] = true; mod[6][i] = mod[i][6] = (i % 2 === 0) ? 1 : 0; }
            res[n - 8][8] = true; mod[n - 8][8] = 1;
            for (let i = 0; i <= 8; i++) { if (i !== 6) { res[8][i] = true; res[i][8] = true; } if (i < 8) { res[8][n - 1 - i] = true; res[n - 1 - i][8] = true; } }
            const bits = [], pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
            pushBits(4, 4); pushBits(bytes.length, 8); bytes.forEach(b => pushBits(b, 8)); pushBits(0, Math.min(4, cfg.data * 8 - bits.length));
            while (bits.length % 8) bits.push(0);
            const dataBytes = []; for (let i = 0; i < bits.length; i += 8) { let v = 0; for (let k = 0; k < 8; k++) v = (v << 1) | bits[i + k]; dataBytes.push(v); }
            let pad = 0; while (dataBytes.length < cfg.data) { dataBytes.push(pad % 2 === 0 ? 0xEC : 0x11); pad++; }
            const EXP = new Array(256), LOG = new Array(256); let x = 1;
            for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11D; }
            const gfMul = (a, b) => (a === 0 || b === 0) ? 0 : EXP[(LOG[a] + LOG[b]) % 255];
            let gp = [1]; for (let i = 0; i < cfg.ec; i++) { const nxt = new Array(gp.length + 1).fill(0); for (let j = 0; j < gp.length; j++) { nxt[j] ^= gp[j]; nxt[j + 1] ^= gfMul(gp[j], EXP[i]); } gp = nxt; }
            const rem = dataBytes.concat(new Array(cfg.ec).fill(0));
            for (let i = 0; i < cfg.data; i++) { const factor = rem[i]; if (factor !== 0) for (let j = 0; j < gp.length; j++) rem[i + j] ^= gfMul(gp[j], factor); }
            const allBytes = dataBytes.concat(rem.slice(cfg.data)), stream = [];
            allBytes.forEach(b => { for (let k = 7; k >= 0; k--) stream.push((b >> k) & 1); });
            let idx = 0, up = true;
            for (let c = n - 1; c > 0; c -= 2) { if (c === 6) c--; for (let step = 0; step < n; step++) { const r = up ? (n - 1 - step) : step; for (let dc = 0; dc < 2; dc++) { const cc = c - dc; if (!res[r][cc]) { const bit = idx < stream.length ? stream[idx++] : 0; mod[r][cc] = bit ^ (((r + cc) % 2 === 0) ? 1 : 0); } } } up = !up; }
            const fmtBase = 8; let fd = fmtBase << 10; for (let i = 4; i >= 0; i--) if ((fd >> (i + 10)) & 1) fd ^= (0x537 << i);
            const fmt = ((fmtBase << 10) | fd) ^ 0x5412, fBit = i => (fmt >> i) & 1;
            const c1 = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]], c2 = [[n - 1, 8], [n - 2, 8], [n - 3, 8], [n - 4, 8], [n - 5, 8], [n - 6, 8], [n - 7, 8], [8, n - 8], [8, n - 7], [8, n - 6], [8, n - 5], [8, n - 4], [8, n - 3], [8, n - 2], [8, n - 1]];
            for (let i = 0; i < 15; i++) { const bit = fBit(14 - i); mod[c1[i][0]][c1[i][1]] = bit; mod[c2[i][0]][c2[i][1]] = bit; }
            let rects = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (mod[r][c] === 1) rects += `<rect x="${c + 2}" y="${r + 2}" width="1" height="1"/>`;
            return `<svg viewBox="0 0 ${n + 4} ${n + 4}" style="width:124px;height:124px;background:#FFF;border-radius:14px;padding:4px;" shape-rendering="crispEdges"><g fill="#0A0B10">${rects}</g></svg>`;
        } catch (e) { return ''; }
    };

    SB.refreshWeather = async function () {
        if (!navigator.onLine) return;
        const wCfg = (SB.State.weather) || { city: 'Mumbai', lat: 19.076, lon: 72.8777 };
        try {
            if (wCfg.city && (!wCfg.lastCity || wCfg.lastCity !== wCfg.city)) {
                const geo = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(wCfg.city) + '&count=1').then(r => r.json());
                if (geo && geo.results && geo.results[0]) { wCfg.lat = geo.results[0].latitude; wCfg.lon = geo.results[0].longitude; wCfg.lastCity = wCfg.city; SB.saveState(); }
            }
            const [wRes, aRes] = await Promise.all([
                fetch('https://api.open-meteo.com/v1/forecast?latitude=' + wCfg.lat + '&longitude=' + wCfg.lon + '&current=temperature_2m,weather_code&timezone=auto').then(r => r.json()),
                fetch('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + wCfg.lat + '&longitude=' + wCfg.lon + '&current=us_aqi').then(r => r.json()).catch(() => null)
            ]);
            if (wRes && wRes.current) {
                const wc = wRes.current.weather_code;
                SB.WeatherData.tempC = wRes.current.temperature_2m; SB.WeatherData.code = wc;
                SB.WeatherData.desc = wc >= 80 ? 'Storm' : (wc >= 51 ? 'Rain' : (wc >= 45 ? 'Fog' : (wc >= 1 ? 'Cloudy' : 'Clear')));
            }
            if (aRes && aRes.current) SB.WeatherData.aqi = aRes.current.us_aqi;
        } catch (e) {}
    };

    const drops = Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), sp: 0.008 + Math.random() * 0.015, len: 10 + Math.random() * 18 }));
    const stars = Array.from({ length: 85 }, () => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.random() }));
    let orbPhase = 0;

    SB.drawLivingCanvasEffects = function (ctx, w, h) {
        let mode = (SB.State.display && SB.State.display.livingEffect) || 'OFF';
        if (mode === 'OFF' || SB.State.display.reducedMotion) return;
        if (mode === 'AUTO_WEATHER') mode = (SB.WeatherData.code >= 51) ? 'RAINY_GLASS' : 'STARFIELD_WARP';
        if (mode === 'RAINY_GLASS') {
            ctx.save(); ctx.strokeStyle = 'rgba(180,220,255,0.26)'; ctx.lineWidth = 1.2;
            drops.forEach(d => { d.y += d.sp; if (d.y > 1) { d.y = -0.05; d.x = Math.random(); } ctx.beginPath(); ctx.moveTo(d.x * w, d.y * h); ctx.lineTo(d.x * w - 2, d.y * h + d.len); ctx.stroke(); });
            ctx.restore();
        } else if (mode === 'STARFIELD_WARP') {
            ctx.save(); const spd = SB.Playback.isPlaying ? 0.016 : 0.004;
            stars.forEach(s => { s.z -= spd; if (s.z <= 0.02) { s.z = 1; s.x = (Math.random() - 0.5) * 2; s.y = (Math.random() - 0.5) * 2; } const px = (s.x / s.z) * (w * 0.45) + w * 0.5, py = (s.y / s.z) * (h * 0.45) + h * 0.5; if (px >= 0 && px <= w && py >= 0 && py <= h) { ctx.fillStyle = 'rgba(220,232,255,' + (1 - s.z).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(px, py, (1 - s.z) * 2.2, 0, Math.PI * 2); ctx.fill(); } });
            ctx.restore();
        } else if (mode === 'BREATHING_ORB') {
            orbPhase += 0.018; const r = (Math.min(w, h) * 0.22) * (0.75 + 0.35 * Math.sin(orbPhase));
            const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, r); g.addColorStop(0, 'rgba(168,216,255,0.2)'); g.addColorStop(1, 'transparent');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 2); ctx.fill();
        }
    };

    SB.setSleepTimer = function (mins) {
        if (!mins || mins <= 0) { sleepTimer.active = false; sleepTimer.remainingSec = 0; return; }
        sleepTimer.active = true; sleepTimer.totalSec = mins * 60; sleepTimer.remainingSec = mins * 60;
        sleepTimer.origVol = (window.AndroidBridge && window.AndroidBridge.getMediaVolumePercent) ? window.AndroidBridge.getMediaVolumePercent() : 60;
        SB.showToast('Sleep timer: ' + mins + 'm');
    };

    SB.flashEdgeNotification = function (notifObj) {
        if (SB.State.island && SB.State.island.focusShield) {
            if (notifObj) SB.FocusVault.unshift(notifObj);
            if (SB.FocusVault.length > 25) SB.FocusVault.pop();
            return;
        }
        const pkg = (notifObj && notifObj.packageName) || notifObj || '';
        const rim = document.getElementById('charging-rim'); if (!rim) return;
        const p = String(pkg).toLowerCase();
        let col = 'rgba(199,167,255,0.68)';
        if (p.includes('whatsapp')) col = 'rgba(37,211,102,0.75)';
        else if (p.includes('instagram')) col = 'rgba(225,48,108,0.75)';
        else if (p.includes('gmail') || p.includes('mail')) col = 'rgba(96,165,250,0.75)';
        else if (p.includes('dialer') || p.includes('telecom')) col = 'rgba(56,189,248,0.85)';
        document.documentElement.style.setProperty('--edge-color', col);
        rim.classList.remove('edge-alert'); void rim.offsetWidth; rim.classList.add('edge-alert');
    };

    SB.syncSensorsNative = function () {
        const s = (SB.State.sensors) || {};
        if (window.AndroidBridge && window.AndroidBridge.configureSensors) {
            window.AndroidBridge.configureSensors(!!s.airWave, !!s.deskTap, !!s.gyroParallax, !!s.flipFaceDown);
        }
        if (window.AndroidBridge && window.AndroidBridge.setSensorTuning) {
            window.AndroidBridge.setSensorTuning(s.waveSens || 0.75, s.tapSens || 0.75, !!(SB.isSensorTesterOpen));
        }
        if (!s.gyroParallax) {
            document.documentElement.style.setProperty('--tilt-x', '0px');
            document.documentElement.style.setProperty('--tilt-y', '0px');
        }
    };

    function executeGestureAction(actionId, sourceLabel) {
        if (!actionId || actionId === 'none') return;
        const undoEnabled = !(SB.State.display && SB.State.display.gestureUndo === false);
        let undoFn = null;
        if (actionId === 'next') { SB.handleMusicCommand('next'); undoFn = () => SB.handleMusicCommand('prev'); }
        else if (actionId === 'prev') { SB.handleMusicCommand('prev'); undoFn = () => SB.handleMusicCommand('next'); }
        else if (actionId === 'playpause') { SB.handleMusicCommand('playpause'); undoFn = () => SB.handleMusicCommand('playpause'); }
        else if (actionId === 'aod') { SB.State.display.aodMode = !SB.State.display.aodMode; SB.applyVisualStyles(); undoFn = () => { SB.State.display.aodMode = !SB.State.display.aodMode; SB.applyVisualStyles(); }; }
        else if (actionId === 'next_layout') {
            const prevId = (SB.State.workspace && SB.State.workspace.layoutId) || 'ORIGINAL';
            const idx = (SB.WORKSPACE_LAYOUTS.findIndex(x => x.id === prevId) + 1) % SB.WORKSPACE_LAYOUTS.length;
            SB.animateLayoutTransition(() => SB.setWorkspaceLayout(SB.WORKSPACE_LAYOUTS[idx].id));
            undoFn = () => SB.animateLayoutTransition(() => SB.setWorkspaceLayout(prevId));
        } else if (actionId === 'wake_island') SB.wakeDynamicIsland(5000, true);
        else if (actionId === 'pomo_toggle') { SB.togglePomodoro(); undoFn = () => SB.togglePomodoro(); }

        lastUndoHistory = undoFn;
        const actObj = SB.GESTURE_ACTIONS.find(a => a.id === actionId);
        if (isMediaOrActivityActive()) SB.wakeDynamicIsland(4200);
        SB.showToast(`${sourceLabel}: ${actObj ? actObj.name : actionId}`, undoEnabled ? undoFn : null);
    }
    SB.executeGestureAction = executeGestureAction;

    window.onNativeSensorEvent = function (type, val) {
        if (type === 'SENSOR_DEBUG') {
            if (window.onSensorTesterSample) window.onSensorTesterSample(Math.floor(val / 1000), Math.round(val % 1000));
            return;
        }
        const gm = (SB.State.gestureMap) || { doubleWave: 'next', waveHold: 'prev', deskTap: 'playpause', twoFinger: 'playpause' };
        if (type === 'AIR_DOUBLE_WAVE' || type === 'AIR_WAVE') {
            const act = gm.doubleWave || 'next';
            if (window.onSensorTesterDetected) window.onSensorTesterDetected('Double Wave Detected ✓');
            if (act !== 'none') {
                if (SB.State.display && SB.State.display.aodMode) { SB.State.display.aodMode = false; SB.applyVisualStyles(); }
                executeGestureAction(act, 'Double Wave');
            }
        } else if (type === 'AIR_HOLD_BACK') {
            const act = gm.waveHold || 'prev';
            if (window.onSensorTesterDetected) window.onSensorTesterDetected('Wave & Hold Detected ✓');
            if (act !== 'none') executeGestureAction(act, 'Wave Hold');
        } else if (type === 'DESK_TAP') {
            const act = gm.deskTap || 'playpause';
            if (window.onSensorTesterDetected) window.onSensorTesterDetected('Desk Double-Tap Detected ✓');
            if (act !== 'none') {
                if (SB.State.display && SB.State.display.aodMode) { SB.State.display.aodMode = false; SB.applyVisualStyles(); }
                executeGestureAction(act, 'Desk Tap');
            }
        } else if (type === 'PARALLAX_XY') {
            const px = (Math.floor(val / 10000) / 500) - 1, py = ((val % 10000) / 500) - 1;
            if (SB.State.sensors && SB.State.sensors.gyroParallax) {
                document.documentElement.style.setProperty('--tilt-x', (px * 10).toFixed(2) + 'px');
                document.documentElement.style.setProperty('--tilt-y', (py * 8).toFixed(2) + 'px');
            }
        } else if (type === 'FLIP_DOWN') {
            flipWasPlaying = !!(SB.Playback && SB.Playback.isPlaying);
            if (flipWasPlaying) SB.handleMusicCommand('pause');
        } else if (type === 'FLIP_UP') {
            if (flipWasPlaying) { flipWasPlaying = false; SB.handleMusicCommand('play'); SB.showToast('Resumed playback'); }
        }
    };

    function getLiveLyricPair() {
        const p = SB.Playback;
        if (p.syncedLyrics && p.syncedLyrics.length) {
            let idx = 0; for (let i = 0; i < p.syncedLyrics.length; i++) if (p.progressMs >= p.syncedLyrics[i].ms) idx = i; else break;
            return { cur: p.syncedLyrics[idx].text || '', next: (p.syncedLyrics[idx + 1] && p.syncedLyrics[idx + 1].text) || '' };
        }
        return { cur: '', next: '' };
    }

    function pushRemoteTelemetry() {
        if (!(SB.State.webRemote && SB.State.webRemote.enabled)) return;
        if (!window.AndroidBridge || !window.AndroidBridge.pushWebRemoteState) return;
        try {
            const wsId = (SB.State.workspace && SB.State.workspace.layoutId) || 'ORIGINAL';
            const wsObj = (SB.WORKSPACE_LAYOUTS || []).find(l => l.id === wsId);
            const vol = window.AndroidBridge.getMediaVolumePercent ? window.AndroidBridge.getMediaVolumePercent() : 60;
            const lyr = getLiveLyricPair();
            const isSmart = !!(SB.Playback.smartShuffle || (SB.isSmartShuffleActive && SB.isSmartShuffleActive()));
            window.AndroidBridge.pushWebRemoteState(JSON.stringify({
                title: SB.Playback.title, artist: SB.Playback.artist, artwork: SB.Playback.artworkUrl || '',
                lyricCur: lyr.cur, lyricNext: lyr.next, isPlaying: !!SB.Playback.isPlaying,
                shuffle: !!SB.Playback.shuffle, smartShuffle: isSmart, liked: !!SB.Playback.liked, volume: vol,
                battery: SB.BatteryInfo ? SB.BatteryInfo.percentage : 100,
                workspace: wsObj ? wsObj.name : wsId, pomoPhase: pomo.phase, pomoTime: formatPomo(pomo.remainingSec),
                aod: !!(SB.State.display && SB.State.display.aodMode),
                rain: !!(SB.State.ambientSounds && SB.State.ambientSounds.rain > 0),
                jamResults: latestJamResults
            }));
        } catch (e) {}
    }

    window.onWebRemoteCommand = async function (action, payload) {
        if (action === 'playpause' || action === 'next' || action === 'prev' || action === 'shuffle' || action === 'repeat' || action === 'like') SB.handleMusicCommand(action);
        else if (action === 'jam_search') {
            const q = String(payload || '').trim();
            if (!q) { latestJamResults = []; pushRemoteTelemetry(); return; }
            const res = await SB.spotifyFetch(`/search?q=${encodeURIComponent(q)}&type=track&limit=6`);
            latestJamResults = ((res && res.tracks && res.tracks.items) || []).map(t => ({
                name: t.name,
                artist: (t.artists || []).map(a => a.name).join(', '),
                uri: t.uri,
                img: ((t.album && t.album.images && t.album.images[2]) || (t.album && t.album.images && t.album.images[0]) || {}).url || ''
            }));
            pushRemoteTelemetry();
            return;
        } else if (action === 'jam_queue') {
            if (payload) {
                await SB.spotifyFetch(`/me/player/queue?uri=${encodeURIComponent(payload)}`, { method: 'POST' });
                SB.showToast('Jam Remote: Added to Queue ✓');
            }
        } else if (action === 'jam_play') {
            if (payload) {
                await SB.spotifyFetch('/me/player/play', { method: 'PUT', body: JSON.stringify({ uris: [payload] }) });
                setTimeout(SB.pollSpotify, 350);
            }
        } else if (action === 'undo') { if (lastUndoHistory) { const fn = lastUndoHistory; lastUndoHistory = null; fn(); } }
        else if (action === 'lyrics') { SB.State.music.showLyrics = !SB.State.music.showLyrics; if (SB.State.music.showLyrics && SB.fetchSyncedLyrics) SB.fetchSyncedLyrics(SB.Playback.title, SB.Playback.artist); SB.renderMusicPlayer(); SB.saveState(); }
        else if (action === 'volume') { const pct = Math.max(0, Math.min(100, parseInt(payload, 10) || 0)); if (window.AndroidBridge && window.AndroidBridge.setMediaVolumePercent) window.AndroidBridge.setMediaVolumePercent(pct); if (navigator.onLine && SB.State.spotify && SB.State.spotify.accessToken) SB.spotifyFetch(`/me/player/volume?volume_percent=${pct}`, { method: 'PUT' }); }
        else if (action === 'brightness') { SB.State.display.brightness = Math.max(5, Math.min(100, parseInt(payload, 10) || 70)) / 100; SB.applyVisualStyles(); SB.saveState(); }
        else if (action === 'nav') {
            if (payload === 'music') SB.switchNavigation('left', 1); else if (payload === 'spotify') SB.switchNavigation('left', 2);
            else if (payload === 'clock') SB.switchNavigation('right', 1); else if (payload === 'stopwatch') SB.switchNavigation('right', 2);
            else if (payload === 'pomodoro') SB.switchNavigation('right', 3); else if (payload === 'history') SB.switchNavigation('right', 4);
        } else if (action === 'next_layout') {
            const cur = (SB.State.workspace && SB.State.workspace.layoutId) || 'ORIGINAL', idx = (SB.WORKSPACE_LAYOUTS.findIndex(x => x.id === cur) + 1) % SB.WORKSPACE_LAYOUTS.length, nextL = SB.WORKSPACE_LAYOUTS[idx];
            if (SB.animateLayoutTransition) SB.animateLayoutTransition(() => SB.setWorkspaceLayout(nextL.id), nextL.name); else SB.setWorkspaceLayout(nextL.id);
        } else if (action === 'next_music_layout') { if (SB.animateLayoutTransition) SB.animateLayoutTransition(() => SB.cycleMusicLayout(1)); else SB.cycleMusicLayout(1); }
        else if (action === 'next_clock_layout') { const nextFn = () => { SB.State.clock.layoutIndex = (SB.State.clock.layoutIndex + 1) % SB.CLOCK_LAYOUTS.length; if (SB.renderClockStage) SB.renderClockStage(); SB.saveState(); }; if (SB.animateLayoutTransition) SB.animateLayoutTransition(nextFn); else nextFn(); }
        else if (action === 'pomo_toggle') { SB.switchNavigation('right', 3); SB.togglePomodoro(); }
        else if (action === 'pomo_reset') { pomo.running = false; const pr = SB.POMO_PRESETS[pomo.presetIdx]; pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60; SB.renderPomodoroStage(); }
        else if (action === 'sw_toggle') { SB.switchNavigation('right', 2); if (window.AndroidBridge && window.AndroidBridge.stopwatchAction) { const st = JSON.parse(window.AndroidBridge.getStopwatchStatusJson() || '{}'); window.AndroidBridge.stopwatchAction(st.running ? 'PAUSE' : (st.elapsedMs > 0 ? 'RESUME' : 'START')); if (SB.renderStopwatchStage) SB.renderStopwatchStage(true); } }
        else if (action === 'sw_lap') { if (window.AndroidBridge && window.AndroidBridge.stopwatchAction) { window.AndroidBridge.stopwatchAction('LAP'); if (SB.renderStopwatchStage) SB.renderStopwatchStage(true); } }
        else if (action === 'toggle_aod') { SB.State.display.aodMode = !SB.State.display.aodMode; SB.applyVisualStyles(); SB.saveState(); }
        else if (action === 'toggle_rain') { const on = !!(SB.State.ambientSounds && SB.State.ambientSounds.rain > 0); SB.setSoundLayer('rain', on ? 0 : 65); SB.saveState(); SB.renderPomodoroStage(); }
        else if (action === 'wake_island') SB.wakeDynamicIsland(7000, true);
        else if (action === 'sticky') { if (!SB.State.desk) SB.State.desk = { timetable: [], stickyNote: '' }; SB.State.desk.stickyNote = String(payload || '').trim(); SB.saveState(); islandTab = 'main'; SB.wakeDynamicIsland(8000, true); SB.showToast(SB.State.desk.stickyNote ? 'Sticky Note pinned' : 'Sticky Note cleared'); }
        setTimeout(pushRemoteTelemetry, 120);
    };

    let lastAlarmKey = '';
    SB.tickDeskFeatures = function () {
        if (pomo.running) {
            pomo.remainingSec--;
            if (pomo.remainingSec <= 0) {
                const pr = SB.POMO_PRESETS[pomo.presetIdx], wasFocus = pomo.phase === 'FOCUS';
                if (wasFocus) { pomo.sessionsDone++; SB.showToast('Focus complete! Take a calm break'); SB.playCalmChime('focus_end'); }
                else { SB.showToast('Break complete! Ready for focus'); SB.playCalmChime('break_end'); }
                pomo.phase = wasFocus ? 'BREAK' : 'FOCUS';
                pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60;
                SB.renderPomodoroStage(); SB.wakeDynamicIsland(7000, true);
            } else patchPomodoroLive();
        }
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
                Object.keys(ambNodes).forEach(k => SB.setSoundLayer(k, 0));
                SB.showToast('Sleep Timer Complete');
            }
        }
        const al = SB.State.alarm || {}, sunOv = document.getElementById('sunrise-overlay');
        if (al.enabled && al.time) {
            const now = new Date(), [ah, am] = al.time.split(':').map(n => parseInt(n, 10) || 0);
            const diff = (ah * 60 + am) - (now.getHours() * 60 + now.getMinutes());
            if (sunOv) sunOv.style.opacity = (diff >= 0 && diff <= 15) ? String(((15 - diff) / 15) * 0.85) : '0';
            const key = now.toDateString() + ':' + al.time;
            if (diff === 0 && lastAlarmKey !== key) { lastAlarmKey = key; SB.playCalmChime('focus_end'); SB.handleMusicCommand('play'); SB.wakeDynamicIsland(12000, true); SB.showToast('Good Morning'); }
        } else if (sunOv) sunOv.style.opacity = '0';
        if (islandVisible && !chargeMorphActive) patchIslandLiveValues();
    };

    SB.updateBatteryTelemetry = function () {
        if (window.AndroidBridge && window.AndroidBridge.getDeviceBatteryJson) {
            try {
                SB.BatteryInfo = JSON.parse(window.AndroidBridge.getDeviceBatteryJson());
                SB.BatteryHistory.push(SB.BatteryInfo.watts || (SB.BatteryInfo.isCharging ? 5 : 0));
                if (SB.BatteryHistory.length > 20) SB.BatteryHistory.shift();
                const cfg = SB.State.island || { chargingMorph: true };
                if (wasChargingState === false && SB.BatteryInfo.isCharging && cfg.chargingMorph !== false) {
                    SB.triggerChargingMorphDemo();
                }
                wasChargingState = !!SB.BatteryInfo.isCharging;
            } catch (e) {}
        }
    };

    SB.initDeskFeatures = function () {
        SB.hideDynamicIsland(true);
        const unlock = () => ensureAudioCtx();
        document.addEventListener('touchstart', unlock, { passive: true });
        document.addEventListener('mousedown', unlock, { passive: true });

        const camZone = document.getElementById('camera-wake-zone');
        if (camZone) {
            const wake = (e) => { e.stopPropagation(); SB.haptic('LIGHT'); SB.wakeDynamicIsland(undefined, true); };
            camZone.addEventListener('click', wake); camZone.addEventListener('touchstart', wake, { passive: true });
        }

        const diEl = document.getElementById('dynamic-island');
        if (diEl) {
            let sx = 0, sy = 0, holdTimer = null, holdTriggered = false;
            diEl.addEventListener('touchstart', (e) => {
                if (!e.touches[0]) return;
                if (e.target && e.target.closest && e.target.closest('#di-open-modes')) return;
                sx = e.touches[0].clientX; sy = e.touches[0].clientY; holdTriggered = false;
                clearTimeout(holdTimer);
                if (!islandExpanded) holdTimer = setTimeout(() => { holdTriggered = true; openIslandRadialFan(); }, 360);
            }, { passive: true });
            diEl.addEventListener('touchmove', (e) => {
                if (!e.touches[0]) return;
                if (!holdTriggered && (Math.abs(e.touches[0].clientX - sx) > 14 || Math.abs(e.touches[0].clientY - sy) > 14)) clearTimeout(holdTimer);
                if (radialOpen) {
                    const hit = document.elementFromPoint(e.touches[0].clientX, e.touches[0].clientY);
                    document.querySelectorAll('.di-fan-orb').forEach(o => o.classList.toggle('hot', !!(hit && hit.closest && hit.closest('[data-fan]') === o)));
                }
            }, { passive: true });
            diEl.addEventListener('touchend', (e) => {
                clearTimeout(holdTimer);
                if (e.target && e.target.closest && e.target.closest('#di-open-modes')) return;
                if (radialOpen && e.changedTouches[0]) {
                    const hit = document.elementFromPoint(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
                    const orb = hit && hit.closest && hit.closest('[data-fan]');
                    closeIslandRadialFan(orb ? orb.dataset.fan : '');
                    return;
                }
                if (!e.changedTouches[0] || islandExpanded) return;
                const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
                if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
                    ignoreNextIslandClickUntil = Date.now() + 450;
                    SB.haptic(); SB.handleMusicCommand(dx < 0 ? 'next' : 'prev'); SB.wakeDynamicIsland(4500, true);
                } else if (Math.abs(dy) > 28 && Math.abs(dy) > Math.abs(dx)) {
                    ignoreNextIslandClickUntil = Date.now() + 450;
                    if (dy < 0) { islandCarouselPage = (islandCarouselPage + 1) % 4; SB.haptic('LIGHT'); SB.wakeDynamicIsland(6000, true); }
                    else { islandExpanded = true; clearTimeout(islandHideTimer); SB.haptic(); SB.renderDynamicIsland(true); }
                }
            }, { passive: true });
        }

        document.addEventListener('click', () => {
            if (Date.now() < ignoreNextIslandClickUntil) return;
            if (islandExpanded) {
                islandExpanded = false;
                if (isMediaOrActivityActive()) SB.wakeDynamicIsland(3500);
                else SB.hideDynamicIsland(true);
            }
        });

        const root = document.getElementById('spatial-root');
        if (root) {
            let maxFingers = 0;
            root.addEventListener('touchstart', (e) => { maxFingers = Math.max(maxFingers, e.touches.length); }, { passive: true });
            root.addEventListener('touchend', (e) => {
                if (e.touches.length === 0 && maxFingers === 2) {
                    const act = (SB.State.gestureMap && SB.State.gestureMap.twoFinger) || 'playpause';
                    if (act !== 'none') { SB.haptic(); executeGestureAction(act, '2-Finger Tap'); }
                }
                if (e.touches.length === 0) maxFingers = 0;
            }, { passive: true });
        }

        setInterval(() => {
            if (SB.State.display && SB.State.display.oledOrbit) {
                document.documentElement.style.setProperty('--oled-shift-x', Math.floor((Math.random() - 0.5) * 6) + 'px');
                document.documentElement.style.setProperty('--oled-shift-y', Math.floor((Math.random() - 0.5) * 6) + 'px');
            }
        }, 60000);

        if (SB.State.webRemote && SB.State.webRemote.enabled && window.AndroidBridge && window.AndroidBridge.startWebRemote) window.AndroidBridge.startWebRemote();
        SB.syncSensorsNative();
        SB.renderPomodoroStage();
        SB.refreshWeather();
        SB.updateBatteryTelemetry();
        setInterval(SB.tickDeskFeatures, 1000);
        setInterval(stepSpatialAudioOrbit, 60);
        setInterval(pushRemoteTelemetry, 1200);
        setInterval(SB.updateBatteryTelemetry, 1500);
        setInterval(SB.refreshWeather, 900000);
    };
})(window.SB = window.SB || {});
