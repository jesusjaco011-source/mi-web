const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const themeToggle = document.querySelector('[data-theme-toggle]');
const modal = document.querySelector('[data-modal]');
const contactForm = document.querySelector('[data-contact-form]');

menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  siteNav.classList.toggle('is-open', !open);
});

siteNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  siteNav.classList.remove('is-open');
}));

window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 12), { passive: true });

const savedTheme = localStorage.getItem('elquelloranomama-theme');
if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
themeToggle?.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'light' : 'dark';
  localStorage.setItem('elquelloranomama-theme', dark ? 'light' : 'dark');
  themeToggle.setAttribute('aria-label', dark ? 'Activar modo oscuro' : 'Activar modo claro');
});

document.querySelectorAll('[data-open-modal]').forEach((button) => button.addEventListener('click', () => {
  modal?.showModal();
  document.body.classList.add('modal-open');
  modal?.querySelector('input')?.focus();
}));
document.querySelector('[data-close-modal]')?.addEventListener('click', () => modal?.close());
modal?.addEventListener('close', () => document.body.classList.remove('modal-open'));
modal?.addEventListener('click', (event) => { if (event.target === modal) modal.close(); });

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = document.querySelector('[data-form-status]');
  status.textContent = 'Mensaje preparado. Gracias por compartir la idea.';
  contactForm.reset();
});

document.querySelector('[data-year]').textContent = new Date().getFullYear();
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

