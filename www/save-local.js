const oldSv = document.querySelector('.save-pill');
const newSv = oldSv.cloneNode(true);
oldSv.replaceWith(newSv);

newSv.onclick = async () => {
  const t = titleInp.value.trim(), b = edBox().innerText.trim();
  if (!t && !b) { showToast('Pehle kuch likho'); return; }
  let name = (t || 'Note_' + Date.now().toString().slice(-4)).replace(/[\\/:*?"<>|]/g, '_') + '.txt';
  const text = t ? t + '\n\n' + b : b;
  try {
    if (window.Capacitor?.Plugins?.Filesystem) {
      await window.Capacitor.Plugins.Filesystem.writeFile({
        path: 'NotepadPlus/' + name, data: text, directory: 'DOCUMENTS', encoding: 'utf8', recursive: true
      });
      showToast('Saved in Documents/NotepadPlus');
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
      a.download = name; a.click(); showToast('Downloaded: ' + name);
    }
    if (typeof currentDraftId !== 'undefined' && currentDraftId) setDrafts(getDrafts().filter(d => d.id !== currentDraftId));
    document.getElementById('editorModal').classList.remove('show'); clearEd();
  } catch (e) { showToast('Save error: ' + e.message); }
};
