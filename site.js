// Everything on the site works without this file. It adds copy buttons,
// the tool filter and the dates of the last changes.
const copyable = navigator.clipboard ? document.querySelectorAll('.copy, [data-copy]') : [];
for (const button of copyable) {
  const label = button.textContent;
  let timer;
  button.hidden = button.disabled = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? button.parentElement.querySelector('code').textContent);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Failed';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = label; }, 1400);
  });
}

// The 3D phone. It starts once the page itself is shown. Without WebGL 2 or this file, the page shows screenshots.
const shown = new Promise(done => { const soon = () => (window.requestIdleCallback ?? setTimeout)(done, { timeout: 600 }); document.readyState === 'complete' ? soon() : addEventListener('load', soon, { once: true }); });
const lab = document.querySelector('.lab');
if (lab && document.documentElement.classList.contains('has3d')) {
  const base = new URL('.', document.currentScript?.src ?? location.href).href;
  const linked = lab.querySelector('.about article.first');
  const url = base + 'explore.js' + new URL(document.currentScript.src).search;
  shown.then(() => import(url)).then(({ start }) => start(lab, base))
    .catch(error => { console.error(error); document.documentElement.classList.remove('has3d', 'ready'); lab.querySelector('#welcome').hidden = false; for (const a of lab.querySelectorAll('.about article')) a.hidden = a.id === 'small'; linked?.scrollIntoView(); });
}
const stage = document.querySelector('.stage');
if (stage && document.documentElement.classList.contains('has3d')) {
  const base = new URL('.', document.currentScript?.src ?? location.href).href;
  const url = base + 'scene.js' + new URL(document.currentScript.src).search;
  shown.then(() => import(url)).then(({ start }) => start(stage, [...document.querySelectorAll('.chapter')], base))
    .catch(error => { console.error(error); document.documentElement.classList.remove('has3d', 'ready'); });
}

const search = document.getElementById('q');
if (search) {
  const tools = [...document.querySelectorAll('.tool')];
  const groups = [...document.querySelectorAll('.group')];
  const update = () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const tool of tools) {
      const text = (tool.textContent + ' ' + tool.closest('.group').querySelector('h2').textContent).toLowerCase();
      tool.hidden = !words.every(word => text.includes(word));
      shown += !tool.hidden;
    }
    for (const group of groups) group.hidden = !group.querySelector('.tool:not([hidden])');
    document.querySelector('.none').hidden = shown > 0;
    document.getElementById('count').textContent = words.length ? `${shown} of ${tools.length}` : `${tools.length} tools`;
  };
  document.querySelector('.filter').hidden = false;
  search.addEventListener('input', update);
  update();
}

// GitHub allows 60 anonymous requests an hour, so the answer is kept for an
// hour. Without one, the links keep saying "Commits".
const links = document.querySelectorAll('.when');
const showDates = pushed => {
  for (const link of links) {
    const date = pushed[link.dataset.repo];
    if (date) link.textContent = new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
};
const loadDates = async () => {
  try {
    const saved = JSON.parse(localStorage.getItem('pushed') ?? 'null');
    if (saved) showDates(saved.pushed);
    if (saved && Date.now() - saved.time < 3600000) return;
    const reply = await fetch('https://api.github.com/orgs/PocoF3Releases/repos?per_page=100');
    if (!reply.ok) return;
    const pushed = Object.fromEntries((await reply.json()).map(repo => [repo.name, repo.pushed_at]));
    showDates(pushed);
    localStorage.setItem('pushed', JSON.stringify({ time: Date.now(), pushed }));
  } catch { /* offline, blocked or rate limited */ }
};
if (links.length) loadDates();
