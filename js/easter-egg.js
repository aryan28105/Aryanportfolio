/* SECRET DIRECTOR'S CUT: AS keyboard trigger and triple-tap on the closing logo. Edit the three commentary strings below; keep the secret shortcut out of public instructions. */
(() => {
    const dialog = document.getElementById('secret-cut'), mark = document.getElementById('secret-mark'), frame = dialog.querySelector('.sc-frame'), tabs = [...dialog.querySelectorAll('.sc-tab')], copy = document.getElementById('secret-commentary');
    let lastA = 0, tapCount = 0, lastTap = 0, previous = null;
    // EDIT HERE: your three secret editing-philosophy notes.
    const commentary = ['A cut changes the pace of a story. Sometimes holding a frame for one more beat can say more than another transition.', 'Colour, sound and movement work together to guide how a story feels. The effect should serve the emotion, not compete with it.', 'Not every moment needs an effect. Removing the unnecessary gives the important frames more space to breathe.'];
    const blocked = () => document.querySelector('dialog[open],#brand-intro.is-playing,#iris-shutter:not([hidden])');
    function select(i) { tabs.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); copy.textContent = commentary[i]; }
    function reveal() { if (blocked())
        return; lastA = 0; tapCount = 0; previous = document.activeElement; const tour = document.getElementById('director'); if (tour?.getAttribute('aria-pressed') === 'true')
        tour.click(); select(0); dialog.showModal(); document.getElementById('camera-focus-cursor')?.classList.remove('visible'); window.cinemaSound?.cue('signature'); }
    function close() { if (dialog.open)
        dialog.close(); }
    mark.addEventListener('click', () => { const now = performance.now(); tapCount = now - lastTap < 850 ? tapCount + 1 : 1; lastTap = now; if (tapCount >= 3)
        reveal(); });
    document.addEventListener('keydown', e => { if (e.defaultPrevented || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.isComposing || blocked() || e.target.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]')) {
        lastA = 0;
        return;
    } const key = e.key.toLowerCase(), now = performance.now(); if (key === 's' && lastA && now - lastA < 1500) {
        reveal();
        return;
    } lastA = key === 'a' ? now : 0; });
    tabs.forEach((b, i) => b.addEventListener('click', () => { select(i); window.cinemaSound?.cue('cut'); }));
    dialog.querySelector('.sc-close').addEventListener('click', close);
    dialog.querySelector('.sc-back').addEventListener('click', close);
    dialog.addEventListener('click', e => { if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
            close();
    } });
    dialog.addEventListener('close', () => { if (previous?.isConnected && previous !== document.body)
        previous.focus({ preventScroll: true }); previous = null; });
})();
