const oldArea = document.querySelector('.ed-area');
const editor = document.createElement('div');
editor.id = 'noteEditor';
editor.className = 'ed-area';
editor.contentEditable = 'true';
editor.dataset.placeholder = 'Start writing your note...';
oldArea.replaceWith(editor);

editor.addEventListener('input', () => {
  if (editor.innerHTML === '<br>') editor.innerHTML = '';
});
const cmds = [
  'bold', 'italic', 'underline', 'strikeThrough',
  'insertUnorderedList', 'insertOrderedList', 'undo', 'redo'
];
const btns = document.querySelectorAll('.ed-toolbar button');

function syncToolbar() {
  btns.forEach((b, i) => {
    if (i < 6) b.classList.toggle('active', document.queryCommandState(cmds[i]));
  });
}

btns.forEach((btn, i) => {
  btn.addEventListener('mousedown', e => e.preventDefault());
  btn.addEventListener('click', () => {
    editor.focus();
    document.execCommand(cmds[i], false, null);
    syncToolbar();
  });
});

editor.addEventListener('keyup', syncToolbar);
editor.addEventListener('mouseup', syncToolbar);
