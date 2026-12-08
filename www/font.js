const FSIZES = {
  small:  { name: 'Small',  val: '13px' },
  medium: { name: 'Medium', val: '15px' },
  large:  { name: 'Large',  val: '18px' },
  xl:     { name: 'XL',     val: '21px' }
};
const FSTYLES = {
  sans:    { name: 'Default', val: 'system-ui, sans-serif' },
  serif:   { name: 'Serif',   val: 'Georgia, serif' },
  mono:    { name: 'Mono',    val: 'monospace' },
  cursive: { name: 'Cursive', val: 'cursive' }
};

document.body.insertAdjacentHTML('beforeend', `
<div id="fntOverlay" class="fnt-overlay">
  <div class="fnt-sheet">
    <div class="fnt-head"><h3>Font Size & Style</h3><i class="ri-close-line" id="fntClose"></i></div>
    <div class="fnt-prev">Notepad Plus — Ye text aapke note ka live preview hai.</div>
    <div class="fnt-lbl">FONT SIZE</div>
    <div class="fnt-grid" id="fsGrid">${Object.entries(FSIZES).map(([k,v]) =>
      `<div class="fnt-btn" data-fs="${k}">${v.name}</div>`).join('')}</div>
    <div class="fnt-lbl">FONT STYLE</div>
    <div class="fnt-grid" id="ffGrid">${Object.entries(FSTYLES).map(([k,v]) =>
      `<div class="fnt-btn" data-ff="${k}" style="font-family:${v.val};">${v.name}</div>`).join('')}</div>
  </div>
</div>`);
const fntRow = document.querySelectorAll('#settingsModal .set-row')[2];
const fntPill = fntRow.querySelector('.set-pill');
const fntOverlay = document.getElementById('fntOverlay');

function applyFont(sz, st) {
  const s = FSIZES[sz] || FSIZES.medium;
  const f = FSTYLES[st] || FSTYLES.sans;
  document.documentElement.style.setProperty('--np-fs', s.val);
  document.documentElement.style.setProperty('--np-ff', f.val);
  fntPill.textContent = s.name;
  localStorage.setItem('np_fsize', sz);
  localStorage.setItem('np_fstyle', st);
  document.querySelectorAll('[data-fs]').forEach(b => b.classList.toggle('active', b.dataset.fs === sz));
  document.querySelectorAll('[data-ff]').forEach(b => b.classList.toggle('active', b.dataset.ff === st));
}

fntRow.onclick = () => fntOverlay.classList.add('show');
document.getElementById('fntClose').onclick = () => fntOverlay.classList.remove('show');
fntOverlay.onclick = e => { if (e.target === fntOverlay) fntOverlay.classList.remove('show'); };

document.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => {
  applyFont(b.dataset.fs, localStorage.getItem('np_fstyle') || 'sans');
});
document.querySelectorAll('[data-ff]').forEach(b => b.onclick = () => {
  applyFont(localStorage.getItem('np_fsize') || 'medium', b.dataset.ff);
});

applyFont(localStorage.getItem('np_fsize') || 'medium', localStorage.getItem('np_fstyle') || 'sans');
