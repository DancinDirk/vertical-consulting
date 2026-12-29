const nav = document.querySelector('#nav');
const menuBtn = document.querySelector('.menu-btn');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
};
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

document.querySelector('#year').textContent = new Date().getFullYear();

// "Ask about..." links preselect the matching service in the form.
const form = document.querySelector('#inquiry');
document.querySelectorAll('[data-service]').forEach((link) =>
  link.addEventListener('click', () => { form.elements.service.value = link.dataset.service; }));

const now = new Date();
form.elements.preferred_date.min =
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

// Send in the background so visitors stay on the page.
const status = form.querySelector('.status');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = form.querySelector('button');
  const label = button.textContent;
  button.disabled = true;
  button.textContent = 'Sending…';
  status.textContent = '';
  status.className = 'status';
  try {
    const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const data = await res.json();
    if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || res.status);
    form.reset();
    status.textContent = 'Thank you. Your request was sent, and we’ll be in touch to arrange a time.';
  } catch (err) {
    console.error('Inquiry form:', err);
    status.classList.add('error');
    status.textContent = 'Your request wasn’t sent. Your answers are still here, so please try again in a moment.';
  }
  button.disabled = false;
  button.textContent = label;
  status.focus();
});
