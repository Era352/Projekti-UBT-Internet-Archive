function filterLooks(category, clickedBtn) {
  const buttons = document.querySelectorAll('.filter-bar .filter-btn');
  buttons.forEach((btn) => btn.classList.remove('active'));
  if (clickedBtn) {
    clickedBtn.classList.add('active');
  }

  const cards = document.querySelectorAll('#runwayGrid .look-card');
  cards.forEach((card) => {
    const cardCategory = card.dataset.category;
    const shouldShow = category === 'all' || cardCategory === category;
    card.style.display = shouldShow ? '' : 'none';
  });
}

function triggerFlash() {
  const flash = document.getElementById('flashoverlay');
  if (!flash) return;
  flash.classList.remove('is-flashing');
  void flash.offsetWidth;
  flash.classList.add('is-flashing');
}

document.addEventListener('DOMContentLoaded', () => {
  const activeBtn = document.querySelector('.filter-bar .filter-btn.active');
  if (activeBtn) {
    filterLooks(activeBtn.dataset.filter || 'all', activeBtn);
  }
});