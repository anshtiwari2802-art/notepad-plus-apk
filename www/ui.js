const modal = document.getElementById('editorModal');
const drawer = document.getElementById('catDrawer');
document.querySelector('.fab').onclick = () => modal.classList.add('show');
document.querySelector('.q-card').onclick = () => modal.classList.add('show');
document.getElementById('closeEditor').onclick = () => modal.classList.remove('show');
document.getElementById('drawerHandle').onclick = () => drawer.classList.toggle('closed');
document.querySelectorAll('.cat-item').forEach(item => {
  item.onclick = () => {
    document.querySelectorAll('.cat-item').forEach(c => c.classList.remove('active'));
    item.classList.add('active');
  };
});
