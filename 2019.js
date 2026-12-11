const CHANNEL_META = {
    'general-feed': {
        type: 'feed',
        desc: 'Curated 2019 aesthetic drops, flex culture & insider threads'
    },
    'luxury-drops': {
        type: 'feed',
        desc: 'Limited releases, walnut & minimalist interiors, private lookbooks'
    },
    'glitch-rumors': {
        type: 'feed',
        desc: 'VIP-only leaks: what is hiding behind the 2019 curated feed'
    },
    'afterhours-chat': {
        type: 'chat',
        desc: 'Real-time late-night lounge · Slow mode off'
    },
    'vibe-check': {
        type: 'chat',
        desc: 'Rate outfits, playlists, and 2019 nostalgia drops'
    }
};

let postsData = [
    {
        id: 101,
        channel: 'general-feed',
        author: 'vespera_arch',
        time: '3h ago',
        flair: 'TREND',
        title: 'Why 2019 minimalist luxury felt untouchable before everything changed',
        body: 'Airy editorial grids, effortless AirPods flexes, and private invite-only drops—everyone looked rich on the timeline while the real conversations happened in locked Discord servers.',
        votes: 428,
        userVote: 0,
        comments: [
            { author: 'kuro_019', text: 'The contrast between glossy IG grids and 2am Discord voice channels was peak 2019.' },
            { author: 'geonu.wav', text: 'Honestly the aesthetic still holds up when you strip away the clout chasing.' }
        ]
    },
    {
        id: 102,
        channel: 'glitch-rumors',
        author: 'glitch_observer',
        time: '1h ago',
        flair: 'GLITCH',
        title: '[VIP] Notice how the top 5 accounts all posted the exact same penthouse view at 02:14 AM?',
        body: 'Checked the EXIF timestamps and background reflections—none of them were in Seoul that night. Someone is feeding them pre-rendered lifestyle assets.',
        votes: 892,
        userVote: 1,
        comments: [
            { author: 'joomi_edit', text: 'Wait—check the reflection in the grid window on slide 3. That room is completely empty.' }
        ]
    },
    {
        id: 103,
        channel: 'luxury-drops',
        author: 'geonu.wav',
        time: '5h ago',
        flair: 'OC',
        title: 'Edition of One: Smoked walnut credenza & late-night vinyl setup',
        body: 'Keeping negative space around low-profile furniture makes a small apartment feel like a private gallery.',
        votes: 315,
        userVote: 0,
        comments: []
    }
];

const chatLogs = {
    'afterhours-chat': [
        { author: 'geonu.wav', color: '#d9a77c', time: 'Today at 12:18 AM', text: 'Just queued the midnight ambient mix. Who is still awake?' },
        { author: 'joomi_edit', color: '#e07a9a', time: 'Today at 12:21 AM', text: 'Me—still tweaking the layout for the insider dossier.' },
        { author: 'glitch_observer', color: '#5865f2', time: 'Today at 12:24 AM', text: 'Check #glitch-rumors before the mods lock the thread.' }
    ],
    'vibe-check': [
        { author: 'kuro_019', color: '#43b581', time: 'Today at 11:45 PM', text: '2019 Blurple vs. Dark Walnut Luxury—honestly toggling between both is undefeated.' }
    ]
};

const MEMBER_PROFILES = {
    geonu: { name: 'geonu.wav', tag: '#2019 · FOUNDER', color: '#d9a77c', bio: 'Late-night vinyl sets, minimalist spaces, and private invites.' },
    joomi: { name: 'joomi_edit', tag: '#0412 · FOUNDER', color: '#e07a9a', bio: 'Visual producer & curator. Always working past midnight.' },
    vespera: { name: 'vespera_arch', tag: '#0001 · MODERATOR', color: '#7289da', bio: 'Cataloging architectural silhouettes and 2019 web history.' },
    kuro: { name: 'kuro_019', tag: '#1999 · INSIDER', color: '#43b581', bio: 'Here for the aesthetic drops and late-night threads.' },
    null: { name: 'glitch_observer', tag: '#0000 · UNVERIFIED', color: '#5865f2', bio: 'Tracking anomalies behind the curated feed.' }
};

let activeChannel = 'general-feed';
let activeSort = 'hot';

const postsContainer = document.getElementById('postsContainer');
const feedViewport = document.getElementById('feedViewport');
const chatViewport = document.getElementById('chatViewport');
const chatMessages = document.getElementById('chatMessages');

function renderPosts() {
    if (!postsContainer) return;

    let filtered = postsData.filter(p =>
        activeChannel === 'general-feed' ? true : p.channel === activeChannel
    );

    if (activeSort === 'new') {
        filtered = [...filtered].sort((a, b) => b.id - a.id);
    } else if (activeSort === 'top') {
        filtered = [...filtered].sort((a, b) => b.votes - a.votes);
    }

    postsContainer.innerHTML = '';

    filtered.forEach(post => {
        const card = document.createElement('article');
        card.className = 'post-card';

        card.innerHTML = `
            <div class="vote-rail">
                <button class="vote-btn ${post.userVote === 1 ? 'is-upvoted' : ''}" data-action="up" data-id="${post.id}">▲</button>
                <span class="vote-count">${post.votes}</span>
                <button class="vote-btn ${post.userVote === -1 ? 'is-downvoted' : ''}" data-action="down" data-id="${post.id}">▼</button>
            </div>
            <div class="post-body-col">
                <div class="post-meta-row">
                    <span class="flair-tag">${post.flair}</span>
                    <span>Posted by <strong>u/${post.author}</strong></span>
                    <span>• ${post.time}</span>
                </div>
                <h3 class="post-title">${escapeHtml(post.title)}</h3>
                ${post.body ? `<p class="post-excerpt">${escapeHtml(post.body)}</p>` : ''}
                <div class="post-footer-actions">
                    <button class="post-action-btn" data-action="toggle-comments" data-id="${post.id}">
                        💬 ${post.comments.length} Comments
                    </button>
                    <button class="post-action-btn" data-action="share" data-id="${post.id}">
                        ↗ Share
                    </button>
                </div>
                <div class="comments-drawer" id="comments-${post.id}">
                    <div class="comment-list">
                        ${post.comments.map(c => `
                            <div class="comment-item">
                                <div class="comment-author">u/${escapeHtml(c.author)}</div>
                                <div class="comment-text">${escapeHtml(c.text)}</div>
                            </div>
                        `).join('')}
                    </div>
                    <form class="comment-reply-form" data-id="${post.id}">
                        <input type="text" placeholder="Add a comment to this thread..." required />
                        <button type="submit">Reply</button>
                    </form>
                </div>
            </div>
        `;

        postsContainer.appendChild(card);
    });
}

function renderChat(channel) {
    const messages = chatLogs[channel] || [];
    chatMessages.innerHTML = messages.map(m => `
        <div class="chat-row">
            <div class="avatar-circle small" style="--av-bg: ${m.color};">${m.author[0].toUpperCase()}</div>
            <div>
                <div class="chat-bubble-header">
                    <span class="chat-author" style="color: ${m.color};">${escapeHtml(m.author)}</span>
                    <span class="chat-time">${m.time}</span>
                </div>
                <p class="chat-text">${escapeHtml(m.text)}</p>
            </div>
        </div>
    `).join('');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Channel Switching
document.querySelectorAll('.channel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.channel-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        activeChannel = btn.dataset.channel;
        const meta = CHANNEL_META[activeChannel];

        document.getElementById('activeChannelName').textContent = activeChannel;
        document.getElementById('activeChannelDesc').textContent = meta.desc;

        if (meta.type === 'chat') {
            feedViewport.classList.remove('is-active');
            chatViewport.classList.add('is-active');
            document.getElementById('chatInput').placeholder = `Message #${activeChannel}...`;
            renderChat(activeChannel);
        } else {
            chatViewport.classList.remove('is-active');
            feedViewport.classList.add('is-active');
            renderPosts();
        }
    });
});

// Create Post
document.getElementById('postComposer').addEventListener('submit', (e) => {
    e.preventDefault();
    const titleEl = document.getElementById('postTitleInput');
    const bodyEl = document.getElementById('postBodyInput');
    const flairEl = document.getElementById('postFlairSelect');

    if (!titleEl.value.trim()) return;

    postsData.unshift({
        id: Date.now(),
        channel: activeChannel,
        author: 'you_2019',
        time: 'Just now',
        flair: flairEl.value,
        title: titleEl.value.trim(),
        body: bodyEl.value.trim(),
        votes: 1,
        userVote: 1,
        comments: []
    });

    titleEl.value = '';
    bodyEl.value = '';
    renderPosts();
});

// Upvote, Downvote, Comments & Replies
postsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    const post = postsData.find(p => p.id === id);
    if (!post) return;

    if (action === 'up') {
        post.votes += post.userVote === 1 ? -1 : (post.userVote === -1 ? 2 : 1);
        post.userVote = post.userVote === 1 ? 0 : 1;
        renderPosts();
    } else if (action === 'down') {
        post.votes += post.userVote === -1 ? 1 : (post.userVote === 1 ? -2 : -1);
        post.userVote = post.userVote === -1 ? 0 : -1;
        renderPosts();
    } else if (action === 'toggle-comments') {
        const drawer = document.getElementById(`comments-${id}`);
        if (drawer) drawer.classList.toggle('is-open');
    } else if (action === 'share') {
        btn.textContent = '✓ Link Copied';
        setTimeout(() => { btn.textContent = '↗ Share'; }, 1400);
    }
});

postsContainer.addEventListener('submit', (e) => {
    const form = e.target.closest('.comment-reply-form');
    if (!form) return;
    e.preventDefault();

    const id = Number(form.dataset.id);
    const input = form.querySelector('input');
    const post = postsData.find(p => p.id === id);
    if (!post || !input.value.trim()) return;

    post.comments.push({ author: 'you_2019', text: input.value.trim() });
    renderPosts();
    const drawer = document.getElementById(`comments-${id}`);
    if (drawer) drawer.classList.add('is-open');
});

// Sort Pills
document.querySelectorAll('.sort-pill').forEach(pill => {
    pill.addEventListener('click', () => {
        document.querySelectorAll('.sort-pill').forEach(p => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        activeSort = pill.dataset.sort;
        renderPosts();
    });
});

// Discord Live Chat Send
document.getElementById('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    if (!input.value.trim()) return;

    if (!chatLogs[activeChannel]) chatLogs[activeChannel] = [];
    chatLogs[activeChannel].push({
        author: 'you_2019',
        color: '#7289da',
        time: 'Just now',
        text: input.value.trim()
    });

    input.value = '';
    renderChat(activeChannel);
});

// Skin Toggle: 2019 Blurple <-> Dark Luxury
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeLabel = document.getElementById('themeLabel');

themeToggleBtn.addEventListener('click', () => {
    const html = document.documentElement;
    const isLuxury = html.getAttribute('data-theme') === 'dark-luxury';
    html.setAttribute('data-theme', isLuxury ? 'classic-2019' : 'dark-luxury');
    themeLabel.textContent = isLuxury ? 'Skin: 2019 Blurple' : 'Skin: Dark Luxury';
});

// Custom Status Cycler
const statuses = ['curating luxury ✨', 'vibe check passed', 'do not disturb 🌙', 'in the insider lounge'];
let statusIdx = 0;
document.getElementById('cycleStatusBtn').addEventListener('click', () => {
    statusIdx = (statusIdx + 1) % statuses.length;
    document.getElementById('userStatusText').textContent = statuses[statusIdx];
});

// Member Profile Popout
const popout = document.getElementById('profilePopout');
document.querySelectorAll('.member-row').forEach(row => {
    row.addEventListener('click', () => {
        const data = MEMBER_PROFILES[row.dataset.member];
        if (!data) return;
        document.getElementById('popoutName').textContent = data.name;
        document.getElementById('popoutTag').textContent = data.tag;
        document.getElementById('popoutBio').textContent = data.bio;
        document.getElementById('popoutAvatar').textContent = data.name[0].toUpperCase();
        document.getElementById('popoutBanner').style.backgroundColor = data.color;
        popout.classList.add('is-open');
    });
});

document.getElementById('closePopoutBtn').addEventListener('click', () => {
    popout.classList.remove('is-open');
});

// Initial Render
renderPosts();