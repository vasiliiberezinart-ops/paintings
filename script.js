// =========================================================
// Vasya Berezin — Painting portfolio
// Content mirrors content.json verbatim (do not edit wording here —
// edit content.json and copy the values across if it ever changes).
// =========================================================

const CONTENT = {
  "artist": {
    "name": "Vasya Berezin",
    "bio": {
      "ru": "Вася Березин — режиссёр театра и кино, живёт и работает в Париже. Живопись и рисунок — способ думать быстрее, чем словами: цвет и линия работают там, где текст ещё не поспевает за мыслью. Каждая работа — отдельный жест, а не серия на продажу.",
      "en": "Vasya Berezin is a theater and film director based in Paris. Painting and drawing are, for him, a way of thinking faster than words — color and line arrive where text hasn't caught up yet. Each piece is a single gesture, not a series made for sale.",
      "fr": "Vasya Berezin est metteur en scène de théâtre et de cinéma, basé à Paris. La peinture et le dessin sont pour lui une manière de penser plus vite que les mots — la couleur et la ligne arrivent là où le texte n'a pas encore rattrapé la pensée. Chaque œuvre est un geste isolé, non une série pensée pour la vente."
    },
    "contact_email": "vasiliyberezin.art@gmail.com"
  },
  "works": [
    { "slug": "01-zelenyi-chelovek", "title": { "ru": "Зелёный человек", "en": "Green Man", "fr": "L'homme vert" }, "desc": { "ru": "Портрет крупным планом: лицо цвета охры на фоне зелёной рубашки и жёлто-голубого неба, сердце — прямо на груди.", "en": "A close portrait — an ochre face against a green shirt and a yellow-blue sky, with a heart painted straight onto the chest.", "fr": "Un portrait en gros plan — un visage ocre sur un fond de chemise verte et de ciel jaune et bleu, un cœur peint à même la poitrine." } },
    { "slug": "02-sushchestvo", "title": { "ru": "Существо", "en": "Creature", "fr": "La créature" }, "desc": { "ru": "Фигура в тёмно-розовом одеянии несёт тяжёлый тёмный сосуд; цветы прорастают прямо из головы.", "en": "A figure in a dusky pink garment carries a heavy dark vessel; flowers grow straight out of its head.", "fr": "Une silhouette en vêtement rose sombre porte un lourd vase sombre ; des fleurs poussent directement de sa tête." } },
    { "slug": "03-buket-v-korzine", "title": { "ru": "Букет в корзине", "en": "Bouquet in a Basket", "fr": "Bouquet dans un panier" }, "desc": { "ru": "Лёгкий, почти прозрачный этюд: букет в плетёной корзине, растворяющийся в жёлтом свете.", "en": "A light, almost transparent study — a bouquet in a woven basket, dissolving into yellow light.", "fr": "Une étude légère, presque transparente — un bouquet dans un panier tressé, se dissolvant dans une lumière jaune." } },
    { "slug": "04-temnyi-sad", "title": { "ru": "Тёмный сад", "en": "Dark Garden", "fr": "Jardin sombre" }, "desc": { "ru": "Фигура, склонившаяся в густой охре и чёрном, среди высокой зелёной травы.", "en": "A figure hunched in thick ochre and black, standing in tall green grass.", "fr": "Une silhouette penchée dans un ocre épais et du noir, au milieu d'herbes hautes et vertes." } },
    { "slug": "05-vzryv-cveta", "title": { "ru": "Взрыв цвета", "en": "Explosion of Color", "fr": "Explosion de couleur" }, "desc": { "ru": "Толпа фигур в жёлтом, красном и синем — сцена, где цвет говорит громче формы.", "en": "A crowd of figures in yellow, red and blue — a scene where color speaks louder than form.", "fr": "Une foule de silhouettes en jaune, rouge et bleu — une scène où la couleur parle plus fort que la forme." } },
    { "slug": "06-kuvshin-v-tumane", "title": { "ru": "Кувшин в тумане", "en": "Jug in the Mist", "fr": "Cruche dans la brume" }, "desc": { "ru": "Приглушённая палитра розового и серого; фигура несёт тёмный кувшин через размытый пейзаж.", "en": "A muted palette of pink and grey; a figure carries a dark jug through a blurred landscape.", "fr": "Une palette feutrée de rose et de gris ; une silhouette porte une cruche sombre à travers un paysage flou." } },
    { "slug": "07-profil-v-zelenom", "title": { "ru": "Профиль в зелёном", "en": "Profile in Green", "fr": "Profil dans le vert" }, "desc": { "ru": "Профиль, вылепленный густыми чёрными мазками, растворяется в зелёном фоне.", "en": "A profile built from thick black strokes, dissolving into a green background.", "fr": "Un profil façonné à coups de noir épais, se dissolvant dans un fond vert." } },
    { "slug": "08-portret-v-ogne", "title": { "ru": "Портрет в огне", "en": "Portrait on Fire", "fr": "Portrait en feu" }, "desc": { "ru": "Лицо цвета обожжённой глины под жёлтой короной волос — прямой, почти детский взгляд.", "en": "A face the color of scorched clay under a yellow crown of hair — a direct, almost childlike gaze.", "fr": "Un visage couleur d'argile brûlée sous une couronne de cheveux jaunes — un regard direct, presque enfantin." } },
    { "slug": "09-blednyi-natyurmort", "title": { "ru": "Бледный натюрморт", "en": "Pale Still Life", "fr": "Nature morte pâle" }, "desc": { "ru": "Горшок с цветами, едва тронутый охрой и зелёным — натюрморт на грани исчезновения.", "en": "A pot of flowers barely touched with ochre and green — a still life on the edge of disappearing.", "fr": "Un pot de fleurs à peine touché d'ocre et de vert — une nature morte à la limite de la disparition." } },
    { "slug": "10-figury-na-trave", "title": { "ru": "Фигуры на траве", "en": "Figures on the Grass", "fr": "Silhouettes sur l'herbe" }, "desc": { "ru": "Несколько тел, сплетённых в охре и чёрном, среди зелёной травы и белого фона.", "en": "Several bodies intertwined in ochre and black, set against green grass and a white ground.", "fr": "Plusieurs corps entrelacés dans l'ocre et le noir, sur fond d'herbe verte et de blanc." } },
    { "slug": "11-sushchestvo-v-cvete", "title": { "ru": "Существо в цвете", "en": "Creature in Color", "fr": "Créature en couleur" }, "desc": { "ru": "В центре холста, среди пастельных пятен, сжимается тёмное, почти нечитаемое существо.", "en": "At the center of the canvas, among pastel patches, a dark, almost illegible creature curls up.", "fr": "Au centre de la toile, parmi des taches pastel, une créature sombre et presque illisible se love." } },
    { "slug": "12-derevo-i-zver", "title": { "ru": "Дерево и зверь", "en": "Tree and Beast", "fr": "L'arbre et la bête" }, "desc": { "ru": "Пейзаж с деревьями и тёмным силуэтом, который прячется в листве, — то ли зверь, то ли тень.", "en": "A landscape of trees with a dark silhouette hiding in the foliage — beast or shadow, unclear.", "fr": "Un paysage d'arbres avec une silhouette sombre cachée dans le feuillage — bête ou ombre, on ne sait." } },
    { "slug": "13-proyavlenie", "title": { "ru": "Проявление", "en": "Manifestation", "fr": "Manifestation" }, "desc": { "ru": "Фигура проступает из зелёного фона резкими чёрными линиями, будто проявляется на плёнке.", "en": "A figure emerges from a green ground in sharp black lines, as if developing on film.", "fr": "Une silhouette émerge d'un fond vert par des lignes noires nettes, comme en train de se développer sur une pellicule." } },
    { "slug": "14-krasnaya-vspyshka", "title": { "ru": "Красная вспышка", "en": "Red Flash", "fr": "Éclair rouge" }, "desc": { "ru": "Фигура с поднятыми руками, будто пойманная вспышкой, — красный и чёрный спрей поверх мраморного охристого фона.", "en": "A figure with raised arms, as if caught in a flash — red and black spray paint over a marbled ochre ground.", "fr": "Une silhouette bras levés, comme saisie par un éclair — spray rouge et noir sur un fond ocre marbré." } },
    { "slug": "15-blednye-krugi", "title": { "ru": "Бледные круги", "en": "Pale Circles", "fr": "Cercles pâles" }, "desc": { "ru": "Едва различимые круги и крест проступают сквозь голубовато-серую дымку.", "en": "Barely visible circles and a cross emerge through a bluish-grey haze.", "fr": "Des cercles à peine visibles et une croix émergent d'une brume gris-bleuté." } },
    { "slug": "16-bagrovyi-holst", "title": { "ru": "Багровый холст", "en": "Crimson Canvas", "fr": "Toile pourpre" }, "desc": { "ru": "Один цвет, взятый до предела: плотный багровый, нанесённый широкими, почти яростными мазками.", "en": "One color pushed to its limit: dense crimson, laid down in broad, almost furious strokes.", "fr": "Une seule couleur poussée à l'extrême : un pourpre dense, posé en larges coups presque furieux." } },
    { "slug": "17-nochnaya-derevnya", "title": { "ru": "Ночная деревня", "en": "Night Village", "fr": "Village de nuit" }, "desc": { "ru": "Деревня под тёмно-синим небом с луной; окна горят жёлтым и красным среди чёрных крыш.", "en": "A village under a deep blue sky with a moon; windows glow yellow and red among black roofs.", "fr": "Un village sous un ciel bleu profond et une lune ; des fenêtres brillent en jaune et rouge parmi des toits noirs." } },
    { "slug": "18-progulka", "title": { "ru": "Прогулка", "en": "A Walk", "fr": "Une promenade" }, "desc": { "ru": "Сад и фигуры, идущие сквозь него, — быстрый цветной набросок, полный движения.", "en": "A garden and figures walking through it — a quick, colorful sketch full of movement.", "fr": "Un jardin et des silhouettes qui le traversent — une esquisse rapide et colorée, pleine de mouvement." } },
    { "slug": "19-masterskaya", "title": { "ru": "Мастерская", "en": "The Studio", "fr": "L'atelier" }, "desc": { "ru": "Рабочая комната изнутри: стул, стол, полки, часы на стене — портрет пространства, а не человека.", "en": "A workroom from the inside: a chair, a desk, shelves, a clock on the wall — a portrait of a space rather than a person.", "fr": "Une pièce de travail vue de l'intérieur : une chaise, un bureau, des étagères, une horloge au mur — un portrait de lieu plutôt que de personne." } },
    { "slug": "20-arka-na-zakate", "title": { "ru": "Арка на закате", "en": "Arch at Sunset", "fr": "Arche au couchant" }, "desc": { "ru": "Растворяющийся в розовом и оранжевом пейзаж с аркой — почти воспоминание, а не место.", "en": "A landscape dissolving into pink and orange around an arch — almost a memory rather than a place.", "fr": "Un paysage se dissolvant en rose et orange autour d'une arche — presque un souvenir plutôt qu'un lieu." } },
    { "slug": "21-hranitel", "title": { "ru": "Хранитель", "en": "The Guardian", "fr": "Le gardien" }, "desc": { "ru": "Тёмная плотная фигура стоит на страже зелёного фона — почти скульптура, а не изображение.", "en": "A dark, dense figure stands guard over a green ground — closer to sculpture than image.", "fr": "Une silhouette sombre et dense monte la garde sur un fond vert — plus proche de la sculpture que de l'image." } },
    { "slug": "22-zheltyi-krai", "title": { "ru": "Жёлтый край", "en": "Yellow Edge", "fr": "Bord jaune" }, "desc": { "ru": "Жёлтая полоса врывается в спокойный серо-голубой фон и сталкивается с узлом тёмного и оранжевого.", "en": "A yellow band breaks into a calm grey-blue ground and collides with a knot of dark and orange.", "fr": "Une bande jaune fait irruption dans un fond gris-bleu calme et se heurte à un nœud de sombre et d'orange." } }
  ]
};

// UI microcopy — not part of the artist's own text, written for the interface.
const UI = {
  ru: {
    kicker: "Живопись и рисунок",
    scrollLabel: "Работы",
    scrollAria: "Смотреть работы",
    worksEyebrow: "Работы",
    aboutEyebrow: "Об художнике",
    inquire: "Спросить о покупке",
    getInTouch: "Написать",
    close: "Закрыть",
    prev: "Предыдущая работа",
    next: "Следующая работа",
    subject: (title) => `Вопрос о покупке: ${title}`
  },
  en: {
    kicker: "Painting & Drawing",
    scrollLabel: "Works",
    scrollAria: "View works",
    worksEyebrow: "Works",
    aboutEyebrow: "About",
    inquire: "Inquire about this piece",
    getInTouch: "Get in touch",
    close: "Close",
    prev: "Previous work",
    next: "Next work",
    subject: (title) => `Inquiry: ${title}`
  },
  fr: {
    kicker: "Peinture et dessin",
    scrollLabel: "Œuvres",
    scrollAria: "Voir les œuvres",
    worksEyebrow: "Œuvres",
    aboutEyebrow: "À propos",
    inquire: "Se renseigner",
    getInTouch: "Écrire",
    close: "Fermer",
    prev: "Œuvre précédente",
    next: "Œuvre suivante",
    subject: (title) => `Demande : ${title}`
  }
};

const SUPPORTED = ['ru', 'en', 'fr'];
const STORAGE_KEY = 'berezin-paintings-lang';
const root = document.documentElement;
const email = CONTENT.artist.contact_email;

let currentLang = 'ru';
let lightboxIndex = -1;

function plateNumber(slug) {
  return slug.slice(0, 2);
}

function mailtoFor(title, lang) {
  const subject = encodeURIComponent(UI[lang].subject(title));
  return `mailto:${email}?subject=${subject}`;
}

// ---------- gallery ----------

const galleryEl = document.getElementById('gallery');
const items = [];

function buildGallery() {
  CONTENT.works.forEach((work, index) => {
    const fig = document.createElement('div');
    fig.className = 'artwork';

    const frame = document.createElement('div');
    frame.className = 'artwork-frame';
    frame.setAttribute('role', 'button');
    frame.setAttribute('tabindex', '0');

    const img = document.createElement('img');
    img.src = `web/${work.slug}-thumb.jpg`;
    img.loading = 'lazy';
    frame.appendChild(img);

    const openThis = () => openLightbox(index);
    frame.addEventListener('click', openThis);
    frame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openThis(); }
    });

    const label = document.createElement('div');
    label.className = 'artwork-label';

    const plate = document.createElement('p');
    plate.className = 'artwork-plate';
    plate.textContent = plateNumber(work.slug);

    const meta = document.createElement('div');
    meta.className = 'artwork-meta';

    const title = document.createElement('p');
    title.className = 'artwork-title';

    const inquire = document.createElement('a');
    inquire.className = 'artwork-inquire';
    inquire.addEventListener('click', (e) => e.stopPropagation());

    meta.appendChild(title);
    meta.appendChild(inquire);
    label.appendChild(plate);
    label.appendChild(meta);

    fig.appendChild(frame);
    fig.appendChild(label);
    galleryEl.appendChild(fig);

    items.push({ img, title, inquire, root: fig });
  });
}

function updateGalleryLang(lang) {
  CONTENT.works.forEach((work, i) => {
    const it = items[i];
    it.title.textContent = work.title[lang];
    it.img.alt = work.title[lang];
    it.inquire.textContent = UI[lang].inquire;
    it.inquire.href = mailtoFor(work.title[lang], lang);
  });
}

// ---------- lightbox ----------

const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbPlate = document.getElementById('lb-plate');
const lbTitle = document.getElementById('lb-title');
const lbDesc = document.getElementById('lb-desc');
const lbInquire = document.getElementById('lb-inquire');
const lbClose = document.getElementById('lb-close');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');

function renderLightboxContent() {
  if (lightboxIndex < 0) return;
  const work = CONTENT.works[lightboxIndex];
  lbImg.src = `web/${work.slug}.jpg`;
  lbImg.alt = work.title[currentLang];
  lbPlate.textContent = plateNumber(work.slug);
  lbTitle.textContent = work.title[currentLang];
  lbDesc.textContent = work.desc[currentLang];
  lbInquire.textContent = UI[currentLang].inquire;
  lbInquire.href = mailtoFor(work.title[currentLang], currentLang);
}

function openLightbox(index) {
  lightboxIndex = index;
  renderLightboxContent();
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lbClose.focus();
}

function closeLightbox() {
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lightboxIndex = -1;
}

function stepLightbox(delta) {
  if (lightboxIndex < 0) return;
  const len = CONTENT.works.length;
  lightboxIndex = (lightboxIndex + delta + len) % len;
  renderLightboxContent();
}

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => stepLightbox(-1));
lbNext.addEventListener('click', () => stepLightbox(1));
lb.addEventListener('click', (e) => {
  if (e.target === lb) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') stepLightbox(-1);
  if (e.key === 'ArrowRight') stepLightbox(1);
});

// ---------- language ----------

const aboutBio = document.getElementById('about-bio');
const footerContact = document.getElementById('footer-contact');
const langButtons = document.querySelectorAll('[data-set-lang]');

function setLang(lang) {
  if (!SUPPORTED.includes(lang)) lang = 'ru';
  currentLang = lang;
  root.setAttribute('data-lang', lang);
  root.setAttribute('lang', lang);
  localStorage.setItem(STORAGE_KEY, lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (UI[lang][key]) el.textContent = UI[lang][key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (UI[lang][key]) el.setAttribute('aria-label', UI[lang][key]);
  });

  aboutBio.textContent = CONTENT.artist.bio[lang];
  footerContact.href = `mailto:${email}`;

  updateGalleryLang(lang);
  if (lightboxIndex >= 0) renderLightboxContent();

  langButtons.forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-set-lang') === lang);
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => setLang(btn.getAttribute('data-set-lang')));
});

// ---------- scroll reveal ----------

function initReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${(i % 3) * 60}ms`;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  document.querySelectorAll('.artwork').forEach((el) => io.observe(el));
}

// ---------- header scrolled state (IntersectionObserver, no scroll listener) ----------

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  const sentinel = document.getElementById('header-sentinel');
  const io = new IntersectionObserver(
    ([entry]) => header.classList.toggle('scrolled', !entry.isIntersecting),
    { threshold: 0, rootMargin: '-8px 0px 0px 0px' }
  );
  io.observe(sentinel);
}

// ---------- gallery masonry (true row-span from rendered image height) ----------

function layoutMasonry() {
  const gallery = galleryEl;
  const styles = getComputedStyle(gallery);
  const rowHeight = parseFloat(styles.getPropertyValue('grid-auto-rows')) || 8;
  const rowGap = parseFloat(styles.getPropertyValue('row-gap')) || 0;

  items.forEach((it) => {
    const frame = it.root.querySelector('.artwork-frame');
    const label = it.root.querySelector('.artwork-label');
    const totalHeight = frame.getBoundingClientRect().height + label.getBoundingClientRect().height + 16;
    const span = Math.ceil((totalHeight + rowGap) / (rowHeight + rowGap));
    it.root.style.gridRowEnd = `span ${span}`;
  });
}

function initMasonry() {
  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      layoutMasonry();
      pending = false;
    });
  };

  items.forEach((it) => {
    if (it.img.complete) schedule();
    else it.img.addEventListener('load', schedule, { once: true });
  });

  window.addEventListener('resize', schedule, { passive: true });
  schedule();
}

// ---------- init ----------

buildGallery();

const stored = localStorage.getItem(STORAGE_KEY);
setLang(stored && SUPPORTED.includes(stored) ? stored : 'ru');

initReveal();
initHeaderScroll();
initMasonry();
