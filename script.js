'use strict';

const showModal = document.querySelectorAll('.show-modal');
const modal = document.querySelector('.modal');
const closeModal = document.querySelector('.close-modal');
const overlay = document.querySelector('.overlay');

document.body.addEventListener('click', e => {
  switch (e.target.classList[0]) {
    case 'show-modal':
      showModalWindow();
      break;
    case 'close-modal':
      closeModalWindow();
    default:
      break;
  }
});

function showModalWindow() {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
}

function closeModalWindow() {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
}

document.body.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModalWindow();
  }
});
