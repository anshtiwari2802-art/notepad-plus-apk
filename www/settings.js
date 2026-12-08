const setHTML = `
<div id="settingsModal" class="set-modal">
  <div class="set-top">
    <div class="set-back" id="closeSettings"><i class="ri-arrow-left-s-line"></i></div>
    <h2 class="set-title">Settings</h2>
  </div>
  <div class="set-sec">APPEARANCE</div>
  <div class="set-card">
    <div class="set-row"><div class="set-left"><div class="set-ic"><i class="ri-moon-clear-fill"></i></div>
      <div class="set-txt"><b>Theme</b><small>Choose light or dark mode</small></div></div>
      <div class="set-right"><span class="set-pill">Dark</span><i class="ri-arrow-right-s-line"></i></div></div>
    <div class="set-row"><div class="set-left"><div class="set-ic"><i class="ri-palette-fill"></i></div>
      <div class="set-txt"><b>Accent Color</b><small>Pick your favourite colour</small></div></div>
      <div class="set-right"><span class="set-dot"></span><i class="ri-arrow-right-s-line"></i></div></div>
    <div class="set-row"><div class="set-left"><div class="set-ic"><b>T</b></div>
      <div class="set-txt"><b>Font Size & Style</b><small>Adjust text size and style</small></div></div>
      <div class="set-right"><span class="set-pill">Medium</span><i class="ri-arrow-right-s-line"></i></div></div>
    <div class="set-row"><div class="set-left"><div class="set-ic"><i class="ri-layout-grid-fill"></i></div>
      <div class="set-txt"><b>Default View</b><small>Choose notes view</small></div></div>
      <div class="set-right"><span class="set-pill">List</span><i class="ri-arrow-right-s-line"></i></div></div>
    <div class="set-row"><div class="set-left"><div class="set-ic"><i class="ri-filter-3-line"></i></div>
      <div class="set-txt"><b>Sort Notes By</b><small>Choose sorting method</small></div></div>
      <div class="set-right"><span class="set-pill">Date</span><i class="ri-arrow-right-s-line"></i></div></div>
  </div>`;
const setHTML2 = `
  <div class="set-sec">DATA & BACKUP</div>
  <div class="set-card">
    <div class="set-row"><div class="set-left"><div class="set-ic"><i class="ri-upload-cloud-2-line"></i></div>
      <div class="set-txt"><b>Backup & Restore</b><small>Backup your notes safely</small></div></div>
      <div class="set-right"><span class="set-pill sync">✓ Synced</span><i class="ri-arrow-right-s-line"></i></div></div>
    <div class="set-row"><div class="set-left"><div class="set-ic"><i class="ri-file-text-line"></i></div>
      <div class="set-txt"><b>Export Format</b><small>Choose export format</small></div></div>
      <div class="set-right"><span class="set-pill">PDF / TXT</span><i class="ri-arrow-right-s-line"></i></div></div>
    <div class="set-row"><div class="set-left"><div class="set-ic"><i class="ri-delete-bin-6-fill"></i></div>
      <div class="set-txt"><b>Auto-delete Trash After</b><small>Delete old notes automatically</small></div></div>
      <div class="set-right"><span class="set-pill">30 days</span><i class="ri-arrow-right-s-line"></i></div></div>
  </div>
  <div class="set-foot">
    <div class="set-foot-left"><i class="ri-information-line set-foot-ic"></i>
      <div class="set-txt"><b>Notepad Plus</b><small>Version 1.0.0 • Made with ❤️ for you</small></div></div>
    <i class="ri-arrow-right-s-line" style="color:#8c8c96;font-size:18px;"></i>
  </div>
</div>`;
document.body.insertAdjacentHTML('beforeend', setHTML + setHTML2);
const setModal = document.getElementById('settingsModal');
document.querySelector('.ri-settings-3-line').onclick = () => setModal.classList.add('show');
document.getElementById('closeSettings').onclick = () => setModal.classList.remove('show');
