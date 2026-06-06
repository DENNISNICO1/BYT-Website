// Berliner Yoga Team – gemeinsames Skript (Konzept)

// Mobile-Menü öffnen/schließen
const sidebar = document.getElementById('sidebar');
const toggle = document.querySelector('.menu-toggle');
const closeBtn = document.querySelector('.sidebar .close');

toggle?.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
closeBtn?.addEventListener('click', () => {
  sidebar.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
});
sidebar?.querySelectorAll('.nav a').forEach(a =>
  a.addEventListener('click', () => sidebar.classList.remove('open'))
);

// Aktuelles Jahr im Footer
const jahr = document.getElementById('jahr');
if (jahr) jahr.textContent = new Date().getFullYear();
