/* CAMERA-FOCUS CURSOR: desktop-only pointer tracking; native cursor for forms and media. Do not remove the accessibility checks. */
(() => {
    const cursor = document.getElementById('camera-focus-cursor'), body = document.body;
    const eligible = matchMedia('(min-width:901px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    const nativeSelector = 'input,textarea,select,option,label[for], [contenteditable]:not([contenteditable="false"]),video,audio,iframe,dialog,#brand-intro,#iris-shutter,[disabled],[aria-disabled="true"],.editor-note';
    const videoSelector = '#showreel,#screen-display,[data-video-preview]';
    const interactive = 'a[href],button,[role="button"],summary,[role="tab"]';
    let x = 0, y = 0, mouseSeen = false, pressed = false;
    function hide() { if (body.classList.contains('camera-cursor-active'))
        body.classList.remove('camera-cursor-active'); cursor.classList.remove('is-pressed'); }
    function update() {
        if (!mouseSeen || !eligible.matches || body.classList.contains('motion-off') || document.hidden || document.querySelector('dialog[open],#brand-intro.is-playing,#iris-shutter:not([hidden])')) {
            hide();
            return;
        }
        const target = document.elementFromPoint(x, y);
        if (!target || target.closest(nativeSelector)) {
            hide();
            return;
        }
        cursor.style.setProperty('--cursor-x', x + 'px');
        cursor.style.setProperty('--cursor-y', y + 'px');
        const mode = target.closest(videoSelector) ? 'play' : target.closest(interactive) ? 'lock' : 'idle';
        if (cursor.dataset.mode !== mode)
            cursor.dataset.mode = mode;
        cursor.classList.toggle('is-pressed', pressed);
        if (!body.classList.contains('camera-cursor-active'))
            body.classList.add('camera-cursor-active');
    }
    function leave() { mouseSeen = false; pressed = false; hide(); }
    window.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') {
        leave();
        return;
    } mouseSeen = true; x = e.clientX; y = e.clientY; update(); }, { passive: true });
    window.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') {
        pressed = true;
        update();
    }
    else
        leave(); }, { passive: true });
    window.addEventListener('pointerup', () => { pressed = false; update(); }, { passive: true });
    window.addEventListener('pointercancel', leave, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave, { passive: true });
    window.addEventListener('blur', leave);
    document.addEventListener('visibilitychange', leave);
    document.addEventListener('keydown', e => { if (e.key === 'Tab' || e.key === 'Escape')
        leave(); });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    eligible.addEventListener('change', () => { if (!eligible.matches)
        leave();
    else
        update(); });
    // Motion toggle and top-layer dialogs must always restore a native cursor.
    const observer = new MutationObserver(update);
    observer.observe(body, { attributes: true, attributeFilter: ['class'], childList: true });
    const modal = document.getElementById('modal');
    if (modal)
        observer.observe(modal, { attributes: true, attributeFilter: ['open'], childList: true });
    // Shutter is created dynamically and toggles its hidden attribute.
    const iris = document.getElementById('iris-shutter');
    if (iris)
        observer.observe(iris, { attributes: true, attributeFilter: ['hidden'] });
})();
