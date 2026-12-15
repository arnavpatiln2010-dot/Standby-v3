(function (SB) {
    'use strict';

    let isOverviewOpen = false;
    let activeSettingsId = 'appearance';
    let ActiveNotifications = [];
    let localSw = { running: false, baseNow: 0, accMs: 0, lastLapMs: 0, laps: [] };
    let lastSwLayout = -1, lastSwLaps = -1, lastSwRun = null;

    // =========================================================================
    // 1. NAVIGATION ENGINE & GLOBAL OVERVIEW LONG-PRESS
    // =========================================================================

    function updateTimeBadge() {
        const badge = document.getElementById('time-layout-label');
        if (!badge) return;
        if (SB.State.navigation.rightSlide === 1) {
            const cl = SB.CLOCK_LAYOUTS[SB.State.clock.layoutIndex] || SB.CLOCK_LAYOUTS[0];
            badge.textContent = `${SB.State.clock.layoutIndex + 1} / 12 · ${cl.name}`;
        } else if (SB.State.navigation.rightSlide === 2) {
            const sw = SB.STOPWATCH_LAYOUTS[SB.State.stopwatch.layoutIndex] || SB.STOPWATCH_LAYOUTS[0];
            badge.textContent = `${SB.State.stopwatch.layoutIndex + 1} / 8 · ${sw.name}`;
        } else {
            badge.textContent = 'Session Archive';
        }
    }

    function switchNavigation(panel, slide) {
        if (panel) SB.State.navigation.activePanel = panel;
        if (panel === 'left' && slide) SB.State.navigation.leftSlide = slide;
        if (panel === 'right' && slide) SB.State.navigation.rightSlide = slide;

        const lp = document.getElementById('left-panel');
        const rp = document.getElementById('right-panel');
        lp.classList.toggle('active-panel', SB.State.navigation.activePanel === 'left');
        rp.classList.toggle('active-panel', SB.State.navigation.activePanel === 'right');

        document.getElementById('left-slide-1').classList.toggle('active-slide', SB.State.navigation.leftSlide === 1);
        document.getElementById('left-slide-2').classList.toggle('active-slide', SB.State.navigation.leftSlide === 2);
        lp.querySelectorAll('.pill-tab').forEach(b => b.classList.toggle('active', parseInt(b.dataset.slide, 10) === SB.State.navigation.leftSlide));

        document.getElementById('right-slide-1').classList.toggle('active-slide', SB.State.navigation.rightSlide === 1);
        document.getElementById('right-slide-2').classList.toggle('active-slide', SB.State.navigation.rightSlide === 2);
        document.getElementById('right-slide-3').classList.toggle('active-slide', SB.State.navigation.rightSlide === 3);
        rp.querySelectorAll('.pill-tab').forEach(b => b.classList.toggle('active', parseInt(b.dataset.slide, 10) === SB.State.navigation.rightSlide));

        updateTimeBadge();
        if (SB.State.navigation.rightSlide === 3) renderStopwatchHistory();
        if (SB.State.navigation.leftSlide === 2) SB.renderSpotifyBrowser();
        SB.haptic();
        SB.saveState();
    }

    function openGlobalOverview() {
        isOverviewOpen = true;
        SB.haptic('STRONG');
        document.getElementById('spatial-root').classList.add('overview-zoomed');
        document.getElementById('global-overview-hud').classList.remove('hidden');
        const tb = document.getElementById('overview-toolbar');
        tb.innerHTML = SB.State.overviewToolbar.map(i => `
            <button class="toolbar-item" data-ov="${i.id}">
                <span style="font-size:18px;">${i.icon}</span><span>${i.label}</span>
            </button>`).join('');
        tb.querySelectorAll('.toolbar-item').forEach(btn => btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const act = btn.dataset.ov;
            closeGlobalOverview();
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
        isOverviewOpen = false;
        SB.haptic('LIGHT');
        document.getElementById('spatial-root').classList.remove('overview-zoomed');
        document.getElementById('global-overview-hud').classList.add('hidden');
    }

    function setupNavigation() {
        document.getElementById('corner-tl').addEventListener('click', () => switchNavigation('left', 1));
        document.getElementById('corner-bl').addEventListener('click', () => switchNavigation('left', 2));
        document.getElementById('corner-tr').addEventListener('click', () => switchNavigation('right', 1));
        document.getElementById('corner-br').addEventListener('click', () => switchNavigation('right', 2));

        document.querySelectorAll('.pill-tab').forEach(b => b.addEventListener('click', () => switchNavigation(b.dataset.panel, parseInt(b.dataset.slide, 10))));
        document.getElementById('music-layout-label').addEventListener('click', () => SB.cycleMusicLayout(1));
        document.getElementById('time-layout-label').addEventListener('click', () => {
            if (SB.State.navigation.rightSlide === 1) cycleClockLayout(1);
            else if (SB.State.navigation.rightSlide === 2) cycleStopwatchLayout(1);
        });
        document.getElementById('exit-overview-btn').addEventListener('click', (e) => { e.stopPropagation(); closeGlobalOverview(); });
        document.getElementById('close-track-modal').addEventListener('click', () => document.getElementById('track-detail-modal').classList.add('hidden'));
        document.getElementById('close-settings-btn').addEventListener('click', closeSettings);

        let sx = 0, sy = 0, st = 0, lpTimer = null;
        const root = document.getElementById('spatial-root');
        root.addEventListener('pointerdown', (e) => {
            if (isOverviewOpen || e.clientX < 24 || e.clientX > window.innerWidth - 24) return;
            sx = e.clientX; sy = e.clientY; st = Date.now();
            clearTimeout(lpTimer);
            lpTimer = setTimeout(openGlobalOverview, 620);
        });
        root.addEventListener('pointermove', (e) => {
            if (Math.abs(e.clientX - sx) > 14 || Math.abs(e.clientY - sy) > 14) clearTimeout(lpTimer);
        });
        root.addEventListener('pointerup', (e) => {
            clearTimeout(lpTimer);
            if (!SB.State.navigation.gesturesEnabled || isOverviewOpen) return;
            const dx = e.clientX - sx, dy = e.clientY - sy, dt = Date.now() - st;
            if (dt < 500 && Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
                if (e.target && (e.target.tagName === 'INPUT' || e.target.closest('.progress-rail'))) return;
                const dir = dx < 0 ? 1 : -1;
                if (e.target.closest('#left-panel') && SB.State.navigation.leftSlide === 1) SB.cycleMusicLayout(dir);
                else if (e.target.closest('#right-panel') && SB.State.navigation.rightSlide === 1) cycleClockLayout(dir);
                else if (e.target.closest('#right-panel') && SB.State.navigation.rightSlide === 2) cycleStopwatchLayout(dir);
            } else if (dt < 450 && Math.abs(dy) > 85 && Math.abs(dy) > Math.abs(dx) * 1.6) {
                if (window.innerWidth < 900 || SB.State.navigation.forceSinglePanelOnTablet) {
                    switchNavigation(SB.State.navigation.activePanel === 'left' ? 'right' : 'left');
                }
            }
        });
    }

    // =========================================================================
    // 2. CLOCK DESIGN STUDIO (12 INDEPENDENT LAYOUTS)
    // =========================================================================

    function cycleClockLayout(delta) {
        if (SB.State.navigation.layoutLocked) return;
        const len = SB.CLOCK_LAYOUTS.length;
        SB.State.clock.layoutIndex = (SB.State.clock.layoutIndex + delta + len) % len;
        SB.haptic(); updateTimeBadge(); renderClockStage(); SB.saveState();
    }

    function renderClockStage() {
        const stage = document.getElementById('clock-stage');
        if (!stage) return;
        const layout = SB.CLOCK_LAYOUTS[SB.State.clock.layoutIndex] || SB.CLOCK_LAYOUTS[0];
        const now = new Date();
        let hr = now.getHours();
        const ampm = hr >= 12 ? 'PM' : 'AM';
        if (!SB.State.clock.use24Hour) hr = hr % 12 || 12;
        const hh = String(hr).padStart(2, '0'), mm = String(now.getMinutes()).padStart(2, '0'), ss = String(now.getSeconds()).padStart(2, '0');
        const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
        const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
        const dName = days[now.getDay()], mName = months[now.getMonth()], dNum = now.getDate(), yr = now.getFullYear();
        let dLine = `${dName}, ${mName} ${dNum}, ${yr}`;
        if (SB.State.clock.dateFormat === 'COMPACT') dLine = `${dName.slice(0, 3)} · ${dNum} ${mName.slice(0, 3)}`;
        else if (SB.State.clock.dateFormat === 'ISO') dLine = `${yr}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(dNum).padStart(2, '0')}`;
        const showSec = SB.State.clock.showSeconds;
        const main = `${hh}:${mm}${showSec ? ':' + ss : ''}`;
        let html = '';

        switch (layout.id) {
            case 'MINIMAL_FLOW':
                html = `<div style="text-align:center;"><div class="clock-digits" style="font-size:clamp(54px,11vw,116px);">${main}</div><div class="clock-date-line" style="font-size:13px;margin-top:12px;">${dLine}</div></div>`; break;
            case 'DIGITAL_GRID':
                html = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;width:90%;max-width:400px;">
                    <div class="glass-surface" style="padding:22px;text-align:center;"><div style="font-size:10px;color:var(--color-secondary);">HOURS</div><div class="clock-digits" style="font-size:60px;">${hh}</div></div>
                    <div class="glass-surface" style="padding:22px;text-align:center;"><div style="font-size:10px;color:var(--color-secondary);">MINUTES</div><div class="clock-digits" style="font-size:60px;">${mm}</div></div>
                    <div class="glass-surface" style="grid-column:span 2;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;"><span class="clock-date-line" style="font-size:11px;">${dLine}</span><span style="color:var(--accent-primary);font-size:14px;">${showSec ? ss + 's' : ampm}</span></div></div>`; break;
            case 'ORBITAL_CLOCK':
                html = `<div style="position:relative;width:240px;height:240px;display:flex;align-items:center;justify-content:center;"><div style="position:absolute;inset:0;border-radius:50%;border:1px dashed rgba(199,167,255,0.4);"></div>
                    <div style="position:absolute;inset:0;transform:rotate(${now.getSeconds() * 6}deg);"><div style="width:12px;height:12px;border-radius:50%;background:var(--accent-primary);margin:0 auto;transform:translateY(-6px);box-shadow:0 0 14px var(--accent-primary);"></div></div>
                    <div style="text-align:center;"><div class="clock-digits" style="font-size:52px;">${hh}:${mm}</div><div class="clock-date-line" style="font-size:11px;margin-top:8px;">${dName} · ${dNum}</div></div></div>`; break;
            case 'GLASS_CLOCK':
                html = `<div class="glass-surface" style="padding:34px 44px;text-align:center;"><div class="clock-date-line" style="font-size:12px;margin-bottom:10px;">${dLine}</div><div class="clock-digits" style="font-size:clamp(52px,10vw,100px);">${main}</div></div>`; break;
            case 'TYPOGRAPHIC':
                html = `<div style="text-align:left;width:88%;"><div style="font-size:12px;letter-spacing:0.24em;color:var(--accent-primary);">${dName}</div><div class="clock-digits" style="font-size:clamp(60px,12vw,120px);line-height:0.92;margin:6px 0;">${hh}.${mm}</div><div class="clock-date-line" style="font-size:13px;">${mName} ${dNum}, ${yr} ${showSec ? '· ' + ss : ''}</div></div>`; break;
            case 'ANALOG_MINIMAL': {
                const sd = now.getSeconds() * 6, md = now.getMinutes() * 6 + now.getSeconds() * 0.1, hd = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;
                html = `<div class="glass-surface" style="width:230px;height:230px;border-radius:50%;position:relative;display:flex;align-items:center;justify-content:center;">
                    ${Array.from({ length: 12 }).map((_, i) => `<div style="position:absolute;inset:10px;transform:rotate(${i * 30}deg);"><div style="width:2px;height:8px;background:rgba(255,255,255,0.4);margin:0 auto;"></div></div>`).join('')}
                    <div style="position:absolute;width:4px;height:54px;background:#FFF;border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${hd}deg);"></div>
                    <div style="position:absolute;width:3px;height:78px;background:var(--accent-primary);border-radius:4px;transform-origin:bottom center;bottom:50%;transform:rotate(${md}deg);"></div>
                    ${showSec ? `<div style="position:absolute;width:1.5px;height:86px;background:#75E6F7;transform-origin:bottom center;bottom:50%;transform:rotate(${sd}deg);"></div>` : ''}
                    <div style="width:10px;height:10px;border-radius:50%;background:#FFF;z-index:5;"></div><div class="clock-date-line" style="position:absolute;bottom:38px;font-size:10px;">${dName.slice(0, 3)} ${dNum}</div></div>`; break;
            }
            case 'LIQUID_PILL':
                html = `<div class="glass-surface" style="border-radius:999px;padding:22px 46px;display:flex;align-items:center;gap:22px;"><div class="clock-digits" style="font-size:60px;">${main}</div><div style="border-left:1px solid rgba(255,255,255,0.2);padding-left:16px;"><div class="clock-date-line" style="font-size:12px;">${dName}</div><div style="font-size:12px;color:var(--color-secondary);margin-top:4px;">${mName} ${dNum}, ${yr}</div></div></div>`; break;
            case 'DUAL_INFO':
                html = `<div class="glass-surface" style="width:92%;padding:24px;display:grid;grid-template-columns:1.2fr 0.8fr;gap:18px;align-items:center;"><div><div class="clock-digits" style="font-size:62px;">${main}</div><div class="clock-date-line" style="font-size:11px;margin-top:8px;">${dLine}</div></div><div style="border-left:1px solid rgba(255,255,255,0.12);padding-left:16px;display:flex;flex-direction:column;gap:8px;font-size:12px;"><div><span style="color:var(--color-secondary);">MODE:</span> ${SB.State.clock.use24Hour ? '24H' : ampm}</div><div><span style="color:var(--color-secondary);">SCENE:</span> ${SB.escapeHtml(SB.State.scenes.activeSceneId)}</div><div><span style="color:var(--color-secondary);">AUDIO:</span> ${SB.Playback.isPlaying ? 'ACTIVE' : 'STANDBY'}</div></div></div>`; break;
            case 'NEON_RING':
                html = `<div style="width:235px;height:235px;border-radius:50%;border:3px solid var(--accent-primary);box-shadow:0 0 34px rgba(199,167,255,0.45),inset 0 0 24px rgba(199,167,255,0.25);display:flex;flex-direction:column;align-items:center;justify-content:center;"><div class="clock-digits" style="font-size:54px;">${main}</div><div class="clock-date-line" style="font-size:11px;margin-top:8px;">${mName.slice(0, 3)} ${dNum} · ${dName.slice(0, 3)}</div></div>`; break;
            case 'FUTURISTIC_BARS':
                html = `<div class="glass-surface" style="width:90%;padding:22px;display:flex;flex-direction:column;gap:12px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="clock-digits" style="font-size:48px;">${main}</span><span class="clock-date-line" style="font-size:11px;">${dLine}</span></div>
                    <div><div style="font-size:10px;color:var(--color-secondary);margin-bottom:4px;">HOURS (${hh})</div><div class="progress-rail"><div class="progress-fill" style="width:${(now.getHours() / 24 * 100).toFixed(0)}%;"></div></div></div>
                    <div><div style="font-size:10px;color:var(--color-secondary);margin-bottom:4px;">MINUTES (${mm})</div><div class="progress-rail"><div class="progress-fill" style="width:${(now.getMinutes() / 60 * 100).toFixed(0)}%;"></div></div></div></div>`; break;
            case 'SUBTLE_BEAM':
                html = `<div style="width:90%;text-align:center;padding:24px 0;"><div class="clock-digits" style="font-size:clamp(54px,11vw,108px);">${main}</div><div style="width:70%;height:2px;margin:14px auto;background:linear-gradient(90deg,transparent,var(--accent-primary),var(--accent-ice),transparent);box-shadow:0 0 18px var(--accent-primary);"></div><div class="clock-date-line" style="font-size:13px;">${dLine}</div></div>`; break;
            case 'CORNER_STYLE':
                html = `<div style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;"><div style="display:flex;justify-content:space-between;"><div class="clock-date-line" style="font-size:12px;">${dName}<br/><span style="color:var(--color-secondary);">${mName} ${dNum}, ${yr}</span></div><div style="font-size:11px;color:var(--accent-primary);border:1px solid rgba(199,167,255,0.4);padding:4px 12px;border-radius:999px;align-self:flex-start;">${SB.State.clock.use24Hour ? '24H' : ampm}</div></div><div style="align-self:flex-end;text-align:right;"><div class="clock-digits" style="font-size:clamp(58px,12vw,112px);">${main}</div></div></div>`; break;
        }
        stage.innerHTML = html;
    }

    // =========================================================================
    // 3. STOPWATCH DESIGN STUDIO (8 LAYOUTS + MONOTONIC ENGINE + HISTORY)
    // =========================================================================

    function getSwStatus() {
        if (window.AndroidBridge && window.AndroidBridge.getStopwatchStatusJson) {
            try { return JSON.parse(window.AndroidBridge.getStopwatchStatusJson()); } catch (e) {}
        }
        const el = localSw.running ? localSw.accMs + (performance.now() - localSw.baseNow) : localSw.accMs;
        return { running: localSw.running, elapsedMs: Math.floor(el), lastLapTotalMs: localSw.lastLapMs, laps: localSw.laps };
    }

    function sendSwAction(act) {
        SB.haptic('STRONG');
        if (window.AndroidBridge && window.AndroidBridge.stopwatchAction) {
            window.AndroidBridge.stopwatchAction(act);
        } else {
            const now = performance.now();
            if ((act === 'START' || act === 'RESUME') && !localSw.running) { localSw.baseNow = now; localSw.running = true; }
            else if (act === 'PAUSE' && localSw.running) { localSw.accMs += (now - localSw.baseNow); localSw.running = false; }
            else if (act === 'LAP') {
                const tot = Math.floor(localSw.running ? localSw.accMs + (now - localSw.baseNow) : localSw.accMs);
                localSw.laps.push({ index: localSw.laps.length + 1, lapMs: tot - localSw.lastLapMs, splitMs: tot });
                localSw.lastLapMs = tot;
            } else if (act === 'RESET') { localSw = { running: false, baseNow: 0, accMs: 0, lastLapMs: 0, laps: [] }; }
        }
        renderStopwatchStage(true);
    }

    function cycleStopwatchLayout(delta) {
        if (SB.State.navigation.layoutLocked) return;
        const len = SB.STOPWATCH_LAYOUTS.length;
        SB.State.stopwatch.layoutIndex = (SB.State.stopwatch.layoutIndex + delta + len) % len;
        SB.haptic(); updateTimeBadge(); renderStopwatchStage(true); SB.saveState();
    }

    function swCtrlsHTML(st) {
        const pAct = st.running ? 'PAUSE' : (st.elapsedMs > 0 ? 'RESUME' : 'START');
        const pLbl = st.running ? 'Pause' : (st.elapsedMs > 0 ? 'Resume' : 'Start');
        return `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px;">
            <button class="glass-pill-btn" data-sw="${pAct}" style="min-width:96px;font-weight:600;">${pLbl}</button>
            <button class="glass-pill-btn" data-sw="LAP" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.2);">Lap</button>
            <button class="glass-pill-btn" data-sw="RESET" style="background:rgba(255,157,145,0.16);border-color:rgba(255,157,145,0.4);">Reset</button>
            <button class="glass-pill-btn" data-sw="HISTORY" style="background:rgba(255,255,255,0.05);border-color:rgba(255,255,255,0.15);">History →</button></div>`;
    }

    function lapsHTML(laps) {
        if (!laps || !laps.length) return `<div style="font-size:12px;color:var(--color-secondary);text-align:center;">No laps recorded yet</div>`;
        let best = Infinity, slow = 0;
        laps.forEach(l => { if (l.lapMs < best) best = l.lapMs; if (l.lapMs > slow) slow = l.lapMs; });
        return `<div style="max-height:110px;overflow-y:auto;width:100%;">
            ${laps.slice().reverse().map(l => `<div style="display:flex;justify-content:space-between;padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;font-variant-numeric:tabular-nums;">
                <span>#${l.index} ${laps.length > 1 && l.lapMs === best ? '<span class="lap-badge-best">BEST</span>' : ''} ${laps.length > 1 && l.lapMs === slow ? '<span class="lap-badge-slow">SLOW</span>' : ''}</span>
                <span>+${SB.formatChronoMs(l.lapMs)}</span><span style="color:var(--color-secondary);">${SB.formatChronoMs(l.splitMs)}</span></div>`).join('')}</div>`;
    }

    function renderStopwatchStage(force = false) {
        const stage = document.getElementById('stopwatch-stage');
        if (!stage) return;
        const st = getSwStatus(), idx = SB.State.stopwatch.layoutIndex;
        const mainStr = SB.formatChronoMs(st.elapsedMs);
        const lapStr = SB.formatChronoMs(Math.max(0, st.elapsedMs - st.lastLapTotalMs));

        if (!force && lastSwLayout === idx && lastSwLaps === st.laps.length && lastSwRun === st.running) {
            const m = document.getElementById('sw-live-main'), s = document.getElementById('sw-live-sub');
            if (m) m.textContent = mainStr;
            if (s) s.textContent = 'Lap: ' + lapStr;
            return;
        }
        lastSwLayout = idx; lastSwLaps = st.laps.length; lastSwRun = st.running;
        const lid = (SB.STOPWATCH_LAYOUTS[idx] || SB.STOPWATCH_LAYOUTS[0]).id;
        let html = '';

        if (lid === 'ORBITAL_TIMER') {
            html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
                <div style="width:165px;height:165px;border-radius:50%;border:3px solid var(--accent-primary);box-shadow:0 0 24px rgba(199,167,255,0.28);display:flex;flex-direction:column;align-items:center;justify-content:center;">
                <div id="sw-live-main" class="clock-digits" style="font-size:28px;">${mainStr}</div><div id="sw-live-sub" style="font-size:10px;color:var(--color-secondary);margin-top:4px;">Lap: ${lapStr}</div></div>
                ${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        } else if (lid === 'DIGITAL_MONOLITH') {
            html = `<div style="width:100%;height:100%;background:#060609;border:1px solid #262630;border-radius:24px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;">
                <div id="sw-live-main" class="clock-digits" style="font-size:clamp(50px,10vw,92px);text-align:center;">${mainStr}</div><div id="sw-live-sub" style="text-align:center;font-size:12px;color:var(--color-secondary);">Lap: ${lapStr}</div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        } else if (lid === 'MECHANICAL_DECK') {
            html = `<div style="width:100%;height:100%;background:#101016;border:2px solid #343442;border-radius:20px;padding:18px;font-family:'JetBrains Mono',monospace;display:flex;flex-direction:column;justify-content:space-between;">
                <div style="display:flex;justify-content:space-between;font-size:11px;color:#E8D3A6;border-bottom:1px solid #2a2a36;padding-bottom:6px;"><span>MECH-CHRONO // MONOTONIC</span><span>LAPS: ${st.laps.length}</span></div>
                <div id="sw-live-main" style="font-size:50px;font-weight:700;text-align:center;color:#A8E6CF;">${mainStr}</div><div id="sw-live-sub" style="text-align:center;font-size:11px;color:var(--color-secondary);">Lap: ${lapStr}</div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        } else if (lid === 'LINEAR_TIMELINE') {
            html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;"><div><div id="sw-live-main" class="clock-digits" style="font-size:54px;">${mainStr}</div><div id="sw-live-sub" style="font-size:12px;color:var(--color-secondary);margin:6px 0 10px;">Lap: ${lapStr}</div><div class="progress-rail"><div class="progress-fill" style="width:${((st.elapsedMs % 60000) / 600).toFixed(1)}%;"></div></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        } else if (lid === 'SPLIT_PRECISION') {
            html = `<div class="glass-surface" style="width:100%;height:100%;padding:20px;display:flex;flex-direction:column;justify-content:space-between;"><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;"><div style="background:rgba(255,255,255,0.04);padding:14px;border-radius:16px;text-align:center;"><div style="font-size:10px;color:var(--color-secondary);">TOTAL</div><div id="sw-live-main" class="clock-digits" style="font-size:30px;margin-top:4px;">${mainStr}</div></div><div style="background:rgba(199,167,255,0.08);padding:14px;border-radius:16px;text-align:center;"><div style="font-size:10px;color:var(--accent-primary);">CURRENT LAP</div><div id="sw-live-sub" class="clock-digits" style="font-size:20px;margin-top:8px;">Lap: ${lapStr}</div></div></div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        } else {
            const extraStyle = lid === 'LIQUID_CHRONO' ? 'border-radius:38px 18px 38px 18px;' : (lid === 'ECLIPSE_CHRONO' ? 'background:radial-gradient(circle at 50% 35%,rgba(199,167,255,0.22),#040407 72%);' : '');
            html = `<div class="glass-surface" style="width:100%;height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;${extraStyle}">
                <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--accent-primary);"><span>${lid.replace('_', ' ')}</span><span id="sw-live-sub" style="color:var(--accent-ice);">Lap: ${lapStr}</span></div>
                <div id="sw-live-main" class="clock-digits" style="font-size:clamp(46px,9vw,84px);text-align:center;">${mainStr}</div>${lapsHTML(st.laps)}${swCtrlsHTML(st)}</div>`;
        }

        stage.innerHTML = html;
        stage.querySelectorAll('[data-sw]').forEach(b => b.addEventListener('click', () => {
            if (b.dataset.sw === 'HISTORY') switchNavigation('right', 3);
            else sendSwAction(b.dataset.sw);
        }));
    }

    function renderStopwatchHistory() {
        const box = document.getElementById('stopwatch-history-stage');
        let hist = [];
        if (window.AndroidBridge && window.AndroidBridge.getStopwatchHistoryJson) {
            try { hist = JSON.parse(window.AndroidBridge.getStopwatchHistoryJson()); } catch (e) {}
        }
        box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><h3 style="font-size:16px;">Saved Sessions (${hist.length})</h3><button class="glass-pill-btn" id="bk-sw">← Stopwatch</button></div>` +
            (!hist.length ? `<p style="font-size:13px;color:var(--color-secondary);">Sessions over 1s are saved to SQLite when you press Reset.</p>`
                : hist.map(h => `<div class="control-group"><div style="display:flex;justify-content:space-between;align-items:center;"><div><strong>${SB.formatChronoMs(h.totalMs)}</strong><div style="font-size:11px;color:var(--color-secondary);">${SB.escapeHtml(h.date)}</div></div><button class="icon-btn" data-dels="${h.id}">✕</button></div>
                    <div style="display:flex;gap:12px;font-size:11px;color:var(--accent-ice);margin-top:6px;"><span>Best: ${SB.formatChronoMs(h.bestLapMs)}</span><span>Avg: ${SB.formatChronoMs(h.avgLapMs)}</span><span>Laps: ${(h.laps || []).length}</span></div></div>`).join(''));
        document.getElementById('bk-sw').addEventListener('click', () => switchNavigation('right', 2));
        box.querySelectorAll('[data-dels]').forEach(b => b.addEventListener('click', () => {
            if (window.AndroidBridge && window.AndroidBridge.deleteStopwatchSession) window.AndroidBridge.deleteStopwatchSession(parseInt(b.dataset.dels, 10));
            renderStopwatchHistory();
        }));
    }

    // =========================================================================
    // 4. SMART NOTIFICATIONS & SCENES ENGINE
    // =========================================================================

    window.onNativeNotificationsUpdated = function (json) {
        try { ActiveNotifications = JSON.parse(json || '[]'); renderAmbientNotifications(); } catch (e) {}
    };

    function refreshNotifications() {
        if (window.AndroidBridge && window.AndroidBridge.getActiveNotificationsJson) {
            try { ActiveNotifications = JSON.parse(window.AndroidBridge.getActiveNotificationsJson() || '[]'); } catch (e) {}
        }
        renderAmbientNotifications();
    }

    function renderAmbientNotifications() {
        const bar = document.getElementById('ambient-notification-bar');
        if (!bar || !SB.State.notifications.enabled || !ActiveNotifications.length) { if (bar) bar.innerHTML = ''; return; }
        const mode = SB.State.notifications.privacyMode, top = ActiveNotifications[0];
        const text = mode === 'ICON_ONLY' ? `${ActiveNotifications.length} Alerts`
            : (mode === 'FULL' ? `${SB.escapeHtml(top.title)}: ${SB.escapeHtml(top.text)}` : `${SB.escapeHtml(top.appName)} · ${SB.escapeHtml(top.title)}`);
        bar.innerHTML = `<div class="notif-pill" id="n-pill"><span style="color:var(--accent-primary);">◉</span><span style="max-width:250px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${text}</span></div>`;
        document.getElementById('n-pill').addEventListener('click', () => SB.openSettings('notifications'));
    }

    function applyScene(id) {
        const sc = [...SB.BUILTIN_SCENES, ...SB.State.scenes.customScenes].find(x => x.id === id);
        if (!sc) return;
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
        SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); updateTimeBadge(); SB.saveState(); SB.haptic();
    }

    // =========================================================================
    // 5. UNIFIED 13-SECTION SETTINGS CENTRE
    // =========================================================================

    const SECTIONS = [
        { id: 'appearance', t: 'Appearance & Backgrounds' }, { id: 'music_studio', t: 'Music Layout Studio (16)' },
        { id: 'clock_studio', t: 'Clock Design Studio (12)' }, { id: 'sw_studio', t: 'Stopwatch Studio (8)' },
        { id: 'material', t: 'Material Studio (10)' }, { id: 'fonts', t: 'Font & Colour Studio (12)' },
        { id: 'navigation', t: 'Smart Edge Navigation' }, { id: 'scenes', t: 'Scenes Studio' },
        { id: 'notifications', t: 'Smart Notifications' }, { id: 'display', t: 'Display & Always-On' },
        { id: 'spotify', t: 'Spotify Connection' }, { id: 'performance', t: 'Performance & Battery' },
        { id: 'backup', t: 'Backup & Reset' }
    ];

    SB.openSettings = function (id = 'appearance') {
        activeSettingsId = id;
        document.getElementById('settings-centre-modal').classList.remove('hidden');
        renderSettingsUI();
    };

    function closeSettings() {
        document.getElementById('settings-centre-modal').classList.add('hidden');
        SB.saveState();
    }

    function swatchesHTML(key, cur) {
        return `<div class="color-swatch-row">${SB.COLOR_PRESETS.map(p => `<div class="color-dot ${cur.toUpperCase() === p.hex ? 'active' : ''}" data-ck="${key}" data-cv="${p.hex}" style="background:${p.hex};color:${p.hex};"></div>`).join('')}<input type="color" class="glass-input" style="width:34px;height:26px;padding:1px;" data-cp="${key}" value="${cur}" /></div>`;
    }

    function bindSwatches(el) {
        const set = (k, v) => { if (k === 'accentColor') SB.State.material.accentColor = v; else SB.State.fonts[k] = v; SB.applyVisualStyles(); SB.saveState(); };
        el.querySelectorAll('[data-ck]').forEach(d => d.addEventListener('click', () => { set(d.dataset.ck, d.dataset.cv); renderSettingsUI(); }));
        el.querySelectorAll('[data-cp]').forEach(i => i.addEventListener('input', () => set(i.dataset.cp, i.value)));
    }

    function renderSettingsUI() {
        const sb = document.getElementById('settings-sidebar');
        sb.innerHTML = SECTIONS.map(s => `<button class="s-nav-item ${s.id === activeSettingsId ? 'active' : ''}" data-sec="${s.id}">${s.t}</button>`).join('');
        sb.querySelectorAll('[data-sec]').forEach(b => b.addEventListener('click', () => { activeSettingsId = b.dataset.sec; SB.haptic(); renderSettingsUI(); }));
        document.getElementById('settings-section-title').textContent = (SECTIONS.find(x => x.id === activeSettingsId) || SECTIONS[0]).t;
        const body = document.getElementById('settings-section-body'), st = SB.State;

        if (activeSettingsId === 'appearance') {
            body.innerHTML = `<div class="studio-grid">${SB.BACKGROUND_STYLES.map(b => `<div class="studio-card ${st.music.backgroundStyle === b.id ? 'selected' : ''}" data-bg="${b.id}"><strong>${b.name}</strong></div>`).join('')}</div>
                <div class="control-group"><div class="control-row"><span>Time-Based Atmosphere</span><input type="checkbox" id="c-atmo" ${st.scenes.autoTimeAtmosphere ? 'checked' : ''}/></div>
                <div style="margin-top:10px;font-size:12px;color:var(--color-secondary);">Accent Colour</div>${swatchesHTML('accentColor', st.material.accentColor)}</div>`;
            body.querySelectorAll('[data-bg]').forEach(x => x.addEventListener('click', () => { st.music.backgroundStyle = x.dataset.bg; SB.saveState(); renderSettingsUI(); }));
            document.getElementById('c-atmo').addEventListener('change', e => { st.scenes.autoTimeAtmosphere = e.target.checked; SB.updateTimeAtmosphere(); SB.saveState(); });
            bindSwatches(body);
        } else if (activeSettingsId === 'music_studio') {
            body.innerHTML = `<div class="studio-grid">${SB.MUSIC_LAYOUTS.map((l, i) => `<div class="studio-card ${st.music.layoutIndex === i ? 'selected' : ''}" data-ml="${i}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin:3px 0;">${l.name}</div><small style="color:var(--color-secondary);">${l.desc}</small></div>`).join('')}</div>`;
            body.querySelectorAll('[data-ml]').forEach(x => x.addEventListener('click', () => { st.music.layoutIndex = parseInt(x.dataset.ml, 10); SB.renderMusicPlayer(); SB.saveState(); renderSettingsUI(); }));
        } else if (activeSettingsId === 'clock_studio') {
            body.innerHTML = `<div class="studio-grid">${SB.CLOCK_LAYOUTS.map((l, i) => `<div class="studio-card ${st.clock.layoutIndex === i ? 'selected' : ''}" data-cl="${i}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin-top:4px;">${l.name}</div></div>`).join('')}</div>
                <div class="control-group"><div class="control-row"><span>24-Hour Format</span><input type="checkbox" id="c-24" ${st.clock.use24Hour ? 'checked' : ''}/></div>
                <div class="control-row"><span>Show Seconds</span><input type="checkbox" id="c-sec" ${st.clock.showSeconds ? 'checked' : ''}/></div>
                <div class="control-row"><span>Date Format</span><select id="c-df" class="glass-select"><option value="FULL" ${st.clock.dateFormat === 'FULL' ? 'selected' : ''}>Full</option><option value="COMPACT" ${st.clock.dateFormat === 'COMPACT' ? 'selected' : ''}>Compact</option><option value="ISO" ${st.clock.dateFormat === 'ISO' ? 'selected' : ''}>ISO</option></select></div>
                <div class="control-row"><span>Weight</span><input type="range" id="c-wt" min="200" max="700" step="100" value="${st.clock.fontWeight}"/></div>
                <div class="control-row"><span>Opacity</span><input type="range" id="c-op" min="0.2" max="1" step="0.05" value="${st.clock.opacity}"/></div></div>`;
            body.querySelectorAll('[data-cl]').forEach(x => x.addEventListener('click', () => { st.clock.layoutIndex = parseInt(x.dataset.cl, 10); renderClockStage(); updateTimeBadge(); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('c-24').addEventListener('change', e => { st.clock.use24Hour = e.target.checked; renderClockStage(); SB.saveState(); });
            document.getElementById('c-sec').addEventListener('change', e => { st.clock.showSeconds = e.target.checked; renderClockStage(); SB.saveState(); });
            document.getElementById('c-df').addEventListener('change', e => { st.clock.dateFormat = e.target.value; renderClockStage(); SB.saveState(); });
            document.getElementById('c-wt').addEventListener('input', e => { st.clock.fontWeight = parseInt(e.target.value, 10); SB.applyVisualStyles(); });
            document.getElementById('c-op').addEventListener('input', e => { st.clock.opacity = parseFloat(e.target.value); SB.applyVisualStyles(); });
        } else if (activeSettingsId === 'sw_studio') {
            body.innerHTML = `<div class="studio-grid">${SB.STOPWATCH_LAYOUTS.map((l, i) => `<div class="studio-card ${st.stopwatch.layoutIndex === i ? 'selected' : ''}" data-swl="${i}"><small style="color:var(--accent-primary);">#${i + 1}</small><div style="font-weight:600;margin-top:4px;">${l.name}</div></div>`).join('')}</div>`;
            body.querySelectorAll('[data-swl]').forEach(x => x.addEventListener('click', () => { st.stopwatch.layoutIndex = parseInt(x.dataset.swl, 10); renderStopwatchStage(true); updateTimeBadge(); SB.saveState(); renderSettingsUI(); }));
        } else if (activeSettingsId === 'material') {
            body.innerHTML = `<div class="studio-grid">${SB.MATERIAL_STYLES.map(m => `<div class="studio-card ${st.material.styleId === m.id ? 'selected' : ''}" data-mt="${m.id}"><strong>${m.name}</strong><div style="font-size:11px;color:var(--color-secondary);">Blur ${m.blur}px</div></div>`).join('')}</div>
                <div class="control-group"><div class="control-row"><span>Opacity</span><input type="range" id="m-a" min="0.1" max="0.95" step="0.02" value="${st.material.alpha}"/></div>
                <div class="control-row"><span>Blur</span><input type="range" id="m-b" min="0" max="40" step="1" value="${st.material.blur}"/></div>
                <div class="control-row"><span>Border</span><input type="range" id="m-br" min="0.05" max="1" step="0.05" value="${st.material.borderAlpha}"/></div>
                <div class="control-row"><span>Reflections</span><input type="range" id="m-sp" min="0" max="1" step="0.05" value="${st.material.specular}"/></div></div>`;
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
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Gestures Enabled</span><input type="checkbox" id="n-g" ${n.gesturesEnabled ? 'checked' : ''}/></div>
                <div class="control-row"><span>Lock Layouts</span><input type="checkbox" id="n-l" ${n.layoutLocked ? 'checked' : ''}/></div>
                <div class="control-row"><span>Show Corner Indicators</span><input type="checkbox" id="n-i" ${n.showCornerIndicators ? 'checked' : ''}/></div>
                <div class="control-row"><span>Panel Width (${n.panelWidthPct}%)</span><input type="range" id="n-w" min="70" max="100" step="2" value="${n.panelWidthPct}"/></div>
                <div class="control-row"><span>Corner Sensitivity</span><select id="n-s" class="glass-select"><option value="LOW" ${n.cornerSensitivity === 'LOW' ? 'selected' : ''}>Low</option><option value="MEDIUM" ${n.cornerSensitivity === 'MEDIUM' ? 'selected' : ''}>Medium</option><option value="HIGH" ${n.cornerSensitivity === 'HIGH' ? 'selected' : ''}>High</option></select></div></div>`;
            document.getElementById('n-g').addEventListener('change', e => { n.gesturesEnabled = e.target.checked; SB.saveState(); });
            document.getElementById('n-l').addEventListener('change', e => { n.layoutLocked = e.target.checked; SB.saveState(); });
            document.getElementById('n-i').addEventListener('change', e => { n.showCornerIndicators = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('n-w').addEventListener('input', e => { n.panelWidthPct = parseInt(e.target.value, 10); SB.applyVisualStyles(); });
            document.getElementById('n-s').addEventListener('change', e => { n.cornerSensitivity = e.target.value; SB.applyVisualStyles(); SB.saveState(); });
        } else if (activeSettingsId === 'scenes') {
            body.innerHTML = `<div class="studio-grid">${SB.BUILTIN_SCENES.map(s => `<div class="studio-card ${st.scenes.activeSceneId === s.id ? 'selected' : ''}" data-sc="${s.id}"><strong>${s.name}</strong><div style="font-size:11px;color:var(--color-secondary);margin-top:4px;">${s.desc}</div></div>`).join('')}</div>
                <button class="glass-pill-btn" id="add-sc" style="margin-bottom:12px;">+ Save Current as Custom Scene</button>
                <div class="studio-grid">${st.scenes.customScenes.map(s => `<div class="studio-card ${st.scenes.activeSceneId === s.id ? 'selected' : ''}" data-sc="${s.id}"><div style="display:flex;justify-content:space-between;"><strong>${SB.escapeHtml(s.name)}</strong><button class="icon-btn" style="width:24px;height:24px;font-size:10px;" data-dsc="${s.id}">✕</button></div></div>`).join('')}</div>`;
            body.querySelectorAll('[data-sc]').forEach(x => x.addEventListener('click', () => { applyScene(x.dataset.sc); renderSettingsUI(); }));
            body.querySelectorAll('[data-dsc]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); st.scenes.customScenes = st.scenes.customScenes.filter(x => x.id !== b.dataset.dsc); SB.saveState(); renderSettingsUI(); }));
            document.getElementById('add-sc').addEventListener('click', () => { st.scenes.customScenes.push({ id: 'CUSTOM_' + Date.now(), name: 'Custom ' + (st.scenes.customScenes.length + 1), musicLayout: st.music.layoutIndex, clockLayout: st.clock.layoutIndex, swLayout: st.stopwatch.layoutIndex, materialId: st.material.styleId, bgStyle: st.music.backgroundStyle, accent: st.material.accentColor }); SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsId === 'notifications') {
            const ok = window.AndroidBridge && window.AndroidBridge.isNotificationAccessGranted && window.AndroidBridge.isNotificationAccessGranted();
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Notification Access</span><button class="glass-pill-btn" id="n-perm">${ok ? 'Granted ✓' : 'Grant Access'}</button></div>
                <div class="control-row"><span>Enabled</span><input type="checkbox" id="n-en" ${st.notifications.enabled ? 'checked' : ''}/></div>
                <div class="control-row"><span>Privacy Mode</span><select id="n-pr" class="glass-select"><option value="ICON_ONLY" ${st.notifications.privacyMode === 'ICON_ONLY' ? 'selected' : ''}>Icon Only</option><option value="TITLE_ONLY" ${st.notifications.privacyMode === 'TITLE_ONLY' ? 'selected' : ''}>Title Only</option><option value="FULL" ${st.notifications.privacyMode === 'FULL' ? 'selected' : ''}>Full Preview</option></select></div></div>`;
            document.getElementById('n-perm').addEventListener('click', () => window.AndroidBridge && window.AndroidBridge.openNotificationAccessSettings());
            document.getElementById('n-en').addEventListener('change', e => { st.notifications.enabled = e.target.checked; renderAmbientNotifications(); SB.saveState(); });
            document.getElementById('n-pr').addEventListener('change', e => { st.notifications.privacyMode = e.target.value; renderAmbientNotifications(); SB.saveState(); });
        } else if (activeSettingsId === 'display') {
            const d = st.display;
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Brightness</span><input type="range" id="d-br" min="-0.05" max="1" step="0.05" value="${d.brightness}"/></div>
                <div class="control-row"><span>Always-On Style Dim Mode</span><input type="checkbox" id="d-aod" ${d.aodMode ? 'checked' : ''}/></div>
                <div class="control-row"><span>Reduced Brightness</span><input type="checkbox" id="d-dim" ${d.reducedBrightness ? 'checked' : ''}/></div>
                <div class="control-row"><span>Orientation</span><select id="d-or" class="glass-select"><option value="AUTO" ${d.orientation === 'AUTO' ? 'selected' : ''}>Auto</option><option value="LANDSCAPE" ${d.orientation === 'LANDSCAPE' ? 'selected' : ''}>Landscape</option><option value="PORTRAIT" ${d.orientation === 'PORTRAIT' ? 'selected' : ''}>Portrait</option></select></div></div>`;
            document.getElementById('d-br').addEventListener('input', e => { d.brightness = parseFloat(e.target.value); SB.applyVisualStyles(); });
            document.getElementById('d-aod').addEventListener('change', e => { d.aodMode = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('d-dim').addEventListener('change', e => { d.reducedBrightness = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('d-or').addEventListener('change', e => { d.orientation = e.target.value; SB.applyVisualStyles(); SB.saveState(); });
        } else if (activeSettingsId === 'spotify') {
            body.innerHTML = `<div class="control-group"><p style="font-size:12px;color:var(--color-secondary);margin-bottom:10px;">Add Redirect URI <code>standby://spotify-callback</code> in your Spotify Developer Dashboard.</p>
                <div class="control-row"><span>Client ID</span><input id="sp-cid" class="glass-input" style="min-width:220px;" value="${SB.escapeHtml(st.spotify.clientId)}"/></div>
                <div style="display:flex;gap:10px;margin-top:12px;"><button class="glass-pill-btn" id="sp-go">Authorize Spotify</button><button class="glass-pill-btn" id="sp-out" style="background:rgba(255,157,145,0.16);border-color:#FF9D91;">Disconnect</button></div></div>`;
            document.getElementById('sp-go').addEventListener('click', () => { st.spotify.clientId = document.getElementById('sp-cid').value.trim(); SB.saveState(); SB.startSpotifyPKCE(); });
            document.getElementById('sp-out').addEventListener('click', () => { st.spotify.accessToken = ''; st.spotify.refreshToken = ''; SB.Playback.connected = false; SB.saveState(); renderSettingsUI(); });
        } else if (activeSettingsId === 'performance') {
            let batt = { percentage: 100, isCharging: false };
            if (window.AndroidBridge && window.AndroidBridge.getDeviceBatteryJson) { try { batt = JSON.parse(window.AndroidBridge.getDeviceBatteryJson()); } catch (e) {} }
            body.innerHTML = `<div class="control-group"><div class="control-row"><span>Battery</span><strong>${batt.percentage}% ${batt.isCharging ? '⚡' : ''}</strong></div>
                <div class="control-row"><span>Reduced Motion</span><input type="checkbox" id="p-rm" ${st.display.reducedMotion ? 'checked' : ''}/></div>
                <div class="control-row"><span>Performance Mode</span><input type="checkbox" id="p-pm" ${st.display.performanceMode ? 'checked' : ''}/></div></div>`;
            document.getElementById('p-rm').addEventListener('change', e => { st.display.reducedMotion = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
            document.getElementById('p-pm').addEventListener('change', e => { st.display.performanceMode = e.target.checked; SB.applyVisualStyles(); SB.saveState(); });
        } else if (activeSettingsId === 'backup') {
            body.innerHTML = `<div class="control-group"><textarea id="bk-txt" class="glass-input" style="width:100%;height:120px;font-family:monospace;font-size:11px;">${SB.escapeHtml(JSON.stringify(st, null, 2))}</textarea>
                <div style="display:flex;gap:10px;margin-top:12px;"><button class="glass-pill-btn" id="bk-rst">Restore JSON</button><button class="glass-pill-btn" id="bk-fac" style="background:rgba(255,157,145,0.2);border-color:#FF9D91;">Reset Appearance</button></div></div>`;
            document.getElementById('bk-rst').addEventListener('click', () => { try { SB.State = SB.deepMerge(JSON.parse(JSON.stringify(SB.DEFAULT_STATE)), JSON.parse(document.getElementById('bk-txt').value)); SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); } catch (e) {} });
            document.getElementById('bk-fac').addEventListener('click', () => { const sp = SB.State.spotify; SB.State = JSON.parse(JSON.stringify(SB.DEFAULT_STATE)); SB.State.spotify = sp; SB.applyVisualStyles(); SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); SB.saveState(); renderSettingsUI(); });
        }
    }

    // =========================================================================
    // 6. LIFECYCLE HOOKS & BOOTLOADER
    // =========================================================================

    window.handleNativeBackPress = function () {
        if (!document.getElementById('settings-centre-modal').classList.contains('hidden')) { closeSettings(); return true; }
        if (!document.getElementById('track-detail-modal').classList.contains('hidden')) { document.getElementById('track-detail-modal').classList.add('hidden'); return true; }
        if (isOverviewOpen) { closeGlobalOverview(); return true; }
        return false;
    };

    window.onNativeResume = function () { refreshNotifications(); renderStopwatchStage(true); SB.pollSpotify(); };

    document.addEventListener('DOMContentLoaded', () => {
        SB.loadState(); SB.applyVisualStyles(); SB.updateTimeAtmosphere(); SB.initBrowserTabs(); setupNavigation();
        switchNavigation(SB.State.navigation.activePanel, SB.State.navigation.activePanel === 'left' ? SB.State.navigation.leftSlide : SB.State.navigation.rightSlide);
        SB.renderMusicPlayer(); renderClockStage(); renderStopwatchStage(true); refreshNotifications(); SB.renderAtmosphereLoop();

        setInterval(() => {
            renderClockStage();
            if (SB.Playback.isPlaying && SB.Playback.progressMs < SB.Playback.durationMs) { SB.Playback.progressMs += 1000; SB.updateLiveProgressDOM(); }
        }, 1000);
        setInterval(() => { if (getSwStatus().running) renderStopwatchStage(false); }, 50);
        setInterval(SB.pollSpotify, 3000);
        setInterval(SB.updateTimeAtmosphere, 60000);

        setTimeout(() => {
            const sp = document.getElementById('boot-splash');
            if (sp) { sp.style.opacity = '0'; setTimeout(() => sp.remove(), 650); }
        }, 900);
    });
})(window.StandBy);
