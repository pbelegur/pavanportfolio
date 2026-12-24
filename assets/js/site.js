const filters = document.getElementById('project-filters');
if (filters) {
  const cards = [...document.querySelectorAll('[data-category]')];
  const buttons = [...filters.querySelectorAll('button[data-filter]')];
  const status = document.getElementById('filter-status');
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    const selected = button.dataset.filter;
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    let visible = 0;
    for (const card of cards) { card.hidden = selected !== 'all' && card.dataset.category !== selected; if (!card.hidden) visible++; }
    status.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'} shown`;
  });
}
