const srBar = document.querySelector('.search-bar');
const srInput = srBar.querySelector('input');
const qGrid = document.querySelector('.quick-grid');
const nList = document.querySelector('.notes-list');

srBar.querySelector('.ri-equalizer-line').insertAdjacentHTML('beforebegin', '<i class="ri-close-circle-fill sr-clear" id="srClear"></i>');
srBar.insertAdjacentHTML('afterend', '<div id="searchResults" class="sr-box"></div>');

const srClear = document.getElementById('srClear');
const srBox = document.getElementById('searchResults');

document.querySelector('.top-right .ri-search-line').onclick = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  srInput.focus();
};

function getAllNotes() {
  const all = [];
  document.querySelectorAll('.notes-list .note-card').forEach((c, i) => {
    const title = c.querySelector('h3')?.innerText.trim() || 'Untitled';
    const preview = (c.querySelector('.note-text') || c.querySelector('.todo'))?.innerText.trim() || '';
    const cat = c.querySelector('.badge')?.innerText.trim() || 'General';
    all.push({ id: i, title, preview, cat, src: 'Home' });
  });
  if (typeof getDrafts === 'function') {
    getDrafts().forEach(d => all.push({ id: d.id, title: d.title, preview: d.preview, cat: d.cat, src: 'Draft' }));
  }
  if (typeof getTrash === 'function') {
    getTrash().forEach(t => all.push({ id: t.id, title: t.title, preview: t.preview, cat: t.cat, src: 'Trash' }));
  }
  return all;
}
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

function runSearch() {
  const q = srInput.value.trim().toLowerCase();
  if (!q) {
    srClear.classList.remove('show'); srBox.classList.remove('show');
    qGrid.style.display = ''; nList.style.display = '';
    return;
  }
  srClear.classList.add('show'); srBox.classList.add('show');
  qGrid.style.display = 'none'; nList.style.display = 'none';

  const hits = getAllNotes().filter(n =>
    n.title.toLowerCase().includes(q) || n.preview.toLowerCase().includes(q) || n.cat.toLowerCase().includes(q)
  );
  if (!hits.length) {
    srBox.innerHTML = `<div class="sr-empty">"${esc(srInput.value.trim())}" naam ka koi note nahi mila</div>`;
    return;
  }
  srBox.innerHTML = `<div class="sr-count">${hits.length} note${hits.length === 1 ? '' : 's'} mil gaye</div>` +
    hits.map((n, idx) => `<div class="sr-card" data-idx="${idx}">
      <div class="sr-head"><h4>${esc(n.title)}</h4><span class="sr-src src-${n.src.toLowerCase()}">${n.src}</span></div>
      <div class="sr-prev">${esc(n.preview)}</div>
      <div class="sr-foot"><span class="sr-cat">Category: ${esc(n.cat)}</span><i class="ri-arrow-right-s-line" style="color:#8c8c96;"></i></div>
    </div>`).join('');

  srBox.querySelectorAll('.sr-card').forEach(card => card.onclick = () => {
    const item = hits[+card.dataset.idx];
    if (item.src === 'Draft' && typeof openDraft === 'function') { openDraft(item.id); }
    else if (item.src === 'Trash' && typeof renderTrash === 'function') { renderTrash(); trModal.classList.add('show'); }
    else {
      if (typeof currentDraftId !== 'undefined') currentDraftId = null;
      titleInp.value = item.title; edBox().innerText = item.preview;
      document.getElementById('editorModal').classList.add('show');
    }
  });
}

srInput.addEventListener('input', runSearch);
srClear.onclick = () => { srInput.value = ''; runSearch(); };
