const photoDialog = document.querySelector('#fotografie');
const enlargedPhoto = photoDialog.querySelector('img');

if (typeof photoDialog.showModal === 'function') {
  document.querySelectorAll('.photo').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      enlargedPhoto.src = link.href;
      enlargedPhoto.alt = link.querySelector('img').alt;
      photoDialog.showModal();
    });
  });
}
