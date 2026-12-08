const ACCENTS = {
  gold:   { name: 'Gold',   c: '#f5c84c', lt: '#ffe07d', rgb: '245,200,76' },
  blue:   { name: 'Blue',   c: '#4da3ff', lt: '#8ec5ff', rgb: '77,163,255' },
  green:  { name: 'Green',  c: '#4ade80', lt: '#86efac', rgb: '74,222,128' },
  purple: { name: 'Purple', c: '#b678ff', lt: '#d5b0ff', rgb: '182,120,255' },
  red:    { name: 'Red',    c: '#ff6b6b', lt: '#ffa3a3', rgb: '255,107,107' },
  pink:   { name: 'Pink',   c: '#f472b6', lt: '#f9a8d4', rgb: '244,114,182' },
  cyan:   { name: 'Cyan',   c: '#22d3ee', lt: '#67e8f9', rgb: '34,211,238' },
  orange: { name: 'Orange', c: '#fb923c', lt: '#fdba74', rgb: '251,146,60' }
};

function applyAccent(key) {
  const a = ACCENTS[key] || ACCENTS.gold;
  const r = document.documentElement.style;
  r.setProperty('--acc', a.c);
  r.setProperty('--acc-lt', a.lt);
  r.setProperty('--acc-bg', `rgba(${a.rgb}, 0.15)`);
  r.setProperty('--acc-bd', `rgba(${a.rgb}, 0.42)`);
  localStorage.setItem('np_accent', key);
  document.querySelectorAll('.acc-opt').forEach(el => el.classList.toggle('active', el.dataset.key === key));
}
const optsHTML = Object.entries(ACCENTS).map(([k, v]) => `
  <div class="acc-opt" data-key="${k}">
    <div class="acc-circle" style="background:${v.c};"></div>
    <span>${v.name}</span>
  </div>`).join('');

document.body.insertAdjacentHTML('beforeend', `
<div id="accOverlay" class="acc-overlay">
  <div class="acc-sheet">
    <div class="acc-head"><h3>Pick Accent Color</h3><i class="ri-close-line" id="accClose"></i></div>
    <div class="acc-grid">${optsHTML}</div>
  </div>
</div>`);

const accOverlay = document.getElementById('accOverlay');
document.querySelectorAll('#settingsModal .set-row')[1].onclick = () => accOverlay.classList.add('show');
document.getElementById('accClose').onclick = () => accOverlay.classList.remove('show');
accOverlay.onclick = e => { if (e.target === accOverlay) accOverlay.classList.remove('show'); };

document.querySelectorAll('.acc-opt').forEach(el => el.onclick = () => {
  applyAccent(el.dataset.key);
  accOverlay.classList.remove('show');
  if (typeof showToast === 'function') showToast('Accent: ' + ACCENTS[el.dataset.key].name);
});

applyAccent(localStorage.getItem('np_accent') || 'gold');
