(function (SB) {
    'use strict';

    const I = {
        prev: '<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="6" y2="18"/><polygon points="18,6 9,12 18,18" fill="currentColor" stroke="none"/></svg>',
        next: '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="18" y2="18"/><polygon points="6,6 15,12 6,18" fill="currentColor" stroke="none"/></svg>',
        play: '<svg viewBox="0 0 24 24"><polygon points="7,5 20,12 7,19" fill="currentColor" stroke="none"/></svg>',
        pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.5" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1.5" fill="currentColor" stroke="none"/></svg>',
        heart: '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
        x: '<svg viewBox="0 0 24 24"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>',
        shield: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z"/></svg>',
        pen: '<svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
        calc: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3"/><line x1="8" y1="7" x2="16" y2="7"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="16" r="1"/><circle cx="15" cy="16" r="1"/></svg>',
        cloud: '<svg viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
        bolt: '<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
        clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
        drop: '<svg viewBox="0 0 24 24"><path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.4 0z"/></svg>',
        moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
        note: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="14" y2="13"/></svg>',
        cal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
        music: '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
    };

    SB.COMPANIONS = [
        { id: 'none', name: 'Off', filePrefix: '' },
        { id: 'dragon', name: 'Dragon', filePrefix: 'obsidian_dragon' },
        { id: 'fox', name: 'Fox', filePrefix: 'fox_rogue_warrior' },
        { id: 'cat', name: 'Cyber Cat', filePrefix: 'cyber_cat' },
        { id: 'astro', name: 'Astronaut', filePrefix: 'astronaut' },
        { id: 'ember', name: 'Spirit Ember', filePrefix: 'spirit_ember' },
        { id: 'bot', name: 'Cube Bot', filePrefix: 'mini_cube_bot' },
        { id: 'slime', name: 'Pixel Slime', filePrefix: 'pixel_slime' },
        { id: 'planet', name: 'Ringed Planet', filePrefix: 'ringed_planet' }
    ];

    SB.LIVING_EFFECTS = [
        { id: 'OFF', name: 'Off' },
        { id: 'RAINY_GLASS', name: 'Rainy Glass' },
        { id: 'STARFIELD_WARP', name: '3D Starfield' },
        { id: 'BREATHING_ORB', name: 'Breathing Orb' },
        { id: 'AUTO_WEATHER', name: 'Weather Sync' }
    ];

    SB.POMO_PRESETS = [
        { id: '25_5', label: '25 / 5', focusMin: 25, breakMin: 5, bonusXp: 30 },
        { id: '50_10', label: '50 / 10', focusMin: 50, breakMin: 10, bonusXp: 65 },
        { id: '90_20', label: '90 / 20', focusMin: 90, breakMin: 20, bonusXp: 120 },
        { id: '15_3', label: '15 / 3', focusMin: 15, breakMin: 3, bonusXp: 18 }
    ];

    SB.WeatherData = { tempC: null, code: 0, desc: 'Clear', aqi: null };
    SB.BatteryInfo = { percentage: 100, isCharging: false, tempC: 30, currentMa: 0, watts: 0 };
    SB.BatteryHistory = [];
    SB.FocusVault = [];

    let pomo = { presetIdx: 0, phase: 'FOCUS', running: false, remainingSec: 25 * 60 };
    let sleepTimer = { active: false, remainingSec: 0, totalSec: 0, origVol: 60 };
    let audioCtx = null, ambNodes = {}, ambMasterGain = null;
    let islandVisible = false, islandExpanded = false, islandHideTimer = null, islandTab = 'main';
    let lastRenderedIslandMode = '';
    let cardFlip = false, cardIdx = 0;
    let calcExpr = '0';
    let flipWasPlaying = false;

    let compState = {
        xPct: 74, yPct: 58, moving: false, flipped: false,
        dragging: false, trickUntil: 0, alertUntil: 0, petUntil: 0,
        lastPoseKey: '', lastSwElapsedSeen: 0, roamTimer: null
    };
    const spriteCache = {};

    function ensureStudyState() {
        if (!SB.State.study) {
            SB.State.study = {
                dailyTargetMin: 360,
                lifetimeXp: 0,
                todayDate: new Date().toDateString(),
                todayMin: 0,
                streakDays: 0,
                lastStreakDate: '',
                bondXp: 0,
                nightXp: 0,
                morningXp: 0,
                focusXp: 0,
                pomoDone: 0
            };
        }
        const today = new Date().toDateString();
        if (SB.State.study.todayDate !== today) {
            SB.State.study.todayDate = today;
            SB.State.study.todayMin = 0;
            SB.saveState();
        }
        return SB.State.study;
    }

    function getEvolutionInfo() {
        const s = ensureStudyState();
        const hours = s.lifetimeXp / 60;
        let stage = 1, name = 'Baby', minH = 0, maxH = 5;
        if (hours >= 120) { stage = 4; name = 'Apex'; minH = 120; maxH = 200; }
        else if (hours >= 60) { stage = 4; name = 'Adult'; minH = 60; maxH = 120; }
        else if (hours >= 25) { stage = 3; name = 'Teen'; minH = 25; maxH = 60; }
        else if (hours >= 5) { stage = 2; name = 'Young'; minH = 5; maxH = 25; }
        const pct = hours >= 120 ? 100 : Math.min(100, Math.max(0, ((hours - minH) / (maxH - minH)) * 100));
        const dailyPct = Math.min(100, (s.todayMin / Math.max(1, s.dailyTargetMin)) * 100);
        const aura = (s.nightXp >= s.morningXp && s.nightXp >= s.focusXp) ? 'Void Violet'
            : (s.morningXp >= s.focusXp ? 'Solar Gold' : 'Cyber Cyan');
        const auraHex = aura === 'Void Violet' ? '#A855F7' : (aura === 'Solar Gold' ? '#FBBF24' : '#38BDF8');
        return { stage, name, hours, pct, dailyPct, todayMin: s.todayMin, targetMin: s.dailyTargetMin, streak: s.streakDays, bond: Math.floor(s.bondXp / 20) + 1, aura, auraHex, isApex: hours >= 120 };
    }
    SB.getEvolutionInfo = getEvolutionInfo;

    SB.awardStudyXp = function (mins, source, bonusOnly) {
        const s = ensureStudyState();
        const mult = s.streakDays >= 7 ? 1.5 : (s.streakDays >= 3 ? 1.25 : 1.0);
        const gained = mins * mult;
        s.lifetimeXp += gained;
        if (!bonusOnly) s.todayMin += mins;
        const hr = new Date().getHours();
        if (hr >= 22 || hr < 5) s.nightXp += gained;
        else if (hr >= 5 && hr < 11) s.morningXp += gained;
        else s.focusXp += gained;
        if (source === 'bond') s.bondXp += mins;
        if (s.todayMin >= s.dailyTargetMin && s.lastStreakDate !== s.todayDate) {
            s.streakDays += 1;
            s.lastStreakDate = s.todayDate;
            SB.showToast('Daily ' + Math.round(s.dailyTargetMin / 60) + 'h Goal Complete · ' + s.streakDays + 'd Streak');
        }
        SB.saveState();
    };

    function resolveSpriteUrl(charId, pose, onFound) {
        const item = SB.COMPANIONS.find(c => c.id === charId) || { filePrefix: charId };
        const prefix = item.filePrefix || charId;
        const poseMap = {
            idle: 'idle',
            fly: 'fly_roam',
            sleep: 'sleep',
            music: 'music_vibe',
            trick: 'trick_power',
            apex: 'apex_evolution'
        };
        const suffix = poseMap[pose] || 'idle';
        const key = prefix + '_' + suffix;
        if (spriteCache[key] !== undefined) { onFound(spriteCache[key]); return; }

        const exts = ['png', 'webp', 'gif'];
        let i = 0;
        const tryNext = () => {
            if (i >= exts.length) {
                if (pose !== 'idle') {
                    resolveSpriteUrl(charId, 'idle', onFound);
                } else {
                    spriteCache[key] = '';
                    onFound('');
                }
                return;
            }
            const url = 'companions/' + prefix + '_' + suffix + '.' + exts[i++];
            const img = new Image();
            img.onload = () => { spriteCache[key] = url; onFound(url); };
            img.onerror = tryNext;
            img.src = url;
        };
        tryNext();
    }

    function fallbackSvg(id) {
        return '<svg viewBox="0 0 64 64" width="60" height="60" style="filter:drop-shadow(0 0 12px rgba(168,85,247,0.75));"><path d="M18 34 L4 18 L15 44 Z" fill="#181226" stroke="#A855F7" stroke-width="1.6"/><path d="M46 34 L60 18 L49 44 Z" fill="#181226" stroke="#A855F7" stroke-width="1.6"/><circle cx="32" cy="30" r="14" fill="#0B0912" stroke="#C084FC" stroke-width="1.6"/><circle cx="26" cy="29" r="2.6" fill="#E9D5FF"/><circle cx="38" cy="29" r="2.6" fill="#E9D5FF"/><text x="32" y="56" fill="#C7A7FF" font-size="8" text-anchor="middle">' + id.toUpperCase() + '</text></svg>';
    }

    function getActivePose() {
        const evo = getEvolutionInfo();
        const now = Date.now();
        if (now < compState.trickUntil) return 'trick';
        if (compState.moving || compState.dragging) return 'fly';
        if (SB.Playback && SB.Playback.isPlaying) return 'music';
        const hr = new Date().getHours();
        if (hr >= 23 || hr < 6) return 'sleep';
        if (evo.isApex) return 'apex';
        return 'idle';
    }

    SB.renderCompanion = function (force) {
        const mount = document.getElementById('desk-companion-mount');
        if (!mount) return;
        const cfg = SB.State.companion || { id: 'dragon', roam: true };
        if (cfg.id === 'none') { mount.classList.add('hidden'); return; }
        mount.classList.remove('hidden');

        const evo = getEvolutionInfo();
        const pose = getActivePose();
        const poseKey = cfg.id + ':' + pose + ':' + evo.stage + ':' + evo.auraHex;
        mount.classList.remove('stage-1', 'stage-2', 'stage-3', 'stage-4');
        mount.classList.add('stage-' + evo.stage);
        mount.classList.toggle('sleeping', pose === 'sleep');
        mount.classList.toggle('flipped', compState.flipped);

        if (!force && compState.lastPoseKey === poseKey) return;
        compState.lastPoseKey = poseKey;

        const dash = ((evo.pct / 100) * 282).toFixed(1);
        const ringHtml = '<svg class="companion-xp-ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.08)" stroke-width="2" fill="none"/><circle cx="50" cy="50" r="45" stroke="' + evo.auraHex + '" stroke-width="2.4" fill="none" stroke-dasharray="' + dash + ' 282" transform="rotate(-90 50 50)" stroke-linecap="round"/></svg><div class="companion-trick-burst ' + (pose === 'trick' ? 'fire' : '') + '" style="border-color:' + evo.auraHex + ';"></div>';

        resolveSpriteUrl(cfg.id, pose, (url) => {
            const art = url
                ? '<img src="' + url + '" alt="' + cfg.id + '" draggable="false" style="width:100%;height:100%;object-fit:contain;pointer-events:none;filter:drop-shadow(0 6px 14px rgba(0,0,0,0.75)) drop-shadow(0 0 10px ' + evo.auraHex + '66);"/>'
                : fallbackSvg(cfg.id);
            mount.innerHTML = ringHtml + '<div class="desk-companion-inner">' + art + '</div>';
        });
    };

    function roamStep() {
        const cfg = SB.State.companion || { id: 'dragon', roam: true };
        if (cfg.id === 'none' || cfg.roam === false || compState.dragging) return;
        if (getActivePose() === 'sleep') return;
        const targets = [
            { x: 76, y: 18 }, { x: 84, y: 58 }, { x: 56, y: 18 },
            { x: 22, y: 18 }, { x: 14, y: 60 }, { x: 58, y: 66 }, { x: 78, y: 74 }
        ];
        const next = targets[Math.floor(Math.random() * targets.length)];
        compState.flipped = next.x > compState.xPct;
        compState.xPct = next.x; compState.yPct = next.y;
        const mount = document.getElementById('desk-companion-mount');
        if (mount) {
            compState.moving = true;
            mount.style.left = next.x + 'vw';
            mount.style.top = next.y + 'vh';
            SB.renderCompanion(true);
            setTimeout(() => { compState.moving = false; SB.renderCompanion(true); }, 2400);
        }
    }

    function initCompanionInteractions() {
        const mount = document.getElementById('desk-companion-mount');
        if (!mount) return;
        let sx = 0, sy = 0, startL = 0, startT = 0, moved = false, lastTap = 0;
        const getPt = (e) => (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;

        mount.addEventListener('pointerdown', (e) => {
            e.stopPropagation();
            const pt = getPt(e);
            sx = pt.clientX; sy = pt.clientY;
            const rect = mount.getBoundingClientRect();
            startL = rect.left; startT = rect.top;
            moved = false; compState.dragging = true;
            mount.classList.add('dragging');
            if (mount.setPointerCapture) mount.setPointerCapture(e.pointerId);
        });
        mount.addEventListener('pointermove', (e) => {
            if (!compState.dragging) return;
            const pt = getPt(e);
            const dx = pt.clientX - sx, dy = pt.clientY - sy;
            if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
            if (moved) {
                mount.style.left = Math.max(4, Math.min(window.innerWidth - 96, startL + dx)) + 'px';
                mount.style.top = Math.max(4, Math.min(window.innerHeight - 96, startT + dy)) + 'px';
            }
        });
        mount.addEventListener('pointerup', () => {
            if (!compState.dragging) return;
            compState.dragging = false; mount.classList.remove('dragging');
            if (moved) {
                const r = mount.getBoundingClientRect();
                compState.xPct = (r.left / window.innerWidth) * 100;
                compState.yPct = (r.top / window.innerHeight) * 100;
                SB.renderCompanion(true);
            } else {
                const now = Date.now();
                if (now - lastTap < 360) {
                    compState.trickUntil = now + 2200;
                    SB.awardStudyXp(0.5, 'bond', true);
                    SB.haptic('STRONG');
                    SB.renderCompanion(true);
                    const evo = getEvolutionInfo();
                    SB.showToast((SB.State.companion.id || 'Dragon').toUpperCase() + ' · ' + evo.name + ' (' + evo.hours.toFixed(1) + 'h)');
                    setTimeout(() => SB.renderCompanion(true), 2300);
                } else {
                    compState.petUntil = now + 1500;
                    SB.awardStudyXp(0.2, 'bond', true);
                    SB.haptic('LIGHT');
                    const evo = getEvolutionInfo();
                    SB.showToast(evo.name + ' · ' + Math.round(evo.todayMin) + 'm / ' + Math.round(evo.targetMin / 60) + 'h today');
                }
                lastTap = now;
            }
        });

        clearInterval(compState.roamTimer);
        compState.roamTimer = setInterval(roamStep, 9000);
    }

    function ensureAudioCtx() {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
        if (!ambMasterGain) { ambMasterGain = audioCtx.createGain(); ambMasterGain.gain.value = 1.0; ambMasterGain.connect(audioCtx.destination); }
    }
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
                const len = audioCtx.sampleRate * 3;
                const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
                const data = buf.getChannelData(0);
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
                src.connect(filter); filter.connect(gain); gain.connect(ambMasterGain);
                src.start();
                ambNodes[key] = { src, gain };
            }
            ambNodes[key].gain.gain.value = (vol0to100 / 100) * 0.9;
        } catch (e) {}
    };

    function formatPomo(sec) { return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
    SB.togglePomodoro = function () { pomo.running = !pomo.running; SB.renderPomodoroStage(); };
    SB.renderPomodoroStage = function () {
        const stage = document.getElementById('pomodoro-stage'); if (!stage) return;
        const preset = SB.POMO_PRESETS[pomo.presetIdx] || SB.POMO_PRESETS[0];
        const amb = SB.State.ambientSounds || { rain: 0, brown: 0, crackle: 0, ocean: 0 };
        const evo = getEvolutionInfo();
        stage.innerHTML = `
            <div style="width:100%;display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:11px;letter-spacing:0.18em;color:var(--accent-primary);">POMODORO // ${pomo.phase}</span>
                <span style="font-size:11px;color:${evo.auraHex};">${evo.name} · ${evo.hours.toFixed(1)}h</span>
            </div>
            <div class="pomo-preset-row">${SB.POMO_PRESETS.map((p, i) => `<button class="sp-chip ${pomo.presetIdx === i ? 'active' : ''}" data-pp="${i}">${p.label}</button>`).join('')}</div>
            <div style="text-align:center;">
                <div id="pomo-digits" class="clock-digits" style="font-size:clamp(46px,9vw,78px);">${formatPomo(pomo.remainingSec)}</div>
                <div style="display:flex;gap:10px;justify-content:center;margin-top:10px;">
                    <button class="lux-btn lux-btn-accent" id="pomo-pp">${pomo.running ? 'Pause' : 'Start'}</button>
                    <button class="lux-btn" id="pomo-rst">Reset</button>
                    <button class="lux-btn" id="pomo-swp">${pomo.phase === 'FOCUS' ? 'Break' : 'Focus'}</button>
                </div>
            </div>
            <div class="control-group" style="width:100%;margin-bottom:0;">
                <div style="font-size:10.5px;letter-spacing:0.14em;color:var(--accent-ice);margin-bottom:8px;">AMBIENT SOUND MIXER</div>
                ${[['rain', 'Rain'], ['brown', 'Brown Noise'], ['crackle', 'Vinyl Crackle'], ['ocean', 'Ocean Waves']].map(([k, lbl]) => `
                <div class="control-row" style="margin-bottom:7px;"><span>${lbl}</span><input type="range" min="0" max="100" value="${amb[k] || 0}" data-amb="${k}" style="width:130px;"/></div>`).join('')}
            </div>`;
        stage.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => {
            pomo.presetIdx = parseInt(b.dataset.pp, 10); pomo.running = false; pomo.phase = 'FOCUS';
            pomo.remainingSec = SB.POMO_PRESETS[pomo.presetIdx].focusMin * 60; SB.haptic(); SB.renderPomodoroStage();
        });
        document.getElementById('pomo-pp').onclick = () => { SB.haptic(); SB.togglePomodoro(); };
        document.getElementById('pomo-rst').onclick = () => { pomo.running = false; const pr = SB.POMO_PRESETS[pomo.presetIdx]; pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60; SB.haptic(); SB.renderPomodoroStage(); };
        document.getElementById('pomo-swp').onclick = () => { pomo.running = false; pomo.phase = pomo.phase === 'FOCUS' ? 'BREAK' : 'FOCUS'; const pr = SB.POMO_PRESETS[pomo.presetIdx]; pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60; SB.haptic(); SB.renderPomodoroStage(); };
        stage.querySelectorAll('[data-amb]').forEach(sl => sl.oninput = (e) => { SB.setSoundLayer(sl.dataset.amb, parseInt(e.target.value, 10)); SB.saveState(); });
    };

    function applyIslandClasses() {
        const el = document.getElementById('dynamic-island'), cam = document.getElementById('camera-wake-zone');
        if (!el) return;
        const cfg = SB.State.island || { finish: 'satin', size: 'standard', align: 'center', visibility: 'camera', autoHideSec: 6 };
        ['matte', 'satin', 'glass', 'stealth'].forEach(f => el.classList.remove('di-finish-' + f));
        ['compact', 'standard', 'wide'].forEach(s => el.classList.remove('di-size-' + s));
        ['center', 'left', 'right'].forEach(a => { el.classList.remove('di-align-' + a); if (cam) cam.classList.remove('di-align-' + a); });
        el.classList.add('di-finish-' + (cfg.finish || 'satin'), 'di-size-' + (cfg.size || 'standard'), 'di-align-' + (cfg.align || 'center'));
        if (cam) cam.classList.add('di-align-' + (cfg.align || 'center'));
    }
    SB.applyIslandClasses = applyIslandClasses;

    SB.wakeDynamicIsland = function (autoHideMs) {
        const el = document.getElementById('dynamic-island'); if (!el) return;
        const cfg = SB.State.island || { autoHideSec: 6 };
        applyIslandClasses();
        islandVisible = true;
        SB.renderDynamicIsland(true);
        clearTimeout(islandHideTimer);
        const ms = autoHideMs !== undefined ? autoHideMs : ((cfg.autoHideSec || 6) * 1000);
        if (!islandExpanded && ms > 0 && cfg.visibility !== 'always') {
            islandHideTimer = setTimeout(() => { if (!islandExpanded) SB.hideDynamicIsland(); }, ms);
        }
    };
    SB.hideDynamicIsland = function () {
        const cfg = SB.State.island || { visibility: 'camera' };
        islandExpanded = false; lastRenderedIslandMode = '';
        if (cfg.visibility === 'always') { SB.renderDynamicIsland(true); return; }
        islandVisible = false;
        const el = document.getElementById('dynamic-island');
        if (el) { el.classList.add('island-hidden'); el.classList.remove('island-expanded'); }
    };

    function batterySparklineSVG() {
        const pts = SB.BatteryHistory.slice(-14); if (pts.length < 2) return '';
        const max = Math.max(5, ...pts);
        return '<svg viewBox="0 0 60 18" width="52" height="14" style="stroke:#4ADE80;fill:none;stroke-width:1.6;"><polyline points="' + pts.map((v, i) => (i / (pts.length - 1) * 58).toFixed(1) + ',' + (16 - (v / max) * 14).toFixed(1)).join(' ') + '"/></svg>';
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
        const p = SB.Playback, b = SB.BatteryInfo, evo = getEvolutionInfo();
        const pf = document.getElementById('di-prog-fill'); if (pf) pf.style.width = (p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0).toFixed(1) + '%';
        const pl = document.getElementById('di-pomo-lbl'); if (pl) pl.textContent = formatPomo(pomo.remainingSec) + (pomo.running ? ' Pause' : ' Focus');
        const bl = document.getElementById('di-batt-lbl'); if (bl) bl.textContent = b.percentage + '% · ' + b.tempC + 'C' + (b.watts > 0 ? ' · ' + b.watts + 'W' : '');
        const el = document.getElementById('di-evo-lbl'); if (el) el.textContent = evo.name + ' · ' + evo.hours.toFixed(1) + 'h · Today ' + Math.round(evo.todayMin) + 'm/' + Math.round(evo.targetMin / 60) + 'h';
        const rt = document.getElementById('di-compact-right'); if (rt) rt.textContent = pomo.running ? formatPomo(pomo.remainingSec) : (sleepTimer.active ? Math.ceil(sleepTimer.remainingSec / 60) + 'm' : (SB.WeatherData.tempC !== null ? Math.round(SB.WeatherData.tempC) + 'C' : b.percentage + '%'));
    }

    function initScratchpad() {
        const cv = document.getElementById('di-sketch-cv'); if (!cv) return;
        const ctx = cv.getContext('2d');
        ctx.strokeStyle = '#E8DCFF'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
        let drawing = false;
        const pos = (e) => { const r = cv.getBoundingClientRect(); const t = (e.touches && e.touches[0]) || e; return { x: (t.clientX - r.left) * (cv.width / r.width), y: (t.clientY - r.top) * (cv.height / r.height) }; };
        const start = (e) => { e.stopPropagation(); drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
        const move = (e) => { if (!drawing) return; e.preventDefault(); e.stopPropagation(); const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); };
        const end = () => { drawing = false; };
        cv.addEventListener('pointerdown', start); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
        document.getElementById('di-sk-clr').onclick = () => ctx.clearRect(0, 0, cv.width, cv.height);
    }

    SB.renderDynamicIsland = function (force) {
        const el = document.getElementById('dynamic-island'); if (!el) return;
        applyIslandClasses();
        el.classList.toggle('island-hidden', !islandVisible);
        el.classList.toggle('island-expanded', islandExpanded);
        if (!islandVisible) return;

        const modeKey = islandExpanded ? ('exp:' + islandTab) : 'compact';
        if (!force && lastRenderedIslandMode === modeKey) { patchIslandLiveValues(); return; }
        lastRenderedIslandMode = modeKey;

        const p = SB.Playback, b = SB.BatteryInfo, w = SB.WeatherData, evo = getEvolutionInfo();
        const pct = p.durationMs > 0 ? Math.min(100, (p.progressMs / p.durationMs) * 100) : 0;

        if (!islandExpanded) {
            const shieldOn = !!(SB.State.island && SB.State.island.focusShield);
            el.innerHTML = `
                <div class="di-compact-row">
                    <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                        <img src="${p.artworkUrl || 'standby_logo.png'}" style="width:28px;height:28px;border-radius:8px;object-fit:cover;"/>
                        <span style="font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px;">${SB.escapeHtml(p.title)}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:9px;flex-shrink:0;">
                        ${shieldOn ? '<span style="color:#C7A7FF;display:inline-flex;width:14px;height:14px;">' + I.shield + '</span>' : ''}
                        <span id="di-compact-right" style="font-size:11px;color:#A8D8FF;">${pomo.running ? formatPomo(pomo.remainingSec) : (w.tempC !== null ? Math.round(w.tempC) + 'C' : b.percentage + '%')}</span>
                        <div class="eq-bars ${p.isPlaying ? 'playing' : ''}" style="height:12px;"><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>
                    </div>
                </div>`;
            el.onclick = (e) => { e.stopPropagation(); islandExpanded = true; clearTimeout(islandHideTimer); SB.haptic(); SB.renderDynamicIsland(true); };
            return;
        }

        const rainOn = !!(SB.State.ambientSounds && SB.State.ambientSounds.rain > 0);
        const shieldOn = !!(SB.State.island && SB.State.island.focusShield);
        const tabRow = '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:10px;"><div style="display:flex;gap:5px;flex-wrap:wrap;">' +
            [['main','Live'], ['vault','Vault ('+SB.FocusVault.length+')'], ['sketch','Sketch'], ['calc','Calc']].map(([k, lbl]) => '<button class="di-chip btn ' + (islandTab === k ? 'active' : '') + '" data-ditab="' + k + '">' + lbl + '</button>').join('') +
            '</div><button class="lux-icon-btn" id="di-close" style="width:28px;height:28px;">' + I.x + '</button></div>';

        let bodyHtml = '';
        if (islandTab === 'vault') {
            bodyHtml = '<div class="control-row" style="margin-bottom:10px;"><span>Focus Shield (hold alerts silently)</span><button class="di-chip btn ' + (shieldOn ? 'active' : '') + '" id="di-shield-tog">' + I.shield + '<span>' + (shieldOn ? 'Shield On' : 'Shield Off') + '</span></button></div>' +
                (SB.FocusVault.length ? SB.FocusVault.slice(0, 5).map(n => '<div style="padding:7px 10px;border-radius:10px;background:rgba(255,255,255,0.04);margin-bottom:6px;font-size:11.5px;"><strong>' + SB.escapeHtml(n.appName) + '</strong>: ' + SB.escapeHtml(n.title) + '</div>').join('') + '<button class="di-chip btn" id="di-vault-clr">Clear Vault</button>' : '<div style="font-size:12px;color:#8F95A6;padding:12px 4px;">No held notifications in vault.</div>');
        } else if (islandTab === 'sketch') {
            bodyHtml = '<canvas id="di-sketch-cv" width="460" height="160" style="width:100%;height:150px;background:#060608;border:1px solid rgba(255,255,255,0.12);border-radius:16px;touch-action:none;"></canvas><div style="display:flex;justify-content:flex-end;margin-top:8px;"><button class="di-chip btn" id="di-sk-clr">Clear Sketch</button></div>';
        } else if (islandTab === 'calc') {
            const keys = ['7','8','9','/','4','5','6','*','1','2','3','-','C','0','.','+','='];
            bodyHtml = '<div id="di-calc-disp" style="padding:10px 14px;border-radius:12px;background:#060608;border:1px solid rgba(255,255,255,0.1);font-family:\'JetBrains Mono\',monospace;font-size:18px;text-align:right;margin-bottom:8px;">' + SB.escapeHtml(calcExpr) + '</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">' + keys.map(k => '<button class="di-chip btn" style="justify-content:center;padding:8px;' + (k==='='?'grid-column:span 4;background:rgba(199,167,255,0.25);':'') + '" data-ck="' + k + '">' + k + '</button>').join('') + '</div>';
        } else {
            const sticky = (SB.State.desk && SB.State.desk.stickyNote) || '';
            const cards = (SB.State.desk && SB.State.desk.flashcards) || [];
            const activeCard = cards.length ? cards[cardIdx % cards.length] : null;
            const nextEvt = getNextTimetableText();
            bodyHtml = `
                <div class="di-hero-strip">
                    <img src="${p.artworkUrl || 'standby_logo.png'}" style="width:48px;height:48px;border-radius:12px;object-fit:cover;"/>
                    <div style="flex:1;min-width:0;"><div style="font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(p.title)}</div><div style="font-size:11px;color:#9EA3B2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${SB.escapeHtml(p.artist)}</div></div>
                    <div style="display:flex;gap:6px;">
                        <button class="lux-icon-btn" id="di-prev" style="width:30px;height:30px;">${I.prev}</button>
                        <button class="lux-icon-btn active-state" id="di-pp" style="width:36px;height:36px;">${p.isPlaying ? I.pause : I.play}</button>
                        <button class="lux-icon-btn" id="di-next" style="width:30px;height:30px;">${I.next}</button>
                    </div>
                </div>
                <div class="progress-rail" style="height:4px;margin:8px 0 4px;"><div class="progress-fill" id="di-prog-fill" style="width:${pct.toFixed(1)}%;"></div></div>
                <div class="di-growth-strip">
                    <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:5px;">
                        <span id="di-evo-lbl" style="color:${evo.auraHex};font-weight:600;">${evo.name} · ${evo.hours.toFixed(1)}h · Today ${Math.round(evo.todayMin)}m/${Math.round(evo.targetMin / 60)}h</span>
                        <span style="color:#9EA3B2;">${evo.streak}d Streak</span>
                    </div>
                    <div class="progress-rail" style="height:4px;"><div style="height:100%;width:${evo.dailyPct.toFixed(1)}%;background:${evo.auraHex};border-radius:999px;"></div></div>
                </div>
                <div class="di-chip-row">
                    ${w.tempC !== null ? '<span class="di-chip">' + I.cloud + '<span>' + Math.round(w.tempC) + 'C ' + SB.escapeHtml(w.desc) + (w.aqi ? ' · AQI ' + w.aqi : '') + '</span></span>' : ''}
                    <span class="di-chip">${I.bolt}<span id="di-batt-lbl">${b.percentage}% · ${b.tempC}C${b.watts > 0 ? ' · ' + b.watts + 'W' : ''}</span>${batterySparklineSVG()}</span>
                    ${nextEvt ? '<span class="di-chip">' + I.cal + '<span>' + SB.escapeHtml(nextEvt) + '</span></span>' : ''}
                </div>
                <div class="di-chip-row">
                    <button class="di-chip btn ${pomo.running ? 'active' : ''}" id="di-pomo">${I.clock}<span id="di-pomo-lbl">${formatPomo(pomo.remainingSec)} ${pomo.running ? 'Pause' : 'Focus'}</span></button>
                    <button class="di-chip btn ${sleepTimer.active ? 'active' : ''}" id="di-sleep">${I.moon}<span>${sleepTimer.active ? Math.ceil(sleepTimer.remainingSec / 60) + 'm' : 'Sleep'}</span></button>
                    <button class="di-chip btn ${rainOn ? 'active' : ''}" id="di-rain">${I.drop}<span>Rain ${rainOn ? 'On' : 'Off'}</span></button>
                    <button class="di-chip btn ${shieldOn ? 'active' : ''}" id="di-shield-q">${I.shield}<span>${shieldOn ? 'Shield On' : 'Shield'}</span></button>
                </div>
                ${sticky ? '<div style="margin-top:8px;padding:7px 11px;border-radius:12px;background:#171820;font-size:11.5px;color:#E8D3A6;display:flex;align-items:center;gap:7px;">' + I.note + '<span>' + SB.escapeHtml(sticky) + '</span></div>' : ''}
                ${activeCard ? '<div id="di-card" style="margin-top:7px;padding:7px 11px;border-radius:12px;background:#141722;font-size:11.5px;color:#A8D8FF;cursor:pointer;">' + (cardFlip ? 'A: ' + SB.escapeHtml(activeCard.a) : 'Q: ' + SB.escapeHtml(activeCard.q)) + ' <span style="opacity:0.5;">(tap to flip)</span></div>' : ''}`;
        }

        el.innerHTML = tabRow + bodyHtml;
        el.onclick = (e) => e.stopPropagation();
        document.getElementById('di-close').onclick = () => SB.hideDynamicIsland();
        el.querySelectorAll('[data-ditab]').forEach(b => b.onclick = () => { islandTab = b.dataset.ditab; SB.haptic('LIGHT'); SB.renderDynamicIsland(true); });

        if (islandTab === 'sketch') initScratchpad();
        else if (islandTab === 'calc') {
            el.querySelectorAll('[data-ck]').forEach(btn => btn.onclick = () => {
                const k = btn.dataset.ck;
                if (k === 'C') calcExpr = '0';
                else if (k === '=') { try { calcExpr = String(Function('"use strict";return (' + calcExpr.replace(/[^0-9+\-*/.()]/g, '') + ')')()); } catch (e) { calcExpr = 'Err'; } }
                else calcExpr = (calcExpr === '0' || calcExpr === 'Err') ? k : (calcExpr + k);
                const d = document.getElementById('di-calc-disp'); if (d) d.textContent = calcExpr;
            });
        } else if (islandTab === 'vault') {
            document.getElementById('di-shield-tog').onclick = () => {
                if (!SB.State.island) SB.State.island = {};
                SB.State.island.focusShield = !SB.State.island.focusShield;
                SB.saveState(); SB.showToast(SB.State.island.focusShield ? 'Focus Shield On' : 'Focus Shield Off');
                SB.renderDynamicIsland(true);
            };
            const clr = document.getElementById('di-vault-clr');
            if (clr) clr.onclick = () => { SB.FocusVault = []; SB.renderDynamicIsland(true); };
        } else {
            document.getElementById('di-prev').onclick = () => SB.handleMusicCommand('prev');
            document.getElementById('di-pp').onclick = () => { SB.handleMusicCommand('playpause'); setTimeout(() => SB.renderDynamicIsland(true), 120); };
            document.getElementById('di-next').onclick = () => SB.handleMusicCommand('next');
            document.getElementById('di-pomo').onclick = () => { SB.togglePomodoro(); SB.renderDynamicIsland(true); };
            document.getElementById('di-sleep').onclick = () => { const n = !sleepTimer.active ? 15 : (sleepTimer.totalSec === 900 ? 30 : (sleepTimer.totalSec === 1800 ? 45 : 0)); SB.setSleepTimer(n); SB.renderDynamicIsland(true); };
            document.getElementById('di-rain').onclick = () => {
                const next = rainOn ? 0 : 65;
                SB.setSoundLayer('rain', next); SB.saveState();
                SB.renderPomodoroStage(); SB.renderDynamicIsland(true);
                SB.showToast(next > 0 ? 'Cozy Rain On' : 'Cozy Rain Off');
            };
            document.getElementById('di-shield-q').onclick = () => {
                if (!SB.State.island) SB.State.island = {};
                SB.State.island.focusShield = !SB.State.island.focusShield;
                SB.saveState(); SB.showToast(SB.State.island.focusShield ? 'Focus Shield On' : 'Focus Shield Off');
                SB.renderDynamicIsland(true);
            };
            const fc = document.getElementById('di-card');
            if (fc) fc.onclick = () => { cardFlip = !cardFlip; SB.awardStudyXp(0.3, 'bond', true); SB.renderDynamicIsland(true); };
        }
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
        compState.alertUntil = Date.now() + 2000;
    };

    SB.syncSensorsNative = function () {
        const s = (SB.State.sensors) || {};
        if (window.AndroidBridge && window.AndroidBridge.configureSensors) {
            window.AndroidBridge.configureSensors(!!s.airWave, !!s.deskTap, false, !!s.flipFaceDown);
        }
    };

    window.onNativeSensorEvent = function (type) {
        if (type === 'AIR_WAVE') {
            SB.handleMusicCommand('next'); SB.wakeDynamicIsland(4500); SB.showToast('Wave: Next Track');
        } else if (type === 'DESK_TAP') {
            SB.handleMusicCommand('playpause'); SB.wakeDynamicIsland(3800);
        } else if (type === 'FLIP_DOWN') {
            flipWasPlaying = !!(SB.Playback && SB.Playback.isPlaying);
            if (flipWasPlaying) SB.handleMusicCommand('pause');
        } else if (type === 'FLIP_UP') {
            if (flipWasPlaying) {
                flipWasPlaying = false;
                SB.handleMusicCommand('play');
                SB.showToast('Resumed playback');
            }
        }
    };

    window.onWebRemoteCommand = function (action, payload) {
        if (action === 'playpause') SB.handleMusicCommand('playpause');
        else if (action === 'next') SB.handleMusicCommand('next');
        else if (action === 'prev') SB.handleMusicCommand('prev');
        else if (action === 'pomo_toggle') { SB.switchNavigation('right', 3); SB.togglePomodoro(); }
        else if (action === 'next_layout') {
            const cur = (SB.State.workspace && SB.State.workspace.layoutId) || 'ORIGINAL';
            const idx = (SB.WORKSPACE_LAYOUTS.findIndex(x => x.id === cur) + 1) % SB.WORKSPACE_LAYOUTS.length;
            SB.setWorkspaceLayout(SB.WORKSPACE_LAYOUTS[idx].id);
        } else if (action === 'sticky') {
            if (!SB.State.desk) SB.State.desk = { timetable: [], flashcards: [], stickyNote: '' };
            SB.State.desk.stickyNote = payload; SB.saveState();
            islandTab = 'main'; SB.wakeDynamicIsland(8000); SB.showToast('Note received');
        } else if (action === 'flashcard') {
            const [q, a] = String(payload || '').split('::');
            if (!SB.State.desk) SB.State.desk = { timetable: [], flashcards: [], stickyNote: '' };
            if (q) SB.State.desk.flashcards.push({ q: q.trim(), a: (a || '').trim() });
            SB.saveState(); SB.showToast('Flashcard added');
        }
    };

    let lastXpSyncMs = Date.now(), lastChargeChimePct = -1, lastAlarmKey = '';
    SB.tickDeskFeatures = function () {
        if (window.AndroidBridge && window.AndroidBridge.getStopwatchStatusJson) {
            try {
                const sw = JSON.parse(window.AndroidBridge.getStopwatchStatusJson());
                if (sw.running) {
                    const deltaMs = Date.now() - lastXpSyncMs;
                    if (deltaMs >= 60000) {
                        lastXpSyncMs = Date.now();
                        SB.awardStudyXp(1, 'study', false);
                        SB.renderCompanion(false);
                    }
                } else lastXpSyncMs = Date.now();
            } catch (e) {}
        }

        if (pomo.running) {
            pomo.remainingSec--;
            if (pomo.remainingSec <= 0) {
                const pr = SB.POMO_PRESETS[pomo.presetIdx];
                if (pomo.phase === 'FOCUS') {
                    SB.awardStudyXp(pr.bonusXp, 'study', true);
                    SB.showToast('Focus done · +' + pr.bonusXp + ' Companion XP');
                    compState.trickUntil = Date.now() + 2600;
                    SB.renderCompanion(true);
                } else SB.showToast('Break complete');
                pomo.phase = pomo.phase === 'FOCUS' ? 'BREAK' : 'FOCUS';
                pomo.remainingSec = (pomo.phase === 'FOCUS' ? pr.focusMin : pr.breakMin) * 60;
                if (window.AndroidBridge && window.AndroidBridge.playChimeTone) window.AndroidBridge.playChimeTone();
                SB.wakeDynamicIsland(7000);
            }
            const pd = document.getElementById('pomo-digits'); if (pd) pd.textContent = formatPomo(pomo.remainingSec);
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
            if (diff === 0 && lastAlarmKey !== key) {
                lastAlarmKey = key;
                if (window.AndroidBridge && window.AndroidBridge.playChimeTone) window.AndroidBridge.playChimeTone();
                SB.handleMusicCommand('play');
                SB.wakeDynamicIsland(12000); SB.showToast('Good Morning');
            }
        } else if (sunOv) sunOv.style.opacity = '0';

        if (islandVisible) patchIslandLiveValues();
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
                    SB.showToast('Battery reached ' + target + '%');
                    SB.wakeDynamicIsland(7000);
                }
                if (!SB.BatteryInfo.isCharging) lastChargeChimePct = -1;
            } catch (e) {}
        }
    };

    SB.initDeskFeatures = function () {
        ensureStudyState();
        applyIslandClasses();
        const camZone = document.getElementById('camera-wake-zone');
        if (camZone) {
            const wake = (e) => { e.stopPropagation(); SB.haptic('LIGHT'); SB.wakeDynamicIsland(); };
            camZone.addEventListener('click', wake);
            camZone.addEventListener('touchstart', wake, { passive: true });
        }
        document.addEventListener('click', () => {
            if (islandExpanded) { islandExpanded = false; SB.wakeDynamicIsland(3500); }
        });

        const root = document.getElementById('spatial-root');
        if (root) {
            let maxFingers = 0;
            root.addEventListener('touchstart', (e) => { maxFingers = Math.max(maxFingers, e.touches.length); }, { passive: true });
            root.addEventListener('touchend', (e) => {
                if (e.touches.length === 0 && maxFingers === 2) { SB.haptic(); SB.handleMusicCommand('playpause'); SB.wakeDynamicIsland(3500); }
                if (e.touches.length === 0) maxFingers = 0;
            }, { passive: true });
        }

        setInterval(() => {
            if (SB.State.display && SB.State.display.oledOrbit) {
                document.documentElement.style.setProperty('--oled-shift-x', Math.floor((Math.random() - 0.5) * 6) + 'px');
                document.documentElement.style.setProperty('--oled-shift-y', Math.floor((Math.random() - 0.5) * 6) + 'px');
            }
            if (SB.Playback && SB.Playback.isPlaying) SB.awardStudyXp(1, 'bond', true);
            if (SB.State.desk && SB.State.desk.flashcards && SB.State.desk.flashcards.length > 1) { cardIdx = (cardIdx + 1) % SB.State.desk.flashcards.length; cardFlip = false; }
            SB.renderCompanion(false);
        }, 60000);

        if (SB.State.webRemote && SB.State.webRemote.enabled && window.AndroidBridge && window.AndroidBridge.startWebRemote) window.AndroidBridge.startWebRemote();
        if (SB.State.island && SB.State.island.visibility === 'always') SB.wakeDynamicIsland(0);
        initCompanionInteractions();
        SB.syncSensorsNative();
        SB.renderPomodoroStage();
        SB.renderCompanion(true);
        SB.refreshWeather();
        SB.updateBatteryTelemetry();
        setInterval(SB.tickDeskFeatures, 1000);
        setInterval(SB.refreshWeather, 900000);
    };
})(window.SB = window.SB || {});
