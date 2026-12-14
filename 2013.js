const fullMagazineArticles = [
  {
    kicker: 'MAKEUP & CELEB SPOTLIGHT',
    title: '2013 Makeup & Katy Perry’s Era',
    credits: 'By Rose Topic Beauty Desk · Summer 2013 · Full Feature',
    image: '2010/5.jpg',
    paragraphs: [
      'In 2013, makeup was all about intentional structure: filled-in, defined brows, a crisp winged eyeliner flick, matte skin set with powder, and soft rose or nude lips that kept the whole look polished in photos.',
      'Katy Perry captured that exact pop-glam momentum in 2013—bringing bold stage confidence, playful retro-modern styling, and her fragrance release Killer Queen into the spotlight.',
      'Whether you kept your eyes soft with bronze shadow or went full winged liner for an evening out, 2013 beauty felt crisp, expressive, and unapologetically glamorous.'
    ]
  },
  {
    kicker: 'FRAGRANCE COUNTER',
    title: 'The Scents Everyone Wore in 2013',
    credits: 'By Rose Topic Beauty Desk · Summer 2013 · Full Feature',
    image: '2010/2.jpg',
    paragraphs: [
      'Perfume in 2013 leaned rich, feminine, and memorable—headlined by releases like Katy Perry’s Killer Queen with its regal bottle and Kim Kardashian’s Pure Honey with warm floral and honey notes.',
      'A single spritz on the wrists or collarbone felt like a signature accessory for warm nights out, pairing effortlessly with rose-gold jewelry and summer dresses.'
    ]
  },
  {
    kicker: 'THE TASTE EDIT',
    title: 'Cronuts & 2013’s Biggest Food Hype',
    credits: 'By Rose Topic Culture Desk · Summer 2013 · Full Feature',
    image: '2010/4.jpg',
    paragraphs: [
      'Few food moments defined 2013 quite like the Cronut—the flaky croissant-donut hybrid invented by chef Dominique Ansel that had people lining up early just to taste one.',
      'Alongside the Cronut boom, Sriracha and bold street-food mashups were everywhere in 2013, turning everyday snacks and weekend treats into instant conversation starters.'
    ]
  }
];

let currentArticleIndex = 0;

function setActiveSubnav(indexOrNull) {
  const buttons = document.querySelectorAll('.mag-subnav .subnav-link');
  buttons.forEach((btn, idx) => {
    const targetIdx = indexOrNull === null ? 0 : indexOrNull + 1;
    btn.classList.toggle('is-active', idx === targetIdx);
  });
}

function showIssueHome() {
  document.getElementById('fullArticleView')?.classList.remove('is-active');
  document.getElementById('issueHomeView')?.classList.add('is-active');
  setActiveSubnav(null);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openFullArticle(index) {
  const article = fullMagazineArticles[index];
  if (!article) return;

  currentArticleIndex = index;

  document.getElementById('articleKicker').textContent = article.kicker;
  document.getElementById('articleHeadline').textContent = article.title;
  document.getElementById('articleCredits').textContent = article.credits;

  const heroImg = document.getElementById('articleHeroImg');
  if (heroImg) {
    heroImg.style.display = 'block';
    heroImg.src = article.image;
    heroImg.alt = article.title;
  }

  document.getElementById('articleFullBody').innerHTML = article.paragraphs
    .map((p) => `<p>${p}</p>`)
    .join('');

  document.getElementById('issueHomeView')?.classList.remove('is-active');
  document.getElementById('fullArticleView')?.classList.add('is-active');
  setActiveSubnav(index);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openNextArticle() {
  const nextIndex = (currentArticleIndex + 1) % fullMagazineArticles.length;
  openFullArticle(nextIndex);
}