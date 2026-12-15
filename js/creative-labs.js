/* EDITING PROCESS AND TOOLKIT: edit stage names/descriptions and software descriptions here. Keep the number of entries matched to the HTML buttons. */
(() => {
    // EDIT HERE: five creative process stages (label, title, description).
    const stages = [
        ['SOURCE', 'Find the story.', 'Review the material, identify the emotional thread and decide what the audience should feel.'],
        ['ASSEMBLY', 'Cut for rhythm.', 'Build the sequence, trim the excess and shape the pacing around the story.'],
        ['AUDIO', 'Make it resonate.', 'Balance dialogue, music and sound effects to support each moment.'],
        ['MOTION', 'Give ideas movement.', 'Use typography, transitions and motion graphics where they add meaning.'],
        ['DELIVERY', 'Make every frame count.', 'Refine the grade, check the audio and export for the intended platform.']
    ];
    const lab = document.getElementById('edit-lab');
    lab.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => { let i = Number(b.dataset.step), v = stages[i], n = String(i + 1).padStart(2, '0'); lab.dataset.step = i; lab.querySelectorAll('button').forEach(e => e.setAttribute('aria-pressed', String(e === b))); document.getElementById('process-count').textContent = n + ' / 05'; document.getElementById('process-mark').textContent = n + ' / ' + v[0]; document.getElementById('process-title').textContent = v[1]; document.getElementById('process-desc').textContent = v[2]; }));
    // EDIT HERE: software symbol, name, role, description and accent colour.
    const tools = [
        ['Fc', 'Final Cut Pro', 'NONLINEAR EDITING', 'Story assembly, pacing and fast editorial workflows.', '#a8d5ff'],
        ['Pr', 'Premiere Pro', 'EDITORIAL', 'Timeline editing, media organization and structured post-production.', '#b6a4ff'],
        ['Ae', 'After Effects', 'MOTION GRAPHICS', 'Animated typography, compositing and visual effects exploration.', '#c6afff'],
        ['Ps', 'Photoshop', 'VISUAL DESIGN', 'Thumbnail design, image treatments and visual assets.', '#75d3ff'],
        ['Mo', 'Apple Motion', 'MOTION DESIGN', 'Titles, effects and animation for editing workflows.', '#e7b7ff']
    ];
    document.querySelectorAll('[data-tool]').forEach(b => b.addEventListener('click', () => { const i = Number(b.dataset.tool), v = tools[i]; document.querySelectorAll('[data-tool]').forEach(e => e.setAttribute('aria-pressed', String(e === b))); ['symbol', 'name', 'role', 'desc'].forEach((k, j) => document.getElementById('tool-' + k).textContent = v[j]); document.querySelector('.tool-orb').style.color = v[4]; document.getElementById('tool-count').textContent = String(i + 1).padStart(2, '0') + ' / 05'; }));
})();
