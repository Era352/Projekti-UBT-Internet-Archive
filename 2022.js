const STORAGE_KEY = 'streamvault_2022_history';
const TOTAL_SLIDES = 5;
let currentSlideIndex = 0;

const defaultHistory = [
  {
    title: 'Stranger Things (Season 4)',
    type: 'Series',
    meta: 'S4:E4 Dear Billy',
    time: 'Watched in 2022 Archive'
  },
  {
    title: 'The Batman',
    type: 'Movie',
    meta: 'Neo-Noir • 2h 56m',
    time: 'Watched in 2022 Archive'
  }
];

function getWatchHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [...defaultHistory];
  } catch {
    return [...defaultHistory];
  }
}

function saveWatchHistory(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    
  }
}

function goToSlide(index) {
  currentSlideIndex = ((index % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
  const track = document.getElementById('bannerTrack');
  if (track) {
    track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
  }

  document.querySelectorAll('#sliderDots .slider-dot').forEach((dot, idx) => {
    dot.classList.toggle('is-active', idx === currentSlideIndex);
  });
}

function moveSlide(step) {
  goToSlide(currentSlideIndex + step);
}

function goToView(viewId) {
  document.querySelectorAll('.screen').forEach((sec) => sec.classList.remove('is-active'));
  const target = document.getElementById(viewId);
  if (target) target.classList.add('is-active');

  const mainNav = document.getElementById('mainNav');
  if (mainNav) {
    mainNav.hidden = viewId === 'viewOpen';
  }

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.target === viewId);
  });

  if (viewId === 'viewHistory') {
    renderHistory();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterCards(gridId, category, btnEl) {
  const parent = btnEl.parentElement;
  if (parent) {
    parent.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('is-active'));
    btnEl.classList.add('is-active');
  }

  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.querySelectorAll('.media-card').forEach((card) => {
    const match = category === 'all' || card.dataset.cat === category;
    card.style.display = match ? 'block' : 'none';
  });
}

function watchTitle(title, type, meta) {
  const history = getWatchHistory();
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  history.unshift({
    title,
    type,
    meta,
    time: `Played today at ${now}`
  });

  saveWatchHistory(history);
  updateHistoryBadge();

  document.getElementById('playerType').textContent = `${type.toUpperCase()} // ADDED TO HISTORY`;
  document.getElementById('playerTitle').textContent = title;
  document.getElementById('playerMeta').textContent = meta;
  document.getElementById('playerModal').classList.add('is-open');
}

function closePlayerModal(event, force = false) {
  if (force || event.target.id === 'playerModal') {
    document.getElementById('playerModal').classList.remove('is-open');
  }
}

function updateHistoryBadge() {
  const badge = document.getElementById('historyBadge');
  if (badge) {
    badge.textContent = getWatchHistory().length;
  }
}

function renderHistory() {
  const list = document.getElementById('historyList');
  if (!list) return;
  const items = getWatchHistory();

  if (!items.length) {
    list.innerHTML = `
      <div class="empty-history">
        <p>Your 2022 watch history is empty. Click "Watch Movie" or "Watch Episode" on any title to log it here!</p>
      </div>
    `;
    return;
  }

  list.innerHTML = items
    .map(
      (item) => `
      <article class="history-item">
        <div class="history-item-left">
          <span class="type-pill ${item.type === 'Series' ? 'is-series' : ''}">${item.type}</span>
          <div>
            <h4>${item.title}</h4>
            <p>${item.meta}</p>
          </div>
        </div>
        <span class="history-time">${item.time}</span>
      </article>
    `
    )
    .join('');
}

function clearWatchHistory() {
  saveWatchHistory([]);
  updateHistoryBadge();
  renderHistory();
}

updateHistoryBadge();
goToSlide(0);