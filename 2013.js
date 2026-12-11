const SPREADS = {
    cover: {
        section: 'COVER STORY',
        readTime: '4 MIN READ · OCT 2013',
        headline: 'The Flat Glass Transition: Why 2013 Felt Like Switching Lights On in a Dark Room',
        deck: 'Between skeuomorphic buttons, six-second video loops, and sudden questions about digital privacy, 2013 rewired how the web looked and felt.',
        quote: '“Everything went flat overnight—no more stitched leather, no more glass reflections, just pure color and type.”',
        tiles: ['2013', 'FLAT // GRID', 'NO BEVELS'],
        colors: ['#18181b', '#2980b9', '#16a085'],
        paragraphs: [
            'In 2013, the internet stood right on a seam. One browser tab still felt like a physical desk—glossy buttons, drop shadows, faux-leather textures, and heavy skeuomorphic details—while the next tab opened into crisp solid color blocks, thin hairline borders, and wide-open sans-serif type.',
            'Long-scrolling single-page sites, parallax depth, and clean three-column grids replaced cluttered portals. People didn’t just click links anymore; they scrolled through stories, reblogged monochrome frames, and watched six-second loops repeat until the punchline became muscle memory.',
            'Beneath the playful memes, indie-sleaze playlists, and bright flat tiles, 2013 also marked a turning point in how people thought about digital footprints and surveillance. Sharing everything felt effortless—until users started asking who was watching the feed and keeping the records.'
        ],
        traces: [
            '[TRACE LOG // 21:14 UTC] Editorial note: Designers in late 2013 argued fiercely over whether removing drop shadows made interfaces clearer or stripped away personality.',
            '[TRACE LOG // 22:08 UTC] Archival tag: #2013-web #flat-design #scroll-storytelling — zero stock photos required when typography and color blocks carry the grid.'
        ]
    },
    sound: {
        section: 'SOUND & NIGHT',
        readTime: '3 MIN READ · OCT 2013',
        headline: '6-Second Loops & Midnight Synth: The Rhythm of the 2013 Feed',
        deck: 'Short looping clips, midnight playlists, and Tumblr audio posts turned bite-sized moments into shared inside jokes.',
        quote: '“Six seconds was enough to set a mood, land a joke, or loop a bassline until morning.”',
        tiles: ['0:06 LOOP', 'SYNTH // 13', 'REBLOG'],
        colors: ['#e74c3c', '#18181b', '#2980b9'],
        paragraphs: [
            'Before minute-long feeds took over, six seconds forced a punchier rhythm. A camera pan, a sudden cut, or an unexpected sound effect had to land immediately before looping back to frame one.',
            'Late-night playlists—moody basslines, indie rock, and late-summer synth tracks—paired naturally with black-and-white graphics and minimalist status updates.'
        ],
        traces: [
            '[TRACE LOG // 01:12 UTC] Audio index: Loop duration capped at 6.0s; repeat cycle creates hypnotic recall.',
            '[TRACE LOG // 01:49 UTC] Note: Late-night reblogs peak between 23:30 and 02:30.'
        ]
    },
    flat: {
        section: 'INTERFACE & GRID',
        readTime: '3 MIN READ · NOV 2013',
        headline: 'Goodbye Bevels, Hello Grids: How Flat Design Took Over the Screen',
        deck: 'Solid hues, ghost buttons, and geometric sans-serifs stripped away texture in favor of pure structure.',
        quote: '“Clarity won out over ornament—flat surfaces let typography do the heavy lifting.”',
        tiles: ['GRID 12', 'GHOST BTN', 'SANS-SERIF'],
        colors: ['#16a085', '#18181b', '#e74c3c'],
        paragraphs: [
            'Flat design treated the screen as a clean typographic sheet rather than a miniature physical room. Outlined ghost buttons, crisp icons, and generous padding made layouts feel lighter and faster.',
            'Combined with full-bleed color bands and structured columns, a page could look editorial and modern using CSS alone.'
        ],
        traces: [
            '[TRACE LOG // 14:05 UTC] Style shift: Skeuomorphic gloss/bevels deprecated in favor of flat fills and hairline strokes.',
            '[TRACE LOG // 15:20 UTC] Typeface pairing: Geometric sans headers paired with clean body columns.'
        ]
    },
    trace: {
        section: 'PRIVACY & TRACE',
        readTime: '4 MIN READ · NOV 2013',
        headline: 'Who Keeps the Server Logs? Privacy After the Curtain Pulled Back',
        deck: '2013 made everyday users look closer at permissions, metadata, and what stays visible long after a post goes live.',
        quote: '“Nothing on the network truly disappears into thin air—every click leaves a footprint.”',
        tiles: ['LOGGED', 'METADATA', 'TRACE // ON'],
        colors: ['#18181b', '#e74c3c', '#2980b9'],
        paragraphs: [
            'The biggest cultural shift of 2013 wasn’t just visual—it was realizing how much quiet metadata travels alongside casual posts, messages, and bookmarks.',
            'Toggle Trace Notes in the top bar anytime to see how hidden margin notes can sit alongside or beneath the main text.'
        ],
        traces: [
            '[TRACE LOG // 19:02 UTC] Metadata check: Timestamps, referrers, and session state persist locally in memory.',
            '[TRACE LOG // 19:33 UTC] Tip: Click "Trace Notes" in the header to inspect margin layers across any spread.'
        ]
    }
};

let currentSpreadKey = 'cover';

const articleSectionTag = document.getElementById('articleSectionTag');
const articleReadTime = document.getElementById('articleReadTime');
const articleHeadline = document.getElementById('articleHeadline');
const articleDeck = document.getElementById('articleDeck');
const articleBody = document.getElementById('articleBody');
const featuredQuote = document.getElementById('featuredQuote');
const notesList = document.getElementById('notesList');
const notesCount = document.getElementById('notesCount');

function renderSpread(key) {
    const spread = SPREADS[key];
    if (!spread) return;
    currentSpreadKey = key;

    articleSectionTag.textContent = spread.section;
    articleReadTime.textContent = spread.readTime;
    articleHeadline.textContent = spread.headline;
    articleDeck.textContent = spread.deck;
    featuredQuote.textContent = spread.quote;

    // Update 3-tile flat banner
    const tiles = document.querySelectorAll('#articleBanner .tile-block');
    tiles.forEach((tile, idx) => {
        if (spread.tiles[idx]) tile.textContent = spread.tiles[idx];
        if (spread.colors[idx]) tile.style.backgroundColor = spread.colors[idx];
    });

    // Rebuild body paragraphs + trace callouts
    const p1 = `<p>${escapeHtml(spread.paragraphs[0])}</p>`;
    const t1 = `<div class="trace-callout" data-trace><strong>${escapeHtml(spread.traces[0])}</strong></div>`;
    const p2 = spread.paragraphs[1] ? `<p>${escapeHtml(spread.paragraphs[1])}</p>` : '';
    const t2 = spread.traces[1] ? `<div class="trace-callout" data-trace>${escapeHtml(spread.traces[1])}</div>` : '';
    const p3 = spread.paragraphs[2] ? `<p>${escapeHtml(spread.paragraphs[2])}</p>` : '';

    articleBody.innerHTML = `${p1}${t1}${p2}${t2}${p3}`;

    // Sync active tab & sidebar jump button
    document.querySelectorAll('.spread-tab').forEach(tab => {
        tab.classList.toggle('is-active', tab.dataset.spread === key);
    });
    document.querySelectorAll('#issueIndexList button').forEach(btn => {
        btn.classList.toggle('is-current', btn.dataset.jump === key);
    });
}

function addMarginaliaNote(text, author = 'anonymous') {
    const cleanText = text.trim();
    const cleanAuthor = (author || 'anonymous').trim();
    if (!cleanText) return;

    const card = document.createElement('div');
    card.className = 'note-card';
    card.innerHTML = `
        <p>${escapeHtml(cleanText)}</p>
        <span>${escapeHtml(cleanAuthor)} · just now</span>
    `;
    notesList.prepend(card);
    notesCount.textContent = String(notesList.children.length);
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Spread tabs & left index
document.querySelectorAll('.spread-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        renderSpread(tab.dataset.spread);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

document.querySelectorAll('#issueIndexList button').forEach(btn => {
    btn.addEventListener('click', () => {
        renderSpread(btn.dataset.jump);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Trace Notes toggle
const traceToggleBtn = document.getElementById('traceToggleBtn');
traceToggleBtn.addEventListener('click', () => {
    const enabled = document.body.classList.toggle('trace-enabled');
    traceToggleBtn.classList.toggle('is-active-trace', enabled);
    traceToggleBtn.setAttribute('aria-pressed', String(enabled));
    traceToggleBtn.lastElementChild.textContent = enabled ? 'Trace Notes: ON' : 'Trace Notes: OFF';
});

// Reblog headline quick button
document.getElementById('reblogHeadlineBtn').addEventListener('click', () => {
    const title = articleHeadline.textContent.trim();
    addMarginaliaNote(`Reblogged: “${title}”`, 'reblog_2013');
});

// Ask Drawer controls
const askDrawer = document.getElementById('askDrawer');
const askBackdrop = document.getElementById('askDrawerBackdrop');
const openAskDrawerBtn = document.getElementById('openAskDrawerBtn');
const closeAskDrawerBtn = document.getElementById('closeAskDrawerBtn');

function setAskDrawer(open) {
    askDrawer.classList.toggle('is-open', open);
    askBackdrop.classList.toggle('is-open', open);
    askDrawer.setAttribute('aria-hidden', String(!open));
}

openAskDrawerBtn.addEventListener('click', () => setAskDrawer(true));
closeAskDrawerBtn.addEventListener('click', () => setAskDrawer(false));
askBackdrop.addEventListener('click', () => setAskDrawer(false));

document.getElementById('askForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const authorInput = document.getElementById('askAuthorInput');
    const msgInput = document.getElementById('askMessageInput');
    addMarginaliaNote(msgInput.value, authorInput.value);
    msgInput.value = '';
    setAskDrawer(false);
});

// Scroll progress bar
const readProgressBar = document.getElementById('readProgressBar');
window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    readProgressBar.style.width = `${pct}%`;
}, { passive: true });

// Initial load
renderSpread('cover');