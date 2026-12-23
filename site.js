// Everything on the site works without this file. It adds copy buttons,
// the tool filter and the "Updated" dates.
for (const button of document.querySelectorAll('.copy')) {
  if (!navigator.clipboard) break;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.parentElement.querySelector('code').textContent);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Failed';
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 1600);
  });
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

// Asks GitHub only when the source list is opened.
const cells = [...document.querySelectorAll('.when')];
document.querySelector('details')?.addEventListener('toggle', async () => {
  try {
    const reply = await fetch('https://api.github.com/orgs/PocoF3Releases/repos?per_page=100');
    if (!reply.ok) return;
    const pushed = new Map((await reply.json()).map(repo => [repo.name, repo.pushed_at]));
    for (const cell of cells) {
      const date = pushed.get(cell.dataset.repo);
      if (date) cell.textContent = new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    }
  } catch { /* offline or rate limited: the dates stay empty */ }
}, { once: true });
