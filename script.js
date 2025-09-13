// Dados dos produtos
const products = [
    {
        id: 1,
        title: "Smartphone Galaxy S24",
        description: "Smartphone com tela de 6.1 polegadas, câmera de 50MP e bateria de longa duração.",
        price: 899.99,
        originalPrice: 1099.99,
        category: "electronics",
        image: "📱",
        rating: 4.8,
        reviews: 1247,
        badge: "Novidade"
    },
    {
        id: 2,
        title: "Notebook Gamer RTX 4060",
        description: "Notebook gamer com placa de vídeo RTX 4060, 16GB RAM e SSD de 512GB.",
        price: 2599.99,
        originalPrice: 2999.99,
        category: "electronics",
        image: "💻",
        rating: 4.9,
        reviews: 892,
        badge: "Oferta"
    },
    {
        id: 3,
        title: "Fone Bluetooth Premium",
        description: "Fone sem fio com cancelamento de ruído e bateria de 30 horas.",
        price: 199.99,
        originalPrice: 249.99,
        category: "electronics",
        image: "🎧",
        rating: 4.7,
        reviews: 2156,
        badge: "Popular"
    },
    {
        id: 4,
        title: "Smart TV 55 Polegadas",
        description: "TV 4K UHD com Android TV, HDR e som Dolby Atmos integrado.",
        price: 1299.99,
        originalPrice: 1599.99,
        category: "electronics",
        image: "📺",
        rating: 4.6,
        reviews: 743,
        badge: "Destaque"
    },
    {
        id: 5,
        title: "Cama Box King Size",
        description: "Cama box king size com colchão de molas ensacadas e cabeceira estofada.",
        price: 899.99,
        originalPrice: 1199.99,
        category: "home",
        image: "🛏️",
        rating: 4.5,
        reviews: 432,
        badge: "Promoção"
    },
    {
        id: 6,
        title: "Sofá 3 Lugares Cinza",
        description: "Sofá retrátil em tecido cinza com pés de madeira e almofadas decorativas.",
        price: 699.99,
        originalPrice: 899.99,
        category: "home",
        image: "🛋️",
        rating: 4.4,
        reviews: 678,
        badge: "Oferta"
    },
    {
        id: 7,
        title: "Mesa de Jantar 6 Lugares",
        description: "Mesa de jantar em madeira maciça com 6 cadeiras estofadas.",
        price: 1199.99,
        originalPrice: 1499.99,
        category: "home",
        image: "🍽️",
        rating: 4.7,
        reviews: 234,
        badge: "Novidade"
    },
    {
        id: 8,
        title: "Geladeira Duplex 300L",
        description: "Geladeira frost-free com freezer superior e dispensador de água.",
        price: 1599.99,
        originalPrice: 1899.99,
        category: "home",
        image: "❄️",
        rating: 4.6,
        reviews: 567,
        badge: "Popular"
    },
    {
        id: 9,
        title: "Tênis Nike Air Max",
        description: "Tênis esportivo com tecnologia Air Max para máximo conforto.",
        price: 299.99,
        originalPrice: 399.99,
        category: "fashion",
        image: "👟",
        rating: 4.8,
        reviews: 1890,
        badge: "Oferta"
    },
    {
        id: 10,
        title: "Jaqueta Jeans Masculina",
        description: "Jaqueta jeans masculina com corte clássico e lavagem especial.",
        price: 149.99,
        originalPrice: 199.99,
        category: "fashion",
        image: "🧥",
        rating: 4.3,
        reviews: 456,
        badge: "Promoção"
    },
    {
        id: 11,
        title: "Vestido Floral Feminino",
        description: "Vestido floral feminino com tecido leve e corte A.",
        price: 79.99,
        originalPrice: 99.99,
        category: "fashion",
        image: "👗",
        rating: 4.5,
        reviews: 789,
        badge: "Popular"
    },
    {
        id: 12,
        title: "Bolsa de Couro Legítimo",
        description: "Bolsa feminina em couro legítimo com alças ajustáveis.",
        price: 199.99,
        originalPrice: 249.99,
        category: "fashion",
        image: "👜",
        rating: 4.7,
        reviews: 324,
        badge: "Destaque"
    },
    {
        id: 13,
        title: "Bicicleta Mountain Bike",
        description: "Bicicleta mountain bike com 21 marchas e freios a disco.",
        price: 899.99,
        originalPrice: 1099.99,
        category: "sports",
        image: "🚴",
        rating: 4.6,
        reviews: 567,
        badge: "Oferta"
    },
    {
        id: 14,
        title: "Kit Academia Completo",
        description: "Kit completo para academia com halteres, barra e anilhas.",
        price: 499.99,
        originalPrice: 699.99,
        category: "sports",
        image: "🏋️",
        rating: 4.4,
        reviews: 234,
        badge: "Popular"
    },
    {
        id: 15,
        title: "Tênis de Corrida Adidas",
        description: "Tênis de corrida com tecnologia Boost para máxima performance.",
        price: 249.99,
        originalPrice: 329.99,
        category: "sports",
        image: "👟",
        rating: 4.8,
        reviews: 1456,
        badge: "Novidade"
    },
    {
        id: 16,
        title: "Chuteira Society Nike",
        description: "Chuteira society com tecnologia Flyknit e solado em borracha.",
        price: 199.99,
        originalPrice: 249.99,
        category: "sports",
        image: "⚽",
        rating: 4.5,
        reviews: 678,
        badge: "Promoção"
    }
];

// Estado global da aplicação
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';
let displayedProducts = 8;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    renderProducts();
    updateCartCount();
    setupSmoothScrolling();
    setupFormValidation();
}

// Event Listeners
function setupEventListeners() {
    // Menu mobile
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Filtros de categoria
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentCategory = e.target.dataset.category;
            displayedProducts = 8;
            
            // Atualizar botões ativos
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            renderProducts();
        });
    });

    // Busca
    const searchInput = document.getElementById('searchInput');
    searchInput?.addEventListener('input', debounce(handleSearch, 300));

    // Carrinho
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');

    cartBtn?.addEventListener('click', openCart);
    closeCart?.addEventListener('click', closeCartSidebar);
    cartOverlay?.addEventListener('click', closeCartSidebar);

    // Carregar mais produtos
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreBtn?.addEventListener('click', loadMoreProducts);

    // Formulário de contato
    const contactForm = document.getElementById('contactForm');
    contactForm?.addEventListener('submit', handleContactForm);

    // Newsletter
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm?.addEventListener('submit', handleNewsletter);
}

// Renderização de produtos
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    const filteredProducts = getFilteredProducts();
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    
    productsGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    updateLoadMoreButton(filteredProducts.length);
}

function getFilteredProducts() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    return products.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = product.title.toLowerCase().includes(searchTerm) || 
                            product.description.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in-up';
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    card.innerHTML = `
        <div class="product-image">
            ${product.image}
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">
                <span class="price-current">R$ ${product.price.toFixed(2)}</span>
                ${product.originalPrice > product.price ? 
                    `<span class="price-original">R$ ${product.originalPrice.toFixed(2)}</span>` : ''}
            </div>
            <div class="product-rating">
                <div class="stars">${'★'.repeat(Math.floor(product.rating))}</div>
                <span class="rating-text">(${product.rating}) • ${product.reviews} avaliações</span>
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho
            </button>
        </div>
    `;
    
    return card;
}

function updateLoadMoreButton(totalProducts) {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;
    
    if (displayedProducts >= totalProducts) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

function loadMoreProducts() {
    displayedProducts += 8;
    renderProducts();
}

// Busca
function handleSearch(e) {
    displayedProducts = 8;
    renderProducts();
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Carrinho de compras
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showNotification('Produto adicionado ao carrinho!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCartItems();
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        renderCartItems();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function openCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    renderCartItems();
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">Seu carrinho está vazio</p>';
        cartTotal.textContent = '0,00';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        cartItems.appendChild(cartItem);
        total += item.price * item.quantity;
    });
    
    cartTotal.textContent = total.toFixed(2);
}

// Scroll suave
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Formulários
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearErrors);
        });
    });
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    clearFieldError(field);
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Este campo é obrigatório');
        return false;
    }
    
    if (field.type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field, 'Email inválido');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFieldError(field, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ef4444';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '0.25rem';
    
    field.style.borderColor = '#ef4444';
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.style.borderColor = '';
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function clearErrors(e) {
    clearFieldError(e.target);
}

function handleContactForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validar todos os campos
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });
    
    if (!isValid) return;
    
    // Simular envio
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.innerHTML = '<span class="loading"></span> Enviando...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Mensagem enviada com sucesso!', 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function handleNewsletter(e) {
    e.preventDefault();
    
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    
    if (!isValidEmail(email)) {
        showNotification('Email inválido!', 'error');
        return;
    }
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.innerHTML = '<span class="loading"></span> Inscrevendo...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Inscrição realizada com sucesso!', 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Notificações
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 4 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// Animações de entrada
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observar elementos
    const elementsToAnimate = document.querySelectorAll('.feature-card, .product-card, .contact-item');
    elementsToAnimate.forEach(el => observer.observe(el));
}

// Inicializar animações quando a página carregar
window.addEventListener('load', setupScrollAnimations);

// Função para fechar menu mobile ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    });
});

// Adicionar efeito de hover nos cards de produto
document.addEventListener('DOMContentLoaded', function() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Função para calcular desconto
function calculateDiscount(originalPrice, currentPrice) {
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// Função para formatar preço
function formatPrice(price) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(price);
}

// Função para gerar estrelas de avaliação
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    
    if (hasHalfStar) {
        stars += '☆';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '☆';
    }
    
    return stars;
}

// Função para scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Adicionar botão de scroll to top
window.addEventListener('scroll', function() {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.onclick = scrollToTop;
    
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        opacity: ${window.scrollY > 300 ? '1' : '0'};
        transition: var(--transition);
        display: ${window.scrollY > 300 ? 'block' : 'none'};
    `;
    
    if (!document.querySelector('.scroll-top-btn')) {
        document.body.appendChild(scrollTopBtn);
    }
});

// Função para lazy loading de imagens (se houver imagens reais)
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Exportar funções globais necessárias
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
