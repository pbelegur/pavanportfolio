// Open the relevant panels for navigation and deep links.
function revealSection(id) {
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  const owner = target.classList.contains('portfolio-section') ? target : target.closest('.portfolio-section');
  if (owner) {
    document.querySelectorAll('.portfolio-section').forEach(section => {
      if (section !== owner) section.open = false;
    });
  }
  for (let node = target; node; node = node.parentElement) {
    if (node.tagName === 'DETAILS') node.open = true;
  }
  requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const id = decodeURIComponent(link.getAttribute('href').slice(1));
  if (!document.getElementById(id)) return;
  event.preventDefault();
  history.pushState(null, '', `#${encodeURIComponent(id)}`);
  revealSection(id);
});
window.addEventListener('popstate', () => revealSection(decodeURIComponent(location.hash.slice(1))));
if (location.hash) revealSection(decodeURIComponent(location.hash.slice(1)));
