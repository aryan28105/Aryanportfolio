/* SOUND DESIGN: Web Audio synthesized cues. Muted until the visitor opts in. Change cue parameters or master gain carefully. */
// Original synthesized sound effects. Web Audio starts only on explicit opt-in.
(() => {
    const toggle = document.getElementById('sound-toggle');
    const Audio = window.AudioContext || window.webkitAudioContext;
    let ctx = null, master = null, noise = null, enabled = false, pending = false, lastChapter = -Infinity, lastProject = -Infinity;
    const voices = new Set();
    const label = () => { toggle.setAttribute('aria-pressed', String(enabled)); toggle.setAttribute('aria-label', enabled ? 'Mute cinematic sound' : 'Enable cinematic sound'); toggle.title = enabled ? 'Sound on — mute' : 'Sound off — enable cinematic sound'; };
    function init() { ctx = new Audio(); master = ctx.createGain(); master.gain.value = 0; const limiter = ctx.createDynamicsCompressor(); limiter.threshold.value = -20; limiter.knee.value = 12; limiter.ratio.value = 5; master.connect(limiter); limiter.connect(ctx.destination); noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 1.4), ctx.sampleRate); const a = noise.getChannelData(0); let smooth = 0; for (let i = 0; i < a.length; i++) {
        smooth = .18 * (Math.random() * 2 - 1) + .82 * smooth;
        a[i] = smooth;
    } }
    function register(source) { voices.add(source); source.onended = () => { voices.delete(source); try {
        source.disconnect();
    }
    catch (e) { } }; }
    function tone(t, d, f, to, level, type = 'sine', attack = .008) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(level, t + Math.min(attack, d * .4)); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(master); register(o); o.start(t); o.stop(t + d + .01); o.addEventListener('ended', () => g.disconnect(), { once: true }); }
    function air(t, d, from, to, level, attack = .035, q = .8) { const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noise; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(level, t + Math.min(attack, d * .6)); g.gain.exponentialRampToValueAtTime(.0001, t + d); n.connect(f); f.connect(g); g.connect(master); register(n); n.start(t); n.stop(t + d); n.addEventListener('ended', () => { f.disconnect(); g.disconnect(); }, { once: true }); }
    function cue(name, d = .34) {
        if (!enabled || !ctx || ctx.state !== 'running' || document.hidden)
            return;
        const t = ctx.currentTime + .008;
        switch (name) {
            case 'signature':
                tone(t, 1.1, 115, 46, .25, 'sine', .14);
                air(t, .85, 400, 2800, .12, .28);
                tone(t + .34, .67, 920, 520, .045, 'sine', .045);
                break;
            case 'shutterClose':
                air(t, d, 2300, 380, .32, d * .55, 1.1);
                tone(t + d * .75, .10, 145, 65, .20);
                air(t + d * .78, .055, 3200, 1100, .24, .004);
                break;
            case 'shutterOpen':
                air(t, d, 450, 2600, .22, .035, 1);
                air(t + .025, .055, 2700, 1300, .18, .004);
                break;
            case 'project':
                air(t, .22, 1400, 540, .18, .025);
                tone(t + .045, .11, 330, 220, .08);
                break;
            case 'chapter':
                air(t, .19, 950, 400, .11, .03);
                tone(t, .12, 180, 105, .11);
                break;
            case 'cut':
                air(t, .07, 2200, 800, .18, .004);
                tone(t, .075, 280, 160, .055);
                break;
        }
    }
    function silence() { if (!ctx)
        return; master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(0, ctx.currentTime); for (const source of voices) {
        try {
            source.stop();
        }
        catch (e) { }
    } voices.clear(); }
    if (!Audio) {
        toggle.disabled = true;
        toggle.title = 'Cinematic sound is not supported in this browser';
        return;
    }
    toggle.addEventListener('click', async () => { if (pending)
        return; if (enabled) {
        enabled = false;
        silence();
        label();
        return;
    } pending = true; try {
        if (!ctx)
            init();
        await ctx.resume();
        if (ctx.state !== 'running')
            throw Error('Audio unavailable');
        enabled = true;
        master.gain.setValueAtTime(.24, ctx.currentTime);
        label();
        cue('signature');
    }
    catch (e) {
        enabled = false;
        silence();
        label();
        toggle.title = 'Sound could not start — tap to retry';
    }
    finally {
        pending = false;
    } });
    window.cinemaSound = { cue };
    window.addEventListener('projectchange', () => { const now = performance.now(); if (now - lastProject > 130) {
        lastProject = now;
        cue('project');
    } });
    window.addEventListener('chapterchange', () => { const now = performance.now(); if (!document.querySelector('#modal').open && now - lastChapter > 650) {
        lastChapter = now;
        cue('chapter');
    } });
    document.addEventListener('click', e => { if (e.target.closest('.process-tabs button,.tool-tabs button,#nav-menu-toggle,#director'))
        cue('cut'); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) {
        silence();
    }
    else if (enabled && ctx) {
        master.gain.setValueAtTime(.24, ctx.currentTime);
    } });
})();
