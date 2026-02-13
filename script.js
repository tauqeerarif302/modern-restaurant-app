// Menu Data
const menuData = [
    {
        id: 1,
        title: "Luminous Wagyu Burger",
        category: "burgers",
        price: 18.99,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Hand-pressed Wagyu beef, truffle aioli, aged gruyère, and caramelized onions on a gold-dusted brioche bun."
    },
    {
        id: 2,
        title: "Truffle Forest Pizza",
        category: "pizzas",
        price: 24.50,
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Wild mushrooms, fresh black truffle shavings, buffalo mozzarella, and roasted garlic cream."
    },
    {
        id: 3,
        title: "Gold Leaf Opera Cake",
        category: "desserts",
        price: 12.00,
        img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Layers of almond sponge, coffee ganache, and decadent dark chocolate topped with 24k gold leaf."
    },
    {
        id: 4,
        title: "Signature Noir Martini",
        category: "drinks",
        price: 15.00,
        img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Premium vodka, artisan espresso, and vanilla bean foam with a hint of dark cocoa."
    },
    {
        id: 5,
        title: "Spicy Diavola Pizza",
        category: "pizzas",
        price: 21.00,
        img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Spicy calabrese salami, artisan nduja, chili flakes, and hot honey drizzle."
    },
    {
        id: 6,
        title: "Classic Avocado Toast",
        category: "burgers", // Using as a savory item
        price: 14.50,
        img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Smashed Haas avocado, poached free-range egg, and radish sprouts on sourdough bread."
    }
];

// State
let cart = [];
let currentCategory = 'all';

// Selectors
const menuGrid = document.getElementById('menu-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const overlay = document.getElementById('overlay');
const header = document.getElementById('header');

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    displayMenuItems(menuData);
    loadCart();
    initTheme();
});

// Display Menu Items
function displayMenuItems(items) {
    let displayMenu = items.map(item => {
        return `
            <article class="menu-item glass">
                <img src="${item.img}" alt="${item.title}" class="item-img">
                <div class="item-content">
                    <div class="item-header">
                        <h3 class="item-title">${item.title}</h3>
                        <span class="item-price">$${item.price.toFixed(2)}</span>
                    </div>
                    <p class="item-desc">${item.desc}</p>
                    <button class="add-to-cart" onclick="addToCart(${item.id})">Add to Order</button>
                </div>
            </article>
        `;
    }).join("");
    menuGrid.innerHTML = displayMenu;
}

// Filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const category = e.currentTarget.dataset.category;
        filterBtns.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');

        if (category === 'all') {
            displayMenuItems(menuData);
        } else {
            const filtered = menuData.filter(item => item.category === category);
            displayMenuItems(filtered);
        }
    });
});

// Cart Logic
function addToCart(id) {
    const item = menuData.find(i => i.id === id);
    const cartItem = cart.find(i => i.id === id);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCartUI();
    saveCart();
    openCartSidebar();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
    saveCart();
}

function changeQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
            saveCart();
        }
    }
}

function updateCartUI() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted); margin-top: 2rem;">Your cart is empty</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join("");
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    cartTotalElement.innerText = `$${total.toFixed(2)}`;
    cartCountElement.innerText = count;
}

function saveCart() {
    localStorage.setItem('lumiere_cart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('lumiere_cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartUI();
    }
}

// UI Handlers
function openCartSidebar() {
    cartSidebar.classList.add('open');
    overlay.classList.add('open');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('open');
}

cartToggle.addEventListener('click', openCartSidebar);
closeCart.addEventListener('click', closeCartSidebar);
overlay.addEventListener('click', closeCartSidebar);

// Theme Logic
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Scroll Effect for Header
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
