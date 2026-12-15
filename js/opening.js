/* CINEMATIC OPENING: controls the intro duration, replay and session storage. Mobile/reduced-motion bypass is intentional. */
(() => { const original = document.getElementById('brand-intro'), template = original.cloneNode(true); original.remove(); let active = null; const canPlay = () => matchMedia('(min-width:901px) and (prefers-reduced-motion:no-preference)').matches && !document.body.classList.contains('motion-off'); function playOpening() { if (!canPlay() || active)
    return; const intro = template.cloneNode(true); active = intro; document.body.append(intro); intro.classList.add('is-playing'); window.cinemaSound?.cue('signature'); let timer; function finish() { clearTimeout(timer); intro.remove(); active = null; window.removeEventListener('keydown', finish); window.removeEventListener('pointerdown', finish); } intro.addEventListener('animationend', e => { if (e.target === intro)
    finish(); }); window.addEventListener('keydown', finish); window.addEventListener('pointerdown', finish); timer = setTimeout(finish, 2300); } let seen = false; try {
    seen = sessionStorage.getItem('as-brand-v10') === '1';
    sessionStorage.setItem('as-brand-v10', '1');
}
catch (e) { } if (!seen && !location.hash)
    playOpening(); document.getElementById('replay-opening').addEventListener('click', () => { if (canPlay())
    playOpening();
else
    window.cinemaSound?.cue('signature'); }); })();
