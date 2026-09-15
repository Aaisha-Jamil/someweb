/* ==========================================================================
   FRIENDS CATERING - JAVASCRIPT APPLICATION CORE
   ========================================================================== */

// --- DEFAULT STATE FROM BUSINESS PROFILE PDF ---
const DEFAULT_MENU = [
    // STARTERS
    { id: 's1', title: 'Daal Kachori', category: 'starters', veg: 'veg', badge: 'Popular', img: 'images/daal kachori.png', desc: 'Crispy golden fried pastry stuffed with spiced lentil filling, served with fresh chutneys.' },
    { id: 's2', title: 'Traditional Samosa', category: 'starters', veg: 'nonveg', badge: 'Classic', img: 'images/samosa.png', desc: 'Handcrafted crisp savory pastry filled with spiced minced chicken & potato mixture.' },
    { id: 's3', title: 'Crispy Fish Bites', category: 'starters', veg: 'nonveg', badge: 'Chef Special', img: 'images/fried fish.png', desc: 'Golden batter-fried fish fillets seasoned with aromatic coastal spices and herbs.' },
    { id: 's4', title: 'Arabian Puff', category: 'starters', veg: 'nonveg', badge: 'Specialty', img: 'images/arabian puff.png', desc: 'Layered flaky puff pastry packed with seasoned savory meat and light herbs.' },
    { id: 's5', title: 'Chicken Wonton', category: 'starters', veg: 'nonveg', badge: '', img: 'images/chicken wonton.png', desc: 'Crispy golden fried wonton skins filled with juicy seasoned chicken minced filling.' },
    { id: 's6', title: 'Mint & Chicken Roll', category: 'starters', veg: 'nonveg', badge: '', img: 'images/mint and chicken roll.png', desc: 'Tender chicken and fresh mint rolled in golden fried wraps.' },
    { id: 's7', title: 'Vegetable Pakora Selection', category: 'starters', veg: 'veg', badge: 'Pure Veg', img: 'images/vegetable pakora.png', desc: 'Assorted seasonal vegetables deep-fried in spiced gram flour batter.' },
    { id: 's8', title: 'Aloo Tikki', category: 'starters', veg: 'veg', badge: 'Pure Veg', img: 'images/aloo tikki.png', desc: 'Pan-fried mashed potato patties seasoned with cumin, coriander, and fresh herbs.' },
    { id: 's9', title: 'Vegetable Spring Rolls', category: 'starters', veg: 'veg', badge: 'Pure Veg', img: 'images/Vegetable Spring Rolls.png', desc: 'Crispy fried rolls filled with julienned vegetables and light soy seasoning.' },
    { id: 's10', title: 'Russian Salad', category: 'starters', veg: 'veg', badge: '', img: 'images/russian salad.png', desc: 'Creamy cold salad with diced potatoes, peas, carrots, apples, and mayo dressing.' },
    { id: 's11', title: 'Raita & Chutni Selection', category: 'starters', veg: 'veg', badge: 'Included', img: 'images/chutni and raita.png', desc: 'Includes authentic Asli Chutni and sweet-sour Aaloo Bukhara plum chutney.' },

    // MAIN COURSE - KARAI & HANDI
    { id: 'm1', title: 'Chicken Reshmi Handi', category: 'main', veg: 'nonveg', badge: 'Bestseller', img: 'images/chicken reshmi handi.png', desc: 'Boneless chicken cooked in a silky, rich cream and cashew nut gravy cooked in a clay handi.' },
    { id: 'm2', title: 'Special BBQ Handi', category: 'main', veg: 'nonveg', badge: 'Chef Special', img: 'images/chicken handi.png', desc: 'Charcoal-grilled BBQ chicken pieces tossed in a smoky, spiced onion-tomato gravy.' },
    { id: 'm3', title: 'Desi Chicken Karai', category: 'main', veg: 'nonveg', badge: 'Must Try', img: 'images/chicken karahi.png', desc: 'Authentic wok-cooked chicken simmered with tomatoes, green chilies, and freshly ground spices.' },
    { id: 'm4', title: 'Mutton Karai', category: 'main', veg: 'nonveg', badge: 'Royal Choice', img: 'images/mutton karahi.png', desc: 'Tender mutton cuts flash-cooked in tomato gravy with ginger juliennes and whole black pepper.' },
    { id: 'm5', title: 'Kabab Handi', category: 'main', veg: 'nonveg', badge: '', img: 'images/handi kabab.png', desc: 'Juicy grilled seekh kababs simmered in a rich spiced curry gravy.' },
    { id: 'm6', title: 'Boneless Chicken Handi', category: 'main', veg: 'nonveg', badge: '', img: 'images/chicken handi.png', desc: 'Tender boneless chicken cubes cooked in a buttery tomato-cream sauce.' },
    { id: 'm7', title: 'Paneer Handi', category: 'main', veg: 'veg', badge: 'Pure Veg', img: 'images/chicken reshmi handi.png', desc: 'Fresh cottage cheese cubes cooked in a rich, velvety spiced tomato and cashew gravy.' },

    // MAIN COURSE - BIRYANI & RICE
    { id: 'b1', title: 'Zafrani Chicken Biryani', category: 'main', veg: 'nonveg', badge: 'Signature Dish', img: 'images/biryani.jpg', desc: 'Long-grain basmati rice layered with marinated chicken, saffron, and aromatic biryani spices.' },
    { id: 'b2', title: 'Special White Biryani', category: 'main', veg: 'nonveg', badge: 'Delicacy', img: 'images/biryani.jpg', desc: 'Fragrant white basmati rice cooked with succulent chicken, yogurt, and subtle green spices.' },
    { id: 'b3', title: 'Royal Beef Biryani', category: 'main', veg: 'nonveg', badge: 'Traditional', img: 'images/biryani.jpg', desc: 'Rich basmati rice steam-cooked with slow-roasted tender beef chunks and herbs.' },
    { id: 'b4', title: 'Naili Mutton Biryani', category: 'main', veg: 'nonveg', badge: 'Grand Feast', img: 'images/biryani.jpg', desc: 'Premium basmati biryani prepared with bone marrow mutton joints and saffron.' },
    { id: 'b5', title: 'Chicken & Beef Mandi', category: 'main', veg: 'nonveg', badge: 'Arabic Special', img: 'images/biryani.jpg', desc: 'Authentic smoked Yemeni style rice topped with tender roasted meat cuts and dry fruits.' },
    { id: 'b6', title: 'Current Pulao / Beef Pulao', category: 'main', veg: 'nonveg', badge: '', img: 'images/biryani.jpg', desc: 'Fragrant broth-cooked basmati pulao infused with whole spices and tender beef.' },
    { id: 'b7', title: 'Vegetable Biryani / Pulao', category: 'main', veg: 'veg', badge: 'Pure Veg', img: 'images/biryani.jpg', desc: 'Aromatic basmati rice cooked with fresh garden vegetables, mint, and spices.' },

    // MAIN COURSE - GRAVIES & TRADITIONAL
    { id: 'g1', title: 'Special Beef Nihari', category: 'main', veg: 'nonveg', badge: 'Famous', img: 'images/beef_nihari.jpg', desc: 'Slow-cooked shank beef stew enriched with bone marrow, ginger, and aromatic Nihari spices.' },
    { id: 'g2', title: 'Shahi Haleem', category: 'main', veg: 'nonveg', badge: 'Classic', img: 'images/shahi_haleem.jpg', desc: 'Slow-simmered blend of grains, lentils, and shredded meat garnished with fried onions & mint.' },
    { id: 'g3', title: 'Mutton Masala / Rosh', category: 'main', veg: 'nonveg', badge: '', img: 'images/mutton karahi.png', desc: 'Tender mutton cooked in traditional White Rosh style or rich brown gravy.' },
    { id: 'g4', title: 'Palak Paneer', category: 'main', veg: 'veg', badge: 'Pure Veg', img: 'images/vegetable pakora.png', desc: 'Fresh spinach puree cooked with spices and tossed with fried cottage cheese cubes.' },
    { id: 'g5', title: 'Daal Makhni', category: 'main', veg: 'veg', badge: 'Pure Veg', img: 'images/shahi_haleem.jpg', desc: 'Black lentils slow-cooked overnight with cream, butter, and mild Indian spices.' },
    { id: 'g6', title: 'Aloo Qeema / Katakat', category: 'main', veg: 'nonveg', badge: '', img: 'images/chicken karahi.png', desc: 'Sizzling minced meat cooked on a flat tawa with potatoes, tomatoes, and green chilies.' },
    { id: 'g7', title: 'Naan & Roghani Naan Selection', category: 'main', veg: 'veg', badge: 'Breads', img: 'images/roghani_naan.jpg', desc: 'Fresh clay-oven baked Naan, Roghani sesame naan, Tandoori Roti, Chapati & Parathas.' },

    // BBQ & GRILL
    { id: 'q1', title: 'Koila & Malai Tikka', category: 'bbq', veg: 'nonveg', badge: 'BBQ Special', img: 'images/bbq_tikka.jpg', desc: 'Charcoal-grilled chicken quarters marinated in creamy mallet spices or fiery red marinade.' },
    { id: 'q2', title: 'Balochi & Bihari Tikka', category: 'bbq', veg: 'nonveg', badge: 'Spicy', img: 'images/bbq_tikka.jpg', desc: 'Char-grilled chicken spiced with authentic Balochi dried herbs or Bihar mustard marinade.' },
    { id: 'q3', title: 'Chicken Malai Boti', category: 'bbq', veg: 'nonveg', badge: 'Melt-in-Mouth', img: 'images/bbq_tikka.jpg', desc: 'Boneless chicken cubes marinated in green chilies, cream, and cheese grilled over coal.' },
    { id: 'q4', title: 'Kashmeeri & Labnani Boti', category: 'bbq', veg: 'nonveg', badge: '', img: 'images/bbq_tikka.jpg', desc: 'Tender boneless meat morsels infused with saffron or Lebanese garlic herb marinade.' },
    { id: 'q5', title: 'Turkish & Reshmi Kabab', category: 'bbq', veg: 'nonveg', badge: 'Customer Favorite', img: 'images/seekh_kabab.jpg', desc: 'Silky minced chicken seekh kababs flavored with Bell peppers, herbs, and light spices.' },
    { id: 'q6', title: 'Beef Dhaga & Gola Kabab', category: 'bbq', veg: 'nonveg', badge: 'Traditional', img: 'images/seekh_kabab.jpg', desc: 'Ultra-tender beef kababs bound with cotton thread or shaped into juicy round gola balls.' },
    { id: 'q7', title: 'Cheese & Angara Kabab', category: 'bbq', veg: 'nonveg', badge: 'Hot & Cheesy', img: 'images/seekh_kabab.jpg', desc: 'Spiced seekh kababs stuffed with molten mozzarella cheese or flame-charred Angara style.' },
    { id: 'q8', title: 'Whole Chargah & BBQ Fish', category: 'bbq', veg: 'nonveg', badge: 'Seafood & Roast', img: 'images/fried fish.png', desc: 'Deep-fried marinated whole chicken chargah and charcoal grilled seasoned fish.' },

    // CHINESE & CONTINENTAL
    { id: 'c1', title: 'Vegetable & Chicken Chow Mein', category: 'chinese', veg: 'veg', badge: 'Popular', img: 'images/mint and chicken roll.png', desc: 'Stir-fried noodles with julienned cabbage, carrots, bell peppers, and savory sauces.' },
    { id: 'c2', title: 'Singaporean Rice', category: 'chinese', veg: 'nonveg', badge: 'Specialty', img: 'images/biryani.jpg', desc: 'Layered fried rice, noodles, spicy mayo sauce, and sautéed chicken garlic topping.' },
    { id: 'c3', title: 'Vegetable Manchurian', category: 'chinese', veg: 'veg', badge: 'Pure Veg', img: 'images/chicken wonton.png', desc: 'Fried vegetable balls tossed in a tangy, spicy Indo-Chinese Manchurian sauce.' },
    { id: 'c4', title: 'Pasta with Fresh Vegetables', category: 'chinese', veg: 'veg', badge: 'Pure Veg', img: 'images/Vegetable Spring Rolls.png', desc: 'Penne pasta tossed with garden vegetables in a savory garlic herb cream sauce.' },

    // DESSERTS & BEVERAGES
    { id: 'd1', title: 'Special Gajar Halwa', category: 'desserts', veg: 'veg', badge: 'Winter Special', img: 'images/chutni and raita.png', desc: 'Slow-cooked carrot halwa made with fresh red carrots, khoya, pure ghee, and nuts.' },
    { id: 'd2', title: 'Shahi Rabri Kheer', category: 'desserts', veg: 'veg', badge: 'Traditional', img: 'images/chicken reshmi handi.png', desc: 'Rich rice pudding cooked with thick condensed milk, cardamom, saffron, and silver foil.' },
    { id: 'd3', title: 'Doodh Dulari', category: 'desserts', veg: 'veg', badge: 'Royal Sweet', img: 'images/russian salad.png', desc: 'Creamy milk dessert with mini rasgullas, colorful chamcham sweets, jellies, and nuts.' },
    { id: 'd4', title: 'Lab E Sheeren', category: 'desserts', veg: 'veg', badge: 'Feast Favorite', img: 'images/russian salad.png', desc: 'Rich custard pudding combined with fruit cocktail, vermicelli noodles, and cream.' },
    { id: 'd5', title: 'Zarda & Special Green Zarda', category: 'desserts', veg: 'veg', badge: '', img: 'images/biryani.jpg', desc: 'Sweet aromatic basmati rice cooked with raisins, almonds, candied fruits, and khoya.' },
    { id: 'd6', title: 'Anjeer & Kaju Halwa', category: 'desserts', veg: 'veg', badge: 'Luxury Halwa', img: 'images/aloo tikki.png', desc: 'Rich luxury halwa prepared from ground figs, cashew nuts, and clarified butter.' },
    { id: 'd7', title: 'Kulfa Delight & Ice Cream', category: 'desserts', veg: 'veg', badge: 'Chilled', img: 'images/arabian puff.png', desc: 'Traditional rich pistachio kulfa falooda and assorted gourmet ice cream scoops.' },
    { id: 'd8', title: 'Fresh Lime, Soft Drinks & Green Tea', category: 'desserts', veg: 'veg', badge: 'Beverages', img: 'images/chutni and raita.png', desc: 'Chilled fresh lime soda, assorted carbonated drinks, mineral water & digestif Green Tea.' }
];

const DEFAULT_SERVICES = [
    {
        id: 'serv-1',
        title: 'Wedding & Reception Catering',
        icon: 'fa-solid fa-hotel',
        desc: 'Complete food and catering arrangements for grand weddings, receptions, and valima banquets with customized menus.',
        bullets: ['Complete Buffet & Live BBQ Counter Setup', 'VIP Bride & Groom Table Service', 'Coordinated Linen & Chafing Dish Presentation']
    },
    {
        id: 'serv-2',
        title: 'Corporate Functions & Lunches',
        icon: 'fa-solid fa-briefcase',
        desc: 'Professional catering for office lunches, executive meetings, seminars, and corporate celebrations across Karachi.',
        bullets: ['Timely Meal Delivery & Set Up', 'Executive Bento & Buffet Lines', 'Clean Hygienic Packaging Standards']
    },
    {
        id: 'serv-3',
        title: 'Birthday & Family Celebrations',
        icon: 'fa-solid fa-cake-candles',
        desc: 'Tailored food menus for birthday parties, family reunions, anniversaries, and housewarming dinners.',
        bullets: ['Kid-Friendly & Theme Menus', 'Live Fast Food / Snack Counters', 'Flexible Guest Count Options']
    },
    {
        id: 'serv-4',
        title: 'Outdoor Lawn & Venue Catering',
        icon: 'fa-solid fa-tree',
        desc: 'On-site catering setup for outdoor farmhouses, lawns, open grounds, and private event venues.',
        bullets: ['Live Charcoal BBQ Coal Setup', 'Weatherproof Warm Buffet Stations', 'On-Site Chef & Serving Team']
    },
    {
        id: 'serv-5',
        title: 'Full Buffet & Fine Dining Setup',
        icon: 'fa-solid fa-utensils',
        desc: 'Complete buffet coordination including polished chafing dishes, premium cutlery, and uniformed staff.',
        bullets: ['Stainless Steel Chafing Dishes', 'Uniformed Serving Staff', 'Clean Up & Hygiene Protocol']
    },
    {
        id: 'serv-6',
        title: 'Tea & Hi-Tea Refreshments',
        icon: 'fa-solid fa-mug-hot',
        desc: 'Specialized tea, coffee, snacks, pastries, samosas, and high-tea platters for corporate and private gatherings.',
        bullets: ['Fresh Brewed Tea & Coffee Bar', 'Assorted Crispy Starters & Sweets', 'Quick Turnaround Setup']
    },
    {
        id: 'serv-7',
        title: 'Industrial Workplace Catering',
        icon: 'fa-solid fa-industry',
        desc: 'Reliable meal solutions for factory workers, shifts, and industrial site operational requirements.',
        bullets: ['Nutritious Daily Menu Cycles', 'Punctual Shift Meal Delivery', 'Cost-Effective Bulk Pricing']
    },
    {
        id: 'serv-8',
        title: 'Institutional Cafeteria Management',
        icon: 'fa-solid fa-graduation-cap',
        desc: 'Full cafeteria management solutions suitable for universities, colleges, and educational organizations.',
        bullets: ['Daily Fresh Menu Rotation', 'Hygienic Kitchen Operations', 'Flexible Student & Staff Packages']
    }
];

const DEFAULT_CLIENTS = [
    { id: 'c1', name: 'STEVETA', logo: 'images/client_stevta.svg' },
    { id: 'c2', name: 'FAST UNI', logo: 'images/client_fast.svg' },
    { id: 'c3', name: 'PAF UNI', logo: 'images/client_paf.svg' },
    { id: 'c4', name: 'Al-Khidmat Foundation', logo: 'images/client_alkhidmat.svg' }
];

// DEFAULT CONFIG STATE
let configState = {
    waPhone: '+923198399557', // Target testing WhatsApp number
    email: 'hamid102raza7575@gmail.com',
    address: 'A-240 Fine House, Shahra-e-Faisal, Near Kawish Crown Plaza, Karachi.',
    aboutCopy: 'Friends Catering is a premier professional catering service dedicated to providing fresh food, authentic local taste, hygienic preparation, and reliable event execution. We provide customized catering solutions for weddings, corporate functions, family celebrations, private dinners, industrial workplaces, and institutional dining halls across Karachi.',
    clients: DEFAULT_CLIENTS,
    menu: DEFAULT_MENU,
    services: DEFAULT_SERVICES
};

// SELECTED DISHES FOR WHATSAPP QUOTE
let selectedDishes = [];
let activeCategory = 'all';
let activeDietary = 'all';

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    loadConfigFromStorage();
    initMobileNav();
    renderMenu();
    renderServices();
    initEstimator();
    initWhatsAppForm();
    initAdminSystem();
});

// Load config from LocalStorage
function loadConfigFromStorage() {
    const saved = localStorage.getItem('friends_catering_config_v1');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            configState = { ...configState, ...parsed };
            if (!configState.waPhone || configState.waPhone === '+923000000000') {
                configState.waPhone = '+923198399557';
            }

            if (!Array.isArray(configState.menu) || configState.menu.length === 0) {
                configState.menu = DEFAULT_MENU;
            } else {
                // Ensure all dishes have images synchronized from DEFAULT_MENU if missing or blank
                configState.menu = configState.menu.map(d => {
                    const def = DEFAULT_MENU.find(m => m.id === d.id);
                    if (def && (!d.img || d.img === '')) {
                        return { ...d, img: def.img };
                    }
                    return d;
                });
            }
            if (!Array.isArray(configState.services) || configState.services.length === 0) {
                configState.services = DEFAULT_SERVICES;
            }

            // Ensure clients array items are structured objects
            if (Array.isArray(configState.clients)) {
                const clientLogos = {
                    'STEVETA': 'images/client_stevta.svg',
                    'FAST UNI': 'images/client_fast.svg',
                    'PAF UNI': 'images/client_paf.svg',
                    'Al-Khidmat Foundation': 'images/client_alkhidmat.svg'
                };
                configState.clients = configState.clients.map((c, idx) => {
                    if (typeof c === 'string') {
                        return { id: 'c_' + idx + '_' + Date.now(), name: c, logo: clientLogos[c] || '' };
                    }
                    return c;
                });
            }
        } catch (e) {
            console.error('Failed to parse saved config:', e);
            configState.menu = DEFAULT_MENU;
            configState.services = DEFAULT_SERVICES;
        }
    } else {
        configState.menu = DEFAULT_MENU;
        configState.services = DEFAULT_SERVICES;
    }
    updateUIFromConfig();
}

function saveConfigToStorage() {
    if (!Array.isArray(configState.menu) || configState.menu.length === 0) {
        configState.menu = DEFAULT_MENU;
    }
    localStorage.setItem('friends_catering_config_v1', JSON.stringify(configState));
    updateUIFromConfig();
    renderMenu();
    renderServices();
}

function updateUIFromConfig() {
    // Update contact text in DOM
    const addrEl = document.getElementById('locAddressText');
    const emailEl = document.getElementById('locEmailText');
    const aboutEl = document.getElementById('aboutCopyText');

    if (addrEl) addrEl.innerHTML = `<i class="fa-solid fa-location-pin"></i> ${configState.address}`;
    if (emailEl) emailEl.innerHTML = `<i class="fa-solid fa-envelope"></i> ${configState.email}`;
    if (aboutEl) aboutEl.innerText = configState.aboutCopy;

    // Update clients grid
    const clientsGrid = document.getElementById('clientsGrid');
    if (clientsGrid && Array.isArray(configState.clients)) {
        clientsGrid.innerHTML = configState.clients.map(c => {
            const name = typeof c === 'string' ? c : (c.name || '');
            const logo = typeof c === 'string' ? '' : (c.logo || '');
            if (logo) {
                return `<div class="client-badge"><img src="${logo}" alt="${name} Logo" class="client-logo-img" title="${name}"></div>`;
            }
            return `<div class="client-badge"><span>${name}</span></div>`;
        }).join('');
    }
}

// --- NAVIGATION & MOBILE TOGGLE ---
function initMobileNav() {
    const toggleBtn = document.getElementById('mobileNavToggle');
    const sidebar = document.getElementById('sidebarPanel');
    const quickWa = document.getElementById('quickWhatsappBtn');

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    if (quickWa) {
        quickWa.addEventListener('click', () => {
            const targetNumber = cleanPhone(configState.waPhone);
            const defaultMsg = encodeURIComponent("Hello Friends Catering, I would like to inquire about your catering services.");
            window.open(`https://wa.me/${targetNumber}?text=${defaultMsg}`, '_blank');
        });
    }

    // Smooth nav highlight on scroll
    const links = document.querySelectorAll('.sidebar-nav .nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        sections.forEach(sec => {
            const top = sec.offsetTop - 120;
            if (window.scrollY >= top) {
                current = sec.getAttribute('id');
            }
        });
        links.forEach(l => {
            l.classList.remove('active');
            if (l.getAttribute('href') === `#${current}`) {
                l.classList.add('active');
            }
        });
    });
}

// --- RENDER MENU & FILTERS ---
function renderMenu() {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;

    let filtered = configState.menu.filter(dish => {
        const catMatch = activeCategory === 'all' || dish.category === activeCategory;
        const dietMatch = activeDietary === 'all' || dish.veg === activeDietary;
        return catMatch && dietMatch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="no-dishes" style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--clr-text-muted);"><i class="fa-solid fa-utensils" style="font-size: 2rem; margin-bottom: 10px;"></i> <p>No dishes match the selected category & dietary filter.</p></div>`;
        return;
    }

    grid.innerHTML = filtered.map(dish => {
        const isSelected = selectedDishes.includes(dish.id);
        const vegBadge = dish.veg === 'veg' 
            ? `<span class="dietary-badge veg">VEG</span>` 
            : `<span class="dietary-badge nonveg">NON-VEG</span>`;

        const imgContent = dish.img 
            ? `<img src="${dish.img}" alt="${dish.title}" class="dish-card-img" onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'dish-img-placeholder\\'><i class=\\'fa-solid fa-utensils\\'></i></div>';">`
            : `<div class="dish-img-placeholder"><i class="fa-solid fa-utensils"></i></div>`;

        return `
            <div class="dish-card" id="card-${dish.id}">
                <div>
                    <!-- Dish Image Box -->
                    <div class="dish-img-box">
                        ${imgContent}
                    </div>

                    <div class="dish-header">
                        <h3 class="dish-title">${dish.title}</h3>
                        ${vegBadge}
                    </div>
                    <p class="dish-desc" title="${dish.desc}">${dish.desc}</p>
                </div>
                <div class="dish-footer">
                    <button class="btn-add-dish ${isSelected ? 'selected' : ''}" onclick="toggleDishSelection('${dish.id}')">
                        <i class="fa-solid ${isSelected ? 'fa-check' : 'fa-plus'}"></i>
                        ${isSelected ? 'Selected' : 'Select Dish'}
                    </button>
                </div>
            </div>
        `;
    }).join('');

    // Setup Category Tabs
    const tabs = document.querySelectorAll('.cat-tab');
    tabs.forEach(t => {
        t.addEventListener('click', () => {
            tabs.forEach(tab => tab.classList.remove('active'));
            t.classList.add('active');
            activeCategory = t.getAttribute('data-category');
            renderMenu();
        });
    });

    // Setup Dietary Select
    const dietSelect = document.getElementById('dietarySelect');
    if (dietSelect) {
        dietSelect.onchange = (e) => {
            activeDietary = e.target.value;
            renderMenu();
        };
    }
}

// Toggle Dish in Inquiry Basket
window.toggleDishSelection = function(dishId) {
    const idx = selectedDishes.indexOf(dishId);
    if (idx > -1) {
        selectedDishes.splice(idx, 1);
    } else {
        selectedDishes.push(dishId);
    }
    renderMenu();
    updateSelectedTray();
};

let trayAutoTimer = null;

function updateSelectedTray() {
    const tray = document.getElementById('selectedTray');
    const trayCount = document.getElementById('trayCount');
    const attachedBox = document.getElementById('attachedDishesBox');
    const clearBtn = document.getElementById('clearTrayBtn');

    if (trayCount) trayCount.innerText = selectedDishes.length;

    if (selectedDishes.length > 0) {
        tray.classList.remove('hidden');

        // Auto-disappear in 2 seconds on its own
        if (trayAutoTimer) clearTimeout(trayAutoTimer);
        trayAutoTimer = setTimeout(() => {
            tray.classList.add('hidden');
        }, 2000);
    } else {
        tray.classList.add('hidden');
        if (trayAutoTimer) clearTimeout(trayAutoTimer);
    }

    if (clearBtn) {
        clearBtn.onclick = () => {
            selectedDishes = [];
            renderMenu();
            updateSelectedTray();
        };
    }

    // Render attached pills in form
    if (attachedBox) {
        if (selectedDishes.length === 0) {
            attachedBox.innerHTML = `<span class="placeholder-text"><i class="fa-solid fa-info-circle"></i> No dishes selected yet. <a href="#menu" class="btn-browse-menu-inline"><i class="fa-solid fa-book-open"></i> Browse Menu Catalog</a></span>`;
        } else {
            attachedBox.innerHTML = selectedDishes.map(id => {
                const dish = configState.menu.find(d => d.id === id);
                if (!dish) return '';
                return `
                    <span class="attached-dish-pill">
                        ${dish.title}
                        <i class="fa-solid fa-times" onclick="toggleDishSelection('${dish.id}')"></i>
                    </span>
                `;
            }).join('');
        }
    }
}

// --- RENDER SERVICES ---
function renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    grid.innerHTML = configState.services.map(s => `
        <div class="service-card">
            <div class="service-icon-box"><i class="${s.icon || 'fa-solid fa-bell-concierge'}"></i></div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
            <ul class="service-bullets">
                ${s.bullets.map(b => `<li><i class="fa-solid fa-circle-check"></i> ${b}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}

// --- EVENT ESTIMATOR ASSISTANT ---
function initEstimator() {
    const guests = document.getElementById('estGuests');
    const category = document.getElementById('estCategory');
    const menuType = document.getElementById('estMenuType');
    const resultText = document.getElementById('estResultText');
    const applyBtn = document.getElementById('applyEstimateBtn');

    function updateEst() {
        if (!guests || !resultText) return;
        const g = parseInt(guests.value) || 100;
        const cat = category.value;
        const m = menuType.value;

        let staffCount = Math.ceil(g / 35);
        if (staffCount < 2) staffCount = 2;

        let setup = 'Full Buffet Line with Stainless Steel Chafing Dishes';
        if (cat.includes('Outdoor')) setup = 'Live Outdoor Charcoal BBQ Stalls + Heated Buffet Line';
        if (cat.includes('Industrial')) setup = 'Bento Style Packaged Meals or Industrial Cafeteria Line';

        resultText.innerHTML = `For <strong>${g} guests</strong> at a <strong>${cat}</strong> with <strong>${m}</strong>, we recommend our ${setup}, along with <strong>${staffCount} uniformed service staff</strong> and complete cutlery arrangements.`;
    }

    if (guests) guests.addEventListener('input', updateEst);
    if (category) category.addEventListener('change', updateEst);
    if (menuType) menuType.addEventListener('change', updateEst);

    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            const gInput = document.getElementById('guestCount');
            const typeInput = document.getElementById('eventType');
            const notesInput = document.getElementById('custNotes');

            if (gInput) gInput.value = guests.value;
            if (typeInput) typeInput.value = category.value;
            if (notesInput) {
                notesInput.value = `[Estimator Recommended Setup]: ${menuType.value} for ${guests.value} guests at ${category.value}.\n` + notesInput.value;
            }

            window.location.href = '#contact';
        });
    }
}

// --- WHATSAPP FORM SUBMISSION ---
function initWhatsAppForm() {
    const form = document.getElementById('whatsappForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('custName').value.trim();
        const phone = document.getElementById('custPhone').value.trim();
        const address = document.getElementById('custAddress').value.trim();
        const eventType = document.getElementById('eventType').value;
        const guestCount = document.getElementById('guestCount').value;
        const eventDate = document.getElementById('eventDate').value;
        const notes = document.getElementById('custNotes').value.trim();

        // Selected Dishes Titles
        const selectedDishTitles = selectedDishes.map(id => {
            const d = configState.menu.find(m => m.id === id);
            return d ? d.title : '';
        }).filter(Boolean);

        let dishText = selectedDishTitles.length > 0 
            ? selectedDishTitles.map(t => `  - ${t}`).join('\n')
            : '  (No specific dishes pre-selected from menu)';

        let msg = `NEW CATERING INQUIRY - FRIENDS CATERING\n`;
        msg += `------------------------------------------\n`;
        msg += `Client Name: ${name}\n`;
        msg += `Contact Phone: ${phone}\n`;
        msg += `Venue Address: ${address}\n`;
        msg += `Event Type: ${eventType}\n`;
        msg += `Approx. Guests: ${guestCount}\n`;
        if (eventDate) msg += `Event Date: ${eventDate}\n`;
        msg += `------------------------------------------\n`;
        msg += `Selected Menu Items:\n${dishText}\n`;
        msg += `------------------------------------------\n`;
        if (notes) msg += `Special Requirements & Notes:\n${notes}\n`;
        msg += `------------------------------------------\n`;
        msg += `Sent via Friends Catering Web App`;

        const targetNumber = cleanPhone(configState.waPhone);
        const waUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(msg)}`;
        
        window.open(waUrl, '_blank');
    });
}

function cleanPhone(phone) {
    if (!phone) return '923198399557';
    let cleaned = phone.toString().replace(/[^0-9]/g, '');
    if (cleaned.startsWith('0092')) {
        cleaned = cleaned.substring(2);
    }
    if (cleaned.startsWith('03') && cleaned.length === 11) {
        cleaned = '92' + cleaned.substring(1);
    } else if (cleaned.startsWith('3') && cleaned.length === 10) {
        cleaned = '92' + cleaned;
    }
    return cleaned;
}

// --- BUSINESS OWNER ADMIN SYSTEM (PIN: 9999) ---
function initAdminSystem() {
    const adminBtn = document.getElementById('adminLoginBtn');
    const pinModal = document.getElementById('pinModal');
    const closePin = document.getElementById('closePinModal');
    const pinForm = document.getElementById('pinForm');
    const pinInput = document.getElementById('pinInput');
    const pinError = document.getElementById('pinError');

    const adminDrawer = document.getElementById('adminDrawer');
    const closeAdmin = document.getElementById('closeAdminDrawer');

    if (adminBtn) {
        adminBtn.addEventListener('click', () => {
            window.location.hash = 'admin9';
            openAdminDrawer();
        });
    }

    if (closePin) closePin.addEventListener('click', () => pinModal.classList.add('hidden'));
    if (closeAdmin) {
        closeAdmin.addEventListener('click', () => {
            adminDrawer.classList.add('hidden');
            if (window.location.hash.includes('admin9')) {
                history.pushState("", document.title, window.location.pathname + window.location.search);
            }
        });
    }

    // Check if URL contains /admin9 or #admin9 to pop open admin panel directly
    function checkAdminUrl() {
        const url = window.location.href;
        const path = window.location.pathname;
        const hash = window.location.hash;
        if (path.includes('admin9') || hash.includes('admin9') || url.includes('admin9')) {
            if (pinModal) pinModal.classList.add('hidden');
            openAdminDrawer();
        }
    }

    window.addEventListener('hashchange', checkAdminUrl);
    window.addEventListener('popstate', checkAdminUrl);
    checkAdminUrl();

    if (pinForm) {
        pinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            pinModal.classList.add('hidden');
            openAdminDrawer();
        });
    }

    // Admin Tab Controls
    const adminTabs = document.querySelectorAll('.admin-tab');
    adminTabs.forEach(t => {
        t.addEventListener('click', () => {
            adminTabs.forEach(tab => tab.classList.remove('active'));
            document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));

            t.classList.add('active');
            const targetId = t.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Save Config Button (Single Save Button)
    const saveBtn = document.getElementById('saveAdminConfigBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            // Auto submit active dish form if currently open in dish tab
            const dishFormBox = document.getElementById('dishFormBox');
            if (dishFormBox && !dishFormBox.classList.contains('hidden')) {
                const dishForm = document.getElementById('dishEditForm');
                if (dishForm) {
                    dishForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
                }
            }

            const waInput = document.getElementById('adminWaPhone')?.value.trim();
            const emailInput = document.getElementById('adminEmail')?.value.trim();
            const addrInput = document.getElementById('adminAddress')?.value.trim();
            const aboutInput = document.getElementById('adminAboutCopy')?.value.trim();

            if (waInput) configState.waPhone = waInput;
            if (emailInput) configState.email = emailInput;
            if (addrInput) configState.address = addrInput;
            if (aboutInput) configState.aboutCopy = aboutInput;

            // Collect Clients from Admin Row Inputs
            const clientRows = document.querySelectorAll('.admin-client-row');
            const updatedClients = [];
            clientRows.forEach((row, idx) => {
                const id = row.getAttribute('data-id') || ('c_' + idx + '_' + Date.now());
                const name = row.querySelector('.admin-client-name')?.value.trim() || '';
                const logo = row.querySelector('.admin-client-logo')?.value.trim() || '';
                if (name || logo) {
                    updatedClients.push({ id, name, logo });
                }
            });
            configState.clients = updatedClients;

            // Save to storage & immediately update all user-facing webpage elements!
            saveConfigToStorage();

            // Hide Admin Panel Drawer
            adminDrawer.classList.add('hidden');

            // Clear admin9 hash & redirect to user panel
            if (window.location.hash.includes('admin9')) {
                history.pushState("", document.title, window.location.pathname + window.location.search);
            }
            window.location.hash = 'home';

            // Show Toast Notification on User Panel
            showToast('All admin changes saved & applied live to website!');
        });
    }
}

function showToast(message) {
    let toast = document.getElementById('appToastNotification');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'appToastNotification';
        toast.className = 'app-toast-notification';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

function openAdminDrawer() {
    const adminDrawer = document.getElementById('adminDrawer');
    if (!adminDrawer) return;

    document.getElementById('adminWaPhone').value = configState.waPhone;
    document.getElementById('adminEmail').value = configState.email;
    document.getElementById('adminAddress').value = configState.address;
    document.getElementById('adminAboutCopy').value = configState.aboutCopy;

    renderAdminDishList();
    renderAdminClientsList();
    initDishManager();
    initClientManager();

    adminDrawer.classList.remove('hidden');
}

function renderAdminClientsList() {
    const list = document.getElementById('adminClientsList');
    if (!list) return;

    if (!Array.isArray(configState.clients) || configState.clients.length === 0) {
        list.innerHTML = `<p class="placeholder-text" style="padding: 10px;">No clients added yet. Click "+ Add New Client" above to add one.</p>`;
        return;
    }

    list.innerHTML = configState.clients.map(c => `
        <div class="admin-client-row" data-id="${c.id}">
            <div class="client-logo-preview-badge">
                ${c.logo ? `<img src="${c.logo}" alt="Preview" class="client-logo-img-prev" onerror="this.onerror=null; this.parentElement.innerHTML='<i class=\\'fa-solid fa-building\\' style=\\'color: var(--clr-emerald-primary);\\'></i>';">` : `<i class="fa-solid fa-building" style="color: var(--clr-emerald-primary);"></i>`}
            </div>
            <input type="text" class="admin-client-name" value="${c.name || ''}" placeholder="Client Name (e.g. FAST UNI)">
            <input type="text" class="admin-client-logo" value="${c.logo || ''}" placeholder="Logo URL / Path or browse..." title="${c.logo || ''}">
            <label class="btn-gold-sm btn-browse-file-sm" title="Upload Logo Image">
                <i class="fa-solid fa-folder-open"></i> Browse
                <input type="file" class="client-file-input" accept="image/*" style="display:none;" onchange="handleClientFileUpload(event, '${c.id}')">
            </label>
            <button type="button" class="btn-icon-del" onclick="deleteClientRow('${c.id}')" title="Delete Client"><i class="fa-solid fa-trash"></i></button>
        </div>
    `).join('');
}

window.handleClientFileUpload = function(e, clientId) {
    const file = e.target.files && e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const dataUrl = event.target.result;
            const row = e.target.closest('.admin-client-row');
            if (row) {
                const logoInput = row.querySelector('.admin-client-logo');
                if (logoInput) logoInput.value = dataUrl;
                const prevBadge = row.querySelector('.client-logo-preview-badge');
                if (prevBadge) {
                    prevBadge.innerHTML = `<img src="${dataUrl}" alt="Preview" class="client-logo-img-prev">`;
                }
            }
        };
        reader.readAsDataURL(file);
    }
};

window.deleteClientRow = function(clientId) {
    configState.clients = configState.clients.filter(c => c.id !== clientId);
    renderAdminClientsList();
};

function initClientManager() {
    const addClientBtn = document.getElementById('addNewClientBtn');
    if (addClientBtn) {
        addClientBtn.onclick = () => {
            if (!Array.isArray(configState.clients)) configState.clients = [];
            const newClient = {
                id: 'c_' + Date.now(),
                name: '',
                logo: ''
            };
            configState.clients.push(newClient);
            renderAdminClientsList();
        };
    }
}

function renderAdminDishList() {
    const list = document.getElementById('adminDishList');
    if (!list) return;

    list.innerHTML = configState.menu.map(d => `
        <div class="admin-dish-item">
            <div class="admin-dish-info">
                <h5>${d.title} <small>(${d.category} | ${d.veg})</small></h5>
                <p>${d.desc.substring(0, 70)}...</p>
            </div>
            <div class="admin-dish-controls">
                <button class="btn-icon-edit" onclick="editDish('${d.id}')" title="Edit Dish"><i class="fa-solid fa-pen"></i></button>
                <button class="btn-icon-del" onclick="deleteDish('${d.id}')" title="Delete Dish"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    `).join('');
}

function initDishManager() {
    const addBtn = document.getElementById('addNewDishBtn');
    const formBox = document.getElementById('dishFormBox');
    const cancelBtn = document.getElementById('cancelDishBtn');
    const form = document.getElementById('dishEditForm');
    const fileInput = document.getElementById('dishFileInput');
    const removeImgBtn = document.getElementById('removeDishImgBtn');

    if (addBtn) {
        addBtn.onclick = () => {
            document.getElementById('editDishId').value = '';
            document.getElementById('dishFormTitle').innerText = 'Add New Dish';
            form.reset();
            const prevBox = document.getElementById('dishImagePreviewBox');
            if (prevBox) prevBox.classList.add('hidden');
            formBox.classList.remove('hidden');
        };
    }

    if (cancelBtn) {
        cancelBtn.onclick = () => formBox.classList.add('hidden');
    }

    if (fileInput) {
        fileInput.onchange = (e) => {
            const file = e.target.files && e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const dataUrl = event.target.result;
                    const imgInput = document.getElementById('dishImage');
                    if (imgInput) imgInput.value = dataUrl;
                    const prevBox = document.getElementById('dishImagePreviewBox');
                    const prevImg = document.getElementById('dishImagePreviewImg');
                    if (prevBox && prevImg) {
                        prevImg.src = dataUrl;
                        prevBox.classList.remove('hidden');
                    }
                };
                reader.readAsDataURL(file);
            }
        };
    }

    if (removeImgBtn) {
        removeImgBtn.onclick = () => {
            const imgInput = document.getElementById('dishImage');
            if (imgInput) imgInput.value = '';
            const prevBox = document.getElementById('dishImagePreviewBox');
            if (prevBox) prevBox.classList.add('hidden');
        };
    }

    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            const editId = document.getElementById('editDishId').value;
            const title = document.getElementById('dishName').value.trim();
            const category = document.getElementById('dishCategory').value;
            const veg = document.getElementById('dishVegStatus').value;
            const imgEl = document.getElementById('dishImage');
            const img = imgEl ? imgEl.value.trim() : '';
            const desc = document.getElementById('dishDesc').value.trim();

            if (editId) {
                // Edit existing
                const dish = configState.menu.find(m => m.id === editId);
                if (dish) {
                    dish.title = title;
                    dish.category = category;
                    dish.veg = veg;
                    dish.img = img;
                    dish.desc = desc;
                }
            } else {
                // Add new
                const newDish = {
                    id: 'd_' + Date.now(),
                    title,
                    category,
                    veg,
                    img,
                    desc
                };
                configState.menu.unshift(newDish);
            }

            saveConfigToStorage();
            renderMenu();
            renderAdminDishList();
            formBox.classList.add('hidden');
        };
    }
}

window.editDish = function(dishId) {
    const dish = configState.menu.find(m => m.id === dishId);
    if (!dish) return;

    document.getElementById('editDishId').value = dish.id;
    document.getElementById('dishFormTitle').innerText = 'Edit Dish: ' + dish.title;
    document.getElementById('dishName').value = dish.title;
    document.getElementById('dishCategory').value = dish.category;
    document.getElementById('dishVegStatus').value = dish.veg;
    
    const imgEl = document.getElementById('dishImage');
    if (imgEl) imgEl.value = dish.img || '';

    const prevBox = document.getElementById('dishImagePreviewBox');
    const prevImg = document.getElementById('dishImagePreviewImg');
    if (dish.img && prevBox && prevImg) {
        prevImg.src = dish.img;
        prevBox.classList.remove('hidden');
    } else if (prevBox) {
        prevBox.classList.add('hidden');
    }

    document.getElementById('dishDesc').value = dish.desc;
    document.getElementById('dishFormBox').classList.remove('hidden');
};

window.deleteDish = function(dishId) {
    if (confirm('Are you sure you want to remove this dish from the menu?')) {
        configState.menu = configState.menu.filter(m => m.id !== dishId);
        saveConfigToStorage();
        renderMenu();
        renderAdminDishList();
    }
};
