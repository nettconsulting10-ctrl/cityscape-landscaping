document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('navToggle');
const headerInner = document.querySelector('.header-inner');

navToggle.addEventListener('click', () => {
  headerInner.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => headerInner.classList.remove('open'));
});

const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailValid) {
    formNote.textContent = 'Please enter your name and a valid email address.';
    formNote.classList.add('error');
    return;
  }

  formNote.classList.remove('error');
  formNote.textContent = `Thanks, ${name.split(' ')[0]} — we'll be in touch within one business day.`;
  form.reset();
});
