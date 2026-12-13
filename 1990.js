// Toggle Turbo Mode shadow accent on hero and cards
function toggleTurbo() {
  document.body.classList.toggle('turbo-active');
}

// Filter 90s Vault cards by data-category
function filterVault(category, clickedBtn) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  clickedBtn.classList.add('active');

  const cards = document.querySelectorAll('.retro-card');
  cards.forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}