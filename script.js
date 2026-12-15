const dialog = document.querySelector('#confirm');

document.querySelector('#delete').addEventListener('click', () => dialog.showModal());

dialog.addEventListener('close', () => {
  // empty when the window was closed with Esc
  document.querySelector('#answer').textContent = dialog.returnValue || 'closed with Esc';
  dialog.returnValue = '';
});
