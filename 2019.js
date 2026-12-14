const STORAGE_KEY_2019 = 'safespace_2019_stories';

const defaultStories = [
  {
    id: '01',
    title: 'The Second Knock',
    tag: 'late-night',
    meta: '02:14 AM · ENTRY #01',
    body: [
      'I lived alone on the fourth floor with a single deadbolt and a hallway mirror that faced the front door.',
      'At 2:14 AM, two sharp knocks came from the wood. I waited thirty seconds—no footsteps outside, no elevator chime.',
      'When I checked the mirror, the hall behind me was empty, except the safety chain had already swung gently against the frame.'
    ]
  },
  {
    id: '02',
    title: 'The Room That Wasn’t on the Lease',
    tag: 'apartment',
    meta: '03:40 AM · ENTRY #02',
    body: [
      'Every Tuesday around three in the morning, the radiator in the spare closet clicked twice like someone setting down a glass.',
      'I finally opened the door with a flashlight and found a narrow ventilation shaft behind a false panel—and a fresh set of boot prints pressed into the dust facing outward.'
    ]
  },
  {
    id: '03',
    title: 'Unread Draft from My Own Phone',
    tag: 'unexplained',
    meta: '01:52 AM · ENTRY #03',
    body: [
      'I fell asleep with my phone face-down on the nightstand and woke up to the screen dimly lit on the Notes app.',
      'There was a single line typed out that I never wrote: "Stop pretending you’re asleep when the floor creaks."'
    ]
  }
];

let activeTag = 'all';

function loadStories() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_2019);
    return saved ? JSON.parse(saved) : [...defaultStories];
  } catch {
    return [...defaultStories];
  }
}

function saveStories(list) {
  try {
    localStorage.setItem(STORAGE_KEY_2019, JSON.stringify(list));
  } catch {
   
  }
}

function renderStories() {
  const grid = document.getElementById('storiesGrid');
  if (!grid) return;

  const stories = loadStories();
  const filtered = activeTag === 'all'
    ? stories
    : stories.filter(item => item.tag === activeTag);

  grid.innerHTML = filtered
    .map(item => {
      const firstLine = Array.isArray(item.body) ? item.body[0] : item.body;
      return `
        <article class="story-card" onclick="openStoryById('${item.id}')">
          <div class="story-top-meta">
            <span class="story-tag">${item.tag.replace('-', ' ')}</span>
            <span class="mono-time">${item.meta}</span>
          </div>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p class="story-excerpt">${escapeHtml(firstLine)}</p>
          </div>
          <span class="read-trigger">Read entry →</span>
        </article>
      `;
    })
    .join('');
}

function openStoryById(id) {
  const story = loadStories().find(s => s.id === id);
  if (!story) return;

  document.getElementById('modalTag').textContent = story.tag.replace('-', ' ').toUpperCase();
  document.getElementById('modalMeta').textContent = story.meta;
  document.getElementById('modalTitle').textContent = story.title;

  const paragraphs = Array.isArray(story.body) ? story.body : [story.body];
  document.getElementById('modalBody').innerHTML = paragraphs
    .map(p => `<p>${escapeHtml(p)}</p>`)
    .join('');

  document.getElementById('storyModal').classList.add('is-open');
}

function closeStoryModal(event, force = false) {
  if (force || event.target.id === 'storyModal') {
    document.getElementById('storyModal').classList.remove('is-open');
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

document.querySelectorAll('.tag-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeTag = btn.dataset.tag;
    document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderStories();
  });
});


const submitPanel = document.getElementById('submitPanel');
const openSubmitBtn = document.getElementById('openSubmitBtn');
const closeSubmitBtn = document.getElementById('closeSubmitBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const storyForm = document.getElementById('storyForm');

if (openSubmitBtn && submitPanel) {
  openSubmitBtn.addEventListener('click', () => {
    submitPanel.hidden = !submitPanel.hidden;
    if (!submitPanel.hidden) {
      document.getElementById('storyTitleInput')?.focus();
    }
  });
}

if (closeSubmitBtn && submitPanel) {
  closeSubmitBtn.addEventListener('click', () => {
    submitPanel.hidden = true;
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener('click', e => closeStoryModal(e, true));
}

if (storyForm) {
  storyForm.addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('storyTitleInput').value.trim();
    const tag = document.getElementById('storyTagSelect').value;
    const customTime = document.getElementById('storyTimeInput').value.trim();
    const rawBody = document.getElementById('storyBodyInput').value.trim();

    if (!title || !rawBody) return;

    const existing = loadStories();
    const nextNum = String(existing.length + 1).padStart(2, '0');
    const paragraphs = rawBody.split(/\n+/).filter(Boolean);

    const newEntry = {
      id: `${Date.now()}`,
      title,
      tag,
      meta: `${customTime || 'AFTER MIDNIGHT'} · ENTRY #${nextNum}`,
      body: paragraphs
    };

    existing.unshift(newEntry);
    saveStories(existing);
    storyForm.reset();
    submitPanel.hidden = true;
    renderStories();
  });
}

renderStories();