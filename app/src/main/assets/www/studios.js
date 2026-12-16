(function (SB) {
    'use strict';

    let isOverviewOpen = false;
    let activeSettingsId = 'appearance';
    let ActiveNotifications = [];
    let localSw = { running: false, baseNow: 0, accMs: 0, lastLapMs: 0, laps: [] };
    let lastSwLayout = -1, lastSwLaps = -1, lastSwRun = null, lastSwBgHidden = null;

    // --- 1. CHARGING GLOW & RIGHT PANEL TRANSPARENCY ---
    function initChargingGlowDOM() {
        if (!document.getElementById('charging-rim')) {
            const rim = document.createElement('div');
            rim.id = 'charging-rim'; rim.className = 'charging-rim-overlay';
            document.body.appendChild(rim);
            const pill = document.createElement('div');
            pill.id = 'charging-pill'; pill.className = 'charging-badge-pill hidden';
            document.body.appendChild(pill);
        }
    }

    function updateChargingGlow() {
        const rim = document.getElementById('charging-rim'), pill = document.getElementById('charging-pill');
        if (!rim || !pill) return;
        let batt = { percentage: 100, isCharging: false };
        if (window.AndroidBridge && window.AndroidBridge.getDeviceBatteryJson) {
            try { batt = JSON.parse(window.AndroidBridge.getDeviceBatteryJson()); } catch (e) {}
        }
        const show = !!(batt.isCharging && SB.State.display.chargingGlow);
        rim.classList.toggle('active', show);
        pill.classList.toggle('hidden', !show);
        if (show) pill.innerHTML = `<span>⚡</span><span>${batt.percentage}% · CHARGING</span>`;
    }

    function toggleRightPanelBg(e) {
        if (e) e.stopPropagation();
        SB.State.display.hideRightBg = !SB.State.display.hideRightBg;
        SB.haptic(); SB.applyVisualStyles(); renderClockStage(); renderStopwatchStage(true); SB.saveState();
    }

    function rightBgBtnHTML() {
        // Positioned in Bottom-Left of Right Panel
        return `<div class="right-util-bar" style="position:absolute; bottom:14px; left:14px; z-index:34; display:flex; gap:7px;"><button class="lux-icon-btn ${SB.State.display.hideRightBg ? 'active-state' : ''}" data-rbg="1" title="Hide Card Background">${SB.SVG.bgToggle}</button></div>`;
    }

    // --- 2. VERTICAL UP/DOWN SLIDES & ROCK-SOLID ANDROID LONG-PRESS (SWIPE LEFT/RIGHT REMOVED) ---
    function applyVerticalSlides(prefix, total, active) {
        for (let i = 1; i <= total; i++) {
            const el = document.getElementById(prefix + i);
            if (!el) continue;
            el.classList.remove('slide-above', 'slide-current', 'slide-below');
            el.classList.add(i < active ? 'slide-above' : (i === active ? 'slide-current' : 'slide-below'));
        }
    }

    function switchNavigation(panel, slide) {
        if (panel) SB.State.navigation.activePanel = panel;
        if (panel === 'left' && slide) SB.State.navigation.leftSlide = Math.max(1, Math.min(2, slide));
        if (panel === 'right' && slide) SB.State.navigation.rightSlide = Math.max(1, Math.min(3, slide));

        const lp = document.getElementById('left-panel'), rp = document.getElementById('right-panel');
        if (lp) lp.classList.toggle('active-panel', SB.State.navigation.activePanel === 'left');
        if (rp) rp.classList.toggle('active-panel', SB.State.navigation.activePanel === 'right');

        applyVerticalSlides('left-slide-', 2, SB.State.navigation.leftSlide);
        applyVerticalSlides('right-slide-', 3, SB.State.navigation.rightSlide);

        if (SB.State.navigation.rightSlide === 3) renderStopwatchHistory();
        if (SB.State.navigation.leftSlide === 2 && SB.renderSpotifyBrowser) SB.renderSpotifyBrowser();
        SB.haptic(); SB.saveState();
    }
    SB.switchNavigation = switchNavigation;

    function openGlobalOverview() {
        isOverviewOpen = true; SB.haptic('STRONG');
        document.getElementById('spatial-root').classList.add('overview-zoomed');
        document.getElementById('global-overview-hud').classList.remove('hidden');
        const tb = document.getElementById('overview-toolbar');
        tb.innerHTML = SB.State.overviewToolbar.map(i => `<button class="toolbar-item" data-ov="${i.id}">${SB.SVG[i.svg] || SB.SVG.settings}<span>${i.label}</span></button>`).join('');
        tb.querySelectorAll('.toolbar-item').forEach(btn => btn.addEventListener('click', (e) => {
            e.stopPropagation(); const act = btn.dataset.ov; closeGlobalOverview();
            if (act === 'settings') SB.openSettings('appearance');
            else if (act === 'scenes') SB.openSettings('scenes');
            else if (act === 'display') SB.openSettings('display');
            else if (act === 'clock') switchNavigation('right', 1);
            else if (act === 'notifications') SB.openSettings('notifications');
            else if (act === 'music') switchNavigation('left', 1);
            else if (act === 'timers') switchNavigation('right', 2);
            else if (act === 'more') SB.openSettings('material');
        }));
    }

    function closeGlobalOverview() {
        isOverviewOpen = false; SB.haptic('LIGHT');
        document.getElementById('spatial-root').classList.remove('overview-zoomed');
        document.getElementById('global-overview-hud').classList.add('hidden');
    }

    function setupNavigation() {
        document.getElementById('corner-tl').addEventListener('click', () => switchNavigation('left', 1));
        document.getElementById('corner-bl').addEventListener('click', () => switchNavigation('left', 2));
        document.getElementById('corner-tr').addEventListener('click', () => switchNavigation('right', 1));
        document.getElementById('corner-br').addEventListener('click', () => switchNavigation('right', 2));
        document.getElementById('exit-overview-btn').addEventListener('click', (e) => { e.stopPropagation(); closeGlobalOverview(); });
        document.getElementById('close-track-modal').addEventListener('click', () => document.getElementById('track-detail-modal').classList.add('hidden'));
        document.getElementById('close-settings-btn').addEventListener('click', closeSettings);

        const root = document.getElementById('spatial-root');
        root.addEventListener('contextmenu', (e) => e.preventDefault());

        let sx = 0, sy = 0, st = 0, lpTimer = null, lpTriggered = false;

        function startPress(x, y, target) {
            if (isOverviewOpen || x < 18 || x > window.innerWidth - 18) return;
            if (target && (target.tagName === 'INPUT' || target.closest('button') || target.closest('.progress-rail'))) return;
            sx = x; sy = y; st = Date.now(); lpTriggered = false;
            clearTimeout(lpTimer);
            lpTimer = setTimeout(() => { lpTriggered = true; openGlobalOverview(); }, 720);
        }
        function movePress(x, y) { if (Math.abs(x - sx) > 24 || Math.abs(y - sy) > 24) clearTimeout(lpTimer); }
        function endPress(x, y, target) {
            clearTimeout(lpTimer);
            if (lpTriggered || !SB.State.navigation.gesturesEnabled || isOverviewOpen) return;
            if (target && (target.tagName === 'INPUT' || target.closest('.progress-rail') || target.closest('.vol-capsule'))) return;
            const dx = x - sx, dy = y - sy, dt = Date.now() - st;
            const inR = !!(target && target.closest('#right-panel')), inL = !!(target && target.closest('#left-panel'));

            // Vertical Swipe Only (Horizontal Swipe logic completely removed)
            if (dt < 500 && Math.abs(dy) > 75 && Math.abs(dy) > Math.abs(dx) * 1.4) {
                const sc = target && target.closest('.browser-content, .lyrics-overlay-panel, .history-stage');
                if (sc) {
                    if (dy > 0 && sc.scrollTop > 2) return;
                    if (dy < 0 && sc.scrollTop + sc.clientHeight < sc.scrollHeight - 4) return;
                }
                const step = dy < 0 ? 1 : -1;
                if (inL) { const n = SB.State.navigation.leftSlide + step; if (n >= 1 && n <= 2) switchNavigation('left', n); }
                else if (inR) { const n = SB.State.navigation.rightSlide + step; if (n >= 1 && n <= 3) switchNavigation('right', n); }
            }
        }

        root.addEventListener('touchstart', (e) => { if (e.touches[0]) startPress(e.touches[0].clientX, e.touches[0].clientY, e.target); }, { passive: true });
        root.addEventListener('touchmove', (e) => { if (e.touches[0]) movePress(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
        root.addEventListener('touchend', (e) => { if (e.changedTouches[0]) endPress(e.changedTouches[0].clientX, e.changedTouches[0].clientY, e.target); }, { passive: true });
        root.addEventListener('mousedown', (e) => startPress(e.clientX, e.clientY, e.target));
        root.addEventListener('mousemove', (e) => { if (e.buttons === 1) movePress(e.clientX, e.clientY); });
        root.addEventListener('mouseup', (e) => endPress(e.clientX, e.clientY, e.target));
    }

    // --- 3. CLOCK DESIGN STUDIO (22 LAYOUTS + 12-HOUR + HIDE BG) ---
    function cycleClockLayout(delta) {
        if (SB.State.navigation.layoutLocked) return;
        const len = SB.CLOCK_LAYOUTS.length;
        SB.State.clock.layoutIndex = (SB.State.clock.layoutIndex + delta + len) % len;
        SB.haptic(); renderClockStage(); SB.saveState();
    }

    function getClockParts() {
        const now = new Date();
        let hr = now.getHours(); const ampm = hr >= 12 ? 'PM' : 'AM';
        const is24 = !!SB.State.clock.use24Hour;
        if (!is24) hr = hr % 12 || 12;
        const hh = is24 ? String(hr).padStart(2, '0') : String(hr).padStart(2, '0');
        const hhClean = is24 ? String(hr).padStart(2, '0') : String(hr);
        const mm = String(now.getMinutes()).padStart(2, '0'), ss = String(now.getSeconds()).padStart(2, '0');
        const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
        const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
        const dName = days[now.getDay()], mName = months[now.getMonth()], dNum = now.getDate(), yr = now.getFullYear();
        let dLine = `${dName}, ${mName} ${dNum}, ${yr}`;
        if (SB.State.clock.dateFormat === 'COMPACT') dLine = `${dName.slice(0, 3)} · ${dNum} ${mName.slice(0, 3)}`;
        else if (SB.State.clock.dateFormat === 'ISO') dLine = `${yr}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(dNum).padStart(2, '0')}`;
        const main = `${hhClean}:${mm}${SB.State.clock.showSeconds ? ':' + ss : ''}`;
        const ampmBadge = is24 ? '' : `<span style="font-size:0.26em;color:var(--accent-primary);margin-left:8px;vertical-align:baseline;letter-spacing:0.06em;">${ampm}</span>`;
        return { now, hh, hhClean, mm, ss, ampm, ampmBadge, is24, dName, mName, dNum, yr, dLine, main };
    }

    function renderClockStage() {
        const stage = document.getElementById('clock-stage'); if (!stage) return;
        const idx = SB.State.clock.layoutIndex % SB.CLOCK_LAYOUTS.length;
        const id = (SB.CLOCK_LAYOUTS[idx] || SB.CLOCK_LAYOUTS[0]).id;
        const t = getClockParts(), sec = SB.State.clock.showSeconds;
        const cornerBtn = `<button class="layout-corner-btn" data-cnext="1" title="Switch Clock Layout">${SB.SVG.layout}<span>${idx + 1}/${SB.CLOCK_LAYOUTS.length}</span></button>${rightBgBtnHTML()}`;
        let html = '';

        switch (id) {
            case 'MINIMAL_FLOW': html = `<div style="text-align:center;"><div class="clock-digits" style="font-size:clamp(54px,11vw,112px);">${t.main}${t.ampmBadge}</div><div class="clock-date-line" style="font-size:13px;margin-top:12px;">${t.dLine}</div></div>`; break;
            case 'DIGITAL_GRID': html = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;width:90%;max-width:400px;"><div class="glass-surface" style="padding:22px;text-align:center;"><div style="font-size:10px;color:var(--color-secondary);">HOURS</div><div class="clock-digits" style="font-size:60px;">${t.hh}</div></div><div class="glass-surface" style="padding:22px;text-align:center;"><div style="font-size:10px;color:var(--color-secondary);">MINUTES</div><div class="clock-digits" style="font-size:60px;">${t.mm}</div></div><div class="glass-surface" style="grid-column:span 2;padding:12px 18px;display:flex;justify-content:space-between;"><span class="clock-date-line" style="font-size:11px;">${t.dLine}</span><span style="color:var(--accent-primary);font-size:13px;">${sec ? t.ss + 's ' : ''}${t.is24 ? '24H' : t.ampm}</span></div></div>`; break;
            case 'ORBITAL_CLOCK': html = `<div style="position:relative;width:242px;height:242px;display:flex;align-items:center;justify-content:center;"><div style="position:absolute;inset:0;border-radius:50%;border:1px dashed rgba(199,167,255,0.45);"></div><div style="position:absolute;inset:0;transform:rotate(${t.now.getSeconds() * 6}deg);"><div style="width:12px;height:12px;border-radius:50%;background:var(--accent-primary);margin:0 auto;transform:translateY(-6px);box-shadow:0 0 14px var(--accent-primary);"></div></div><div style="text-align:center;"><div class="clock-digits" style="font-size:48px;">${t.hhClean}:${t.mm}${t.ampmBadge}</div><div class="clock-date-line" style="font-size:11px;margin-top:8px;">${t.dName} · ${t.dNum}</div></div></div>`; break;
            case 'GLASS_CLOCK': html = `<div class="glass-surface" style="padding:36px 46px;text-align:center;"><div class="clock-date-line" style="font-size:12px;margin-bottom:10px;">${t.dLine}</div><div class="clock-digits" style="font-size:clamp(50px,10vw,96px);">${t.main}${t.ampmBadge}</div></div>`; break;
            case 'TYPOGRAPHIC': html = `<div style="text-align:left;width:88%;"><div style="font-size:12px;letter-spacing:0.24em;color:var(--accent-primary);">${t.dName} · ${t.is24 ? '24H' : t.ampm}</div><div class="clock-digits" style="font-size:clamp(60px,12vw,116px);line-height:0.92;margin:6px 0;">${t.hh}.${t.mm}</div><div class="clock-date-line" style="font-size:13px;">${t.mName} ${t.dNum}, ${t.yr} ${sec ? '· ' + t.ss : ''}</div></div>`; break;
            case 'ANALOG_MINIMAL': {
                const sd = t.now.getSeconds() * 6, md = t.now.getMinutes() * 6 + t.now.getSeconds() * 0.1, hd = (t.now.getHours() % 12) * 30 + t.now.getMinutes() * 0.5;
                html = `<div class="glass-surface" style="width:236px;height:236px;border-radius:50%;position:relative;display:flex;align-items:center;justify-content:center;">${Array.from({ length: 12 }).map((_, i) => `<div style="position:absolute;inset:10px;transform:rotate(${i * 30}deg);"><div style="width:2px;height:8px;background:rgba(255,255,255,0.45);margin:0 auto;"></div></div>`).join('')}<div style="position:absolute;width:4px;height:54px;background:#FFF;border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${hd}deg);"></div><div style="position:absolute;width:3px;height:78px;background:var(--accent-primary);border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${md}deg);"></div>${sec ? `<div style="position:absolute;width:1.5px;height:86px;background:#75E6F7;transform-origin:bottom center;bottom:50%;transform:rotate(${sd}deg);"></div>` : ''}<div style="width:10px;height:10px;border-radius:50%;background:#FFF;z-index:5;"></div><div class="clock-date-line" style="position:absolute;bottom:38px;font-size:10px;">${t.dName.slice(0, 3)} ${t.dNum}</div></div>`; break;
            }
            case 'LIQUID_PILL': html = `<div class="glass-surface" style="border-radius:999px;padding:24px 44px;display:flex;align-items:center;gap:20px;"><div class="clock-digits" style="font-size:56px;">${t.main}${t.ampmBadge}</div><div style="border-left:1px solid rgba(255,255,255,0.2);padding-left:16px;"><div class="clock-date-line" style="font-size:12px;">${t.dName}</div><div style="font-size:12px;color:var(--color-secondary);margin-top:4px;">${t.mName} ${t.dNum}, ${t.yr}</div></div></div>`; break;
            case 'DUAL_INFO': html = `<div class="glass-surface" style="width:92%;padding:24px;display:grid;grid-template-columns:1.2fr 0.8fr;gap:18px;align-items:center;"><div><div class="clock-digits" style="font-size:58px;">${t.main}${t.ampmBadge}</div><div class="clock-date-line" style="font-size:11px;margin-top:8px;">${t.dLine}</div></div><div style="border-left:1px solid rgba(255,255,255,0.12);padding-left:16px;display:flex;flex-direction:column;gap:8px;font-size:12px;"><div><span style="color:var(--color-secondary);">MODE:</span> ${t.is24 ? '24H' : '12H ' + t.ampm}</div><div><span style="color:var(--color-secondary);">SCENE:</span> ${SB.escapeHtml(SB.State.scenes.activeSceneId.replace('_',' '))}</div><div><span style="color:var(--color-secondary);">AUDIO:</span> ${SB.Playback.isPlaying ? 'PLAYING' : 'STANDBY'}</div></div></div>`; break;
            case 'NEON_RING': html = `<div style="width:238px;height:238px;border-radius:50%;border:3px solid var(--accent-primary);box-shadow:0 0 34px rgba(199,167,255,0.45),inset 0 0 24px rgba(199,167,255,0.25);display:flex;flex-direction:column;align-items:center;justify-content:center;"><div class="clock-digits" style="font-size:48px;">${t.main}${t.ampmBadge}</div><div class="clock-date-line" style="font-size:11px;margin-top:8px;">${t.mName.slice(0, 3)} ${t.dNum} · ${t.dName.slice(0, 3)}</div></div>`; break;
            case 'FUTURISTIC_BARS': html = `<div class="glass-surface" style="width:90%;padding:22px;display:flex;flex-direction:column;gap:12px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="clock-digits" style="font-size:46px;">${t.main}${t.ampmBadge}</span><span class="clock-date-line" style="font-size:11px;">${t.dLine}</span></div><div><div style="font-size:10px;color:var(--color-secondary);margin-bottom:4px;">HOURS (${t.hh})</div><div class="progress-rail"><div class="progress-fill" style="width:${(t.now.getHours() / 24 * 100).toFixed(0)}%;"></div></div></div><div><div style="font-size:10px;color:var(--color-secondary);margin-bottom:4px;">MINUTES (${t.mm})</div><div class="progress-rail"><div class="progress-fill" style="width:${(t.now.getMinutes() / 60 * 100).toFixed(0)}%;"></div></div></div></div>`; break;
            case 'SUBTLE_BEAM': html = `<div style="width:90%;text-align:center;padding:24px 0;"><div class="clock-digits" style="font-size:clamp(54px,11vw,104px);">${t.main}${t.ampmBadge}</div><div style="width:70%;height:2px;margin:14px auto;background:linear-gradient(90deg,transparent,var(--accent-primary),var(--accent-ice),transparent);box-shadow:0 0 18px var(--accent-primary);"></div><div class="clock-date-line" style="font-size:13px;">${t.dLine}</div></div>`; break;
            case 'CORNER_STYLE': html = `<div style="width:100%;height:100%;padding:58px 22px 22px;display:flex;flex-direction:column;justify-content:space-between;"><div style="display:flex;justify-content:space-between;"><div class="clock-date-line" style="font-size:12px;">${t.dName}<br/><span style="color:var(--color-secondary);">${t.mName} ${t.dNum}, ${t.yr}</span></div><div style="font-size:11px;color:var(--accent-primary);border:1px solid rgba(199,167,255,0.4);padding:4px 12px;border-radius:999px;align-self:flex-start;">${t.is24 ? '24H' : t.ampm}</div></div><div style="align-self:flex-end;text-align:right;"><div class="clock-digits" style="font-size:clamp(56px,12vw,108px);">${t.main}${t.ampmBadge}</div></div></div>`; break;
            case 'FLIP_CLOCK': html = `<div style="display:flex;flex-direction:column;align-items:center;gap:14px;"><div class="flip-row"><div class="flip-card">${t.is24 ? '' : `<span class="flip-ampm">${t.ampm}</span>`}<div class="clock-digits" style="font-size:clamp(46px,9vw,78px);">${t.hh}</div></div><div class="flip-card"><div class="clock-digits" style="font-size:clamp(46px,9vw,78px);">${t.mm}</div></div>${sec ? `<div class="flip-card" style="min-width:60px;"><div class="clock-digits" style="font-size:clamp(34px,6vw,54px);color:var(--accent-primary);">${t.ss}</div></div>` : ''}</div><div class="clock-date-line" style="font-size:12px;">${t.dLine}</div></div>`; break;
            case 'NIXIE_GLOW': html = `<div style="display:flex;flex-direction:column;align-items:center;gap:14px;"><div class="flip-row"><div class="nixie-tube clock-digits" style="font-size:54px;">${t.hh}</div><span style="font-size:32px;color:#FF9E44;">:</span><div class="nixie-tube clock-digits" style="font-size:54px;">${t.mm}</div>${sec ? `<div class="nixie-tube clock-digits" style="font-size:34px;">${t.ss}</div>` : ''}</div><div class="clock-date-line" style="font-size:11px;color:#FFB35C;">${t.dLine} ${t.is24 ? '' : '· ' + t.ampm}</div></div>`; break;
            case 'WORD_EDITORIAL': html = `<div class="glass-surface" style="width:92%;padding:28px;display:flex;flex-direction:column;gap:8px;"><div style="font-size:11px;letter-spacing:0.3em;color:var(--accent-primary);">STANDBY EDITION · ${t.dName}</div><div class="clock-digits" style="font-family:'Playfair Display',serif;font-size:clamp(54px,11vw,104px);font-style:italic;">${t.main}${t.ampmBadge}</div><div style="height:1px;background:linear-gradient(90deg,var(--accent-primary),transparent);margin:6px 0;"></div><div class="clock-date-line" style="font-size:12px;">${t.mName} ${t.dNum}, ${t.yr}</div></div>`; break;
            case 'SOLAR_ARC': {
                const dayPct = (t.now.getHours() * 60 + t.now.getMinutes()) / 1440, ang = Math.PI - (dayPct * Math.PI);
                html = `<div style="text-align:center;width:90%;"><svg viewBox="0 0 240 120" style="width:240px;height:110px;overflow:visible;"><path d="M 25 110 A 95 85 0 0 1 215 110" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${(120 + Math.cos(ang) * 95).toFixed(1)}" cy="${(110 - Math.sin(ang) * 85).toFixed(1)}" r="8" fill="var(--accent-primary)" style="filter:drop-shadow(0 0 10px var(--accent-primary));"/></svg><div class="clock-digits" style="font-size:clamp(52px,10vw,94px);margin-top:-18px;">${t.main}${t.ampmBadge}</div><div class="clock-date-line" style="font-size:12px;margin-top:8px;">${t.dLine}</div></div>`; break;
            }
            case 'STACKED_BRUTALIST': html = `<div style="display:flex;align-items:center;gap:18px;"><div style="display:flex;flex-direction:column;line-height:0.86;text-align:right;"><div class="clock-digits" style="font-size:clamp(68px,14vw,124px);">${t.hh}</div><div class="clock-digits" style="font-size:clamp(68px,14vw,124px);color:var(--accent-primary);">${t.mm}</div></div><div style="writing-mode:vertical-rl;font-size:12px;letter-spacing:0.24em;color:var(--color-secondary);">${t.dName} · ${t.mName.slice(0, 3)} ${t.dNum} ${t.is24 ? '' : '· ' + t.ampm}</div></div>`; break;
            case 'MATRIX_PULSE': html = `<div class="glass-surface" style="width:92%;padding:22px;font-family:'JetBrains Mono',monospace;"><div style="font-size:10px;color:#75E6F7;letter-spacing:0.16em;">SYS.CLOCK // ${t.is24 ? '24H' : t.ampm} // SYNC OK</div><div class="clock-digits" style="font-family:'JetBrains Mono',monospace;font-size:clamp(46px,9vw,84px);margin:12px 0;color:#A8E6CF;">${t.main}</div><div style="display:flex;gap:3px;height:6px;margin-bottom:10px;">${Array.from({ length: 20 }).map((_, i) => `<div style="flex:1;background:${i < Math.floor(t.now.getSeconds() / 3) ? '#75E6F7' : 'rgba(255,255,255,0.1)'};border-radius:2px;"></div>`).join('')}</div><div style="font-size:11px;color:var(--color-secondary);">${t.dLine}</div></div>`; break;
            case 'RADAR_SWEEP': html = `<div class="glass-surface" style="width:248px;height:248px;border-radius:50%;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;"><div class="radar-sweep-cone"></div><div style="position:absolute;inset:24px;border-radius:50%;border:1px solid rgba(255,255,255,0.12);"></div><div class="clock-digits" style="font-size:46px;z-index:2;">${t.hhClean}:${t.mm}${t.ampmBadge}</div><div class="clock-date-line" style="font-size:10px;margin-top:6px;z-index:2;">${t.dName.slice(0, 3)} ${t.dNum}</div></div>`; break;
            case 'GLASS_MONOLITH': html = `<div class="glass-surface" style="width:230px;padding:30px 22px;text-align:center;display:flex;flex-direction:column;gap:14px;align-items:center;"><span style="font-size:10px;padding:4px 12px;border-radius:999px;border:1px solid rgba(199,167,255,0.45);color:var(--accent-primary);">${t.dName}</span><div class="clock-digits" style="font-size:66px;line-height:0.95;">${t.hh}<br/>${t.mm}</div><div style="width:44px;height:2px;background:var(--accent-primary);"></div><div class="clock-date-line" style="font-size:11px;">${t.mName.slice(0, 3)} ${t.dNum}, ${t.yr} ${t.is24 ? '' : '· ' + t.ampm}</div></div>`; break;
            case 'HORIZON_SPLIT': html = `<div style="width:94%;height:84%;display:flex;flex-direction:column;justify-content:center;gap:14px;"><div style="text-align:center;"><div class="clock-digits" style="font-size:clamp(60px,13vw,118px);">${t.main}${t.ampmBadge}</div></div><div class="glass-surface" style="padding:14px 20px;display:flex;justify-content:space-between;align-items:center;"><span class="clock-date-line" style="font-size:12px;">${t.dLine}</span><span style="font-size:11px;color:var(--accent-ice);">${SB.Playback.isPlaying ? '♫ Playing' : 'StandBy'}</span></div></div>`; break;
            case 'CHRONO_LUXURY': {
                const sd = t.now.getSeconds() * 6, md = t.now.getMinutes() * 6 + t.now.getSeconds() * 0.1, hd = (t.now.getHours() % 12) * 30 + t.now.getMinutes() * 0.5;
                html = `<div class="glass-surface" style="width:254px;height:254px;border-radius:50%;position:relative;display:flex;align-items:center;justify-content:center;border:2px solid rgba(232,211,166,0.55);">${Array.from({ length: 60 }).map((_, i) => `<div style="position:absolute;inset:8px;transform:rotate(${i * 6}deg);"><div style="width:${i % 5 === 0 ? 2 : 1}px;height:${i % 5 === 0 ? 10 : 5}px;background:${i % 5 === 0 ? '#E8D3A6' : 'rgba(255,255,255,0.22)'};margin:0 auto;"></div></div>`).join('')}<div style="position:absolute;right:40px;padding:3px 7px;border-radius:6px;background:rgba(0,0,0,0.65);border:1px solid rgba(232,211,166,0.45);font-size:11px;color:#E8D3A6;">${t.dNum}</div><div style="position:absolute;width:4px;height:58px;background:#FFF;border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${hd}deg);"></div><div style="position:absolute;width:2.5px;height:86px;background:#E8D3A6;border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${md}deg);"></div><div style="position:absolute;width:1.5px;height:94px;background:var(--accent-primary);transform-origin:bottom center;bottom:50%;transform:rotate(${sd}deg);"></div><div style="width:10px;height:10px;border-radius:50%;background:#E8D3A6;z-index:5;"></div></div>`; break;
            }
        }
        stage.innerHTML = cornerBtn + html;
        const cb = stage.querySelector('[data-cnext]'); if (cb) cb.addEventListener('click', (e) => { e.stopPropagation(); cycleClockLayout(1); });
        const rb = stage.querySelector('[data-rbg]'); if (rb) rb.addEventListener('click', toggleRightPanelBg);
    }

    // --- 4. STOPWATCH DESIGN STUDIO (18 FACES WITH HOURS WRAP) ---
    function getSwStatus() {
        if (window.AndroidBridge && window.AndroidBridge.getStopwatchStatusJson) { try { return JSON.parse(window.AndroidBridge.getStopwatchStatusJson()); } catch (e) {} }
        const el = localSw.running ? localSw.accMs + (performance.now() - localSw.baseNow) : localSw.accMs;
        return { running: localSw.running, elapsedMs: Math.floor(el), lastLapTotalMs: localSw.lastLapMs, laps: localSw.laps };
    }

    function sendSwAction(act) {
        SB.haptic('STRONG');
        if (window.AndroidBridge && window.AndroidBridge.stopwatchAction) window.AndroidBridge.stopwatchAction(act);
        else {
            const now = performance.now();
            if ((act === 'START' || act === 'RESUME') && !localSw.running) { localSw.baseNow = now; localSw.running = true; }
            else if (act === 'PAUSE' && localSw.running) { localSw.accMs += (now - localSw.baseNow); localSw.running = false; }
            else if (act === 'LAP') { const tot = Math.floor(localSw.running ? localSw.accMs + (now - localSw.baseNow) : localSw.accMs); localSw.laps.push({ index: localSw.laps.length + 1, lapMs: tot - localSw.lastLapMs, splitMs: tot }); localSw.lastLapMs = tot; }
            else if (act === 'RESET') { localSw = { running: false, baseNow: 0, accMs: 0, lastLapMs: 0, laps: [] }; }
        }
        renderStopwatchStage(true);
    }

    function cycleStopwatchLayout(delta) {
        if (SB.State.navigation.layoutLocked) return;
        const len = SB.STOPWATCH_LAYOUTS.length;
        SB.State.stopwatch.layoutIndex = (SB.State.stopwatch.layoutIndex + delta + len) % len;
        SB.haptic(); renderStopwatchStage(true); SB.saveState();
    }

    function swCtrlsHTML(st) {
        const pAct = st.running ? 'PAUSE' : (st.elapsedMs > 0 ? 'RESUME' : 'START');
        const pLbl = st.running ? 'Pause' : (st.elapsedMs > 0 ? 'Resume' : 'Start');
        return `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px;">
            <button class="lux-btn lux-btn-accent" data-sw="${pAct}" style="min-width:96px;">${pLbl}</button>
            <button class="lux-btn" data-sw="LAP">Lap</button>
            <button class="lux-btn lux-btn-danger" data-sw="RESET">Reset</button>
            <button class="lux-btn" data-sw="HISTORY">History ↑</button></div>`;
    }

    function lapsHTML(laps) {
        if (!laps || !laps.length) return `<div style="font-size:12px;color:var(--color-secondary);text-align:center;">No laps recorded yet</div>`;
        let best = Infinity, slow = 0;
        laps.forEach(l => { if (l.lapMs < best) best = l.lapMs; if (l.lapMs > slow) slow = l.lapMs; });
        return `<div style="max-height:105px;overflow-y:auto;width:100%;">${laps.slice().reverse().map(l => `<div style="display:flex;justify-content:space-between;padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;font-variant-numeric:tabular-nums;"><span>#${l.index} ${laps.length > 1 && l.lapMs === best ? '<span class="lap-badge-best">BEST</span>' : ''} ${laps.length > 1 && l.lapMs === slow ? '<span class="lap-badge-slow">SLOW</span>' : ''}</span><span>+${SB.formatChronoMs(l.lapMs)}</span><span style="color:var(--color-secondary);">${SB.formatChronoMs(l.splitMs)}</span></div>`).join('')}</div>`;
    }

    function renderStopwatchStage(force = false) {
        const stage = document.getElementById('stopwatch-stage'); if (!stage) return;
        const st = getSwStatus(), idx = SB.State.stopwatch.layoutIndex % SB.STOPWATCH_LAYOUTS.length, bgH = !!SB.State.display.hideRightBg;
        const lid = (SB.STOPWATCH_LAYOUTS[idx] || SB.STOPWATCH_LAYOUTS[0]).id;
        const mainStr = SB.formatChronoMs(st.elapsedMs), lapStr = SB.formatChronoMs(Math.max(0, st.elapsedMs - st.lastLapTotalMs));
        
        // Parse for Hours (format is either HH:MM:SS.CS or MM:SS.CS)
        const parts = mainStr.split(':');
        let sHH = '', sMM = '', sSS = '', sCS = '';
        if (parts.length === 3) {
            sHH = parts[0]; sMM = parts[1];
            const rest = parts[2].split('.'); sSS = rest[0]; sCS = rest[1];
        } else {
            sMM = parts[0];
            const rest = parts[1].split('.'); sSS = rest[0]; sCS = rest[1];
        }

        if (!force && lastSwLayout === idx && lastSwLaps === st.laps.length && lastSwRun === st.running && lastSwBgHidden === bgH) {
            if (lid !== 'FLIP_CHRONO' && lid !== 'GLASS_CARDS' && lid !== 'DUAL_RING') {
                const m = document.getElementById('sw-live-main'), s = document.getElementById('sw-live-sub');
                if (m) m.textContent = mainStr; if (s) s.textContent = 'Lap: ' + lapStr;
                const bar = document.getElementById('sw-live-bar');
                if (bar) bar.style.width = `${((st.elapsedMs % 60000) / 600).toFixed(1)}%`;
                return;
            }
        }
        lastSwLayout = idx; lastSwLaps = st.laps.length; lastSwRun = st.running; lastSwBgHidden = bgH;
        const hdr = `<button class="layout-corner-btn" data-swnext="1" title="Switch Stopwatch Face">${SB.SVG.layout}<span>${idx + 1}/${SB.STOPWATCH_LAYOUTS.length}</span></button>${rightBgBtnHTML()}`;
        let html = '';

        if (lid === 'ORBITAL_TIMER') html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:40px;width:166px;height:166px;border-radius:50%;border:3px solid var(--accent-primary);box-shadow:0 0 28px rgba(199,167,255,0.3);display:flex;flex-direction:column;align-items:center;justify-content:center;"><div id="sw-live-main" class="clock-digits" style="font-size:28px;">${mainStr}</div><div id="sw-live-sub" style="font-size:10px;color:var(--color-secondary);margin-top:4px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'MECHANICAL_DECK') html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;font-family:'JetBrains Mono',monospace;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="text-align:center;font-size:11px;color:#E8D3A6;padding-top:42px;">LAPS: ${st.laps.length}</div><div id="sw-live-main" style="font-size:46px;font-weight:700;text-align:center;color:#A8E6CF;">${mainStr}</div><div id="sw-live-sub" style="text-align:center;font-size:11px;color:var(--color-secondary);">Lap: ${lapStr}</div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'LINEAR_TIMELINE') html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="padding-top:46px;"><div id="sw-live-main" class="clock-digits" style="font-size:52px;">${mainStr}</div><div id="sw-live-sub" style="font-size:12px;color:var(--color-secondary);margin:6px 0 10px;">Lap: ${lapStr}</div><div class="progress-rail"><div id="sw-live-bar" class="progress-fill" style="width:${((st.elapsedMs % 60000) / 600).toFixed(1)}%;"></div></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'SPLIT_PRECISION') html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding-top:46px;"><div style="background:rgba(255,255,255,0.04);padding:14px;border-radius:16px;text-align:center;"><div style="font-size:10px;color:var(--color-secondary);">TOTAL</div><div id="sw-live-main" class="clock-digits" style="font-size:28px;margin-top:4px;">${mainStr}</div></div><div style="background:rgba(199,167,255,0.1);padding:14px;border-radius:16px;text-align:center;"><div style="font-size:10px;color:var(--accent-primary);">CURRENT LAP</div><div id="sw-live-sub" class="clock-digits" style="font-size:18px;margin-top:8px;">Lap: ${lapStr}</div></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'FLIP_CHRONO') html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:42px;text-align:center;"><div class="flip-row">${sHH ? `<div class="flip-card" style="min-width:66px;padding:14px 10px;"><div class="clock-digits" style="font-size:36px;">${sHH}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">HR</div></div>` : ''}<div class="flip-card" style="min-width:66px;padding:14px 10px;"><div class="clock-digits" style="font-size:36px;">${sMM}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">MIN</div></div><div class="flip-card" style="min-width:66px;padding:14px 10px;"><div class="clock-digits" style="font-size:36px;">${sSS}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">SEC</div></div><div class="flip-card" style="min-width:54px;padding:14px 8px;"><div class="clock-digits" style="font-size:30px;color:var(--accent-primary);">${sCS}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">CS</div></div></div><div id="sw-live-sub" style="font-size:11px;color:var(--accent-ice);margin-top:10px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'NIXIE_CHRONO') html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:44px;text-align:center;"><div id="sw-live-main" class="nixie-tube clock-digits" style="display:inline-block;font-size:42px;padding:14px 24px;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:#FFB35C;margin-top:8px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'RADAR_CHRONO') html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:38px;width:172px;height:172px;border-radius:50%;border:2px solid rgba(199,167,255,0.45);position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;"><div class="radar-sweep-cone" style="${st.running ? '' : 'animation-play-state:paused;'}"></div><div id="sw-live-main" class="clock-digits" style="font-size:26px;z-index:2;">${mainStr}</div><div id="sw-live-sub" style="font-size:10px;color:var(--accent-ice);z-index:2;margin-top:4px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'NEON_TELEMETRY') html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;font-family:'JetBrains Mono',monospace;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="padding-top:42px;"><div style="font-size:10px;letter-spacing:0.2em;color:#75E6F7;">SECTOR TELEMETRY // LIVE</div><div id="sw-live-main" class="clock-digits" style="font-size:48px;color:#75E6F7;text-shadow:0 0 22px rgba(117,230,247,0.45);margin:6px 0;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;color:var(--accent-primary);margin-bottom:8px;">Lap: ${lapStr}</div><div class="progress-rail"><div id="sw-live-bar" class="progress-fill" style="width:${((st.elapsedMs % 60000) / 600).toFixed(1)}%;"></div></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'MINIMAL_VAPOR') html = `<div style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">${hdr}<div style="margin-top:44px;text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:clamp(48px,11vw,90px);font-weight:200;">${mainStr}</div><div style="width:50%;height:2px;margin:10px auto;background:linear-gradient(90deg,transparent,var(--accent-primary),transparent);"></div><div id="sw-live-sub" style="font-size:12px;color:var(--color-secondary);">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'MATRIX_CHRONO') html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;font-family:'JetBrains Mono',monospace;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="padding-top:42px;"><div id="sw-live-main" style="font-size:44px;font-weight:700;color:#A8E6CF;text-align:center;">${mainStr}</div><div id="sw-live-sub" style="font-size:11px;text-align:center;color:var(--color-secondary);margin-top:4px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'HORIZON_PULSE') html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="padding-top:44px;text-align:center;"><div id="sw-live-main" class="clock-digits" style="font-size:52px;">${mainStr}</div><div style="width:85%;height:2px;margin:12px auto;background:linear-gradient(90deg,transparent,var(--accent-primary),var(--accent-ice),transparent);box-shadow:0 0 18px var(--accent-primary);"></div><div id="sw-live-sub" style="font-size:13px;color:var(--accent-primary);">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        else if (lid === 'DUAL_RING') {
            const d1 = (((st.elapsedMs % 60000) / 60000) * 440).toFixed(1), d2 = (((st.elapsedMs % 1000) / 1000) * 352).toFixed(1);
            html = `<div class="glass-surface" style="width:100%;height:100%;padding:18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">${hdr}<div style="margin-top:36px;position:relative;width:168px;height:168px;display:flex;flex-direction:column;align-items:center;justify-content:center;"><svg viewBox="0 0 170 170" style="position:absolute;inset:0;transform:rotate(-90deg);"><circle cx="85" cy="85" r="70" stroke="rgba(255,255,255,0.08)" stroke-width="5" fill="none"/><circle cx="85" cy="85" r="70" stroke="var(--accent-primary)" stroke-width="5" fill="none" stroke-dasharray="${d1} 440"/><circle cx="85" cy="85" r="56" stroke="rgba(255,255,255,0.08)" stroke-width="4" fill="none"/><circle cx="85" cy="85" r="56" stroke="var(--accent-ice)" stroke-width="4" fill="none" stroke-dasharray="${d2} 352"/></svg><div class="clock-digits" style="font-size:22px;">${mainStr}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:2px;">Lap: ${lapStr}</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        } else if (lid === 'GLASS_CARDS') {
            html = `<div style="width:100%;height:100%;padding:16px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">${hdr}<div style="margin-top:44px;display:grid;grid-template-columns:${sHH ? '1fr ' : ''}1fr 1fr 1fr;gap:10px;text-align:center;">${sHH ? `<div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;">${sHH}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">HR</div></div>` : ''}<div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;">${sMM}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">MIN</div></div><div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;">${sSS}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">SEC</div></div><div class="glass-surface" style="padding:16px 8px;"><div class="clock-digits" style="font-size:34px;color:var(--accent-primary);">${sCS}</div><div style="font-size:9px;color:var(--color-secondary);margin-top:4px;">CS</div></div></div><div style="text-align:center;font-size:11px;color:var(--color-secondary);margin-top:10px;">Lap: ${lapStr}</div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        } else if (lid === 'STUDIO_TAPE') {
            const sp = st.running ? 'spinning' : 'spinning paused-spin';
            html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;">${hdr}<div style="margin-top:40px;display:flex;align-items:center;justify-content:space-around;background:rgba(0,0,0,0.48);border:1px solid rgba(255,255,255,0.12);border-radius:18px;padding:14px;"><div class="${sp}" style="width:48px;height:48px;border-radius:50%;border:2.5px dashed var(--accent-primary);display:flex;align-items:center;justify-content:center;">●</div><div style="text-align:center;"><div class="clock-digits" style="font-size:32px;color:#E8D3A6;">${mainStr}</div><div style="font-size:10px;color:var(--color-secondary);">Lap: ${lapStr}</div></div><div class="${sp}" style="width:48px;height:48px;border-radius:50%;border:2.5px dashed var(--accent-ice);display:flex;align-items:center;justify-content:center;">●</div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        } else {
            const extra = lid === 'LIQUID_CHRONO' ? 'border-radius:42px 18px 42px 18px;' : (lid === 'ECLIPSE_CHRONO' ? 'background:radial-gradient(circle at 50% 35%,rgba(199,167,255,0.24),#040407 72%);' : '');
            html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;${extra}">${hdr}<div style="text-align:center;font-size:11px;color:var(--accent-ice);padding-top:42px;"><span id="sw-live-sub">Lap: ${lapStr}</span></div><div id="sw-live-main" class="clock-digits" style="font-size:clamp(44px,9vw,80px);text-align:center;">${mainStr}</div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        }
        stage.innerHTML = html;
        const sb = stage.querySelector('[data-swnext]'); if (sb) sb.addEventListener('click', (e) => { e.stopPropagation(); cycleStopwatchLayout(1); });
        const rb = stage.querySelector('[data-rbg]'); if (rb) rb.addEventListener('click', toggleRightPanelBg);
        stage.querySelectorAll('[data-sw]').forEach(b => b.addEventListener('click', () => { if (b.dataset.sw === 'HISTORY') switchNavigation('right', 3); else sendSwAction(b.dataset.sw); }));
    }

    function renderStopwatchHistory() {
        const box = document.getElementById('stopwatch-history-stage');
        let hist = [];
        if (window.AndroidBridge && window.AndroidBridge.getStopwatchHistoryJson) { try { hist = JSON.parse(window.AndroidBridge.getStopwatchHistoryJson()); } catch (e) {} }
        box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><h3 style="font-size:16px;">Saved Sessions (${hist.length})</h3><button class="lux-btn" id="bk-sw">↓ Stopwatch</button></div>` +
            (!hist.length ? `<p style="font-size:13px;color:var(--color-secondary);">Sessions over 1s are saved automatically when you press Reset.</p>`
                : hist.map(h => `<div class="control-group"><div style="display:flex;justify-content:space-between;align-items:center;"><div><strong>${SB.formatChronoMs(h.totalMs)}</strong><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml(h.date)}</div></div><button class="lux-icon-btn" data-dels="${h.id}">✕</button></div><div style="display:flex;gap:12px;font-size:11px;color:var(--accent-ice);margin-top:6px;"><span>Best: ${SB.formatChronoMs(h.bestLapMs)}</span><span>Avg: ${SB.formatChronoMs(h.avgLapMs)}</span><span>Laps: ${(h.laps || []).length}</span></div></div>`).join(''));
        document.getElementById('bk-sw').addEventListener('click', () => switchNavigation('right', 2));
        box.querySelectorAll('[data-dels]').forEach(b => b.addEventListener('click', () => { if (window.AndroidBridge && window.AndroidBridge.deleteStopwatchSession) window.AndroidBridge.deleteStopwatchSession(parseInt(b.dataset.dels, 10)); renderStopwatchHistory(); }));
    }

    // --- 5. NOTIFICATIONS, SCENES & REAL-TIME LIVE SETTINGS PREVIEW ---
    window.onNativeNotificationsUpdated = (j) => { try { ActiveNotifications = JSON.parse(j || '[]'); renderAmbientNotifications(); } catch (e) {} };
    function refreshNotifications() {
        if (window.AndroidBridge && window.AndroidBridge.getActiveNotificationsJson) { try { ActiveNotifications = JSON.parse(window.AndroidBridge.getActiveNotificationsJson() || '[]'); } catch (e) {} }
        renderAmbientNotifications();
    }
    function renderAmbientNotifications() {
        const bar = document.getElementById('ambient-notification-bar');
        if (!bar || !SB.State.notifications.enabled || !ActiveNotifications.length) { if (bar) bar.innerHTML = ''; return; }
        const mode = SB.State.notifications.privacyMode, top = ActiveNotifications[0];
        const txt = mode === 'ICON_ONLY' ? `${ActiveNotifications.length} Alerts` : (mode === 'FULL' ? `${SB.escapeHtml(top.title)}: ${SB.escapeHtml(top.text)}` : `${SB.escapeHtml(top.appName)} · ${SB.escapeHtml(top.title)}`);
        bar.innerHTML = `<div class="notif-pill" id="n-pill"><span style="color:var(--accent-primary);">◉</span><span style="max-width:250px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${txt}</span></div>`;
        document.getElementById('n-pill').addEventListener('click', () => SB.openSettings('notifications'));
    }

    function applyScene(id) {
        const sc = [...SB.BUILTIN_SCENES, ...SB.State.scenes.customScenes].find(x => x.id === id); if (!sc) return;
        SB.State.scenes.activeSceneId = sc.id;
        if (typeof sc.musicLayout === 'number') SB.State.music.layoutIndex = sc.musicLayout;
        if (typeof sc.clockLayout === 'number') SB.State.clock.layoutIndex = sc.clockLayout;
        if (typeof sc.swLayout === 'number') SB.State.stopwatch.layoutIndex = sc.swLayout;
        if (sc.bgStyle) SB.State.music.backgroundStyle = sc.bgStyle;
        if (sc.accent) SB.State.material.accentColor = sc.accent;
        const mat = SB.MATERIAL_STYLES.find(m => m.id === sc.materialId);
        if (mat) Object.assign(SB.State.material, { styleId: mat.id, alpha: mat.alpha, blur: mat.blur, borderAlpha: mat.border, specular: mat.spec, shadow: mat.shadow });
        if (typeof sc.reducedMotion === 'boolean') SB.State.display.reducedMotion = sc.reducedMotion;
        if (typeof sc.reducedBrightness === 'boolean') SB.State.display.reducedBrightness = sc.reducedBrightness;
        SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); SB.haptic();
    }

    SB.renderLiveSettingsPreview = function () {
        const box = document.getElementById('settings-live-preview'); if (!box) return;
        const t = getClockParts(), p = SB.Playback, st = SB.State;
        const matName = (SB.MATERIAL_STYLES.find(m => m.id === st.material.styleId) || SB.MATERIAL_STYLES[0]).name;
        const mName = (SB.MUSIC_LAYOUTS[st.music.layoutIndex % SB.MUSIC_LAYOUTS.length] || SB.MUSIC_LAYOUTS[0]).name;
        const cName = (SB.CLOCK_LAYOUTS[st.clock.layoutIndex % SB.CLOCK_LAYOUTS.length] || SB.CLOCK_LAYOUTS[0]).name;
        box.innerHTML = `
            <div class="glass-surface mini-preview-card">
                ${st.music.hidePhoto ? '' : `<img src="${p.artworkUrl || 'standby_logo.png'}" style="width:44px;height:44px;border-radius:11px;object-fit:cover;box-shadow:0 6px 16px var(--art-glow);"/>`}
                <div style="min-width:0;flex:1;">
                    <div class="track-title" style="font-size:13px;white-space:nowrap;">${SB.escapeHtml(p.title)}</div>
                    <div class="track-artist" style="font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${mName} · ${matName}</div>
                    <div class="progress-rail" style="height:3px;margin-top:6px;"><div class="progress-fill" style="width:58%;"></div></div>
                </div>
            </div>
            <div class="glass-surface mini-preview-card" style="flex-direction:column;justify-content:center;gap:2px;text-align:center;">
                <div class="clock-digits" style="font-size:22px;">${t.main}${t.ampmBadge}</div>
                <div class="clock-date-line" style="font-size:8.5px;">${cName}</div>
            </div>`;
    };

    // --- 6. UNIFIED 13-SECTION SETTINGS CENTRE (15 BACKGROUNDS + 3 BLURS) ---
    const SECTIONS = [
        { id: 'appearance', t: 'Appearance & Backgrounds' }, { id: 'music_studio', t: 'Music Layouts (16)' },
        { id: 'clock_studio', t: 'Clock Studio (22)' }, { id: 'sw_studio', t: 'Stopwatch Studio (18)' },
        { id: 'material', t: 'Material Studio (36)' }, { id: 'fonts', t: 'Fonts & Colours (12)' },
        { id: 'navigation', t: 'Edge Navigation' }, { id: 'scenes', t: 'Scenes Studio' },
        { id: 'notifications', t: 'Offline Sync & Alerts' }, { id: 'display', t: 'Display & Charging' },
        { id: 'spotify', t: 'Spotify Connection' }, { id: 'performance', t: 'Performance & Battery' },
        { id: 'backup', t: 'Backup & Reset' }
    ];

    function luxToggle(id, checked) { return `<label class="lux-switch"><input type="checkbox" id="${id}" ${checked ? 'checked' : ''}/><span class="lux-switch-track"></span></label>`; }
    function swatchesHTML(key, cur) { return `<div class="color-swatch-row">${SB.COLOR_PRESETS.map(p => `<div class="color-dot ${cur.toUpperCase() === p.hex ? 'active' : ''}" data-ck="${key}" data-cv="${p.hex}" style="background:${p.hex};color:${p.hex};"></div>`).join('')}<input type="color" class="glass-input" style="width:34px;height:26px;padding:1px;" data-cp="${key}" value="${cur}"/></div>`; }
    function bindSwatches(el) {
        const set = (k, v) => { if (k === 'accentColor') SB.State.material.accentColor = v; else SB.State.fonts[k] = v; SB.applyVisualStyles(); SB.saveState(); };
        el.querySelectorAll('[data-ck]').forEach(d => d.addEventListener('click', () => { set(d.dataset.ck, d.dataset.cv); renderSettingsUI(); }));
        el.querySelectorAll('[data-cp]').forEach(i => i.addEventListener('input', () => set(i.dataset.cp, i.value)));
    }

    SB.openSettings = function (id = 'appearance') { activeSettingsId = id; document.getElementById('settings-centre-modal').classList.remove('hidden'); renderSettingsUI(); };
    function closeSettings() { document.getElementById('settings-centre-modal').classList.add('hidden'); SB.saveState(); }

    function renderSettingsUI() {
        const sb = document.getElementById('settings-sidebar');
        sb.innerHTML = SECTIONS.map(s => `<button class="s-nav-item ${s.id === activeSettingsId ? 'active' : ''}" data-sec="${s.id}">${s.t}</button>`).join('');
        sb.querySelectorAll('[data-sec]').forEach(b => b.addEventListener('click', () => { activeSettingsId = b.dataset.sec; SB.haptic(); renderSettingsUI(); }));
        document.getElementById('settings-section-title').textContent = (SECTIONS.find(x => x.id === activeSettingsId) || SECTIONS[0]).t;
        SB.renderLiveSettingsPreview();
        const body = document.getElementById('settings-section-body'), st = SB.State;

        if (activeSettingsId === 'appearance') {
            body.innerHTML = `<div class="studio-grid">${SB.BACKGROUND_STYLES.map(b => `<div class="studio-card ${st.music.backgroundStyle === b.id ? 'selected' : ''}" data-bg="${b.id}"><strong>${b.name}</strong></div>`).join('')}</div>
                <div class="control-group"><div class="control-row"><span>Background Blur Intensity</span><select id="m-bgblur" class="glass-select"><option value="LOW" ${st.music.bgBlur==='LOW'?'selected':''}>Low</option><option value="MEDIUM" ${st.music.bgBlur==='MEDIUM'?'selected':''}>Medium</option><option value="HIGH" ${st.music.bgBlur==='HIGH'?'selected':''}>High</option></select></div>
                <div class="control-row"><span>Time-Based Atmosphere</span>${luxToggle('c-atmo', st.scenes.autoTimeAtmosphere)}</div>
                <div style="margin-top:10px;font-size:12px;color:var(--color-secondary);">Accent Colour</div>${swatchesHTML('accentColor', st.material.accentColor)}</div>`;
            body.querySelectorAll('[data-bg]').forEach(x => x.addEventListener('click', () => { st.music.backgroundStyle = x.dataset.bg; SB.applyVisualStyles(); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('m-bgblur').addEventListener('change', e => { st.music.bgBlur = e.target.value; SB.saveState(); });
            document.getElementById('c-atmo').addEventListener('change', e => { st.scenes.autoTimeAtmosphere = e.target.checked; SB.updateTimeAtmosphere(); SB.saveState(); });
            bindSwatches(body);
        } else if (activeSettingsId === 'music_studio') {
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Hide Album Photo (Text &amp; Controls Only)</span>${luxToggle('m-hp', st.music.hidePhoto)}</div></div>
                <div class="studio-grid">${SB.MUSIC_LAYOUTS.map((l, i) => `<div class="studio-card ${st.music.layoutIndex === i ? 'selected' : ''}" data-ml="${i}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin:3px 0;">${l.name}</div><small style="color:var(--color-secondary);">${l.desc}</small></div>`).join('')}</div>`;
            document.getElementById('m-hp').addEventListener('change', e => { st.music.hidePhoto = e.target.checked; SB.renderMusicPlayer(); SB.renderLiveSettingsPreview(); SB.saveState(); });
            body.querySelectorAll('[data-ml]').forEach(x => x.addEventListener('click', () => { st.music.layoutIndex = parseInt(x.dataset.ml, 10); SB.renderMusicPlayer(); SB.saveState(); renderSettingsUI(); }));
        } else if (activeSettingsId === 'clock_studio') {
            body.innerHTML = `<div class="studio-grid">${SB.CLOCK_LAYOUTS.map((l, i) => `<div class="studio-card ${st.clock.layoutIndex === i ? 'selected' : ''}" data-cl="${i}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin-top:4px;">${l.name}</div></div>`).join('')}</div>
                <div class="control-group"><div class="control-row"><span>24-Hour Format (Off = 12-Hour AM/PM)</span>${luxToggle('c-24', st.clock.use24Hour)}</div>
                <div class="control-row"><span>Show Seconds</span>${luxToggle('c-sec', st.clock.showSeconds)}</div>
                <div class="control-row"><span>Date Format</span><select id="c-df" class="glass-select"><option value="FULL" ${st.clock.dateFormat === 'FULL' ? 'selected' : ''}>Full</option><option value="COMPACT" ${st.clock.dateFormat === 'COMPACT' ? 'selected' : ''}>Compact</option><option value="ISO" ${st.clock.dateFormat === 'ISO' ? 'selected' : ''}>ISO</option></select></div>
                <div class="control-row"><span>Weight</span><input type="range" id="c-wt" min="200" max="700" step="100" value="${st.clock.fontWeight}"/></div>
                <div class="control-row"><span>Opacity</span><input type="range" id="c-op" min="0.2" max="1" step="0.05" value="${st.clock.opacity}"/></div></div>`;
            body.querySelectorAll('[data-cl]').forEach(x => x.addEventListener('click', () => { st.clock.layoutIndex = parseInt(x.dataset.cl, 10); renderClockStage(); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('c-24').addEventListener('change', e => { st.clock.use24Hour = e.target.checked; renderClockStage(); SB.renderLiveSettingsPreview(); SB.saveState(); });
            document.getElementById('c-sec').addEventListener('change', e => { st.clock.showSeconds = e.target.checked; renderClockStage(); SB.renderLiveSettingsPreview(); SB.saveState(); });
            document.getElementById('c-df').addEventListener('change', e => { st.clock.dateFormat = e.target.value; renderClockStage(); SB.saveState(); });
            document.getElementById('c-wt').addEventListener('input', e => { st.clock.fontWeight = parseInt(e.target.value, 10); SB.applyVisualStyles(); });
            document.getElementById('c-op').addEventListener('input', e => { st.clock.opacity = parseFloat(e.target.value); SB.applyVisualStyles(); });
        } else if (activeSettingsId === 'sw_studio') {
            body.innerHTML = `<div class="studio-grid">${SB.STOPWATCH_LAYOUTS.map((l, i) => `<div class="studio-card ${st.stopwatch.layoutIndex === i ? 'selected' : ''}" data-swl="${i}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin-top:4px;">${l.name}</div></div>`).join('')}</div>`;
            body.querySelectorAll('[data-swl]').forEach(x => x.addEventListener('click', () => { st.stopwatch.layoutIndex = parseInt(x.dataset.swl, 10); renderStopwatchStage(true); SB.saveState(); renderSettingsUI(); }));
        } else if (activeSettingsId === 'material') {
            body.innerHTML = `<div class="studio-grid">${SB.MATERIAL_STYLES.map((m, i) => `<div class="studio-card ${st.material.styleId === m.id ? 'selected' : ''}" data-mt="${m.id}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin:2px 0;">${m.name}</div><div style="font-size:10.5px;color:var(--color-secondary);">${m.tag || ''}</div></div>`).join('')}</div>
                <div class="control-group"><div class="control-row"><span>Opacity</span><input type="range" id="m-a" min="0.1" max="0.95" step="0.02" value="${st.material.alpha}"/></div>
                <div class="control-row"><span>Glass Blur</span><input type="range" id="m-b" min="0" max="42" step="1" value="${st.material.blur}"/></div>
                <div class="control-row"><span>Border Rim</span><input type="range" id="m-br" min="0.05" max="1" step="0.05" value="${st.material.borderAlpha}"/></div>
                <div class="control-row"><span>Specular Reflections</span><input type="range" id="m-sp" min="0" max="1" step="0.05" value="${st.material.specular}"/></div></div>`;
            body.querySelectorAll('[data-mt]').forEach(x => x.addEventListener('click', () => { const m = SB.MATERIAL_STYLES.find(v => v.id === x.dataset.mt); Object.assign(st.material, { styleId: m.id, alpha: m.alpha, blur: m.blur, borderAlpha: m.border, specular: m.spec, shadow: m.shadow }); SB.applyVisualStyles(); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('m-a').addEventListener('input', e => { st.material.alpha = parseFloat(e.target.value); SB.applyVisualStyles(); });
            document.getElementById('m-b').addEventListener('input', e => { st.material.blur = parseInt(e.target.value, 10); SB.applyVisualStyles(); });
            document.getElementById('m-br').addEventListener('input', e => { st.material.borderAlpha = parseFloat(e.target.value); SB.applyVisualStyles(); });
            document.getElementById('m-sp').addEventListener('input', e => { st.material.specular = parseFloat(e.target.value); SB.applyVisualStyles(); });
        } else if (activeSettingsId === 'fonts') {
            body.innerHTML = `<div class="control-group">${['clock', 'title', 'artist', 'date', 'secondary', 'controls'].map(k => `<div class="control-row"><span style="text-transform:capitalize;">${k} Font</span><select class="glass-select" data-fr="${k}">${SB.FONT_CHOICES.map(f => `<option value="${f}" ${st.fonts[k] === f ? 'selected' : ''}>${f}</option>`).join('')}</select></div>`).join('')}</div>
                <div class="control-group"><div style="font-size:12px;">Clock Colour</div>${swatchesHTML('colorClock', st.fonts.colorClock)}<div style="font-size:12px;margin-top:10px;">Title Colour</div>${swatchesHTML('colorTitle', st.fonts.colorTitle)}<div style="font-size:12px;margin-top:10px;">Date Colour</div>${swatchesHTML('colorDate', st.fonts.colorDate)}</div>`;
            body.querySelectorAll('[data-fr]').forEach(s => s.addEventListener('change', () => { st.fonts[s.dataset.fr] = s.value; SB.applyVisualStyles(); SB.saveState(); }));
            bindSwatches(body);
        } else if (activeSettingsId === 'navigation') {
            const n = st.navigation;
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Swipe Gestures</span>${luxToggle('n-g', n.gesturesEnabled)}</div>
                <div class="control-row"><span>Lock Active Layouts</span>${luxToggle('n-l', n.layoutLocked)}</div>
                <div class="control-row"><span>Show Corner Indicators</span>${luxToggle('n-i', n.showCornerIndicators)}</div>
                <div class="control-row"><span>Panel Width (${n.panelWidthPct}%)</span><input type="range" id="n-w" min="72" max="100" step="2" value="${n.panelWidthPct}"/></div>
                <div class="control-row"><span>Corner Sensitivity</span><select id="n-s" class="glass-select"><option value="LOW" ${n.cornerSensitivity === 'LOW' ? 'selected' : ''}>Low</option><option value="MEDIUM" ${n.cornerSensitivity === 'MEDIUM' ? 'selected' : ''}>Medium</option><option value="HIGH" ${n.cornerSensitivity === 'HIGH' ? 'selected' : ''}>High</option></select></div></div>`;
            document.getElementById('n-g').addEventListener('change', e => { n.gesturesEnabled = e.target.checked; SB.saveState(); });
            document.getElementById('n-l').addEventListener('change', e => { n.layoutLocked = e.target.checked; SB.saveState(); });
            document.getElementById('n-i').addEventListener('change', e => { n.showCornerIndicators = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('n-w').addEventListener('input', e => { n.panelWidthPct = parseInt(e.target.value, 10); SB.applyVisualStyles(); });
            document.getElementById('n-s').addEventListener('change', e => { n.cornerSensitivity = e.target.value; SB.applyVisualStyles(); SB.saveState(); });
        } else if (activeSettingsId === 'scenes') {
            body.innerHTML = `<div class="studio-grid">${SB.BUILTIN_SCENES.map(s => `<div class="studio-card ${st.scenes.activeSceneId === s.id ? 'selected' : ''}" data-sc="${s.id}"><strong>${s.name}</strong><div style="font-size:11px;color:var(--color-secondary);margin-top:4px;">${s.desc}</div></div>`).join('')}</div>
                <button class="lux-btn lux-btn-accent" id="add-sc" style="margin-bottom:12px;">+ Save Current as Custom Scene</button>
                <div class="studio-grid">${st.scenes.customScenes.map(s => `<div class="studio-card ${st.scenes.activeSceneId === s.id ? 'selected' : ''}" data-sc="${s.id}"><div style="display:flex;justify-content:space-between;align-items:center;"><strong>${SB.escapeHtml(s.name)}</strong><button class="lux-icon-btn" style="width:26px;height:26px;font-size:10px;" data-dsc="${s.id}">✕</button></div></div>`).join('')}</div>`;
            body.querySelectorAll('[data-sc]').forEach(x => x.addEventListener('click', () => { applyScene(x.dataset.sc); renderSettingsUI(); }));
            body.querySelectorAll('[data-dsc]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); st.scenes.customScenes = st.scenes.customScenes.filter(x => x.id !== b.dataset.dsc); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('add-sc').addEventListener('click', () => { st.scenes.customScenes.push({ id: 'CUSTOM_' + Date.now(), name: 'Custom ' + (st.scenes.customScenes.length + 1), musicLayout: st.music.layoutIndex, clockLayout: st.clock.layoutIndex, swLayout: st.stopwatch.layoutIndex, materialId: st.material.styleId, bgStyle: st.music.backgroundStyle, accent: st.material.accentColor }); SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsId === 'notifications') {
            const ok = window.AndroidBridge && window.AndroidBridge.isNotificationAccessGranted && window.AndroidBridge.isNotificationAccessGranted();
            body.innerHTML = `<div class="control-group"><p style="font-size:12px;color:var(--color-secondary);margin-bottom:12px;">Granting Notification Access enables <strong>100% Offline Spotify Premium Sync</strong> as well as Smart Notifications.</p>
                <div class="control-row"><span>Android Access (Offline Spotify + Alerts)</span><button class="lux-btn lux-btn-accent" id="n-perm">${ok ? 'Granted ✓' : 'Grant Access'}</button></div>
                <div class="control-row"><span>Show Ambient Alerts</span>${luxToggle('n-en', st.notifications.enabled)}</div>
                <div class="control-row"><span>Privacy Mode</span><select id="n-pr" class="glass-select"><option value="ICON_ONLY" ${st.notifications.privacyMode === 'ICON_ONLY' ? 'selected' : ''}>Icon Only</option><option value="TITLE_ONLY" ${st.notifications.privacyMode === 'TITLE_ONLY' ? 'selected' : ''}>Title Only</option><option value="FULL" ${st.notifications.privacyMode === 'FULL' ? 'selected' : ''}>Full Preview</option></select></div></div>`;
            document.getElementById('n-perm').addEventListener('click', () => window.AndroidBridge && window.AndroidBridge.openNotificationAccessSettings());
            document.getElementById('n-en').addEventListener('change', e => { st.notifications.enabled = e.target.checked; renderAmbientNotifications(); SB.saveState(); });
            document.getElementById('n-pr').addEventListener('change', e => { st.notifications.privacyMode = e.target.value; renderAmbientNotifications(); SB.saveState(); });
        } else if (activeSettingsId === 'display') {
            const d = st.display;
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Hide Right Panel Black Background</span>${luxToggle('d-rbg', d.hideRightBg)}</div>
                <div class="control-row"><span>Charging Glow Aura</span>${luxToggle('d-chg', d.chargingGlow)}</div>
                <div class="control-row"><span>Brightness</span><input type="range" id="d-br" min="-0.05" max="1" step="0.05" value="${d.brightness}"/></div>
                <div class="control-row"><span>Always-On Dim Mode</span>${luxToggle('d-aod', d.aodMode)}</div>
                <div class="control-row"><span>Reduced Brightness</span>${luxToggle('d-dim', d.reducedBrightness)}</div>
                <div class="control-row"><span>Orientation</span><select id="d-or" class="glass-select"><option value="AUTO" ${d.orientation === 'AUTO' ? 'selected' : ''}>Auto</option><option value="LANDSCAPE" ${d.orientation === 'LANDSCAPE' ? 'selected' : ''}>Landscape</option><option value="PORTRAIT" ${d.orientation === 'PORTRAIT' ? 'selected' : ''}>Portrait</option></select></div></div>`;
            document.getElementById('d-rbg').addEventListener('change', e => { d.hideRightBg = e.target.checked; SB.applyVisualStyles(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); });
            document.getElementById('d-chg').addEventListener('change', e => { d.chargingGlow = e.target.checked; updateChargingGlow(); SB.saveState(); });
            document.getElementById('d-br').addEventListener('input', e => { d.brightness = parseFloat(e.target.value); SB.applyVisualStyles(); });
            document.getElementById('d-aod').addEventListener('change', e => { d.aodMode = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('d-dim').addEventListener('change', e => { d.reducedBrightness = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('d-or').addEventListener('change', e => { d.orientation = e.target.value; SB.applyVisualStyles(); SB.saveState(); });
        } else if (activeSettingsId === 'spotify') {
            body.innerHTML = `<div class="control-group"><p style="font-size:12px;color:var(--color-secondary);margin-bottom:10px;">Add Redirect URI <code>standby://spotify-callback</code> in developer.spotify.com. For Offline Premium sync, grant access under <em>Offline Sync &amp; Alerts</em>.</p>
                <div class="control-row"><span>Client ID</span><input id="sp-cid" class="glass-input" style="min-width:220px;" value="${SB.escapeHtml(st.spotify.clientId)}"/></div>
                <div style="display:flex;gap:10px;margin-top:12px;"><button class="lux-btn lux-btn-accent" id="sp-go">Authorize Spotify</button><button class="lux-btn lux-btn-danger" id="sp-out">Disconnect</button></div></div>`;
            document.getElementById('sp-go').addEventListener('click', () => { st.spotify.clientId = document.getElementById('sp-cid').value.trim(); SB.saveState(); SB.startSpotifyPKCE(); });
            document.getElementById('sp-out').addEventListener('click', () => { st.spotify.accessToken = ''; st.spotify.refreshToken = ''; SB.Playback.connected = false; SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsId === 'performance') {
            let batt = { percentage: 100, isCharging: false };
            if (window.AndroidBridge && window.AndroidBridge.getDeviceBatteryJson) { try { batt = JSON.parse(window.AndroidBridge.getDeviceBatteryJson()); } catch (e) {} }
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Battery</span><strong>${batt.percentage}% ${batt.isCharging ? '⚡ Charging' : ''}</strong></div>
                <div class="control-row"><span>Reduced Motion</span>${luxToggle('p-rm', st.display.reducedMotion)}</div>
                <div class="control-row"><span>Performance Mode</span>${luxToggle('p-pm', st.display.performanceMode)}</div></div>`;
            document.getElementById('p-rm').addEventListener('change', e => { st.display.reducedMotion = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('p-pm').addEventListener('change', e => { st.display.performanceMode = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
        } else if (activeSettingsId === 'backup') {
            body.innerHTML = `<div class="control-group"><textarea id="bk-txt" class="glass-input" style="width:100%;height:110px;font-family:monospace;font-size:11px;">${SB.escapeHtml(JSON.stringify(st, null, 2))}</textarea>
                <div style="display:flex;gap:10px;margin-top:12px;"><button class="lux-btn lux-btn-accent" id="bk-rst">Restore JSON</button><button class="lux-btn lux-btn-danger" id="bk-fac">Reset Appearance</button></div></div>`;
            document.getElementById('bk-rst').addEventListener('click', () => { try { SB.State = SB.deepMerge(JSON.parse(JSON.stringify(SB.DEFAULT_STATE)), JSON.parse(document.getElementById('bk-txt').value)); SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); } catch (e) {} });
            document.getElementById('bk-fac').addEventListener('click', () => { const sp = SB.State.spotify; SB.State = JSON.parse(JSON.stringify(SB.DEFAULT_STATE)); SB.State.spotify = sp; SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); renderSettingsUI(); });
        }
    }

    // --- 7. NATIVE LIFECYCLE & BOOT ---
    window.handleNativeBackPress = function () {
        if (!document.getElementById('settings-centre-modal').classList.contains('hidden')) { closeSettings(); return true; }
        if (!document.getElementById('track-detail-modal').classList.contains('hidden')) { document.getElementById('track-detail-modal').classList.add('hidden'); return true; }
        if (isOverviewOpen) { closeGlobalOverview(); return true; }
        return false;
    };

    window.onNativeResume = function () { refreshNotifications(); renderStopwatchStage(true); updateChargingGlow(); SB.pollSpotify(); };

    document.addEventListener('DOMContentLoaded', () => {
        SB.loadState(); initChargingGlowDOM(); SB.applyVisualStyles(); SB.updateTimeAtmosphere(); SB.initBrowserTabs(); setupNavigation();
        switchNavigation(SB.State.navigation.activePanel, SB.State.navigation.activePanel === 'left' ? SB.State.navigation.leftSlide : SB.State.navigation.rightSlide);
        SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); refreshNotifications(); updateChargingGlow(); SB.renderAtmosphereLoop(); SB.pollSpotify();

        setInterval(() => {
            renderClockStage();
            if (SB.Playback.isPlaying && SB.Playback.progressMs < SB.Playback.durationMs) { SB.Playback.progressMs += 1000; SB.updateLiveProgressDOM(); }
        }, 1000);
        setInterval(() => { if (getSwStatus().running) renderStopwatchStage(false); }, 50);
        setInterval(SB.pollSpotify, 2000);
        setInterval(updateChargingGlow, 4000);
        setInterval(SB.updateTimeAtmosphere, 60000);

        setTimeout(() => {
            const sp = document.getElementById('boot-splash');
            if (sp) { sp.style.opacity = '0'; setTimeout(() => sp.remove(), 650); }
        }, 900);
    });
})(window.StandBy);