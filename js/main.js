/* CORE WEBSITE LOGIC: project gallery, video player, lens shutter, contact form, 3D renderer, timeline and navigation. Most personal edits belong in config.js. */
// DOM helpers: select elements and create safe text nodes.
const $ = s => document.querySelector(s);
const make = (tag, cls, txt) => { const n = document.createElement(tag); if (cls)
    n.className = cls; if (txt !== undefined)
    n.textContent = txt; return n; };
let filter = 'All work', objectURL = null;
// Current project index and gallery elements.
let shot = 0;
const screen = $('#screening'), display = $('#screen-display'), strip = $('#screen-strip');
const total = portfolio.projects.length;
// Abstract placeholder artwork and lighting for each project. Real thumbnails come from config.js.
const studies = [
    { glow: '#482b25', subtitle: 'RHYTHM / ENERGY', shape: `<g transform="translate(425 130) rotate(-18)"><g fill="none" stroke="currentColor">${Array.from({ length: 12 }, (_, i) => `<rect x="${-108 + i * 8}" y="${-100 + i * 8}" width="${216 - i * 16}" height="${200 - i * 16}" rx="${4 + i * 2}" opacity="${.12 + i * .04}" stroke-width="2" transform="rotate(${i * 6})"/>`).join('')}</g><circle r="58" fill="url(#orb)"/><path d="M-118 0H118M0-118V118" stroke="currentColor" opacity=".45" stroke-dasharray="2 7"/></g>` },
    { glow: '#263b61', subtitle: 'CLARITY / TECHNOLOGY', shape: `<g transform="translate(420 135) rotate(-16)">${Array.from({ length: 9 }, (_, i) => `<rect x="${-104 + i * 17}" y="${-96 + i * 11}" width="${175 - i * 5}" height="${175 - i * 5}" rx="18" fill="url(#orb)" fill-opacity=".10" stroke="currentColor" stroke-opacity="${.18 + i * .065}" stroke-width="1.5"/>`).join('')}<circle r="38" fill="url(#orb)"/><path d="M-110 0H120M0-110V110" stroke="currentColor" opacity=".5" stroke-dasharray="1 6"/></g>` },
    { glow: '#493a1c', subtitle: 'FORM / BRAND', shape: `<g transform="translate(424 130) rotate(-25)">${Array.from({ length: 10 }, (_, i) => `<ellipse rx="${112 - i * 8}" ry="${47 - i * 2}" transform="rotate(${i * 18})" fill="none" stroke="currentColor" stroke-opacity="${.12 + i * .07}" stroke-width="1.5"/>`).join('')}<circle r="40" fill="url(#orb)"/><ellipse rx="125" ry="71" stroke="currentColor" fill="none" opacity=".6" stroke-dasharray="2 10"/></g>` },
    { glow: '#20433e', subtitle: 'PACE / INNOVATION', shape: `<g transform="translate(425 125) rotate(-18)">${Array.from({ length: 13 }, (_, i) => `<path d="M-116 ${-90 + i * 15} Q-30 ${-145 + i * 18} 20 ${-70 + i * 14} T115 ${-90 + i * 15}" fill="none" stroke="currentColor" stroke-width="${i % 4 === 0 ? 2.5 : 1}" opacity="${.18 + i * .05}"/>`).join('')}<circle r="55" fill="url(#orb)" opacity=".7"/></g>` },
    { glow: '#432743', subtitle: 'STORY / MOMENTUM', shape: `<g transform="translate(425 130)">${Array.from({ length: 16 }, (_, i) => `<ellipse cx="0" cy="-42" rx="29" ry="87" transform="rotate(${i * 22.5})" stroke="currentColor" fill="none" stroke-width="1.4" opacity="${.22 + i * .025}"/>`).join('')}<circle r="39" fill="url(#orb)"/></g>` }
];
// Render the geometric fallback artwork and update the project lighting.
function renderStudy(p, index) { const art = $('#screen-art'), s = studies[index % studies.length]; art.innerHTML = `<svg class="poster-svg" viewBox="0 0 570 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="color:${p.color}"><defs><radialGradient id="orb" cx="25%" cy="20%"><stop stop-color="${p.color}" stop-opacity=".9"/><stop offset=".40" stop-color="${p.color}" stop-opacity=".28"/><stop offset="1" stop-color="#08090f" stop-opacity=".72"/></radialGradient><pattern id="poster-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="currentColor" stroke-opacity=".08" fill="none"/></pattern></defs><rect width="570" height="260" fill="url(#poster-grid)"/><circle cx="425" cy="130" r="120" fill="none" stroke="currentColor" stroke-opacity=".12"/><circle cx="425" cy="130" r="104" fill="none" stroke="currentColor" stroke-opacity=".1" stroke-dasharray="2 8"/>${s.shape}<path d="M310 25h18m-9-9v18M530 235h18m-9-9v18" stroke="currentColor" opacity=".45"/></svg>`; art.append(make('span', 'poster-title', p.art), make('span', 'poster-kicker', s.subtitle)); $('#work').style.setProperty('--shot', p.color); $('#stage').style.setProperty('--project-glow', s.glow); window.dispatchEvent(new Event('projectchange')); }
// Update the active project title, description, thumbnail and counter.
function setShot(index, animate = true) { shot = (index + total) % total; const p = portfolio.projects[shot]; screen.style.setProperty('--shot', p.color); display.style.background = p.background; renderStudy(p, shot); $('#screen-name').textContent = p.title; $('#screen-category').textContent = p.category; $('#screen-description').textContent = p.description; $('#screen-counter').textContent = String(shot + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0'); $('#screen-overlay').textContent = p.thumbnail ? 'PROJECT FRAME' : 'ARTWORK STUDY / ' + String(shot + 1).padStart(2, '0'); display.setAttribute('aria-label', 'Open ' + p.title + ' preview'); const img = $('#screen-image'); img.hidden = true; img.removeAttribute('src'); if (p.thumbnail) {
    img.onload = () => { if (portfolio.projects[shot] === p)
        img.hidden = false; };
    img.onerror = () => { img.hidden = true; };
    img.src = p.thumbnail;
} for (const [i, b] of [...strip.children].entries())
    b.setAttribute('aria-current', String(i === shot)); if (animate) {
    display.classList.remove('flash');
    void display.offsetWidth;
    display.classList.add('flash');
} }
// Build the project selector and wire arrows, swipe, keyboard and hover interactions.
for (const [i, p] of portfolio.projects.entries()) {
    const btn = make('button', 'screen-thumb');
    btn.type = 'button';
    btn.style.background = p.background;
    btn.setAttribute('aria-label', 'Select ' + p.title);
    btn.append(make('span', '', String(i + 1).padStart(2, '0')), make('span', '', p.title));
    btn.onclick = () => setShot(i);
    strip.append(btn);
}
$('#screen-prev').onclick = () => setShot(shot - 1);
$('#screen-next').onclick = () => setShot(shot + 1);
let swipeStart = null, swiped = false;
display.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') {
    swipeStart = [e.clientX, e.clientY];
    swiped = false;
} });
display.addEventListener('pointerup', e => { if (swipeStart) {
    const dx = e.clientX - swipeStart[0], dy = e.clientY - swipeStart[1];
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        setShot(shot + (dx < 0 ? 1 : -1));
        swiped = true;
    }
    swipeStart = null;
} });
display.addEventListener('pointercancel', () => { swipeStart = null; });
display.onclick = () => { if (swiped) {
    swiped = false;
    return;
} openProject(portfolio.projects[shot]); };
screen.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    setShot(shot + (e.key === 'ArrowRight' ? 1 : -1));
} });
display.addEventListener('pointermove', e => { if (document.body.classList.contains('motion-off') || e.pointerType === 'touch')
    return; const r = display.getBoundingClientRect(); display.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 7 + 'deg'); display.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 7) + 'deg'); });
display.addEventListener('pointerleave', () => { display.style.setProperty('--rx', '0deg'); display.style.setProperty('--ry', '0deg'); });
setShot(0, false);
// Video preview dialog: clear previous media and release temporary local file URLs.
const modal = $('#modal');
function clearMedia() { $('.drive-help')?.remove(); const old = $('#media').querySelector('video'); if (old)
    old.pause(); $('#media').replaceChildren(); if (objectURL) {
    URL.revokeObjectURL(objectURL);
    objectURL = null;
} }
// Direct MP4 or local video player.
function addVideo(src) { const v = make('video'); v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.src = src; v.addEventListener('error', () => { const err = make('p', 'small-note', 'Video could not be loaded. Check the file path or URL.'); if (!v.nextSibling)
    v.after(err); }); $('#media').replaceChildren(v); }
// Normalize Google Drive share links into an embeddable preview. Preserve resource keys when provided.
function drivePreview(src) {
    try {
        const u = new URL(src.trim());
        if (u.protocol !== 'https:' || u.hostname !== 'drive.google.com')
            return null;
        const match = u.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]+)(?:\/|$)/);
        const id = match ? match[1] : u.pathname === '/open' || u.pathname === '/uc' ? u.searchParams.get('id') : null;
        if (!id || !/^[A-Za-z0-9_-]+$/.test(id))
            return null;
        const preview = new URL('https://drive.google.com/file/d/' + id + '/preview');
        const view = new URL('https://drive.google.com/file/d/' + id + '/view');
        if (u.searchParams.has('resourcekey')) {
            preview.searchParams.set('resourcekey', u.searchParams.get('resourcekey'));
            view.searchParams.set('resourcekey', u.searchParams.get('resourcekey'));
        }
        return { preview: preview.href, view: view.href };
    }
    catch {
        return null;
    }
}
// Google Drive iframe and fallback link if the preview cannot be played.
function addDriveVideo(drive, title) {
    const frame = make('iframe');
    frame.src = drive.preview;
    frame.title = title + ' — Google Drive video preview';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    $('#media').append(frame);
    const note = make('p', 'drive-help small-note', 'If the preview is unavailable, ');
    const link = make('a', '', 'open in Google Drive ↗');
    link.href = drive.view;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    note.append(link, document.createTextNode('. The owner must allow viewer access.'));
    $('#media').after(note);
}
// Choose Drive, YouTube, MP4 or a local preview placeholder from the configured video URL.
function showProject(p) { clearMedia(); $('#modal-title').textContent = p.title; $('#modal-category').textContent = p.category; $('#modal-description').textContent = p.description; if (p.video) {
    const drive = drivePreview(p.video);
    if (drive) {
        addDriveVideo(drive, p.title);
    }
    else if (/^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com)\/embed\/[\w-]+(?:[?].*)?$/.test(p.video)) {
        const frame = make('iframe');
        frame.src = p.video;
        frame.title = p.title;
        frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen = true;
        $('#media').append(frame);
    }
    else
        addVideo(p.video);
}
else {
    const empty = make('div', 'empty');
    const inner = make('div');
    inner.append(make('div', '', 'Video not added yet.'));
    const label = make('label', 'local-preview', 'Preview a video from your device');
    const input = make('input');
    input.type = 'file';
    input.accept = 'video/*';
    input.hidden = true;
    input.onchange = () => { const file = input.files[0]; if (file) {
        objectURL = URL.createObjectURL(file);
        addVideo(objectURL);
    } };
    label.append(input);
    label.tabIndex = 0;
    label.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        input.click();
    } });
    inner.append(label, make('p', 'small-note', 'Local preview only; it does not upload or save your file.'));
    empty.append(inner);
    $('#media').append(empty);
} modal.showModal(); }
// A full-screen iris: eight brushed-metal blades close, switch the scene, then reopen.
const iris = document.createElement('div');
iris.id = 'iris-shutter';
iris.hidden = true;
iris.setAttribute('aria-hidden', 'true');
iris.innerHTML = `<svg viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="iris-steel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#2f2a26"/><stop offset=".28" stop-color="#181614"/><stop offset=".6" stop-color="#39312a"/><stop offset="1" stop-color="#100e0d"/></linearGradient><radialGradient id="iris-light"><stop stop-color="#f6bc65" stop-opacity=".19"/><stop offset=".45" stop-color="#b58349" stop-opacity=".06"/><stop offset="1" stop-color="#050403" stop-opacity=".75"/></radialGradient><mask id="iris-mask" maskUnits="userSpaceOnUse" x="-310" y="-310" width="620" height="620"><rect x="-310" y="-310" width="620" height="620" fill="white"/><polygon id="iris-hole" fill="black"/></mask></defs><g mask="url(#iris-mask)"><rect x="-310" y="-310" width="620" height="620" fill="#141210"/><g id="iris-blades"></g><rect x="-310" y="-310" width="620" height="620" fill="url(#iris-light)"/><circle r="88" stroke="#c39352" stroke-opacity=".17" stroke-width=".25" fill="none"/><circle r="93" stroke="#b68c55" stroke-opacity=".12" stroke-width=".4" fill="none"/></g><polygon id="iris-edge" stroke="#eab96e" stroke-opacity=".8" stroke-width=".6" fill="none" stroke-linejoin="round"/></svg><div class="iris-mark"><span></span>THE FINAL CUT</div>`;
document.body.append(iris);
const ns = 'http://www.w3.org/2000/svg', blades = [], hole = iris.querySelector('#iris-hole'), edge = iris.querySelector('#iris-edge'), mark = iris.querySelector('.iris-mark');
for (let i = 0; i < 8; i++) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('fill', 'url(#iris-steel)');
    p.setAttribute('stroke', '#ad8758');
    p.setAttribute('stroke-opacity', '.32');
    p.setAttribute('stroke-width', '.42');
    iris.querySelector('#iris-blades').append(p);
    blades.push(p);
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let irisBusy = false;
// Draw the eight aperture blades; amount 0 is closed and 1 is open.
function drawIris(amount) { const r = 155 * amount, twist = (1 - amount) * .9, point = (rad, a) => [rad * Math.cos(a), rad * Math.sin(a)].map(n => n.toFixed(2)).join(','); const v = Array.from({ length: 8 }, (_, i) => point(r, i * Math.PI / 4 + twist)); hole.setAttribute('points', v.join(' ')); edge.setAttribute('points', v.join(' ')); edge.setAttribute('opacity', r < .3 ? 0 : 1); for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + twist, b = (i + 1) * Math.PI / 4 + twist;
    blades[i].setAttribute('d', `M ${v[i]} L ${point(310, a - .62)} L ${point(310, b - .62)} L ${v[(i + 1) % 8]} Z`);
} mark.style.opacity = String(Math.max(0, 1 - amount * 11)); }
function animateIris(from, to, duration) { return new Promise(resolve => { let start; function tick(t) { if (start === undefined)
    start = t; const x = Math.min(1, (t - start) / duration), ease = x * x * (3 - 2 * x); drawIris(from + (to - from) * ease); if (x < 1 && !reduce.matches && !document.body.classList.contains('motion-off'))
    requestAnimationFrame(tick);
else {
    drawIris(to);
    resolve();
} } requestAnimationFrame(tick); }); }
// Transition timing in milliseconds; mobile is faster. Keep the reduced-motion bypass.
async function shutterSwap(action) { if (irisBusy)
    return; if (reduce.matches || document.body.classList.contains('motion-off')) {
    window.cinemaSound?.cue('cut');
    action();
    return;
} irisBusy = true; const mobile = innerWidth <= 900; try {
    (modal.open ? modal : document.body).append(iris);
    drawIris(1);
    iris.hidden = false;
    window.cinemaSound?.cue('shutterClose', mobile ? .2 : .34);
    await animateIris(1, 0, mobile ? 200 : 340);
    action();
    (modal.open ? modal : document.body).append(iris);
    drawIris(0);
    await new Promise(r => setTimeout(r, mobile ? 35 : 85));
    window.cinemaSound?.cue('shutterOpen', mobile ? .24 : .39);
    await animateIris(0, 1, mobile ? 240 : 390);
}
finally {
    iris.hidden = true;
    document.body.append(iris);
    irisBusy = false;
} }
function openProject(p) { if (!modal.open)
    shutterSwap(() => showProject(p)); }
function closeProject() { if (modal.open)
    shutterSwap(() => { modal.close(); clearMedia(); }); }
$('#showreel').onclick = () => openProject(portfolio.showreel);
$('#close').onclick = closeProject;
modal.addEventListener('cancel', e => { e.preventDefault(); closeProject(); });
modal.addEventListener('click', e => { if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        closeProject();
} });
modal.addEventListener('close', () => { if (!modal.open)
    clearMedia(); });
// DIRECT CONTACT — settings live in config.js. Email and phone are visible,
// actionable and copyable. Empty settings are hidden; WhatsApp is optional.
(() => {
    const contacts = $('#contact-actions'), panel = $('#direct-contact'), status = $('#direct-contact-status');
    const email = String(portfolio.email || '').trim();
    const phone = String(portfolio.phone || '').trim();
    const digits = phone.replace(/[^0-9]/g, '');
    const validPhone = /^\+[1-9][0-9]{6,14}$/.test('+' + digits) && phone.startsWith('+');
    const icons = {
        email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
        phone: '<path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2z"/>',
        chat: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.8-5.5A8.5 8.5 0 1 1 21 11.5Z"/>'
    };
    // Copy the exact displayed detail. A fallback supports local-file previews.
    async function copyDetail(value, button, label) {
        let ok = false;
        try { await navigator.clipboard.writeText(value); ok = true; }
        catch (_) {
            const field = document.createElement('textarea');
            field.value = value; field.style.cssText = 'position:fixed;left:-9999px;top:0';
            document.body.append(field); field.select();
            try { ok = document.execCommand('copy'); } catch (_) {}
            field.remove(); button.focus({preventScroll:true});
        }
        status.textContent = ok ? label + ' copied.' : 'Copy unavailable. Select and copy the contact detail manually.';
    }
    function addDetail(label, value, href, icon, copyable = true, external = false) {
        const row = make('div', 'direct-contact-row');
        const a = make('a', 'direct-contact-link'); a.href = href;
        if (external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        const mark = make('span', 'direct-contact-icon'); mark.setAttribute('aria-hidden', 'true');
        mark.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</svg>`;
        const text = make('span', 'direct-contact-text');
        text.append(make('span', 'direct-contact-label mono', label), make('span', 'direct-contact-value', value));
        a.append(mark, text, make('span', 'direct-contact-arrow', '↗'));
        a.lastChild.setAttribute('aria-hidden', 'true'); row.append(a);
        if (copyable) {
            const button = make('button', 'direct-copy mono', 'Copy'); button.type = 'button';
            button.setAttribute('aria-label', 'Copy ' + label.toLowerCase());
            button.addEventListener('click', () => copyDetail(value, button, label)); row.append(button);
        }
        contacts.append(row);
    }
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) addDetail('Email', email, 'mailto:' + email, 'email');
    if (validPhone) addDetail('Phone', phone, 'tel:+' + digits, 'phone');
    if (validPhone && portfolio.whatsappEnabled === true) addDetail('WhatsApp', 'Start a conversation', 'https://wa.me/' + digits, 'chat', false, true);
    const social = make('div', 'direct-social');
    for (const [label, url] of [['Instagram', portfolio.instagram], ['LinkedIn', portfolio.linkedin]]) {
        if (/^https:\/\//i.test(url)) {
            const a = make('a', 'mono', label + ' ↗'); a.href = url;
            a.target = '_blank'; a.rel = 'noopener noreferrer'; social.append(a);
        }
    }
    if (social.children.length) contacts.append(social);
    panel.hidden = !contacts.children.length;
})();
$('#year').textContent = new Date().getFullYear();
// GOOGLE FORM: switch from the local brief to an embedded published form.
// Only allow Google Forms responder URLs. Google handles submissions and storage.
(() => {
    const raw = String(portfolio.googleFormUrl || '').trim();
    if (!raw) return;
    let url;
    try {
        url = new URL(raw);
        if (url.protocol !== 'https:' || url.hostname !== 'docs.google.com' ||
            !/^\/forms\/d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname)) {
            throw new Error('Use the full published Google Forms responder URL or iframe src.');
        }
    } catch (error) {
        console.warn('Google Form configuration:', error.message);
        return; // keep the local brief available if the setting is invalid
    }
    url.searchParams.delete('embedded');
    $('#google-form-link').href = url.href;
    url.searchParams.set('embedded', 'true');
    const frame = $('#google-contact-frame');
    // Theme only the iframe's appearance; never modify the Google form or submission.
    const wrap = $('#google-form-frame-wrap');
    const themeToggle = $('#google-form-theme-toggle');
    const themeLabel = $('#google-form-theme-label');
    let originalColours = portfolio.googleFormTheme === 'original';
    function applyFormTheme() {
        wrap.classList.toggle('cinematic-colours', !originalColours);
        themeToggle.setAttribute('aria-pressed', String(originalColours));
        themeLabel.textContent = originalColours ? 'ORIGINAL / GOOGLE' : 'CINEMATIC / GOLD';
    }
    themeToggle.addEventListener('click', () => {
        originalColours = !originalColours;
        applyFormTheme(); // No iframe reload: typed answers stay intact.
    });
    applyFormTheme();
    const height = Number(portfolio.googleFormHeight);
    frame.style.height = (Number.isFinite(height) && height > 0 ? Math.min(3000, Math.max(400, height)) : 850) + 'px';
    frame.src = url.href;
    $('#project-brief').hidden = true;
    $('#google-form-panel').hidden = false;
    // Refresh scroll geometry after the contact section changes height.
    window.dispatchEvent(new Event('resize'));
})();
// Local fallback enquiry form: opens an email draft if configured, otherwise copies or saves locally. No backend.
(() => {
    const form = $('#project-brief'), primary = $('#brief-primary'), status = $('#brief-status'), note = $('#brief-note');
    const email = String(portfolio.email || '').trim();
    if (email) {
        primary.firstChild.textContent = 'Open email draft ';
        note.textContent = 'Opens your email app with the completed brief. Nothing is sent automatically.';
    }
    function brief() { if (!form.reportValidity())
        return null; const v = new FormData(form); return ['PROJECT BRIEF / ARYAN SINGH', '', `Name: ${v.get('name')}`, `Email: ${v.get('email')}`, `Project: ${v.get('type')}`, `Timeline: ${v.get('timeline')}`, '', 'Idea:', String(v.get('idea'))].join('\n'); }
    async function copy(text) { try {
        await navigator.clipboard.writeText(text);
        return true;
    }
    catch (e) {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.append(area);
        area.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        }
        catch (e) { }
        area.remove();
        primary.focus({ preventScroll: true });
        return ok;
    } }
    form.addEventListener('submit', async (e) => { e.preventDefault(); const text = brief(); if (!text)
        return; if (email) {
        location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('New project enquiry') + '&body=' + encodeURIComponent(text);
        status.textContent = 'Email draft requested. Review and send it in your email app.';
    }
    else {
        status.textContent = await copy(text) ? 'Brief copied. Share it when contact details are available.' : 'Clipboard unavailable. Use Save .txt to keep your brief.';
    } });
    $('#brief-save').addEventListener('click', () => { const text = brief(); if (!text)
        return; const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = 'aryan-project-brief.txt'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); status.textContent = 'Download requested. Your brief has not been sent.'; });
    form.addEventListener('input', () => { status.textContent = ''; });
})();
// One persistent 3D scene, with a perspective-projected mesh and scroll keyframes.
// 3D lens scene: labels, scroll poses and motion pause. Six poses correspond to the six sections, in page order.
(() => {
    const stage = document.getElementById('stage'), canvas = document.getElementById('lens'), ctx = canvas.getContext('2d');
    const scenes = [...document.querySelectorAll('.scene')], toggle = document.getElementById('motion-toggle');
    let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const labels = ['01 / THE OPTICS OF A STORY', '02 / THE SCREENING ROOM', '03 / BEHIND THE TIMELINE', '04 / INSIDE THE EDIT', '05 / CREATIVE TOOLKIT', '06 / THE FINAL FRAME'];
    const poses = [[-.25, -.45, -.15, 1], [-.42, 1.15, .30, .93], [.18, 1.94, -.30, .90], [.33, 5.65, -.48, .94], [-.55, 7.25, .3, .91], [.04, 8.85, -.04, 1.04]];
    let w = 0, h = 0, dpr = 1, centers = [], target = 0, current = 0, active = -1, dirty = true, phase = 0, last = 0, px = 0, py = 0, mx = 0, my = 0;
    const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t, smooth = t => t * t * (3 - 2 * t);
    function sync() { toggle.textContent = paused ? 'Resume motion' : 'Pause motion'; toggle.setAttribute('aria-pressed', String(paused)); toggle.setAttribute('aria-label', toggle.textContent); toggle.title = toggle.textContent; document.body.classList.toggle('motion-off', paused); dirty = true; }
    toggle.onclick = () => { paused = !paused; sync(); };
    sync();
    if (!ctx) {
        canvas.hidden = true;
        stage.insertAdjacentHTML('beforeend', '<div class="fallback">◎</div>');
    }
    // Mesh geometry resolution. Higher segment counts increase rendering cost.
    const TAU = Math.PI * 2, mesh = [], N = 48;
    const V = (r, a, z) => [r * Math.cos(a), r * Math.sin(a), z];
    function face(v, c, style = 'metal') { mesh.push({ v, c, style, part: meshPart }); }
    let meshPart = 0;
    function lathe(profile, c, style = 'metal', n = N) { for (let j = 0; j < profile.length - 1; j++)
        for (let i = 0; i < n; i++) {
            let a = i * TAU / n, b = (i + 1) * TAU / n, [r, z] = profile[j], [r2, z2] = profile[j + 1];
            face([V(r, a, z), V(r, b, z), V(r2, b, z2), V(r2, a, z2)], c, style);
        } }
    function ring(r, w, z, depth, c) { meshPart = z; lathe([[r - w, z - depth], [r, z - depth], [r, z], [r - w, z], [r - w, z - depth]], c); meshPart = 0; }
    // Sculptural cinema lens: barrel, precision focus rings and iridescent optical glass.
    lathe([[0, -.85], [.88, -.85], [1.02, -.72], [1.02, -.30], [1.12, -.2], [1.12, .44], [1.27, .58], [1.27, .81], [1.19, .92], [.93, .92], [.86, .78], [.86, .25], [0, .25]], [95, 91, 85]);
    ring(1.08, .10, -.32, .18, [167, 162, 150]);
    ring(1.15, .06, .02, .09, [153, 105, 53]);
    ring(1.28, .055, .84, .25, [194, 190, 180]);
    ring(1.18, .055, .94, .10, [232, 224, 209]);
    ring(.98, .075, .89, .09, [99, 70, 40]);
    ring(.91, .06, .83, .09, [189, 152, 100]);
    for (let i = 0; i < 72; i++) {
        let a = i * TAU / 72, b = a + .025;
        face([V(1.125, a, -.15), V(1.125, b, -.15), V(1.125, b, .42), V(1.125, a, .42)], [177, 168, 155]);
    }
    for (let i = 0; i < 36; i++) {
        let a = i * TAU / 36, b = a + .009;
        face([V(1.115, a, -.27), V(1.115, b, -.27), V(1.115, b, -.19), V(1.115, a, -.19)], i % 3 === 0 ? [245, 181, 78] : [155, 145, 132]);
    }
    lathe([[0, .82], [.18, .817], [.36, .80], [.53, .77], [.72, .71], [.855, .64]], [110, 77, 38], 'glass');
    ring(.81, .023, .73, .012, [249, 185, 88]);
    ring(.59, .017, .785, .012, [205, 146, 69]);
    ring(.38, .012, .814, .007, [160, 112, 55]);
    // Floating perforated film ribbon winding through space around the lens.
    function ribbon(t, u) { const a = t * TAU * 1.12 - 1.1, r = 1.74 + .24 * Math.sin(t * TAU); return [r * Math.cos(a), r * Math.sin(a), -1.18 + 2.7 * t + u]; }
    const steps = 88;
    for (let i = 0; i < steps; i++) {
        let a = i / steps, b = (i + 1) / steps;
        for (const [l, h, c] of [[-.31, -.22, [207, 151, 65]], [-.205, .205, [53, 37, 20]], [.22, .31, [207, 151, 65]]]) {
            if ((l === -.31 || l === .22) && i % 4 === 1)
                continue;
            face([ribbon(a, l), ribbon(b, l), ribbon(b, h), ribbon(a, h)], c, 'film');
        }
        if (i % 4 === 0) {
            face([ribbon(a, -.22), ribbon(b, -.22), ribbon(b, .22), ribbon(a, .22)], [240, 183, 85], 'film');
        }
        else {
            face([ribbon(a, -.17), ribbon(b, -.17), ribbon(b, .17), ribbon(a, .17)], i % 12 < 4 ? [130, 80, 31] : i % 12 < 8 ? [77, 67, 48] : [117, 86, 62], 'film');
        }
    }
    function rot(v, x, y, z) { let [a, b, c] = v; let k = Math.cos(z), l = Math.sin(z); [a, b] = [a * k - b * l, a * l + b * k]; k = Math.cos(x); l = Math.sin(x); [b, c] = [b * k - c * l, b * l + c * k]; k = Math.cos(y); l = Math.sin(y); [a, c] = [a * k + c * l, -a * l + c * k]; return [a, b, c]; }
    function cross(a, b, c) { let u = b.map((v, i) => v - a[i]), v = c.map((q, i) => q - a[i]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], len = Math.hypot(...n) || 1; return n.map(q => q / len); }
    // Resize canvas and calculate scroll anchors; mobile uses a flat layout.
    function layout() { const r = stage.getBoundingClientRect(); w = r.width; h = r.height; dpr = Math.min(devicePixelRatio || 1, 1.6); if (ctx) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
    } const mobile = innerWidth <= 900; centers = scenes.map(s => s.getBoundingClientRect().top + scrollY - (mobile ? document.querySelector('.nav').getBoundingClientRect().bottom : stage.getBoundingClientRect().top)); scroll(); dirty = true; }
    // Convert scroll position into a continuous scene index.
    function scroll() { if (!centers.length)
        return; const y = scrollY; target = 0; for (let i = 1; i < centers.length; i++) {
        const duration = Math.min((centers[i] - centers[i - 1]) * .8, (innerHeight - stage.getBoundingClientRect().top) * .55);
        target += clamp((y - (centers[i] - duration)) / Math.max(1, duration), 0, 1);
    } if (innerWidth <= 900) {
        target = 0;
        for (let i = 1; i < centers.length; i++) {
            if (y >= centers[i] - 2)
                target = i;
        }
    } if (y >= document.documentElement.scrollHeight - innerHeight - 2)
        target = poses.length - 1; const p = clamp(y / Math.max(1, document.documentElement.scrollHeight - innerHeight), 0, 1); document.getElementById('progress').style.width = (p * 100) + '%'; document.getElementById('timeline').style.setProperty('--play', (p * 100) + '%'); dirty = true; }
    // Synchronize chapter name, lighting and navigation with the current scene.
    function updateChapter() { const chapter = clamp(Math.round(target), 0, poses.length - 1); if (chapter !== active) {
        active = chapter;
        stage.dataset.work = String(chapter === 1);
        document.getElementById('hud-label').textContent = chapter === 2 ? '03 / EXPLODED OPTICS' : labels[chapter];
        document.getElementById('stage-word').textContent = ['FEEL.', 'CUT.', 'BUILD.', 'SHAPE.', 'CRAFT.', 'END.'][chapter];
        stage.style.setProperty('--scene-glow', ['#3e2515', '#39281f', '#1b3438', '#3a2920', '#20374a', '#392719'][chapter]);
        stage.style.setProperty('--scene-mid', ['#1a130e', '#15110f', '#0e181b', '#19120e', '#101720', '#19130e'][chapter]);
        document.querySelectorAll('.clip').forEach(el => { el.classList.toggle('active', el.dataset.scene === scenes[chapter].id); if (el.dataset.scene === scenes[chapter].id)
            el.setAttribute('aria-current', 'step');
        else
            el.removeAttribute('aria-current'); });
        document.querySelectorAll('.rail a,.navlinks a').forEach(el => { const selected = el.hash === '#' + scenes[chapter].id; el.classList.toggle('active', selected); if (selected)
            el.setAttribute('aria-current', 'location');
        else
            el.removeAttribute('aria-current'); });
        window.dispatchEvent(new CustomEvent('chapterchange', { detail: chapter }));
    } }
    // Render the perspective-projected lens with scroll interpolation and pointer parallax.
    function draw(t) { updateChapter(); if (innerWidth <= 900 || !w || !h)
        return; const dt = last ? Math.min(50, t - last) : 16; last = t; current = paused ? Math.round(target) : mix(current, target, .13); if (!paused) {
        phase += dt * .00055;
        mx = mix(mx, px, .07);
        my = mix(my, py, .07);
    }
    else {
        mx = my = 0;
    } const i = Math.min(poses.length - 2, Math.floor(current)), f = smooth(clamp(current - i, 0, 1)), mobile = w <= 900, side = j => j % 2 === 0 ? .75 : .25; const a = poses[i], b = poses[i + 1], pose = a.map((q, k) => mix(q, b[k], f)); const explode = Math.max(0, 1 - Math.abs(current - 2)) * .74; let x = mobile ? .5 : mix(side(i), side(i + 1), f), y = .49 + (paused ? 0 : Math.sin(phase) * .023 - .11 * Math.sin(f * Math.PI)); let scale = Math.min(mobile ? w * .15 : w * .104, h * .185) * pose[3] * (1 - explode * .16); const cx = clamp(x * w, scale * 2.48, w - scale * 2.48), cy = clamp(y * h, scale * 2.48, h - scale * 2.48); stage.style.setProperty('--ox', cx + 'px'); stage.style.setProperty('--oy', cy + 'px'); if (!mobile) {
        scenes.forEach((s, j) => { const delta = clamp(j - current, -1, 1); s.querySelector('.scene-content').style.setProperty('--lift', (paused ? 0 : delta * 20) + 'px'); s.querySelector('.scene-content').style.setProperty('--tilt', (paused ? 0 : delta * 4) + 'deg'); });
    } if (!ctx)
        return; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); const ax = pose[0] + my * .18 + (paused ? 0 : Math.sin(phase * .8) * .08), ay = pose[1] + mx * .22 + (paused ? 0 : Math.sin(phase) * .13), az = pose[2]; const project = v => { let f = 6.5 / (6.5 - v[2]); return [cx + v[0] * scale * f, cy - v[1] * scale * f]; }; const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 2.6); halo.addColorStop(0, 'rgba(245,161,56,.19)'); halo.addColorStop(1, 'rgba(245,161,56,0)'); ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h); const faces = mesh.map(f => { let v = f.v.map(p => { const offset = f.style === 'film' ? 0 : (f.style === 'glass' ? 1.5 : Math.tanh(f.part * 4)) * explode; return rot([p[0], p[1], p[2] + offset], ax, ay, az); }); return { v, z: v.reduce((s, p) => s + p[2], 0) / v.length, n: cross(...v), c: f.c, style: f.style }; }).sort((a, b) => a.z - b.z); for (const f of faces) {
        let p = f.v.map(project), n = f.n, light = Math.abs(n[0] * -.45 + n[1] * .70 + n[2] * .65), rim = Math.pow(Math.max(0, Math.abs(n[0] * .8 + n[2] * .5)), 7);
        let intensity = .30 + .76 * light + .32 * rim;
        let rgb = f.c.map((c, i) => Math.min(255, Math.round(c * intensity + (f.style === 'glass' ? [32, 20, 8][i] : 8) * rim)));
        if (f.style === 'glass') {
            let ir = .5 + .5 * Math.sin(f.v[0][0] * 8 + f.v[0][1] * 5 + phase);
            rgb = [Math.min(255, Math.round(rgb[0] + ir * 38)), Math.min(255, Math.round(rgb[1] + (1 - ir) * 40)), Math.min(255, rgb[2] + 12)];
        }
        ctx.beginPath();
        ctx.moveTo(...p[0]);
        for (let j = 1; j < p.length; j++)
            ctx.lineTo(...p[j]);
        ctx.closePath();
        ctx.fillStyle = `rgb(${rgb.join(',')})`;
        ctx.fill();
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = .5;
        ctx.stroke();
    } }
    // Animation loop and resize/scroll/pointer events. Desktop rendering is skipped on mobile.
    let tick = 0;
    function animate(t) { if (t - tick >= 24 && (dirty || (innerWidth > 900 && !paused))) {
        draw(t);
        tick = t;
        dirty = false;
    } requestAnimationFrame(animate); }
    window.addEventListener('projectchange', () => { dirty = true; });
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', layout, { passive: true });
    window.addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    document.addEventListener('pointerleave', () => { px = py = 0; });
    new ResizeObserver(layout).observe(document.querySelector('main'));
    layout();
    current = target;
    requestAnimationFrame(animate);
})();
// Timeline is an actual seek control, mapped to scene anchors rather than a decorative progress bar.
// Bottom editing timeline: scrub, chapter seek and automatic tour.
(() => { const scrub = document.getElementById('scrubber'), head = document.getElementById('dock-playhead'), clock = document.getElementById('dock-time'), play = document.getElementById('director'); const scenes = [...document.querySelectorAll('.scene')]; let running = false, raf = 0, last = 0, progress = 0; const reduced = matchMedia('(prefers-reduced-motion: reduce)'); const bounds = () => { const offset = (innerWidth <= 900 ? document.querySelector('.nav').getBoundingClientRect().bottom : document.getElementById('stage').getBoundingClientRect().top); const max = Math.max(0, document.documentElement.scrollHeight - innerHeight); return [...scenes.map((el, i) => i === 0 ? 0 : Math.max(0, Math.min(max, el.getBoundingClientRect().top + scrollY - offset))), max]; }; function read() { const a = bounds(); if (a[scenes.length] > 0 && scrollY >= a[scenes.length] - 1)
    return 1; let i = 0; while (i < scenes.length - 1 && scrollY >= a[i + 1])
    i++; return Math.min(1, (i + Math.max(0, Math.min(1, (scrollY - a[i]) / Math.max(1, a[i + 1] - a[i])))) / scenes.length); } function update() { const p = read(); scrub.value = Math.round(p * 1000); head.style.left = p * 100 + '%'; let frames = Math.round(p * (scenes.length * 12) * 24); clock.textContent = [Math.floor(frames / 1440), Math.floor(frames / 24) % 60, frames % 24].map(n => String(n).padStart(2, '0')).join(':'); document.getElementById('hud-time').textContent = 'TC ' + clock.textContent; if (!running)
    progress = p; } function seek(p) { const a = bounds(), q = Math.min(.999999, Math.max(0, p)) * scenes.length, i = Math.floor(q), f = q - i; window.scrollTo({ top: p >= 1 ? a[scenes.length] : a[i] + (a[i + 1] - a[i]) * f, behavior: 'instant' }); update(); } function stop() { running = false; cancelAnimationFrame(raf); play.setAttribute('aria-pressed', 'false'); play.textContent = '▶ Auto tour'; } function frame(t) { if (!running)
    return; if (!last)
    last = t; progress += Math.min(60, t - last) / (scenes.length * 12000); last = t; seek(Math.min(1, progress)); if (progress >= 1)
    stop();
else
    raf = requestAnimationFrame(frame); } play.addEventListener('click', () => { if (running) {
    stop();
    return;
} progress = read(); if (progress > .99) {
    progress = 0;
    seek(0);
} running = true; last = 0; play.textContent = 'Ⅱ Pause tour'; play.setAttribute('aria-pressed', 'true'); raf = requestAnimationFrame(frame); }); scrub.addEventListener('input', () => { stop(); seek(Number(scrub.value) / 1000); }); document.querySelectorAll('.clip').forEach(b => b.addEventListener('click', () => { stop(); const i = scenes.findIndex(s => s.id === b.dataset.scene); seek(i / scenes.length); })); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); window.addEventListener('wheel', stop, { passive: true }); window.addEventListener('touchstart', e => { if (!e.target.closest('.director'))
    stop(); }, { passive: true }); document.addEventListener('keydown', e => { if (['PageDown', 'PageUp', 'Home', 'End', 'Escape', 'ArrowDown', 'ArrowUp', ' '].includes(e.key) && e.target !== play)
    stop(); }); document.addEventListener('click', e => { if (e.target.closest('.navlinks,.rail,.actions,.cover,.screening,.process-tabs,.tool-tabs,.logo,#motion-toggle,#nav-menu-toggle'))
    stop(); }); document.addEventListener('visibilitychange', () => { if (document.hidden)
    stop(); }); reduced.addEventListener('change', () => { if (reduced.matches)
    stop(); }); update(); })();
// Floating navigation: active section, sliding indicator and mobile menu.
(() => { const header = document.getElementById('chapter-nav'), nav = document.getElementById('chapter-links'), button = document.getElementById('nav-menu-toggle'), links = [...nav.querySelectorAll('a')], count = document.getElementById('nav-count'), label = document.getElementById('nav-mobile-label'), names = ['Intro', 'Archive', 'About', 'Process', 'Toolkit', 'Contact']; const mobile = matchMedia('(max-width:900px)'); let current = 0; function indicator() { const a = links[current]; if (!a || mobile.matches)
    return; nav.style.setProperty('--indicator-x', a.offsetLeft + 'px'); nav.style.setProperty('--indicator-w', a.offsetWidth + 'px'); nav.style.setProperty('--indicator-ready', '1'); } function chapter(i) { current = i; const n = String(i + 1).padStart(2, '0'); count.textContent = n + ' / ' + String(names.length).padStart(2, '0'); label.textContent = n + ' / ' + names[i]; indicator(); } function close(focus = false) { header.classList.remove('menu-open'); button.setAttribute('aria-expanded', 'false'); if (focus && mobile.matches)
    button.focus(); } button.addEventListener('click', () => { const open = button.getAttribute('aria-expanded') !== 'true'; if (open) {
    header.classList.add('menu-open');
    button.setAttribute('aria-expanded', 'true');
}
else
    close(); }); links.forEach(a => a.addEventListener('click', () => close(mobile.matches))); document.addEventListener('pointerdown', e => { if (!header.contains(e.target))
    close(); }); document.addEventListener('focusin', e => { if (!header.contains(e.target))
    close(); }); document.addEventListener('keydown', e => { if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
    e.preventDefault();
    close(true);
} }); window.addEventListener('chapterchange', e => chapter(e.detail)); window.addEventListener('resize', indicator, { passive: true }); mobile.addEventListener('change', () => { close(); indicator(); }); if (document.fonts)
    document.fonts.ready.then(indicator); chapter(Math.max(0, links.findIndex(a => a.classList.contains('active')))); })();
