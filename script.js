// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const siteNav = document.querySelector('.site-nav');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  // close menu after tapping a link
  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Draw the schematic wires in once the diagram scrolls into view
const svg = document.getElementById('schematicSvg');
if (svg && 'IntersectionObserver' in window) {
  const wires = svg.querySelectorAll('.wire');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        wires.forEach((wire) => {
          const delay = Number(wire.dataset.delay || 0) * 150;
          setTimeout(() => wire.classList.add('drawn'), delay);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });
  observer.observe(svg);
} else if (svg) {
  // fallback: just show the wires
  svg.querySelectorAll('.wire').forEach((wire) => wire.classList.add('drawn'));
}