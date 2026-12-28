// 1. Dark mode (pasand browser mein yaad rehti hai)
const root = document.documentElement;
const themeBtn = document.getElementById('theme');

function setTheme(dark) {
  root.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved === 'dark');

themeBtn.addEventListener('click', () => {
  const dark = !root.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

// 2. Projects filter
const filterBtns = document.querySelectorAll('[data-filter]');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.setAttribute('aria-pressed', b === btn));
    document.querySelectorAll('.project').forEach(p => {
      p.hidden = btn.dataset.filter !== 'all' && p.dataset.tech !== btn.dataset.filter;
    });
  });
});

// 3. Email copy
const copyBtn = document.getElementById('copy');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('fmagray287@gmail.com');
    copyBtn.textContent = 'Email copied';
  } catch (e) {
    copyBtn.textContent = 'fmagray287@gmail.com';
  }
  setTimeout(() => (copyBtn.textContent = 'Copy email'), 2500);
});

// 4. Save as PDF
document.getElementById('print').addEventListener('click', () => window.print());

// 5. Print se pehle project details khol do
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('details').forEach(d => (d.open = true));
});