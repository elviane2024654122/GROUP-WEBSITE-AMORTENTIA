// --- PRODUCT CATALOG (20 Real Men's Perfumes + 20 Real Women's Perfumes | Prices in RM) ---
const uniqueImg = (slug) => `https://picsum.photos/seed/amortentia-${slug}/800/1066`;

const products = [
    // MEN - SPRING (5)
    { name: "Bleu de Chanel Eau de Toilette", category: "men", season: "Spring", price: 625.00, img: "MAN1.img", fallback: uniqueImg("bleu-de-chanel-edt") },
    { name: "Dior Sauvage Eau de Parfum", category: "men", season: "Spring", price: 715.00, img: "MAN2.img", fallback: uniqueImg("dior-sauvage-edp") },
    { name: "Yves Saint Laurent Y Eau de Parfum", category: "men", season: "Spring", price: 670.00, img: "MAN3.img", fallback: uniqueImg("ysl-y-edp") },
    { name: "Yves Saint Laurent MYSLF Eau de Parfum", category: "men", season: "Spring", price: 680.00, img: "MAN4.img", fallback: uniqueImg("ysl-myslf-edp") },
    { name: "Montblanc Explorer Eau de Parfum", category: "men", season: "Spring", price: 291.00, img: "MAN5.img", fallback: uniqueImg("montblanc-explorer-edp") },
    // MEN - SUMMER (5)
    { name: "Armani Acqua Di Gio Eau de Parfum", category: "men", season: "Summer", price: 340.00, img: "MAN6.img", fallback: uniqueImg("armani-acqua-di-gio-edp") },
    { name: "Armani Acqua Di Gio Profondo Eau de Parfum", category: "men", season: "Summer", price: 630.00, img: "MAN7.img", fallback: uniqueImg("armani-acqua-di-gio-profondo") },
    { name: "Versace Eros Pour Homme Eau de Toilette", category: "men", season: "Summer", price: 730.00, img: "MAN8.img", fallback: uniqueImg("versace-eros-edt") },
    { name: "Versace Eros Energy Pour Homme Eau de Parfum", category: "men", season: "Summer", price: 590.00, img: "MAN9.img", fallback: uniqueImg("versace-eros-energy") },
    { name: "Dior Sauvage Eau de Toilette", category: "men", season: "Summer", price: 625.00, img: "MAN10.img", fallback: uniqueImg("dior-sauvage-edt") },
    // MEN - AUTUMN (5)
    { name: "Hugo Boss BOSS Bottled Elixir Eau de Parfum", category: "men", season: "Autumn", price: 585.00, img: "MAN11.img", fallback: uniqueImg("hugo-boss-bottled-elixir") },
    { name: "BVLGARI Man Rain Essence Eau de Parfum", category: "men", season: "Autumn", price: 715.00, img: "MAN12.img", fallback: uniqueImg("bvlgari-man-rain-essence") },
    { name: "BVLGARI Man Wood Essence Parfum", category: "men", season: "Autumn", price: 845.00, img: "MAN13.jpg", fallback: uniqueImg("bvlgari-man-wood-essence") },
    { name: "Rabanne Phantom Eau de Toilette", category: "men", season: "Autumn", price: 380.00, img: "MAN14.img", fallback: uniqueImg("rabanne-phantom-edt") },
    { name: "Montblanc Explorer Platinum Eau de Parfum", category: "men", season: "Autumn", price: 420.00, img: "MAN15.img", fallback: uniqueImg("montblanc-explorer-platinum") },
    // MEN - WINTER (5)
    { name: "Armani Stronger With You Intensely EDP", category: "men", season: "Winter", price: 475.00, img: "MAN16.img", fallback: uniqueImg("armani-swy-intensely") },
    { name: "Armani Stronger With You Absolutely Parfum", category: "men", season: "Winter", price: 520.00, img: "MAN17.img", fallback: uniqueImg("armani-swy-absolutely") },
    { name: "Jean Paul Gaultier Le Male Elixir Parfum", category: "men", season: "Winter", price: 610.00, img: "MAN18.img", fallback: uniqueImg("jpg-le-male-elixir") },
    { name: "Jean Paul Gaultier Le Male Le Parfum", category: "men", season: "Winter", price: 560.00, img: "MAN19.img", fallback: uniqueImg("jpg-le-male-le-parfum") },
    { name: "Dolce&Gabbana The One For Men Parfum", category: "men", season: "Winter", price: 695.00, img: "MAN20.img", fallback: uniqueImg("dg-the-one-parfum") },

    // WOMEN - SPRING (5)
    { name: "Dior Miss Dior Blooming Bouquet EDT", category: "women", season: "Spring", price: 730.00, img: "WOMEN1.img", fallback: uniqueImg("miss-dior-blooming-bouquet") },
    { name: "Chanel Coco Mademoiselle Eau de Parfum", category: "women", season: "Spring", price: 440.00, img: "WOMEN2.img", fallback: uniqueImg("coco-mademoiselle-edp") },
    { name: "Gucci Flora Gorgeous Gardenia EDP", category: "women", season: "Spring", price: 750.00, img: "WOMEN3.img", fallback: uniqueImg("gucci-flora-gorgeous-gardenia") },
    { name: "Chloé L'Eau de Parfum Lumineuse", category: "women", season: "Spring", price: 535.00, img: "WOMEN4.img", fallback: uniqueImg("chloe-lumineuse-edp") },
    { name: "Lancôme Idôle Eau de Parfum", category: "women", season: "Spring", price: 525.00, img: "WOMEN5.img", fallback: uniqueImg("lancome-idole-edp") },
    // WOMEN - SUMMER (5)
    { name: "Jo Malone English Pear & Freesia Cologne", category: "women", season: "Summer", price: 690.00, img: "WOMEN6.img", fallback: uniqueImg("jo-malone-english-pear-freesia") },
    { name: "Versace Bright Crystal Eau de Toilette", category: "women", season: "Summer", price: 780.00, img: "WOMEN7.img", fallback: uniqueImg("versace-bright-crystal-edt") },
    { name: "Jo Malone Wood Sage & Sea Salt Cologne", category: "women", season: "Summer", price: 690.00, img: "WOMEN8.img", fallback: uniqueImg("jo-malone-wood-sage-sea-salt") },
    { name: "Burberry Her Eau de Parfum", category: "women", season: "Summer", price: 550.00, img: "WOMAN9.img", fallback: uniqueImg("burberry-her-edp") },
    { name: "Jean Paul Gaultier La Belle Paradise Garden EDP", category: "women", season: "Summer", price: 550.00, img: "WOMEN10.img", fallback: uniqueImg("jpg-la-belle-paradise-garden") },
    // WOMEN - AUTUMN (5)
    { name: "Yves Saint Laurent Libre Eau de Parfum", category: "women", season: "Autumn", price: 730.00, img: "WOMEN11.img", fallback: uniqueImg("ysl-libre-edp") },
    { name: "Dior Miss Dior Eau de Parfum", category: "women", season: "Autumn", price: 430.00, img: "WOMEN12.img", fallback: uniqueImg("miss-dior-edp") },
    { name: "Narciso Rodriguez For Her Eau de Toilette", category: "women", season: "Autumn", price: 615.00, img: "WOMEN13.img", fallback: uniqueImg("narciso-rodriguez-for-her-edt") },
    { name: "Marc Jacobs Perfect Eau de Parfum", category: "women", season: "Autumn", price: 450.00, img: "WOMEN14.img", fallback: uniqueImg("marc-jacobs-perfect-edp") },
    { name: "Kayali Eden Juicy Apple | 01 Eau de Parfum", category: "women", season: "Autumn", price: 730.00, img: "WOMEN15.img", fallback: uniqueImg("kayali-eden-juicy-apple") },
    // WOMEN - WINTER (5)
    { name: "Yves Saint Laurent Black Opium Eau de Parfum", category: "women", season: "Winter", price: 745.00, img: "WOMEN16.img", fallback: uniqueImg("ysl-black-opium-edp") },
    { name: "Lancôme La Vie Est Belle Eau de Parfum", category: "women", season: "Winter", price: 755.00, img: "WOMEN17.img", fallback: uniqueImg("lancome-la-vie-est-belle-edp") },
    { name: "Burberry Goddess Eau de Parfum", category: "women", season: "Winter", price: 745.00, img: "WOMEN18.img", fallback: uniqueImg("burberry-goddess-edp") },
    { name: "Jean Paul Gaultier Scandal Eau de Parfum", category: "women", season: "Winter", price: 660.00, img: "WOMEN19.img", fallback: uniqueImg("jpg-scandal-edp") },
    { name: "Yves Saint Laurent Libre Intense Eau de Parfum", category: "women", season: "Winter", price: 765.00, img: "WOMEN20.img", fallback: uniqueImg("ysl-libre-intense-edp") }
];

// --- DARK / LIGHT MODE ---
function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
    localStorage.setItem('amortentia_theme', isDark ? 'dark' : 'light');
}

// --- CHRISTMAS POP-UP ---
function spawnSnowflakes() {
    const modal = document.getElementById('xmasModal');
    if (!modal) return;
    for (let i = 0; i < 14; i++) {
        const flake = document.createElement('span');
        flake.className = 'snowflake';
        flake.textContent = '❄';
        flake.style.left = `${Math.random() * 96}%`;
        flake.style.fontSize = `${0.65 + Math.random() * 0.75}rem`;
        flake.style.animationDuration = `${4 + Math.random() * 4}s`;
        flake.style.animationDelay = `${Math.random() * 3}s`;
        modal.appendChild(flake);
    }
}

function openXmasPopup() {
    const overlay = document.getElementById('xmasOverlay');
    if (overlay) overlay.classList.add('open');
}

function closeXmasPopup() {
    const overlay = document.getElementById('xmasOverlay');
    if (overlay) overlay.classList.remove('open');
}

function exploreWinterCollection() {
    closeXmasPopup();
    window.location.href = 'collection.html?season=Winter';
}

// --- CART STATE ---
let cart = JSON.parse(localStorage.getItem('nb_cart_rm') || '[]');

function saveCart() {
    localStorage.setItem('nb_cart_rm', JSON.stringify(cart));
}

function toggleCart(isOpen) {
    document.getElementById('cartDrawer').classList.toggle('open', isOpen);
    document.getElementById('cartOverlay').classList.toggle('open', isOpen);
}

function addToCart(name, price, season) {
    cart.push({ name, price, season });
    saveCart();
    renderCart();
    toggleCart(true);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

function renderCart() {
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!countEl || !itemsEl || !totalEl) return;

    countEl.textContent = cart.length;

    if (cart.length === 0) {
        itemsEl.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">Your shopping bag is currently empty.</p>';
        totalEl.textContent = 'RM 0.00';
        return;
    }

    let total = 0;
    itemsEl.innerHTML = cart.map((item, idx) => {
        total += item.price;
        return `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <span>${item.season} &bull; RM ${item.price.toFixed(2)}</span>
                </div>
                <button class="remove-item" type="button" onclick="removeFromCart(${idx})">Remove</button>
            </div>
        `;
    }).join('');

    totalEl.textContent = `RM ${total.toFixed(2)}`;
}

function checkout() {
    if (cart.length === 0) {
        alert('Your bag is empty.');
        return;
    }
    const grouped = {};
    let total = 0;
    cart.forEach(item => {
        if (!grouped[item.name]) grouped[item.name] = { name: item.name, price: item.price, qty: 0 };
        grouped[item.name].qty += 1;
        total += item.price;
    });

    const orderId = 'AM-' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('receiptMeta').textContent = `Order #${orderId} • ${new Date().toLocaleString()}`;
    document.getElementById('receiptItems').innerHTML = Object.values(grouped).map(item => `
        <div class="receipt-row">
            <span>${item.name} &times; ${item.qty}</span>
            <span>RM ${(item.price * item.qty).toFixed(2)}</span>
        </div>
    `).join('');
    document.getElementById('receiptSubtotal').textContent = `RM ${total.toFixed(2)}`;
    document.getElementById('receiptTotal').textContent = `RM ${total.toFixed(2)}`;

    toggleCart(false);
    cart = [];
    saveCart();
    renderCart();
    document.getElementById('receiptOverlay').classList.add('open');
}

function closeReceipt() {
    document.getElementById('receiptOverlay').classList.remove('open');
}

// --- PRODUCT FILTERING (Collection Page) ---
let activeCategory = 'all';
let activeSeason = 'all';

function renderProducts() {
    const grid = document.getElementById('productGrid');
    const countEl = document.getElementById('resultsCount');
    if (!grid || !countEl) return;

    const filtered = products.filter(p =>
        (activeCategory === 'all' || p.category === activeCategory) &&
        (activeSeason === 'all' || p.season === activeSeason)
    );
    countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'fragrance' : 'fragrances'}`;
    grid.innerHTML = filtered.map(p => {
        const safeName = p.name.replace(/'/g, "\\'");
        const tagLabel = p.category === 'men' ? 'MEN' : 'WOMEN';
        return `
            <article class="product-card">
                <div class="product-img-wrap">
                    <span class="product-tag">${tagLabel}</span>
                    <span class="season-tag">${p.season}</span>
                    <img src="${p.img}" onerror="this.onerror=null;this.src='${p.fallback}';" alt="${p.name} perfume bottle" loading="lazy">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${p.name}</h3>
                    <span class="product-price">RM ${p.price.toFixed(2)}</span>
                </div>
                <button class="btn-rose" type="button" onclick="addToCart('${safeName}', ${p.price}, '${p.season}')">Add to Bag</button>
            </article>
        `;
    }).join('');
}

function syncFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.category === activeCategory));
    document.querySelectorAll('.season-btn').forEach(b => b.classList.toggle('active', b.dataset.season === activeSeason));
}

// --- INITIALIZE ---
document.addEventListener('DOMContentLoaded', () => {
    // Theme setup
    const savedTheme = localStorage.getItem('amortentia_theme');
    applyTheme(savedTheme === 'dark');
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            applyTheme(!document.body.classList.contains('dark-mode'));
        });
    }

    // Christmas pop-up (only runs on pages that have it, e.g., index.html)
    if (document.getElementById('xmasOverlay')) {
        spawnSnowflakes();
        setTimeout(openXmasPopup, 400);
        document.getElementById('closeXmasBtn').addEventListener('click', closeXmasPopup);
        document.getElementById('xmasOverlay').addEventListener('click', (e) => {
            if (e.target.id === 'xmasOverlay') closeXmasPopup();
        });
    }

    // Cart
    document.getElementById('openCartBtn')?.addEventListener('click', () => toggleCart(true));
    document.getElementById('closeCartBtn')?.addEventListener('click', () => toggleCart(false));
    document.getElementById('cartOverlay')?.addEventListener('click', () => toggleCart(false));
    renderCart();

    // Mobile Menu
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    if (menuBtn && mainNav) {
        menuBtn.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            menuBtn.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Collection Page Filters (supports URL query params like ?category=men or ?season=Winter)
    if (document.getElementById('productGrid')) {
        const params = new URLSearchParams(window.location.search);
        const urlCategory = params.get('category');
        const urlSeason = params.get('season');
        if (urlCategory) activeCategory = urlCategory.toLowerCase();
        if (urlSeason) activeSeason = urlSeason;
        syncFilterButtons();

        document.querySelectorAll('.filter-btn').forEach(b => b.addEventListener('click', () => {
            activeCategory = b.dataset.category;
            syncFilterButtons();
            renderProducts();
        }));
        document.querySelectorAll('.season-btn').forEach(b => b.addEventListener('click', () => {
            activeSeason = b.dataset.season;
            syncFilterButtons();
            renderProducts();
        }));
        renderProducts();
    }

    // FAQ Accordion (Journal Page)
    document.querySelectorAll('.faq-trigger').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isOpen = item.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(isOpen));
            btn.querySelector('.faq-icon').textContent = isOpen ? '−' : '+';
        });
    });

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }
            const name = document.getElementById('fullName').value.trim();
            const feedback = document.getElementById('formFeedback');
            feedback.textContent = `Thank you, ${name}. Your enquiry has been received by the Amortentia client care team.`;
            feedback.classList.add('show');
            contactForm.reset();
        });
    }
});