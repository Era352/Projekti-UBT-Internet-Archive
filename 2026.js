const viewIntro = document.getElementById('viewIntro');
const viewCollection = document.getElementById('viewCollection');
const viewStyles = document.getElementById('viewStyles');
const viewStylist = document.getElementById('viewStylist');

const enterBtn = document.getElementById('enterBtn');
const backToIntroBtn = document.getElementById('backToIntroBtn');
const toStylesBtn = document.getElementById('toStylesBtn');
const backToCollectionBtn = document.getElementById('backToCollectionBtn');
const stylesToIntroBtn = document.getElementById('stylesToIntroBtn');
const toStylistBtn = document.getElementById('toStylistBtn');
const backToStylesBtn = document.getElementById('backToStylesBtn');
const stylistToIntroBtn = document.getElementById('stylistToIntroBtn');

const workTrigger = document.getElementById('workTrigger');
const workTriggerLabel = document.getElementById('workTriggerLabel');
const hoverHint = document.getElementById('hoverHint');
const pageTwoB = document.getElementById('pageTwoB');

let isTwoBLocked = false;

function switchView(fromView, toView) {
    if (!fromView || !toView) return;
    fromView.classList.add('is-leaving');
    setTimeout(() => {
        fromView.classList.remove('is-active', 'is-leaving');
        toView.classList.add('is-active');
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, 420);
}

// View 1 <-> View 2
if (enterBtn) {
    enterBtn.addEventListener('click', () => switchView(viewIntro, viewCollection));
}

if (backToIntroBtn) {
    backToIntroBtn.addEventListener('click', () => {
        isTwoBLocked = false;
        syncTwoBState(false);
        switchView(viewCollection, viewIntro);
    });
}

// View 2 <-> View 3
if (toStylesBtn) {
    toStylesBtn.addEventListener('click', () => {
        isTwoBLocked = false;
        syncTwoBState(false);
        switchView(viewCollection, viewStyles);
    });
}

if (backToCollectionBtn) {
    backToCollectionBtn.addEventListener('click', () => switchView(viewStyles, viewCollection));
}

if (stylesToIntroBtn) {
    stylesToIntroBtn.addEventListener('click', () => switchView(viewStyles, viewIntro));
}

// View 3 <-> View 4
if (toStylistBtn) {
    toStylistBtn.addEventListener('click', () => switchView(viewStyles, viewStylist));
}

if (backToStylesBtn) {
    backToStylesBtn.addEventListener('click', () => switchView(viewStylist, viewStyles));
}

if (stylistToIntroBtn) {
    stylistToIntroBtn.addEventListener('click', () => switchView(viewStylist, viewIntro));
}

// View 2B Drawer Controls
function syncTwoBState(open) {
    if (!viewCollection || !pageTwoB) return;
    viewCollection.classList.toggle('show-twob', open);
    pageTwoB.setAttribute('aria-hidden', String(!open));
}

if (workTrigger) {
    workTrigger.addEventListener('mouseenter', () => {
        if (!isTwoBLocked) syncTwoBState(true);
    });

    workTrigger.addEventListener('mouseleave', () => {
        if (!isTwoBLocked) syncTwoBState(false);
    });

    workTrigger.addEventListener('click', () => {
        isTwoBLocked = !isTwoBLocked;
        syncTwoBState(isTwoBLocked);
        workTrigger.classList.toggle('is-locked', isTwoBLocked);
        workTriggerLabel.textContent = isTwoBLocked ? '← Back to Collection' : 'Our Work — 2B';
        hoverHint.textContent = isTwoBLocked ? 'Viewing studio work' : 'Hover to preview · Click to lock';
    });
}

// View 4: Step 1 (Space Brief) -> Step 2 (Wide AI Bowl)
const stylistStepOne = document.getElementById('stylistStepOne');
const stylistStepTwo = document.getElementById('stylistStepTwo');
const toAiCanvasBtn = document.getElementById('toAiCanvasBtn');
const editBriefBtn = document.getElementById('editBriefBtn');

const spaceSizeInput = document.getElementById('spaceSizeInput');
const spaceLocationInput = document.getElementById('spaceLocationInput');
const spaceStyleSelect = document.getElementById('spaceStyleSelect');
const spaceColorsInput = document.getElementById('spaceColorsInput');
const aiFeed = document.getElementById('aiFeed');
const aiComposerForm = document.getElementById('aiComposerForm');
const aiPromptInput = document.getElementById('aiPromptInput');

function appendMessage(sender, htmlContent, isUser = false) {
    if (!aiFeed) return;
    const msg = document.createElement('div');
    msg.className = `ai-msg ${isUser ? 'is-user' : 'is-ai'}`;
    msg.innerHTML = `<span class="msg-sender">${sender}</span><p>${htmlContent}</p>`;
    aiFeed.appendChild(msg);
    aiFeed.scrollTop = aiFeed.scrollHeight;
}

function buildSpatialReply(customQuestion = '') {
    const size = (spaceSizeInput && spaceSizeInput.value.trim()) || 'your space';
    const location = (spaceLocationInput && spaceLocationInput.value.trim()) || 'natural light';
    const style = (spaceStyleSelect && spaceStyleSelect.value) || 'Hearth Style';
    const colors = (spaceColorsInput && spaceColorsInput.value.trim()) || 'walnut, travertine, and bronze';

    const styleNotes = {
        'Hearth Style': 'anchor the room with tactile lime plaster, low stone forms, and warm diffused wall light for a sheltered atmosphere.',
        'Japandi': 'keep sightlines low and uncluttered, pairing curved walnut joinery with generous negative space.',
        'Warm Minimalism': 'let solid walnut, honed travertine, and brushed bronze carry the room through pure proportion without extra decor.'
    };

    const detail = styleNotes[style] || styleNotes['Hearth Style'];

    if (customQuestion) {
        return `For <em>"${customQuestion}"</em> in <strong>${size}</strong> (${location}) styled in <strong>${style}</strong>: ${detail} Keep <strong>${colors}</strong> balanced across large matte planes first.`;
    }

    return `Spatial brief for <strong>${size}</strong> (${location}) in <strong>${style}</strong> using <strong>${colors}</strong>: ${detail} Leave 35–40% open floor breathing room around your anchor piece.`;
}

if (toAiCanvasBtn) {
    toAiCanvasBtn.addEventListener('click', () => {
        stylistStepOne.classList.remove('is-active');
        stylistStepTwo.classList.add('is-active');
        aiFeed.innerHTML = '';
        appendMessage('NOOK AI', buildSpatialReply(), false);
    });
}

if (editBriefBtn) {
    editBriefBtn.addEventListener('click', () => {
        stylistStepTwo.classList.remove('is-active');
        stylistStepOne.classList.add('is-active');
    });
}

if (aiComposerForm) {
    aiComposerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = aiPromptInput.value.trim();
        if (!text) return;
        appendMessage('YOU', text, true);
        aiPromptInput.value = '';
        setTimeout(() => {
            appendMessage('NOOK AI', buildSpatialReply(text), false);
        }, 220);
    });
}