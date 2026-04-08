/* =====================================================
   SHMIKSI — Main Script
   ===================================================== */

// ===== REAL PRODUCTS =====
// photos: [] — upload via admin panel (Admin → Парчета → Редактирай)
const DEFAULT_ITEMS = [
    {
        id: 'p-01',
        name: 'Тюркоазена верига',
        description: 'Наръчник от ръчно издухани тюркоазени стъклени халки, свързани с хром пръстени. Всяка халка е индивидуална — различна по форма и цвят.',
        category: 'necklaces',
        photos: [],
        price: null,
        available: true,
        isNew: true,
        dateAdded: '2025-04-01',
    },
    {
        id: 'p-02',
        name: 'Макови венчелистчета',
        description: 'Пет тъмни опушени стъклени дискове с червени стъклени акценти, нанизани на черна кожена връв. Смела и артистична.',
        category: 'necklaces',
        photos: [],
        price: null,
        available: true,
        isNew: false,
        dateAdded: '2025-03-28',
    },
    {
        id: 'p-03',
        name: 'Кехлибарен взрив',
        description: 'Букет от кехлибарени и бистри стъклени капки, ръчно наредени около централно мъниче. Носено на заплетена черна нишка.',
        category: 'necklaces',
        photos: [],
        available: true,
        isNew: true,
        dateAdded: '2025-04-02',
    },
    {
        id: 'p-04',
        name: 'Органична форма',
        description: 'Бистри обеци с неправилна органична форма — всяка различна. Окачени на позлатени T-bar куки.',
        category: 'earrings',
        photos: [],
        available: true,
        isNew: true,
        dateAdded: '2025-04-03',
    },
    {
        id: 'p-05',
        name: 'Сини мехури',
        description: 'Cascade от четири бистросини стъклени кръгли форми, намаляващи надолу. Закачени на сребърни куки.',
        category: 'earrings',
        photos: [],
        available: true,
        isNew: false,
        dateAdded: '2025-03-25',
    },
    {
        id: 'p-06',
        name: 'Зелена вълна с бронз',
        description: 'Дълги вълнообразни зелени стъклени висулки с голям бронзов кръгъл нит горе. Смели и изящни едновременно.',
        category: 'earrings',
        photos: [],
        available: false,
        isNew: false,
        dateAdded: '2025-03-20',
    },
    {
        id: 'p-07',
        name: 'Конфети пръстен',
        description: 'Прозрачен стъклен пръстен с разноцветни точки в оранжево, жълто и червено. Радостен и уникален.',
        category: 'rings',
        photos: [],
        available: true,
        isNew: false,
        dateAdded: '2025-03-22',
    },
    {
        id: 'p-08',
        name: 'Купол с акценти',
        description: 'Широк бистър стъклен купол с вградени тюркоазени и червени стъклени детайли. Носи се като миниатюрна скулптура.',
        category: 'rings',
        photos: [],
        available: true,
        isNew: true,
        dateAdded: '2025-04-01',
    },
    {
        id: 'p-09',
        name: 'Стъклена градина',
        description: 'Колекция от ръчно издухани стъклени цветя — нарциска, лайка, ирис, мак, теменужка — всяко в собствена стъклена ваза на огледална основа.',
        category: 'decorative',
        photos: [],
        available: true,
        isNew: true,
        dateAdded: '2025-04-03',
    },
];

// Gradient placeholders per category (used when no photos uploaded yet)
const PLACEHOLDERS = {
    earrings:   'linear-gradient(145deg, #f4ece0 0%, #ebe0d0 50%, #f4ece0 100%)',
    rings:      'linear-gradient(145deg, #e8eef8 0%, #d8e4f4 50%, #e8eef8 100%)',
    necklaces:  'linear-gradient(145deg, #e8f4f0 0%, #d8ecea 50%, #e8f4f0 100%)',
    decorative: 'linear-gradient(145deg, #e8f0e0 0%, #d8ecd4 50%, #e8f0e0 100%)',
    other:      'linear-gradient(145deg, #f0e8f4 0%, #e4d8ec 50%, #f0e8f4 100%)',
};

const CAT_ICON = { earrings:'◇', rings:'○', necklaces:'◈', decorative:'✦', other:'◉' };

const CAT_BG = {
    earrings:'обеци', rings:'пръстени', necklaces:'колиета',
    decorative:'декоративни', other:'друго',
};

// Frame colours — updated to match real logo
const FRAME_COLORS = ['#E84040','#3B80D0','#5A9030','#D4BC08','#D43030','#E88020','#8040A0'];


// ===== LOCAL STORAGE =====
const STORE_VER = '3'; // bump when DEFAULT_ITEMS changes

function getItems() {
    try {
        const raw = localStorage.getItem('shmiksi_items');
        const ver = localStorage.getItem('shmiksi_ver');
        if (raw && ver === STORE_VER) return JSON.parse(raw);
    } catch (_) {}
    localStorage.setItem('shmiksi_ver', STORE_VER);
    saveItems(DEFAULT_ITEMS);
    return DEFAULT_ITEMS;
}

function saveItems(items) {
    try { localStorage.setItem('shmiksi_items', JSON.stringify(items)); }
    catch (e) { console.warn('localStorage full:', e); }
}


// ===== RENDER =====
let activeFilter = 'all';

function renderItems(filter) {
    const grid  = document.getElementById('itemsGrid');
    const empty = document.getElementById('collectionEmpty');
    if (!grid) return;

    const items = getItems();
    const filtered = filter === 'all' ? items : items.filter(i => i.category === filter);

    filtered.sort((a, b) => {
        if (a.available !== b.available) return a.available ? -1 : 1;
        return new Date(b.dateAdded) - new Date(a.dateAdded);
    });

    if (!filtered.length) {
        grid.innerHTML = '';
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';
    grid.innerHTML = filtered.map((item, i) => buildCard(item, i)).join('');
    initCardSliders();
}

function buildCard(item, colorIndex) {
    const gone     = !item.available;
    const frameClr = FRAME_COLORS[colorIndex % FRAME_COLORS.length];
    // Support both photos[] (new) and legacy imageUrl
    const photos = (item.photos && item.photos.length)
        ? item.photos
        : (item.imageUrl ? [item.imageUrl] : []);

    const badge = gone
        ? `<span class="item-badge badge-gone">Взето</span>`
        : item.isNew
            ? `<span class="item-badge badge-new">Ново</span>`
            : `<span class="item-badge badge-available">Налично</span>`;

    let imageContent;
    if (!photos.length) {
        // Placeholder
        imageContent = `<div class="item-placeholder" style="background:${PLACEHOLDERS[item.category]||PLACEHOLDERS.other}">${CAT_ICON[item.category]||'◇'}</div>`;
    } else if (photos.length === 1) {
        imageContent = `<img src="${escHtml(photos[0])}" alt="${escHtml(item.name)}" loading="lazy" class="photo-slide active">`;
    } else {
        // Multi-photo slider
        const slides = photos.map((url, i) =>
            `<img src="${escHtml(url)}" alt="${escHtml(item.name)}" loading="lazy" class="photo-slide${i===0?' active':''}">`
        ).join('');
        const dots = photos.map((_, i) =>
            `<span class="slide-dot${i===0?' active':''}" data-index="${i}"></span>`
        ).join('');
        imageContent = `
            <div class="photo-slider" data-current="0">
                ${slides}
                <button class="slider-arrow slider-prev" aria-label="Previous photo">‹</button>
                <button class="slider-arrow slider-next" aria-label="Next photo">›</button>
            </div>
            <div class="slide-dots">${dots}</div>
            <span class="slide-tap-hint">1 / ${photos.length}</span>`;
    }

    return `
        <article class="item-card ${gone?'item-card--gone':'item-card--available'}"
                 data-category="${escHtml(item.category)}"
                 style="--frame-clr:${frameClr}">
            <div class="item-image-wrap">
                ${imageContent}
                ${badge}
            </div>
            <div class="item-info">
                <div class="item-header">
                    <div>
                        <h3 class="item-name">${escHtml(item.name)}</h3>
                        <p class="item-category">${escHtml(CAT_BG[item.category]||item.category)}</p>
                    </div>
                    ${item.price ? `<p class="item-price">€${escHtml(item.price)}</p>` : ''}
                </div>
                ${item.description ? `<p class="item-desc">${escHtml(item.description)}</p>` : ''}
            </div>
        </article>`;
}

function escHtml(str) {
    return String(str)
        .replace(/&/g,'&amp;').replace(/</g,'&lt;')
        .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}


// ===== PHOTO SLIDER =====
function initCardSliders() {
    document.querySelectorAll('.photo-slider').forEach(slider => {
        const wrap    = slider.closest('.item-image-wrap');
        const hint    = wrap.querySelector('.slide-tap-hint');
        const allDots = wrap.querySelectorAll('.slide-dot');

        // Click on slider image area cycles through photos
        slider.addEventListener('click', () => {
            const slides = slider.querySelectorAll('.photo-slide');
            if (slides.length < 2) return;
            let cur = parseInt(slider.dataset.current) || 0;
            const next = (cur + 1) % slides.length;
            slides[cur].classList.remove('active');
            slides[next].classList.add('active');
            allDots.forEach((d, i) => d.classList.toggle('active', i === next));
            if (hint) hint.textContent = `${next + 1} / ${slides.length}`;
            slider.dataset.current = next;
        });

        // Click on dots goes to specific photo
        allDots.forEach((dot, idx) => {
            dot.addEventListener('click', e => {
                e.stopPropagation();
                const slides = slider.querySelectorAll('.photo-slide');
                slides.forEach((s, i) => s.classList.toggle('active', i === idx));
                allDots.forEach((d, i) => d.classList.toggle('active', i === idx));
                if (hint) hint.textContent = `${idx + 1} / ${slides.length}`;
                slider.dataset.current = idx;
            });
        });

        // Arrow buttons
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');
        if (prevBtn) {
            prevBtn.addEventListener('click', e => {
                e.stopPropagation();
                const slides = slider.querySelectorAll('.photo-slide');
                let cur = parseInt(slider.dataset.current) || 0;
                const prev = (cur - 1 + slides.length) % slides.length;
                slides[cur].classList.remove('active');
                slides[prev].classList.add('active');
                allDots.forEach((d, i) => d.classList.toggle('active', i === prev));
                if (hint) hint.textContent = `${prev + 1} / ${slides.length}`;
                slider.dataset.current = prev;
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', e => {
                e.stopPropagation();
                const slides = slider.querySelectorAll('.photo-slide');
                let cur = parseInt(slider.dataset.current) || 0;
                const next = (cur + 1) % slides.length;
                slides[cur].classList.remove('active');
                slides[next].classList.add('active');
                allDots.forEach((d, i) => d.classList.toggle('active', i === next));
                if (hint) hint.textContent = `${next + 1} / ${slides.length}`;
                slider.dataset.current = next;
            });
        }
    });
}


// ===== FILTERS =====
function initFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.dataset.filter;
            renderItems(activeFilter);
        });
    });
}


// ===== NAV SCROLL =====
function initNav() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}


// ===== MOBILE MENU =====
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    const btn   = document.getElementById('hamburger');
    const open  = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
}

function closeMenu() {
    document.getElementById('mobileMenu').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
}


// ===== DROP TAG (season name) =====
function initDropTag() {
    const nameEl   = document.getElementById('dropSeasonName');
    const bylineEl = document.getElementById('dropByline');
    if (nameEl)   nameEl.textContent   = localStorage.getItem('shmiksi_series_name') || 'Пролетна';
    if (bylineEl) bylineEl.textContent = localStorage.getItem('shmiksi_drop_byline') || 'Ограничени парчета · Ръчно изработено стъкло';
}


// ===== ABOUT TEXT =====
function loadAboutText() {
    try {
        const raw = localStorage.getItem('shmiksi_about');
        if (!raw) return;
        const { p1, p2 } = JSON.parse(raw);
        const el1 = document.getElementById('about-p1');
        const el2 = document.getElementById('about-p2');
        if (el1 && p1) el1.textContent = p1;
        if (el2 && p2) el2.textContent = p2;
    } catch (_) {}
}


// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initFilters();
    initDropTag();
    loadAboutText();
    renderItems('all');
});
