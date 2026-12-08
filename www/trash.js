document.body.insertAdjacentHTML('beforeend', `
<div id="trashModal" class="tr-modal">
  <div class="tr-top">
    <div class="tr-top-l">
      <div class="tr-back" id="trBack"><i class="ri-arrow-left-s-line"></i></div>
      <h2 class="tr-title">Trash <span>Bin</span></h2>
    </div>
    <button class="tr-empty-btn" id="trEmptyAll">Empty All</button>
  </div>
  <div id="trBody"></div>
</div>`);

const getTrash = () => JSON.parse(localStorage.getItem('np_trash') || '[]');
const setTrash = t => localStorage.setItem('np_trash', JSON.stringify(t));

document.getElementById('fldBody').addEventListener('click', e => {
  const btn = e.target.closest('.draft-del');
  if (!btn) return;
  e.stopImmediatePropagation(); e.stopPropagation();
  const id = +btn.dataset.del;
  const drafts = getDrafts();
  const item = drafts.find(d => d.id === id);
  if (item) {
    const trash = getTrash();
    trash.unshift(item);
    setTrash(trash);
    setDrafts(drafts.filter(d => d.id !== id));
    renderDrafts();
    showToast('Moved to Trash');
  }
}, true);
const trModal = document.getElementById('trashModal');
const trBody = document.getElementById('trBody');

function renderTrash() {
  const list = getTrash();
  if (!list.length) { trBody.innerHTML = '<div class="tr-none">Trash khali hai</div>'; return; }
  trBody.innerHTML = list.map(t => `<div class="tr-card">
    <div class="tr-head"><h4>${t.title}</h4><span class="tr-tag">${t.cat}</span></div>
    <div class="tr-prev">${t.preview}</div>
    <div class="tr-actions">
      <button class="tr-act tr-rec" data-rec="${t.id}"><i class="ri-arrow-go-back-line"></i> Recover</button>
      <button class="tr-act tr-del" data-perm="${t.id}"><i class="ri-delete-bin-6-fill"></i> Delete</button>
    </div>
  </div>`).join('');

  trBody.querySelectorAll('[data-rec]').forEach(b => b.onclick = () => {
    const id = +b.dataset.rec, list = getTrash(), item = list.find(x => x.id === id);
    if (!item) return;
    const d = getDrafts(); d.unshift(item); setDrafts(d);
    setTrash(list.filter(x => x.id !== id));
    renderTrash(); showToast('Restored to Drafts');
  });

  trBody.querySelectorAll('[data-perm]').forEach(b => b.onclick = () => {
    setTrash(getTrash().filter(x => x.id !== +b.dataset.perm));
    renderTrash(); showToast('Permanently Deleted');
  });
}

document.querySelectorAll('.quick-grid .q-card')[3].onclick = () => { renderTrash(); trModal.classList.add('show'); };
document.getElementById('trBack').onclick = () => trModal.classList.remove('show');
document.getElementById('trEmptyAll').onclick = () => {
  if (!getTrash().length) return;
  setTrash([]); renderTrash(); showToast('Trash Emptied');
};
