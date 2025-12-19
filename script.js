// ===== DOM Elements =====
const productsGrid = document.getElementById('productsGrid');
const cartFab = document.getElementById('cartFab');
const cartCount = document.getElementById('cartCount');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const emptyCart = document.getElementById('emptyCart');
const totalAmount = document.getElementById('totalAmount');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');
const orderSummary = document.getElementById('orderSummary');
const orderTotal = document.getElementById('orderTotal');
const paymentModal = document.getElementById('paymentModal');
const closePayment = document.getElementById('closePayment');
const paymentAmount = document.getElementById('paymentAmount');
const confirmPayment = document.getElementById('confirmPayment');
const cancelPayment = document.getElementById('cancelPayment');
const submitOrder = document.getElementById('submitOrder');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const themeToggle = document.getElementById('themeToggle');
const successToast = document.getElementById('successToast');
const loadingOverlay = document.getElementById('loadingOverlay');
const contactForm = document.getElementById('contactForm');

// ===== Product Data =====
const products = [
    {
        id: 1,
        name: "Crystal Clear Gloss",
        description: "High-shine transparent gloss with vitamin E and jojoba oil for ultimate hydration.",
        price: 3500,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        badges: ["Bestseller"],
        inStock: true
    },
    {
        id: 2,
        name: "Plumping Shine",
        description: "Volumizing gloss with natural plumping agents for fuller-looking lips.",
        price: 4200,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        badges: ["New"],
        inStock: true
    },
    {
        id: 3,
        name: "Matte Perfection",
        description: "Long-lasting matte finish with creamy texture and comfortable wear.",
        price: 3800,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        badges: [],
        inStock: true
    },
    {
        id: 4,
        name: "Metallic Shimmer",
        description: "Shimmering metallic finish for a bold, statement look.",
        price: 4500,
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        badges: ["Limited"],
        inStock: true
    },
    {
        id: 5,
        name: "Glossy Nude",
        description: "Perfect nude shade with glossy finish for everyday elegance.",
        price: 3200,
        image: "images/glossnude.png",
        badges: [],
        inStock: true
    },
    {
        id: 6,
        name: "Berry Blush",
        description: "Rich berry tone with buildable color and glass-like shine.",
        price: 4000,
        image: "images/berryblush.png",
        badges: ["Bestseller"],
        inStock: true
    },
    {
        id: 7,
        name: "Glitter Gold",
        description: "Gold glitter infused gloss for special occasions and parties.",
        price: 4800,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        badges: ["Festive"],
        inStock: true
    },
    {
        id: 8,
        name: "Tinted Balm",
        description: "Hydrating tinted balm with SPF 15 protection and sheer color.",
        price: 2800,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        badges: ["SPF"],
        inStock: true
    }
];

// ===== Cart State =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentOrder = null;

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    init();
    setupEventListeners();
});

function init() {
    renderProducts();
    updateCart();
    setupIntersectionObserver();
    loadTheme();
    setupContactForm();
    setupNavigation();
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Cart
    cartFab.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', closeCartPanel);
    checkoutBtn.addEventListener('click', openCheckout);
    
    // Checkout
    closeCheckout.addEventListener('click', closeCheckoutModal);
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    
    // Payment
    closePayment.addEventListener('click', closePaymentModal);
    confirmPayment.addEventListener('click', handlePaymentConfirmation);
    cancelPayment.addEventListener('click', cancelOrder);
    
    // Navigation
    hamburger.addEventListener('click', toggleMobileMenu);
    themeToggle.addEventListener('click', toggleTheme);
    
    // Close modals on outside click
    document.addEventListener('click', (e) => {
        if (e.target === checkoutModal) closeCheckoutModal();
        if (e.target === paymentModal) closePaymentModal();
        if (e.target === mobileMenu) closeMobileMenu();
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCartPanel();
            closeCheckoutModal();
            closePaymentModal();
            closeMobileMenu();
        }
    });
}

function setupNavigation() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Update active nav link
                document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
                
                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// ===== Product Rendering =====
function renderProducts() {
    productsGrid.innerHTML = '';
    
    products.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            ${product.badges.map(badge => `<span class="product-badge">${badge}</span>`).join('')}
        </div>
        <div class="product-content">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">₦${product.price.toLocaleString()}</div>
            <div class="product-actions">
                <div class="quantity-selector">
                    <button class="qty-btn decrement" data-id="${product.id}">-</button>
                    <span class="qty-value" id="qty-${product.id}">1</span>
                    <button class="qty-btn increment" data-id="${product.id}">+</button>
                </div>
                <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners to buttons
    const addToCartBtn = card.querySelector('.add-to-cart');
    const incrementBtn = card.querySelector('.increment');
    const decrementBtn = card.querySelector('.decrement');
    const qtyValue = card.querySelector(`#qty-${product.id}`);
    
    let quantity = 1;
    
    incrementBtn.addEventListener('click', () => {
        quantity++;
        qtyValue.textContent = quantity;
    });
    
    decrementBtn.addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            qtyValue.textContent = quantity;
        }
    });
    
    addToCartBtn.addEventListener('click', () => {
        addToCart(product.id, quantity);
        showToast('Item added to cart!');
        quantity = 1;
        qtyValue.textContent = '1';
    });
    
    return card;
}

// ===== Cart Functions =====
function addToCart(productId, quantity) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity
        });
    }
    
    updateCart();
    animateCartIcon();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart UI
    renderCartItems();
    updateTotal();
}

function renderCartItems() {
    if (cart.length === 0) {
        emptyCart.classList.remove('hidden');
        cartItems.innerHTML = '';
        return;
    }
    
    emptyCart.classList.add('hidden');
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = createCartItem(item);
        cartItems.appendChild(cartItem);
    });
}

function createCartItem(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    
    div.innerHTML = `
        <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">₦${(item.price * item.quantity).toLocaleString()}</div>
            <div class="cart-item-actions">
                <div class="quantity-selector">
                    <button class="qty-btn decrement" data-id="${item.id}">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn increment" data-id="${item.id}">+</button>
                </div>
                <button class="remove-item" data-id="${item.id}" aria-label="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners
    const incrementBtn = div.querySelector('.increment');
    const decrementBtn = div.querySelector('.decrement');
    const removeBtn = div.querySelector('.remove-item');
    
    incrementBtn.addEventListener('click', () => {
        const item = cart.find(i => i.id === parseInt(incrementBtn.dataset.id));
        if (item) {
            item.quantity++;
            updateCart();
        }
    });
    
    decrementBtn.addEventListener('click', () => {
        const item = cart.find(i => i.id === parseInt(decrementBtn.dataset.id));
        if (item) {
            if (item.quantity > 1) {
                item.quantity--;
            } else {
                removeFromCart(item.id);
            }
            updateCart();
        }
    });
    
    removeBtn.addEventListener('click', () => {
        removeFromCart(parseInt(removeBtn.dataset.id));
    });
    
    return div;
}

function updateTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = `₦${total.toLocaleString()}`;
}

// ===== Cart Animation =====
function animateCartIcon() {
    cartFab.classList.remove('animate-bounce');
    void cartFab.offsetWidth; // Trigger reflow
    cartFab.classList.add('animate-bounce');
    
    // Remove animation class after animation completes
    setTimeout(() => {
        cartFab.classList.remove('animate-bounce');
    }, 1000);
}

// ===== Modal Functions =====
function toggleCart() {
    cartPanel.classList.toggle('active');
}

function closeCartPanel() {
    cartPanel.classList.remove('active');
}

function openCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    closeCartPanel();
    renderOrderSummary();
    checkoutModal.classList.add('active');
}

function closeCheckoutModal() {
    checkoutModal.classList.remove('active');
}

function openPayment() {
    closeCheckoutModal();
    paymentAmount.textContent = orderTotal.textContent;
    paymentModal.classList.add('active');
}

function closePaymentModal() {
    paymentModal.classList.remove('active');
}

// ===== Checkout Functions =====
function renderOrderSummary() {
    orderSummary.innerHTML = '';
    
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'order-item';
        div.innerHTML = `
            <div class="order-item-name">
                ${item.name}
                <span class="order-item-qty">x${item.quantity}</span>
            </div>
            <div class="order-item-price">₦${(item.price * item.quantity).toLocaleString()}</div>
        `;
        orderSummary.appendChild(div);
    });
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    orderTotal.textContent = `₦${total.toLocaleString()}`;
}

async function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        return;
    }
    
    // Create order object
    currentOrder = {
        id: Date.now().toString(36) + Math.random().toString(36).substr(2),
        customer: {
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value
        },
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    showLoading();
    
    // Simulate API call
    setTimeout(() => {
        hideLoading();
        openPayment();
    }, 1000);
}

function validateForm() {
    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const address = document.getElementById('address');
    
    let isValid = true;
    
    // Reset errors
    [name, email, phone, address].forEach(field => {
        field.style.borderColor = '';
    });
    
    // Validate name
    if (!name.value.trim()) {
        name.style.borderColor = '#EF4444';
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.style.borderColor = '#EF4444';
        isValid = false;
    }
    
    // Validate phone
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]+$/;
    if (!phoneRegex.test(phone.value)) {
        phone.style.borderColor = '#EF4444';
        isValid = false;
    }
    
    // Validate address
    if (!address.value.trim()) {
        address.style.borderColor = '#EF4444';
        isValid = false;
    }
    
    return isValid;
}

// ===== Payment Functions =====
function handlePaymentConfirmation() {
    if (!currentOrder) return;
    
    // Prepare WhatsApp message
    const itemsText = currentOrder.items.map(item => 
        `${item.name} x${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}`
    ).join('%0A');
    
    const message = `*NEW ORDER - LuxeGloss*%0A%0A` +
        `*Order ID:* ${currentOrder.id}%0A` +
        `*Customer:* ${currentOrder.customer.name}%0A` +
        `*Phone:* ${currentOrder.customer.phone}%0A` +
        `*Email:* ${currentOrder.customer.email}%0A%0A` +
        `*Shipping Address:*%0A${currentOrder.customer.address}%0A%0A` +
        `*Order Items:*%0A${itemsText}%0A%0A` +
        `*Total Amount:* ₦${currentOrder.total.toLocaleString()}%0A%0A` +
        `Please confirm payment receipt and update order status.`;
    
    const whatsappUrl = `https://wa.me/2349151594935?text=${encodeURIComponent(message)}`;
    
    // Show confirmation before redirecting
    if (confirm('You will be redirected to WhatsApp to confirm your payment with the business owner. Continue?')) {
        window.open(whatsappUrl, '_blank');
        
        // Send email notifications (simulated)
        sendEmailNotifications();
        
        // Clear cart and show success message
        cart = [];
        updateCart();
        currentOrder = null;
        
        closePaymentModal();
        showToast('Order placed successfully.');
        
        // Reset form
        checkoutForm.reset();
    }
}

function sendEmailNotifications() {
    // In a real implementation, you would use EmailJS or similar service
    console.log('Sending email notifications...');
    console.log('Customer email:', currentOrder.customer.email);
    console.log('Owner notification sent');
}

function cancelOrder() {
    if (confirm('Are you sure you want to cancel this order?')) {
        currentOrder = null;
        closePaymentModal();
        showToast('Order cancelled');
    }
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (mobileMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Contact Form =====
function setupContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contactName');
        const email = document.getElementById('contactEmail');
        const subject = document.getElementById('contactSubject');
        const message = document.getElementById('contactMessage');
        
        if (!validateContactForm()) {
            return;
        }
        
        showLoading();
        
        // Simulate sending message
        setTimeout(() => {
            hideLoading();
            showToast('Message sent successfully! We\'ll get back to you soon.');
            contactForm.reset();
        }, 1500);
    });
}

function validateContactForm() {
    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const subject = document.getElementById('contactSubject');
    const message = document.getElementById('contactMessage');
    
    let isValid = true;
    
    // Reset errors
    [name, email, subject, message].forEach(field => {
        if (field) field.style.borderColor = '';
    });
    
    // Validate name
    if (name && !name.value.trim()) {
        name.style.borderColor = '#EF4444';
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email.value)) {
        email.style.borderColor = '#EF4444';
        isValid = false;
    }
    
    // Validate subject
    if (subject && !subject.value.trim()) {
        subject.style.borderColor = '#EF4444';
        isValid = false;
    }
    
    // Validate message
    if (message && !message.value.trim()) {
        message.style.borderColor = '#EF4444';
        isValid = false;
    }
    
    return isValid;
}

// ===== Theme Toggle =====
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    
    if (document.body.classList.contains('dark-mode')) {
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    } else {
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    }
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.querySelector('i').className = 'fas fa-sun';
    }
}

// ===== Toast Notification =====
function showToast(message) {
    successToast.querySelector('.toast-message').textContent = message;
    successToast.classList.add('active');
    
    setTimeout(() => {
        successToast.classList.remove('active');
    }, 3000);
}

// ===== Loading Overlay =====
function showLoading() {
    loadingOverlay.classList.add('active');
}

function hideLoading() {
    loadingOverlay.classList.remove('active');
}

// ===== Intersection Observer for Animations =====
function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-up');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe product cards
    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
}

// ===== Button Ripple Effect =====
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-primary')) {
        createRipple(e);
    }
});

function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.7);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);