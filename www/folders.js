document.body.insertAdjacentHTML('beforeend', `
<div id="foldersModal" class="fld-modal">
  <div class="fld-top">
    <div class="fld-back" id="fldBack"><i class="ri-arrow-left-s-line"></i></div>
    <h2 class="fld-title" id="fldHeading">My <span>Folders</span></h2>
  </div>
  <div id="fldBody"></div>
</div>
<div id="npToast" class="np-toast"></div>`);

let currentDraftId = null, inDraftList = false;
const getDrafts = () => JSON.parse(localStorage.getItem('np_drafts') || '[]');
const setDrafts = d => localStorage.setItem('np_drafts', JSON.stringify(d));

function showToast(msg) {
  const t = document.getElementById('npToast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}
const titleInp = document.querySelector('.title-box input');
const edBox = () => document.getElementById('noteEditor');
const getCat = () => document.querySelector('.cat-item.active span')?.textContent || 'General';

function clearEd() {
  currentDraftId = null; titleInp.value = ''; edBox().innerHTML = '';
}
document.querySelector('.fab').addEventListener('click', clearEd);
document.querySelector('.q-card').addEventListener('click', clearEd);

document.getElementById('closeEditor').addEventListener('click', () => {
  const title = titleInp.value.trim(), html = edBox().innerHTML.trim(), txt = edBox().innerText.trim();
  if (!title && !txt) return;
  let drafts = getDrafts();
  const item = {
    id: currentDraftId || Date.now(), title: title || 'Untitled Draft',
    html, preview: txt || 'No content...', cat: getCat(),
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
  drafts = drafts.filter(d => d.id !== item.id);
  drafts.unshift(item);
  setDrafts(drafts);
  showToast('Saved to Drafts');
});

document.querySelector('.save-pill').addEventListener('click', () => {
  if (currentDraftId) setDrafts(getDrafts().filter(d => d.id !== currentDraftId));
  document.getElementById('editorModal').classList.remove('show');
  clearEd(); showToast('Note Saved!');
});
const fldModal = document.getElementById('foldersModal');
const fldBody = document.getElementById('fldBody');
const fldHead = document.getElementById('fldHeading');

function renderFolders() {
  inDraftList = false; fldHead.innerHTML = 'My <span>Folders</span>';
  const count = getDrafts().length;
  fldBody.innerHTML = `<div class="fld-card" id="openDrafts">
    <div class="fld-left"><div class="fld-ic"><i class="ri-draft-fill"></i></div>
      <div class="fld-info"><b>Drafts</b><small>${count} unsaved note${count === 1 ? '' : 's'}</small></div>
    </div><i class="ri-arrow-right-s-line" style="color:#8c8c96;font-size:20px;"></i></div>`;
  document.getElementById('openDrafts').onclick = renderDrafts;
}

function renderDrafts() {
  inDraftList = true; fldHead.innerHTML = 'Draft <span>Notes</span>';
  const drafts = getDrafts();
  if (!drafts.length) { fldBody.innerHTML = '<div class="fld-empty">Abhi koi draft note nahi hai</div>'; return; }
  fldBody.innerHTML = drafts.map(d => `<div class="draft-card" data-id="${d.id}">
    <div class="draft-head"><h4>${d.title}</h4><i class="ri-delete-bin-6-line draft-del" data-del="${d.id}"></i></div>
    <div class="draft-prev">${d.preview}</div>
    <div class="draft-foot"><span><i class="ri-time-line"></i> ${d.time}</span><span class="draft-tag">${d.cat}</span></div>
  </div>`).join('');
  fldBody.querySelectorAll('.draft-card').forEach(c => c.onclick = () => openDraft(+c.dataset.id));
  fldBody.querySelectorAll('.draft-del').forEach(b => b.onclick = e => {
    e.stopPropagation(); setDrafts(getDrafts().filter(d => d.id !== +b.dataset.del)); renderDrafts();
  });
}

function openDraft(id) {
  const d = getDrafts().find(x => x.id === id);
  if (!d) return;
  currentDraftId = d.id; titleInp.value = d.title === 'Untitled Draft' ? '' : d.title;
  edBox().innerHTML = d.html;
  document.querySelectorAll('.cat-item').forEach(c => c.classList.toggle('active', c.querySelector('span').textContent === d.cat));
  fldModal.classList.remove('show'); document.getElementById('editorModal').classList.add('show');
}

const openFld = () => { renderFolders(); fldModal.classList.add('show'); };
document.querySelectorAll('.bottom-nav .nav-item')[1].onclick = openFld;
document.querySelectorAll('.quick-grid .q-card')[1].onclick = openFld;
document.getElementById('fldBack').onclick = () => inDraftList ? renderFolders() : fldModal.classList.remove('show');
