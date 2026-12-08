const themeRow = document.querySelectorAll('#settingsModal .set-row')[0];
const themePill = themeRow.querySelector('.set-pill');
const themeIc = themeRow.querySelector('.set-ic i');

function applyTheme(mode) {
  const isLight = mode === 'white';
  document.body.classList.toggle('light-theme', isLight);
  themePill.textContent = isLight ? 'White' : 'Dark';
  themeIc.className = isLight ? 'ri-sun-fill' : 'ri-moon-clear-fill';
  localStorage.setItem('np_theme', isLight ? 'white' : 'dark');
}

themeRow.onclick = () => {
  const next = document.body.classList.contains('light-theme') ? 'dark' : 'white';
  applyTheme(next);
  if (typeof showToast === 'function') showToast('Theme: ' + (next === 'white' ? 'White' : 'Dark'));
};

applyTheme(localStorage.getItem('np_theme') || 'dark');
