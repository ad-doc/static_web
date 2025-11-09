// script.js
// A tiny flavor of interactivity for your site

// Animate the hero text on load
window.addEventListener('DOMContentLoaded', () => {
  const title = document.querySelector('h1');
  if (title) {
    title.style.opacity = '0';
    title.style.transition = 'opacity 1.2s ease';
    setTimeout(() => (title.style.opacity = '1'), 200);
  }
});

// Simple smooth scroll for nav links
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
