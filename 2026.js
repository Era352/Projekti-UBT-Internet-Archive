const filterPills = document.querySelectorAll('.filter-pill');
const productCards = document.querySelectorAll('.product-card');

function filterProductsByRoom(roomName) {
    filterPills.forEach(pill => {
        pill.classList.toggle('is-active', pill.dataset.room === roomName);
    });

    productCards.forEach(card => {
        card.classList.remove('is-highlighted');
        const matches = roomName === 'all' || card.dataset.room === roomName;
        card.style.display = matches ? 'block' : 'none';
    });
}

filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
        filterProductsByRoom(pill.dataset.room);
    });
});

function shopByRoom(roomName) {
    filterProductsByRoom(roomName);
    const shopSection = document.getElementById('shop');
    if (shopSection) {
        shopSection.scrollIntoView({ behavior: 'smooth' });
    }
}

const roomsTrack = document.getElementById('roomsTrack');
const slideSigns = document.querySelectorAll('.slide-sign');
const roomSlides = document.querySelectorAll('.room-slide-card');

slideSigns.forEach(sign => {
    sign.addEventListener('click', () => {
        const idx = Number(sign.dataset.slide);
        const targetSlide = roomSlides[idx];
        if (targetSlide && roomsTrack) {
            roomsTrack.scrollTo({
                left: targetSlide.offsetLeft - roomsTrack.offsetLeft,
                behavior: 'smooth'
            });
        }
        slideSigns.forEach(s => s.classList.remove('is-active'));
        sign.classList.add('is-active');
    });
});

if (roomsTrack) {
    roomsTrack.addEventListener('scroll', () => {
        let closestIdx = 0;
        let minDistance = Infinity;
        roomSlides.forEach((slide, idx) => {
            const dist = Math.abs(slide.getBoundingClientRect().left - roomsTrack.getBoundingClientRect().left);
            if (dist < minDistance) {
                minDistance = dist;
                closestIdx = idx;
            }
        });
        slideSigns.forEach((s, idx) => s.classList.toggle('is-active', idx === closestIdx));
    });
}

const aiFeed = document.getElementById('aiFeed');
const aiComposerForm = document.getElementById('aiComposerForm');
const aiPromptInput = document.getElementById('aiPromptInput');
const quickChips = document.querySelectorAll('.quick-chip');

function appendAgentMessage(sender, htmlText, isUser = false) {
    if (!aiFeed) return;
    const bubble = document.createElement('div');
    bubble.className = `ai-msg ${isUser ? 'is-user' : 'is-ai'}`;
    bubble.innerHTML = `<span class="msg-sender">${sender}</span><p>${htmlText}</p>`;
    aiFeed.appendChild(bubble);
    aiFeed.scrollTop = aiFeed.scrollHeight;
}

function respondToShoppingQuery(query) {
    const q = query.toLowerCase();

    if (q.includes('kitchen') || q.includes('dining') || q.includes('table')) {
        filterProductsByRoom('kitchen');
        return 'I filtered the catalog to <strong>Kitchen &amp; Dining</strong>. The <strong>Pebble Pedestal Table ($3,400)</strong> uses continuous laminated walnut so chairs tuck in without bulky legs.';
    }

    if (q.includes('bedroom') || q.includes('console') || q.includes('basalt')) {
        filterProductsByRoom('bedroom');
        return 'Filtered to <strong>Bedroom</strong>—check out the <strong>Monolith Relief Console ($2,890)</strong> with hand-carved basalt and hammered copper.';
    }

    if (q.includes('under') || q.includes('3,000') || q.includes('small') || q.includes('chair')) {
        filterProductsByRoom('living');
        return 'For compact footprints or under $3,000, I recommend the <strong>Curved Walnut Armchair ($2,180)</strong>—its open timber silhouette keeps small living rooms airy.';
    }

    filterProductsByRoom('all');
    return `Based on <em>"${query}"</em>, I suggest pairing the <strong>Kuro Slatted Credenza ($4,250)</strong> as your anchor piece with warm travertine or walnut accents.`;
}

if (aiComposerForm) {
    aiComposerForm.addEventListener('submit', e => {
        e.preventDefault();
        const text = aiPromptInput.value.trim();
        if (!text) return;
        appendAgentMessage('YOU', text, true);
        aiPromptInput.value = '';
        setTimeout(() => {
            appendAgentMessage('NOOK AI AGENT', respondToShoppingQuery(text), false);
        }, 200);
    });
}

quickChips.forEach(chip => {
    chip.addEventListener('click', () => {
        const prompt = chip.dataset.prompt;
        appendAgentMessage('YOU', prompt, true);
        setTimeout(() => {
            appendAgentMessage('NOOK AI AGENT', respondToShoppingQuery(prompt), false);
        }, 180);
    });
});

const globalSearchInput = document.getElementById('globalSearchInput');
const globalSearchBtn = document.getElementById('globalSearchBtn');
const openSignupBtn = document.getElementById('openSignupBtn');
const footerSignupForm = document.getElementById('footerSignupForm');

function runGlobalSearch() {
    if (!globalSearchInput) return;
    const term = globalSearchInput.value.trim().toLowerCase();
    if (!term) return;

    if (term.includes('kitchen')) {
        shopByRoom('kitchen');
        return;
    }
    if (term.includes('living')) {
        shopByRoom('living');
        return;
    }
    if (term.includes('bedroom')) {
        shopByRoom('bedroom');
        return;
    }
    if (term.includes('work') || term.includes('craft')) {
        document.getElementById('our-work')?.scrollIntoView({ behavior: 'smooth' });
        return;
    }
    if (term.includes('about')) {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        return;
    }

    filterProductsByRoom('all');
    productCards.forEach(card => {
        const keywords = (card.dataset.keywords || '') + ' ' + card.textContent.toLowerCase();
        const match = keywords.includes(term);
        card.style.display = match ? 'block' : 'none';
        card.classList.toggle('is-highlighted', match);
    });
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
}

if (globalSearchBtn) {
    globalSearchBtn.addEventListener('click', runGlobalSearch);
}
if (globalSearchInput) {
    globalSearchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') runGlobalSearch();
    });
}

if (openSignupBtn) {
    openSignupBtn.addEventListener('click', () => {
        document.getElementById('signupBox')?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('signupEmailInput')?.focus();
    });
}

if (footerSignupForm) {
    footerSignupForm.addEventListener('submit', e => {
        e.preventDefault();
        const emailInput = document.getElementById('signupEmailInput');
        if (emailInput && emailInput.value.trim()) {
            emailInput.value = '';
            emailInput.placeholder = 'Welcome to NOOK — subscribed!';
        }
    });
}