// ========== DATA & STATE MANAGEMENT ==========

// Data Game Packages
const gamePackages = {
    ml: {
        name: "Mobile Legends",
        rank: [
            { id: "ml-rank-1", name: "Warrior to Elite", price: 15000, stars: 10, time: "1-2 hours", popular: false },
            { id: "ml-rank-2", name: "Elite to Master", price: 30000, stars: 20, time: "3-5 hours", popular: false },
            { id: "ml-rank-3", name: "Master to Epic", price: 50000, stars: 25, time: "6-8 hours", popular: true },
            { id: "ml-rank-4", name: "Epic to Legend", price: 75000, stars: 30, time: "1-2 days", popular: false },
            { id: "ml-rank-5", name: "Legend to Mythic", price: 100000, stars: 35, time: "2-3 days", popular: false }
        ],
        winrate: [
            { id: "ml-wr-1", name: "50% to 60%", price: 40000, matches: 20, guarantee: true, popular: false },
            { id: "ml-wr-2", name: "60% to 70%", price: 70000, matches: 30, guarantee: true, popular: true },
            { id: "ml-wr-3", name: "70% to 80%", price: 120000, matches: 40, guarantee: true, popular: false }
        ],
        level: [
            { id: "ml-lvl-1", name: "Level 1-20", price: 25000, exp: "Fast", bonus: "Basic", popular: false },
            { id: "ml-lvl-2", name: "Level 20-40", price: 50000, exp: "Very Fast", bonus: "Premium", popular: true },
            { id: "ml-lvl-3", name: "Level 40-60", price: 80000, exp: "Ultra Fast", bonus: "All Rewards", popular: false }
        ]
    },
    pubg: {
        name: "PUBG Mobile",
        rank: [
            { id: "pubg-rank-1", name: "Bronze to Silver", price: 20000, points: 500, time: "1-2 hours", popular: false },
            { id: "pubg-rank-2", name: "Silver to Gold", price: 40000, points: 1000, time: "3-5 hours", popular: false },
            { id: "pubg-rank-3", name: "Gold to Platinum", price: 70000, points: 1500, time: "6-8 hours", popular: true },
            { id: "pubg-rank-4", name: "Platinum to Diamond", price: 120000, points: 2000, time: "1-2 days", popular: false }
        ],
        winrate: [
            { id: "pubg-wr-1", name: "Win Rate Boost 10%", price: 30000, matches: 15, guarantee: true, popular: false },
            { id: "pubg-wr-2", name: "Win Rate Boost 20%", price: 60000, matches: 25, guarantee: true, popular: true },
            { id: "pubg-wr-3", name: "Win Rate Boost 30%", price: 100000, matches: 35, guarantee: true, popular: false }
        ],
        level: [
            { id: "pubg-lvl-1", name: "Royal Pass Level 1-50", price: 35000, rewards: "All Basic", popular: false },
            { id: "pubg-lvl-2", name: "Royal Pass Level 1-100", price: 70000, rewards: "All Premium", popular: true }
        ]
    },
    valorant: {
        name: "Valorant",
        rank: [
            { id: "val-rank-1", name: "Iron to Bronze", price: 50000, rr: 50, time: "1 day", popular: false },
            { id: "val-rank-2", name: "Bronze to Silver", price: 80000, rr: 80, time: "2 days", popular: false },
            { id: "val-rank-3", name: "Silver to Gold", price: 120000, rr: 100, time: "3 days", popular: true },
            { id: "val-rank-4", name: "Gold to Platinum", price: 180000, rr: 120, time: "4 days", popular: false }
        ],
        winrate: [
            { id: "val-wr-1", name: "KDA Improvement", price: 60000, matches: 15, guarantee: true, popular: false },
            { id: "val-wr-2", name: "Win Rate Boost", price: 100000, matches: 25, guarantee: true, popular: true }
        ],
        level: [
            { id: "val-lvl-1", name: "Battlepass 1-30", price: 45000, rewards: "Weapon Skins", popular: false },
            { id: "val-lvl-2", name: "Battlepass 1-50", price: 80000, rewards: "All Rewards", popular: true }
        ]
    },
    lol: {
        name: "League of Legends",
        rank: [
            { id: "lol-rank-1", name: "Iron to Bronze", price: 40000, lp: 100, time: "1-2 days", popular: false },
            { id: "lol-rank-2", name: "Bronze to Silver", price: 60000, lp: 150, time: "2-3 days", popular: true },
            { id: "lol-rank-3", name: "Silver to Gold", price: 90000, lp: 200, time: "3-4 days", popular: false }
        ],
        winrate: [
            { id: "lol-wr-1", name: "Win Rate Boost 15%", price: 50000, matches: 20, guarantee: true, popular: true },
            { id: "lol-wr-2", name: "Win Rate Boost 25%", price: 85000, matches: 30, guarantee: true, popular: false }
        ],
        level: [
            { id: "lol-lvl-1", name: "Level 1-30", price: 35000, exp: "Fast Leveling", popular: false },
            { id: "lol-lvl-2", name: "Level 30-100", price: 70000, exp: "Ultra Fast", popular: true }
        ]
    },
    genshin: {
        name: "Genshin Impact",
        rank: [
            { id: "genshin-rank-1", name: "AR 1-30", price: 25000, adventureExp: 10000, time: "2-3 days", popular: false },
            { id: "genshin-rank-2", name: "AR 30-45", price: 50000, adventureExp: 20000, time: "4-5 days", popular: true },
            { id: "genshin-rank-3", name: "AR 45-55", price: 80000, adventureExp: 30000, time: "6-7 days", popular: false }
        ],
        winrate: [
            { id: "genshin-wr-1", name: "Spiral Abyss 9-12", price: 30000, stars: 36, guarantee: true, popular: true },
            { id: "genshin-wr-2", name: "Full Spiral Abyss", price: 60000, stars: 72, guarantee: true, popular: false }
        ],
        level: [
            { id: "genshin-lvl-1", name: "Character Leveling", price: 20000, levels: "1-80", popular: false },
            { id: "genshin-lvl-2", name: "Talent Leveling", price: 40000, talents: "1-9", popular: true }
        ]
    },
    ff: {
        name: "Free Fire",
        rank: [
            { id: "ff-rank-1", name: "Bronze to Silver", price: 10000, points: 300, time: "1 day", popular: false },
            { id: "ff-rank-2", name: "Silver to Gold", price: 20000, points: 600, time: "2 days", popular: true },
            { id: "ff-rank-3", name: "Gold to Diamond", price: 35000, points: 1000, time: "3 days", popular: false }
        ],
        winrate: [
            { id: "ff-wr-1", name: "Win Rate Boost", price: 15000, matches: 20, guarantee: true, popular: true },
            { id: "ff-wr-2", name: "K/D Improvement", price: 25000, matches: 30, guarantee: true, popular: false }
        ],
        level: [
            { id: "ff-lvl-1", name: "Level 1-50", price: 15000, rewards: "All Basic", popular: false },
            { id: "ff-lvl-2", name: "Level 50-70", price: 30000, rewards: "All Premium", popular: true }
        ]
    }
};

// Global state
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let purchaseHistory = JSON.parse(localStorage.getItem('purchaseHistory')) || [];
let users = JSON.parse(localStorage.getItem('users')) || [];
let selectedGame = null;
let selectedPackage = null;
let selectedPayment = null;

// DOM Elements
const dom = {
    navMenu: document.querySelector('.nav-menu'),
    hamburger: document.querySelector('.hamburger'),
    gameCategories: document.querySelectorAll('.category-btn'),
    gameCards: document.querySelectorAll('.game-card'),
    viewPackageButtons: document.querySelectorAll('.view-packages'),
    modal: document.getElementById('gamePackagesModal'),
    orderModal: document.getElementById('orderModal'),
    modalCloseButtons: document.querySelectorAll('.modal-close'),
    packageCategoryButtons: document.querySelectorAll('.package-category-btn'),
    paymentMethods: document.querySelectorAll('.payment-method'),
    orderForm: document.getElementById('orderForm'),
    orderTotal: document.getElementById('orderTotal'),
    selectedPayment: document.getElementById('selectedPayment'),
    changePayment: document.getElementById('changePayment'),
    contactForm: document.getElementById('contactForm')
};

// ========== MAIN INITIALIZATION ==========

function init() {
    console.log("Initializing Jockey Realm...");
    
    // Initialize core system
    setupEventListeners();
    initLoginSystem();
    checkAuthState();
    initFAQ();
    
    // Initialize new features
    initThemeToggle();
    initLiveChat();
    initProgressTracker();
    initReferralSystem();
    initAdminPanel();
    
    console.log("Initialization complete!");
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// ========== CORE FUNCTIONS ==========

function setupEventListeners() {
    console.log("Setting up event listeners...");
    
    // Navbar Hamburger Menu
    if (dom.hamburger) {
        dom.hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Game Categories Filter
    dom.gameCategories.forEach(btn => {
        btn.addEventListener('click', () => filterGames(btn.dataset.category));
    });
    
    // View Package Buttons
    dom.viewPackageButtons.forEach(btn => {
        btn.addEventListener('click', () => showGamePackages(btn.dataset.game));
    });
    
    // Modal Close Buttons
    dom.modalCloseButtons.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    // Package Category Buttons
    dom.packageCategoryButtons.forEach(btn => {
        btn.addEventListener('click', () => switchPackageCategory(btn.dataset.category));
    });
    
    // Payment Method Selection
    dom.paymentMethods.forEach(method => {
        method.addEventListener('click', () => selectPaymentMethod(method.dataset.method));
    });
    
    // Order Form Submission
    if (dom.orderForm) {
        dom.orderForm.addEventListener('submit', handleOrderSubmit);
    }
    
    // Change Payment Method
    if (dom.changePayment) {
        dom.changePayment.addEventListener('click', showPaymentMethods);
    }
    
    // Contact Form Submission
    if (dom.contactForm) {
        dom.contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === dom.modal) closeModal();
        if (e.target === dom.orderModal) closeModal();
        
        const authContainer = document.querySelector('.auth-container');
        if (authContainer && e.target === authContainer) closeAuth();
        
        if (!e.target.closest('.user-menu') && !e.target.closest('.user-avatar')) {
            const userMenu = document.querySelector('.user-menu');
            if (userMenu) userMenu.classList.remove('active');
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#!') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (dom.navMenu) {
                    dom.navMenu.classList.remove('active');
                    dom.hamburger.classList.remove('active');
                }
            }
        });
    });
    
    console.log("Event listeners setup complete!");
}

function toggleMobileMenu() {
    if (dom.navMenu && dom.hamburger) {
        dom.navMenu.classList.toggle('active');
        dom.hamburger.classList.toggle('active');
    }
}

function filterGames(category) {
    // Update active category button
    dom.gameCategories.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    
    // Filter game cards
    dom.gameCards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        if (category === 'all' || categories.includes(category)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function showGamePackages(game) {
    selectedGame = game;
    const gameData = gamePackages[game];
    
    if (!gameData) {
        showToast('Data game tidak ditemukan!', 'error');
        return;
    }
    
    // Update modal title
    document.getElementById('modalGameTitle').textContent = `Paket ${gameData.name}`;
    
    // Load packages for each category
    loadPackages('rank', gameData.rank);
    loadPackages('winrate', gameData.winrate);
    loadPackages('level', gameData.level);
    
    // Show modal
    dom.modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Reset to rank category
    switchPackageCategory('rank');
}

function loadPackages(category, packages) {
    const container = document.getElementById(`${category}Packages`).querySelector('.packages-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    packages.forEach(pkg => {
        const packageCard = createPackageCard(pkg, category);
        container.appendChild(packageCard);
    });
}

function createPackageCard(pkg, category) {
    const div = document.createElement('div');
    div.className = `package-card ${pkg.popular ? 'popular' : ''}`;
    div.innerHTML = `
        ${pkg.popular ? '<div class="package-badge">Terlaris</div>' : ''}
        <h4>${pkg.name}</h4>
        <div class="package-price">Rp ${pkg.price.toLocaleString()}</div>
        <ul class="package-features">
            ${category === 'rank' ? `
                ${pkg.stars ? `<li><i class="fas fa-check"></i> ${pkg.stars} Stars</li>` : ''}
                ${pkg.points ? `<li><i class="fas fa-check"></i> ${pkg.points} Points</li>` : ''}
                ${pkg.rr ? `<li><i class="fas fa-check"></i> ${pkg.rr} RR</li>` : ''}
                ${pkg.lp ? `<li><i class="fas fa-check"></i> ${pkg.lp} LP</li>` : ''}
                ${pkg.adventureExp ? `<li><i class="fas fa-check"></i> ${pkg.adventureExp} Adventure Exp</li>` : ''}
                <li><i class="fas fa-clock"></i> ${pkg.time}</li>
                <li><i class="fas fa-shield-alt"></i> Garansi 100%</li>
            ` : ''}
            ${category === 'winrate' ? `
                ${pkg.matches ? `<li><i class="fas fa-chart-line"></i> ${pkg.matches} Match</li>` : ''}
                ${pkg.stars ? `<li><i class="fas fa-star"></i> ${pkg.stars} Stars</li>` : ''}
                <li><i class="fas fa-check-circle"></i> ${pkg.guarantee ? 'Garansi Naik' : 'Hasil Terjamin'}</li>
                <li><i class="fas fa-user-tie"></i> Pro Player</li>
            ` : ''}
            ${category === 'level' ? `
                ${pkg.exp ? `<li><i class="fas fa-bolt"></i> ${pkg.exp}</li>` : ''}
                ${pkg.levels ? `<li><i class="fas fa-level-up-alt"></i> Level ${pkg.levels}</li>` : ''}
                ${pkg.talents ? `<li><i class="fas fa-gem"></i> Talent ${pkg.talents}</li>` : ''}
                ${pkg.bonus ? `<li><i class="fas fa-gift"></i> ${pkg.bonus}</li>` : ''}
                ${pkg.rewards ? `<li><i class="fas fa-trophy"></i> ${pkg.rewards}</li>` : ''}
                <li><i class="fas fa-rocket"></i> Proses Cepat</li>
            ` : ''}
        </ul>
        <button class="package-select" data-package-id="${pkg.id}">Pilih Paket</button>
    `;
    
    // Add event listener to select button
    const selectBtn = div.querySelector('.package-select');
    selectBtn.addEventListener('click', () => selectPackage(pkg, category));
    
    return div;
}

function switchPackageCategory(category) {
    // Update active button
    dom.packageCategoryButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    
    // Show corresponding packages
    const rankPackages = document.getElementById('rankPackages');
    const winratePackages = document.getElementById('winratePackages');
    const levelPackages = document.getElementById('levelPackages');
    
    if (rankPackages) rankPackages.style.display = category === 'rank' ? 'block' : 'none';
    if (winratePackages) winratePackages.style.display = category === 'winrate' ? 'block' : 'none';
    if (levelPackages) levelPackages.style.display = category === 'level' ? 'block' : 'none';
}

function selectPackage(pkg, category) {
    selectedPackage = pkg;
    
    // Set form values
    document.getElementById('selectedPackageId').value = pkg.id;
    document.getElementById('selectedGame').value = selectedGame;
    document.getElementById('selectedService').value = category;
    document.getElementById('orderTotal').textContent = `Rp ${pkg.price.toLocaleString('id-ID')}`;
    
    // Update package details
    updatePackageDetails(pkg, category);
    
    // Close packages modal and open order modal
    closeModal();
    setTimeout(() => {
        if (dom.orderModal) {
            dom.orderModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            // Reset payment selection
            selectedPayment = null;
            document.getElementById('selectedPayment').textContent = 'Belum dipilih';
            
            // Update payment methods visual
            document.querySelectorAll('.payment-method').forEach(m => {
                m.classList.remove('selected');
            });
            
            // Scroll to top of modal
            dom.orderModal.querySelector('.modal-body').scrollTop = 0;
        }
    }, 300);
}

function updatePackageDetails(pkg, category) {
    const gameName = gamePackages[selectedGame]?.name || selectedGame;
    const serviceName = category === 'rank' ? 'Rank Boost' : 
                       category === 'winrate' ? 'Win Rate Boost' : 'Level Up';
    
    document.getElementById('detailGame').textContent = gameName;
    document.getElementById('detailPackage').textContent = pkg.name;
    document.getElementById('detailService').textContent = serviceName;
    document.getElementById('detailTime').textContent = pkg.time || '1-3 hari';
}

function selectPaymentMethod(method) {
    selectedPayment = method;
    const methodNames = {
        bri: 'BRI Transfer',
        bca: 'BCA Transfer',
        mandiri: 'Mandiri Transfer',
        dana: 'DANA Wallet',
        gopay: 'GoPay Wallet',
        ovo: 'OVO Wallet',
        shopee: 'ShopeePay Wallet',
        qris: 'QRIS (Semua Bank & E-Wallet)'
    };
    
    document.getElementById('selectedPayment').textContent = methodNames[method] || method;
    
    // Update visual selection
    document.querySelectorAll('.payment-method').forEach(m => {
        m.classList.toggle('selected', m.dataset.method === method);
    });
    
    // Show notification
    showToast(`Metode pembayaran ${methodNames[method]} dipilih`, 'success');
}

function showPaymentMethods() {
    showToast('Silakan pilih metode pembayaran di atas. Klik logo bank/e-wallet yang diinginkan.', 'info');
}

function closeModal() {
    if (dom.modal) dom.modal.style.display = 'none';
    if (dom.orderModal) dom.orderModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Toast Notification System
function showToast(message, type = 'info', duration = 3000) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create new toast
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'check-circle' : 
                 type === 'error' ? 'exclamation-circle' : 
                 type === 'warning' ? 'exclamation-triangle' : 'info-circle';
    
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Auto remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Handle Order Submission
function handleOrderSubmit(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showToast('Silakan login terlebih dahulu sebelum melakukan pemesanan!', 'warning');
        setTimeout(() => showAuth(), 500);
        return;
    }
    
    if (!selectedPayment) {
        showToast('Pilih metode pembayaran terlebih dahulu!', 'error');
        return;
    }
    
    // Show loading
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Memproses...';
    submitBtn.disabled = true;
    
    // Simulate processing delay
    setTimeout(() => {
        const orderData = {
            id: 'ORD-' + Date.now(),
            userId: currentUser.id,
            game: selectedGame,
            package: selectedPackage,
            service: document.getElementById('selectedService').value,
            paymentMethod: selectedPayment,
            total: selectedPackage.price,
            name: document.getElementById('orderName').value,
            email: document.getElementById('orderEmail').value,
            whatsapp: document.getElementById('orderWhatsApp').value,
            gameId: document.getElementById('orderGameId').value,
            password: document.getElementById('orderPassword').value || 'Tidak diisi',
            status: 'pending',
            date: new Date().toLocaleString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }),
            estimatedComplete: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('id-ID')
        };
        
        // Add to purchase history
        purchaseHistory.push(orderData);
        localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory));
        
        // Reset form
        e.target.reset();
        closeModal();
        
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Redirect to WhatsApp
        redirectToWhatsApp(orderData);
        
        // Show success message
        showToast('Order berhasil! Anda akan diarahkan ke WhatsApp.', 'success', 5000);
        
    }, 1500);
}

// Enhanced WhatsApp Redirect
function redirectToWhatsApp(orderData) {
    const gameName = gamePackages[selectedGame]?.name || selectedGame;
    const serviceNames = {
        rank: 'Rank Boost',
        winrate: 'Win Rate Boost',
        level: 'Level Up'
    };
    
    const paymentNames = {
        bri: 'BRI Transfer',
        bca: 'BCA Transfer',
        mandiri: 'Mandiri Transfer',
        dana: 'DANA',
        gopay: 'GoPay',
        ovo: 'OVO',
        shopee: 'ShopeePay',
        qris: 'QRIS'
    };
    
    const message = `*ORDER JASA JOKI - JOCKEY REALM*\n` +
                   `========================\n\n` +
                   `*Detail Order:*\n` +
                   `ID Order: ${orderData.id}\n` +
                   `Tanggal: ${orderData.date}\n` +
                   `Nama: ${orderData.name}\n` +
                   `Email: ${orderData.email}\n\n` +
                   `*Detail Game:*\n` +
                   `Game: ${gameName}\n` +
                   `Layanan: ${serviceNames[orderData.service]}\n` +
                   `Paket: ${orderData.package.name}\n` +
                   `ID Game: ${orderData.gameId}\n\n` +
                   `*Pembayaran:*\n` +
                   `Total: Rp ${orderData.total.toLocaleString('id-ID')}\n` +
                   `Metode: ${paymentNames[orderData.paymentMethod]}\n\n` +
                   `*Konfirmasi:*\n` +
                   `Saya sudah melakukan pembayaran dan siap untuk diproses.\n\n` +
                   `_Pesan ini dikirim otomatis dari website Jockey Realm_`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/6281904042009?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
    }, 1000);
}

// Handle Contact Form Submission
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        game: document.getElementById('game').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };
    
    // Prepare WhatsApp message
    const gameNames = {
        ml: 'Mobile Legends',
        pubg: 'PUBG Mobile',
        valorant: 'Valorant',
        lol: 'League of Legends',
        genshin: 'Genshin Impact',
        ff: 'Free Fire',
        wildrift: 'Wild Rift',
        codm: 'COD Mobile'
    };
    
    const serviceNames = {
        rank: 'Rank Boost',
        winrate: 'Win Rate Boost',
        level: 'Level Up'
    };
    
    const message = `Halo Jockey Realm! Saya ${formData.name} ingin konsultasi tentang:\n\n` +
                   `Game: ${gameNames[formData.game] || formData.game}\n` +
                   `Layanan: ${serviceNames[formData.service] || formData.service}\n` +
                   `Pesan: ${formData.message || '-'}\n\n` +
                   `Mohon info lebih lanjut ya!`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/6281904042009?text=${encodedMessage}`;
    
    // Reset form
    e.target.reset();
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Show success message
    showToast('Pesan berhasil dikirim! Anda akan diarahkan ke WhatsApp.');
}

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                item.classList.toggle('active');
            });
        }
    });
}

// ========== AUTHENTICATION FUNCTIONS ==========

function initLoginSystem() {
    console.log("Initializing login system...");
    
    // Create login button event listener
    const loginBtn = document.querySelector('.nav-menu .login-btn');
    if (loginBtn) {
        console.log("Login button found, adding event listener...");
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log("Login button clicked!");
            showAuth();
        });
    } else {
        console.log("Login button not found!");
    }
    
    // Create auth container if not exists
    createAuthContainer();
}

function showAuth() {
    console.log("showAuth called!");
    createAuthContainer();
    const authContainer = document.querySelector('.auth-container');
    if (authContainer) {
        authContainer.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        switchAuthTab('login');
    } else {
        console.error("Auth container not found!");
    }
}

function closeAuth() {
    const authContainer = document.querySelector('.auth-container');
    if (authContainer) {
        authContainer.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function switchAuthTab(tab) {
    const authTabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    authTabs.forEach(t => {
        if (t.dataset.tab === tab) {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });
    
    if (loginForm) loginForm.style.display = tab === 'login' ? 'block' : 'none';
    if (registerForm) registerForm.style.display = tab === 'register' ? 'block' : 'none';
}

function handleLogin(e) {
    e.preventDefault();
    console.log("Login form submitted!");
    
    const email = document.getElementById('loginEmail')?.value;
    const password = document.getElementById('loginPassword')?.value;
    
    if (!email || !password) {
        showToast('Harap isi semua field!', 'error');
        return;
    }
    
    // Check if user exists
    users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        checkAuthState();
        closeAuth();
        showToast('Login berhasil!', 'success');
    } else {
        showToast('Email atau password salah!', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    console.log("Register form submitted!");
    
    const name = document.getElementById('registerName')?.value;
    const email = document.getElementById('registerEmail')?.value;
    const password = document.getElementById('registerPassword')?.value;
    const confirmPassword = document.getElementById('registerConfirmPassword')?.value;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showToast('Harap isi semua field!', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showToast('Password dan konfirmasi password tidak cocok!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast('Password minimal 6 karakter!', 'error');
        return;
    }
    
    // Check if user already exists
    users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => u.email === email)) {
        showToast('Email sudah terdaftar!', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        joinDate: new Date().toLocaleDateString('id-ID'),
        avatar: name.charAt(0).toUpperCase(),
        role: 'user'
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    checkAuthState();
    
    // Switch to login tab
    switchAuthTab('login');
    
    showToast('Registrasi berhasil! Anda sudah login.', 'success');
    closeAuth();
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    checkAuthState();
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) userMenu.classList.remove('active');
    showToast('Logout berhasil!', 'success');
}

function toggleUserMenu() {
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) userMenu.classList.toggle('active');
}

function checkAuthState() {
    console.log("Checking auth state...");
    
    if (currentUser) {
        // User is logged in
        console.log("User is logged in:", currentUser.name);
        createUserMenu();
        
        // Update user info display
        const userInfo = document.querySelector('.user-info');
        const userAvatar = document.querySelector('.user-avatar');
        const userName = document.querySelector('.user-name');
        
        if (userInfo) {
            userInfo.style.display = 'flex';
            console.log("User info displayed");
        }
        
        if (userAvatar) {
            userAvatar.textContent = currentUser.avatar;
            userAvatar.classList.add('online');
            console.log("User avatar updated");
        }
        
        if (userName) {
            userName.textContent = currentUser.name;
        }
        
        // Hide login button
        const loginBtn = document.querySelector('.nav-menu .login-btn');
        if (loginBtn) {
            loginBtn.style.display = 'none';
            console.log("Login button hidden");
        }
    } else {
        // User is not logged in
        console.log("User is not logged in");
        
        // Show login button
        const loginBtn = document.querySelector('.nav-menu .login-btn');
        if (loginBtn) {
            loginBtn.style.display = 'block';
            console.log("Login button shown");
        }
        
        // Hide user info
        const userInfo = document.querySelector('.user-info');
        if (userInfo) {
            userInfo.style.display = 'none';
        }
    }
}

function createUserMenu() {
    console.log("Creating user menu...");
    
    const navWrapper = document.querySelector('.nav-wrapper');
    if (!navWrapper) {
        console.error("Nav wrapper not found!");
        return;
    }
    
    // Check if user menu already exists
    if (navWrapper.querySelector('.user-info')) {
        console.log("User menu already exists");
        return;
    }
    
    const userInfoHTML = `
        <div class="user-info">
            <div class="user-avatar">${currentUser?.avatar || 'U'}</div>
            <span class="user-name">${currentUser?.name || 'User'}</span>
            <div class="user-menu">
                <a href="#" class="user-menu-item" id="purchaseHistoryButton">
                    <i class="fas fa-history"></i> Riwayat Pembelian
                </a>
                <a href="#" class="user-menu-item" id="logoutButton">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </a>
            </div>
        </div>
    `;
    
    navWrapper.insertAdjacentHTML('beforeend', userInfoHTML);
    
    // Attach event listeners
    const userAvatar = document.querySelector('.user-avatar');
    const logoutButton = document.getElementById('logoutButton');
    const purchaseHistoryButton = document.getElementById('purchaseHistoryButton');
    
    if (userAvatar) {
        userAvatar.addEventListener('click', toggleUserMenu);
    }
    
    if (logoutButton) {
        logoutButton.addEventListener('click', handleLogout);
    }
    
    if (purchaseHistoryButton) {
        purchaseHistoryButton.addEventListener('click', showPurchaseHistory);
    }
    
    console.log("User menu created!");
}

function createAuthContainer() {
    console.log("Creating auth container...");
    
    // Check if auth container already exists
    if (document.querySelector('.auth-container')) {
        console.log("Auth container already exists");
        return;
    }
    
    const authHTML = `
        <div class="auth-container">
            <div class="auth-box">
                <button class="auth-close">&times;</button>
                <div class="auth-tabs">
                    <button class="auth-tab active" data-tab="login">Login</button>
                    <button class="auth-tab" data-tab="register">Daftar</button>
                </div>
                
                <form id="loginForm">
                    <div class="form-group">
                        <label for="loginEmail"><i class="fas fa-envelope"></i> Email</label>
                        <input type="email" id="loginEmail" required>
                    </div>
                    <div class="form-group">
                        <label for="loginPassword"><i class="fas fa-lock"></i> Password</label>
                        <input type="password" id="loginPassword" required>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">
                        <i class="fas fa-sign-in-alt"></i> Login
                    </button>
                </form>
                
                <form id="registerForm" style="display: none;">
                    <div class="form-group">
                        <label for="registerName"><i class="fas fa-user"></i> Nama Lengkap</label>
                        <input type="text" id="registerName" required>
                    </div>
                    <div class="form-group">
                        <label for="registerEmail"><i class="fas fa-envelope"></i> Email</label>
                        <input type="email" id="registerEmail" required>
                    </div>
                    <div class="form-group">
                        <label for="registerPassword"><i class="fas fa-lock"></i> Password</label>
                        <input type="password" id="registerPassword" required>
                    </div>
                    <div class="form-group">
                        <label for="registerConfirmPassword"><i class="fas fa-lock"></i> Konfirmasi Password</label>
                        <input type="password" id="registerConfirmPassword" required>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">
                        <i class="fas fa-user-plus"></i> Daftar
                    </button>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', authHTML);
    
    // Attach event listeners
    const authClose = document.querySelector('.auth-close');
    const authTabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (authClose) {
        authClose.addEventListener('click', closeAuth);
    }
    
    if (authTabs) {
        authTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                switchAuthTab(this.dataset.tab);
            });
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    console.log("Auth container created!");
}

// Purchase History Functions
function loadPurchaseHistory() {
    if (!currentUser) return;
    
    // Filter purchases for current user
    const userPurchases = purchaseHistory.filter(p => p.userId === currentUser.id);
    
    // Sort by date (newest first)
    userPurchases.sort((a, b) => new Date(b.date) - new Date(a.date));
    return userPurchases;
}

function showPurchaseHistory() {
    if (!currentUser) {
        showToast('Silakan login terlebih dahulu!', 'warning');
        showAuth();
        return;
    }
    
    const userPurchases = loadPurchaseHistory();
    
    // Create or show purchase history modal
    let historyModal = document.getElementById('purchaseHistoryModal');
    if (!historyModal) {
        historyModal = document.createElement('div');
        historyModal.id = 'purchaseHistoryModal';
        historyModal.className = 'modal';
        historyModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Riwayat Pembelian</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div id="purchaseHistoryList" class="purchase-history"></div>
                </div>
            </div>
        `;
        document.body.appendChild(historyModal);
        
        // Add close event
        historyModal.querySelector('.modal-close').addEventListener('click', () => {
            historyModal.style.display = 'none';
        });
        
        historyModal.addEventListener('click', (e) => {
            if (e.target === historyModal) {
                historyModal.style.display = 'none';
            }
        });
    }
    
    // Update history content
    const historyContainer = document.getElementById('purchaseHistoryList');
    
    if (userPurchases.length === 0) {
        historyContainer.innerHTML = `
            <div class="empty-history">
                <i class="fas fa-shopping-cart"></i>
                <h3>Belum ada riwayat pembelian</h3>
                <p>Mulai tingkatkan rank game Anda sekarang!</p>
                <a href="#games" class="btn btn-primary" onclick="document.querySelector('#purchaseHistoryModal').style.display='none'">Lihat Game</a>
            </div>
        `;
    } else {
        historyContainer.innerHTML = userPurchases.map(purchase => `
            <div class="purchase-item" data-status="${purchase.status}">
                <div class="purchase-header">
                    <div class="purchase-title">
                        <span class="purchase-game">${gamePackages[purchase.game]?.name || purchase.game}</span>
                        <span class="purchase-id">${purchase.id}</span>
                    </div>
                    <span class="purchase-date">${purchase.date}</span>
                </div>
                <div class="purchase-details">
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Paket:</strong> ${purchase.package.name}
                        </div>
                        <div class="detail-item">
                            <strong>Total:</strong> Rp ${purchase.total.toLocaleString('id-ID')}
                        </div>
                        <div class="detail-item">
                            <strong>Pembayaran:</strong> ${purchase.paymentMethod.toUpperCase()}
                        </div>
                        <div class="detail-item">
                            <strong>ID Game:</strong> ${purchase.gameId}
                        </div>
                    </div>
                    <div class="purchase-footer">
                        <span class="purchase-status status-${purchase.status}">
                            ${purchase.status === 'pending' ? 'Menunggu Konfirmasi' : 
                             purchase.status === 'processing' ? 'Sedang Diproses' : 
                             purchase.status === 'completed' ? 'Selesai' : 'Dibatalkan'}
                        </span>
                        ${purchase.status === 'pending' ? 
                            `<button class="btn btn-sm btn-secondary" onclick="cancelOrder('${purchase.id}')">Batalkan</button>` : 
                            `<button class="btn btn-sm btn-primary" onclick="reorder('${purchase.id}')">Order Lagi</button>`
                        }
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    historyModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function cancelOrder(orderId) {
    if (confirm('Apakah Anda yakin ingin membatalkan order ini?')) {
        const index = purchaseHistory.findIndex(p => p.id === orderId);
        if (index !== -1) {
            purchaseHistory[index].status = 'cancelled';
            localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory));
            showPurchaseHistory();
            showToast('Order berhasil dibatalkan', 'success');
        }
    }
}

function reorder(orderId) {
    const order = purchaseHistory.find(p => p.id === orderId);
    if (order) {
        selectedGame = order.game;
        selectedPackage = order.package;
        
        // Auto-fill form
        document.getElementById('orderName').value = order.name;
        document.getElementById('orderEmail').value = order.email;
        document.getElementById('orderWhatsApp').value = order.whatsapp;
        document.getElementById('orderGameId').value = order.gameId;
        document.getElementById('selectedGame').value = order.game;
        document.getElementById('selectedService').value = order.service;
        
        // Update package details
        updatePackageDetails(order.package, order.service);
        document.getElementById('orderTotal').textContent = `Rp ${order.total.toLocaleString('id-ID')}`;
        
        // Show order modal
        if (dom.orderModal) {
            dom.orderModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
        
        showToast('Detail order telah diisi otomatis', 'info');
    }
}

// ========== NEW FEATURES ==========

// Dark/Light Mode
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('span');
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light Mode';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            themeIcon.className = 'fas fa-sun';
            themeText.textContent = 'Light Mode';
        } else {
            localStorage.setItem('theme', 'dark');
            themeIcon.className = 'fas fa-moon';
            themeText.textContent = 'Dark Mode';
        }
    });
}

// Live Chat
function initLiveChat() {
    const chatToggle = document.querySelector('.chat-toggle');
    const chatContainer = document.querySelector('.chat-container');
    if (!chatToggle || !chatContainer) return;
    
    const chatClose = document.querySelector('.chat-close');
    const chatInput = document.getElementById('chatInput');
    const sendChat = document.getElementById('sendChat');
    const chatMessages = document.querySelector('.chat-messages');
    
    let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
    
    // Load chat history
    chatHistory.forEach(msg => {
        addMessage(msg.text, msg.sender);
    });
    
    chatToggle.addEventListener('click', () => {
        chatContainer.classList.toggle('active');
    });
    
    if (chatClose) {
        chatClose.addEventListener('click', () => {
            chatContainer.classList.remove('active');
        });
    }
    
    if (sendChat) {
        sendChat.addEventListener('click', sendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
    
    function sendMessage() {
        if (!chatInput) return;
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Save to history
        chatHistory.push({ text: message, sender: 'user' });
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
        
        // Simulate admin response
        setTimeout(() => {
            const responses = [
                "Terima kasih atas pesannya! Admin akan segera membalas via WhatsApp.",
                "Untuk informasi lebih cepat, bisa langsung chat WhatsApp kami ya!",
                "Pertanyaan Anda sudah kami catat. Mohon tunggu beberapa saat.",
                "Untuk order atau konsultasi, silakan hubungi WhatsApp: 081904042009"
            ];
            const response = responses[Math.floor(Math.random() * responses.length)];
            addMessage(response, 'admin');
            
            chatHistory.push({ text: response, sender: 'admin' });
            localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
        }, 1000);
    }
    
    function addMessage(text, sender) {
        if (!chatMessages) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const avatar = sender === 'user' ? currentUser?.avatar || 'U' : 'S';
        const name = sender === 'user' ? currentUser?.name || 'You' : 'Support';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <strong>${name}:</strong> ${text}
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Progress Tracker
function initProgressTracker() {
    const progressModal = document.getElementById('progressModal');
    const progressList = document.getElementById('progressList');
    
    if (!progressModal || !progressList) return;
    
    function loadProgress() {
        if (!currentUser) {
            progressList.innerHTML = `
                <div class="empty-progress">
                    <i class="fas fa-tasks"></i>
                    <h3>Belum ada order aktif</h3>
                    <p>Silakan login untuk melihat progress order</p>
                </div>
            `;
            return;
        }
        
        const userOrders = purchaseHistory.filter(p => 
            p.userId === currentUser.id && 
            (p.status === 'processing' || p.status === 'pending')
        );
        
        if (userOrders.length === 0) {
            progressList.innerHTML = `
                <div class="empty-progress">
                    <i class="fas fa-tasks"></i>
                    <h3>Belum ada order aktif</h3>
                    <p>Silakan pesan jasa joki untuk melihat progress</p>
                    <a href="#games" class="btn btn-primary">Pesan Sekarang</a>
                </div>
            `;
            return;
        }
        
        progressList.innerHTML = userOrders.map(order => `
            <div class="progress-item">
                <div class="progress-header">
                    <div class="progress-title">${gamePackages[order.game]?.name || order.game} - ${order.package.name}</div>
                    <div class="progress-status status-${order.status}">
                        ${order.status === 'processing' ? 'Sedang Diproses' : 'Menunggu'}
                    </div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${order.status === 'processing' ? '60%' : '10%'}"></div>
                </div>
                <div class="progress-details">
                    <div class="progress-detail">
                        <strong>Order ID:</strong> ${order.id}
                    </div>
                    <div class="progress-detail">
                        <strong>Tanggal:</strong> ${order.date}
                    </div>
                    <div class="progress-detail">
                        <strong>Game:</strong> ${gamePackages[order.game]?.name || order.game}
                    </div>
                    <div class="progress-detail">
                        <strong>Total:</strong> Rp ${order.total.toLocaleString('id-ID')}
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Add progress button to user menu
    document.addEventListener('DOMContentLoaded', () => {
        const userMenu = document.querySelector('.user-menu');
        if (userMenu) {
            const progressBtn = document.createElement('a');
            progressBtn.className = 'user-menu-item';
            progressBtn.innerHTML = '<i class="fas fa-tasks"></i> Progress Order';
            progressBtn.href = '#';
            progressBtn.addEventListener('click', (e) => {
                e.preventDefault();
                loadProgress();
                progressModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
            userMenu.prepend(progressBtn);
        }
    });
    
    // Close modal
    const closeBtn = progressModal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            progressModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    progressModal.addEventListener('click', (e) => {
        if (e.target === progressModal) {
            progressModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Referral System
function initReferralSystem() {
    const referralModal = document.getElementById('referralModal');
    const referralCount = document.getElementById('referralCount');
    const referralEarnings = document.getElementById('referralEarnings');
    const referralCode = document.getElementById('referralCode');
    const referralLink = document.getElementById('referralLink');
    const referralHistory = document.getElementById('referralHistory');
    
    if (!referralModal || !referralCount || !referralEarnings || !referralCode || !referralLink || !referralHistory) return;
    
    let referralData = JSON.parse(localStorage.getItem('referralData')) || {
        code: `JR-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
        referrals: [],
        earnings: 0
    };
    
    function loadReferralData() {
        referralCode.textContent = referralData.code;
        referralLink.value = `https://jockeyrealm.com/ref/${referralData.code}`;
        referralCount.textContent = referralData.referrals.length;
        referralEarnings.textContent = `Rp ${referralData.earnings.toLocaleString('id-ID')}`;
        
        // Load history
        if (referralData.referrals.length === 0) {
            referralHistory.innerHTML = `
                <div class="empty-history">
                    <p>Belum ada referral berhasil</p>
                </div>
            `;
        } else {
            referralHistory.innerHTML = referralData.referrals.map(ref => `
                <div class="referral-history-item">
                    <div>
                        <strong>${ref.name}</strong>
                        <p>${ref.date} - ${ref.game}</p>
                    </div>
                    <div class="referral-amount">
                        +Rp ${ref.commission.toLocaleString('id-ID')}
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Copy buttons
    document.querySelectorAll('.btn-copy').forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-copy');
            const target = document.getElementById(targetId);
            
            if (!target) return;
            
            if (target.tagName === 'INPUT') {
                target.select();
            } else {
                const tempInput = document.createElement('input');
                tempInput.value = target.textContent;
                document.body.appendChild(tempInput);
                tempInput.select();
                document.body.removeChild(tempInput);
            }
            
            document.execCommand('copy');
            showToast('Berhasil disalin ke clipboard!', 'success');
        });
    });
    
    // Add referral button to user menu
    document.addEventListener('DOMContentLoaded', () => {
        const userMenu = document.querySelector('.user-menu');
        if (userMenu) {
            const referralBtn = document.createElement('a');
            referralBtn.className = 'user-menu-item';
            referralBtn.innerHTML = '<i class="fas fa-user-friends"></i> Referral';
            referralBtn.href = '#';
            referralBtn.addEventListener('click', (e) => {
                e.preventDefault();
                loadReferralData();
                referralModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
            userMenu.appendChild(referralBtn);
        }
    });
    
    // Close modal
    const closeBtn = referralModal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            referralModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    referralModal.addEventListener('click', (e) => {
        if (e.target === referralModal) {
            referralModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Save referral data
    localStorage.setItem('referralData', JSON.stringify(referralData));
}

// Admin Panel
function initAdminPanel() {
    const adminModal = document.getElementById('adminModal');
    const adminTabs = document.querySelectorAll('.admin-tab');
    const adminTabContents = document.querySelectorAll('.admin-tab-content');
    
    if (!adminModal || !adminTabs.length || !adminTabContents.length) return;
    
    // Check admin access
    function checkAdminAccess() {
        return currentUser && currentUser.role === 'admin';
    }
    
    function loadAdminPanel() {
        if (!checkAdminAccess()) {
            showToast('Akses ditolak! Hanya admin yang bisa mengakses panel ini.', 'error');
            return;
        }
        
        loadDashboard();
        loadUsers();
        loadOrders();
        loadPayments();
        loadGames();
        
        adminModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    // Dashboard Tab
    function loadDashboard() {
        const today = new Date().toISOString().split('T')[0];
        
        const totalOrders = purchaseHistory.length;
        const todayOrders = purchaseHistory.filter(o => o.date === today).length;
        const pendingOrders = purchaseHistory.filter(o => o.status === 'pending').length;
        const totalRevenue = purchaseHistory.reduce((sum, o) => sum + o.total, 0);
        
        const todayRevenue = purchaseHistory
            .filter(o => o.date === today)
            .reduce((sum, o) => sum + o.total, 0);
        
        const activeUsers = users.filter(u => {
            const lastLogin = new Date(u.lastLogin || 0);
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            return lastLogin > thirtyDaysAgo;
        }).length;
        
        document.getElementById('totalOrders').textContent = totalOrders;
        document.getElementById('todayOrders').textContent = todayOrders;
        document.getElementById('pendingOrders').textContent = pendingOrders;
        document.getElementById('totalRevenue').textContent = `Rp ${totalRevenue.toLocaleString('id-ID')}`;
        document.getElementById('todayRevenue').textContent = `Rp ${todayRevenue.toLocaleString('id-ID')}`;
        document.getElementById('activeUsers').textContent = activeUsers;
        
        const recentOrders = document.getElementById('recentOrders');
        const recent = purchaseHistory.slice(-5).reverse();
        
        if (recent.length === 0) {
            recentOrders.innerHTML = '<tr><td colspan="5" class="text-center">Tidak ada order</td></tr>';
        } else {
            recentOrders.innerHTML = recent.map(order => `
                <tr>
                    <td>${order.id}</td>
                    <td>${users.find(u => u.id === order.userId)?.name || 'Unknown'}</td>
                    <td>${gamePackages[order.game]?.name || order.game}</td>
                    <td><span class="badge status-${order.status}">${order.status}</span></td>
                    <td>Rp ${order.total.toLocaleString('id-ID')}</td>
                </tr>
            `).join('');
        }
    }
    
    // Users Tab
    function loadUsers() {
        const usersTable = document.getElementById('usersTable');
        if (!usersTable) return;
        
        if (users.length === 0) {
            usersTable.innerHTML = '<tr><td colspan="5" class="text-center">Tidak ada pengguna</td></tr>';
        } else {
            usersTable.innerHTML = users.map(user => `
                <tr>
                    <td>
                        <div class="user-avatar-small">${user.avatar}</div>
                        <strong>${user.name}</strong>
                    </td>
                    <td>${user.email}</td>
                    <td>${user.phone || '-'}</td>
                    <td>${user.role}</td>
                    <td>
                        <button class="btn-action edit-user" data-id="${user.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-action delete-user" data-id="${user.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }
        
        document.querySelectorAll('.edit-user').forEach(btn => {
            btn.addEventListener('click', function() {
                const userId = this.getAttribute('data-id');
                editUser(userId);
            });
        });
        
        document.querySelectorAll('.delete-user').forEach(btn => {
            btn.addEventListener('click', function() {
                const userId = this.getAttribute('data-id');
                deleteUser(userId);
            });
        });
    }
    
    function editUser(userId) {
        const user = users.find(u => u.id === userId);
        if (!user) return;
        
        const newName = prompt('Edit nama:', user.name);
        if (newName) {
            user.name = newName;
            localStorage.setItem('users', JSON.stringify(users));
            loadUsers();
            showToast('Pengguna berhasil diperbarui', 'success');
        }
    }
    
    function deleteUser(userId) {
        if (confirm('Apakah Anda yakin ingin menghapus pengguna ini?')) {
            const index = users.findIndex(u => u.id === userId);
            if (index > -1) {
                users.splice(index, 1);
                localStorage.setItem('users', JSON.stringify(users));
                loadUsers();
                showToast('Pengguna berhasil dihapus', 'success');
            }
        }
    }
    
    // Orders Tab
    function loadOrders() {
        const ordersTable = document.getElementById('ordersTable');
        if (!ordersTable) return;
        
        if (purchaseHistory.length === 0) {
            ordersTable.innerHTML = '<tr><td colspan="6" class="text-center">Tidak ada order</td></tr>';
        } else {
            ordersTable.innerHTML = purchaseHistory.map(order => `
                <tr>
                    <td>${order.id}</td>
                    <td>${users.find(u => u.id === order.userId)?.name || 'Unknown'}</td>
                    <td>${gamePackages[order.game]?.name || order.game}</td>
                    <td>${order.package.name}</td>
                    <td><span class="badge status-${order.status}">${order.status}</span></td>
                    <td>Rp ${order.total.toLocaleString('id-ID')}</td>
                    <td>
                        <select class="status-select" data-id="${order.id}" data-current="${order.status}">
                            <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                            <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                            <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                        <button class="btn-action view-order" data-id="${order.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                </tr>
            `).join('');
        }
        
        document.querySelectorAll('.status-select').forEach(select => {
            select.addEventListener('change', function() {
                const orderId = this.getAttribute('data-id');
                const newStatus = this.value;
                updateOrderStatus(orderId, newStatus);
            });
        });
        
        document.querySelectorAll('.view-order').forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = this.getAttribute('data-id');
                viewOrderDetails(orderId);
            });
        });
    }
    
    function updateOrderStatus(orderId, newStatus) {
        const order = purchaseHistory.find(o => o.id === orderId);
        if (order) {
            order.status = newStatus;
            localStorage.setItem('purchaseHistory', JSON.stringify(purchaseHistory));
            loadOrders();
            loadDashboard();
            showToast('Status order berhasil diperbarui', 'success');
        }
    }
    
    function viewOrderDetails(orderId) {
        const order = purchaseHistory.find(o => o.id === orderId);
        if (!order) return;
        
        const user = users.find(u => u.id === order.userId);
        const game = gamePackages[order.game];
        
        const details = `
            <div class="order-details">
                <h3>Order Details - ${order.id}</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Pelanggan:</strong> ${user?.name || 'Unknown'}
                    </div>
                    <div class="detail-item">
                        <strong>Email:</strong> ${user?.email || '-'}
                    </div>
                    <div class="detail-item">
                        <strong>Tanggal:</strong> ${order.date}
                    </div>
                    <div class="detail-item">
                        <strong>Status:</strong> <span class="badge status-${order.status}">${order.status}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Game:</strong> ${game?.name || order.game}
                    </div>
                    <div class="detail-item">
                        <strong>Paket:</strong> ${order.package.name}
                    </div>
                    <div class="detail-item">
                        <strong>Harga:</strong> Rp ${order.package.price.toLocaleString('id-ID')}
                    </div>
                    <div class="detail-item">
                        <strong>Quantity:</strong> ${order.quantity || 1}
                    </div>
                    <div class="detail-item">
                        <strong>Total:</strong> Rp ${order.total.toLocaleString('id-ID')}
                    </div>
                </div>
                ${order.notes ? `<div class="detail-item"><strong>Catatan:</strong> ${order.notes}</div>` : ''}
            </div>
        `;
        
        alert(details);
    }
    
    // Payments Tab
    function loadPayments() {
        const paymentsTable = document.getElementById('paymentsTable');
        if (!paymentsTable) return;
        
        const payments = JSON.parse(localStorage.getItem('payments')) || [];
        
        if (payments.length === 0) {
            paymentsTable.innerHTML = '<tr><td colspan="5" class="text-center">Tidak ada pembayaran</td></tr>';
        } else {
            paymentsTable.innerHTML = payments.map(payment => `
                <tr>
                    <td>${payment.id}</td>
                    <td>${payment.orderId}</td>
                    <td>${payment.method}</td>
                    <td><span class="badge status-${payment.status}">${payment.status}</span></td>
                    <td>Rp ${payment.amount.toLocaleString('id-ID')}</td>
                    <td>
                        <select class="payment-status" data-id="${payment.id}">
                            <option value="pending" ${payment.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="paid" ${payment.status === 'paid' ? 'selected' : ''}>Paid</option>
                            <option value="failed" ${payment.status === 'failed' ? 'selected' : ''}>Failed</option>
                        </select>
                    </td>
                </tr>
            `).join('');
        }
        
        document.querySelectorAll('.payment-status').forEach(select => {
            select.addEventListener('change', function() {
                const paymentId = this.getAttribute('data-id');
                const newStatus = this.value;
                updatePaymentStatus(paymentId, newStatus);
            });
        });
    }
    
    function updatePaymentStatus(paymentId, newStatus) {
        const payments = JSON.parse(localStorage.getItem('payments')) || [];
        const payment = payments.find(p => p.id === paymentId);
        
        if (payment) {
            payment.status = newStatus;
            localStorage.setItem('payments', JSON.stringify(payments));
            loadPayments();
            showToast('Status pembayaran berhasil diperbarui', 'success');
        }
    }
    
    // Games Management Tab
    function loadGames() {
        const gamesList = document.getElementById('gamesList');
        if (!gamesList) return;
        
        gamesList.innerHTML = Object.entries(gamePackages).map(([gameId, game]) => `
            <div class="game-card-admin">
                <img src="${game.image}" alt="${game.name}" class="game-image-admin">
                <div class="game-info-admin">
                    <h4>${game.name}</h4>
                    <p>${game.description}</p>
                    <div class="game-packages-admin">
                        ${game.packages.map(pkg => `
                            <div class="package-item-admin">
                                <strong>${pkg.name}</strong>
                                <span>Rp ${pkg.price.toLocaleString('id-ID')}</span>
                                <button class="btn-edit-package" data-game="${gameId}" data-package="${pkg.name}">
                                    <i class="fas fa-edit"></i>
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="game-actions">
                    <button class="btn-action edit-game" data-id="${gameId}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action delete-game" data-id="${gameId}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
        
        document.querySelectorAll('.edit-game').forEach(btn => {
            btn.addEventListener('click', function() {
                const gameId = this.getAttribute('data-id');
                editGame(gameId);
            });
        });
        
        document.querySelectorAll('.delete-game').forEach(btn => {
            btn.addEventListener('click', function() {
                const gameId = this.getAttribute('data-id');
                deleteGame(gameId);
            });
        });
        
        document.querySelectorAll('.btn-edit-package').forEach(btn => {
            btn.addEventListener('click', function() {
                const gameId = this.getAttribute('data-game');
                const packageName = this.getAttribute('data-package');
                editPackage(gameId, packageName);
            });
        });
    }
    
    function editGame(gameId) {
        const game = gamePackages[gameId];
        if (!game) return;
        
        const newName = prompt('Edit nama game:', game.name);
        if (newName) game.name = newName;
        
        const newDesc = prompt('Edit deskripsi:', game.description);
        if (newDesc) game.description = newDesc;
        
        localStorage.setItem('gamePackages', JSON.stringify(gamePackages));
        loadGames();
        showToast('Game berhasil diperbarui', 'success');
    }
    
    function deleteGame(gameId) {
        if (confirm('Apakah Anda yakin ingin menghapus game ini?')) {
            delete gamePackages[gameId];
            localStorage.setItem('gamePackages', JSON.stringify(gamePackages));
            loadGames();
            showToast('Game berhasil dihapus', 'success');
        }
    }
    
    function editPackage(gameId, packageName) {
        const game = gamePackages[gameId];
        if (!game) return;
        
        const pkg = game.packages.find(p => p.name === packageName);
        if (!pkg) return;
        
        const newName = prompt('Edit nama paket:', pkg.name);
        if (newName) pkg.name = newName;
        
        const newPrice = prompt('Edit harga:', pkg.price);
        if (newPrice) pkg.price = parseInt(newPrice) || pkg.price;
        
        localStorage.setItem('gamePackages', JSON.stringify(gamePackages));
        loadGames();
        showToast('Paket berhasil diperbarui', 'success');
    }
    
    // Tab switching
    adminTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            
            adminTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            adminTabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `${tabId}Tab`) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Add admin button to user menu (only for admin)
    document.addEventListener('DOMContentLoaded', () => {
        if (checkAdminAccess()) {
            const userMenu = document.querySelector('.user-menu');
            if (userMenu) {
                const adminBtn = document.createElement('a');
                adminBtn.className = 'user-menu-item admin-access';
                adminBtn.innerHTML = '<i class="fas fa-shield-alt"></i> Admin Panel';
                adminBtn.href = '#';
                adminBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    loadAdminPanel();
                });
                userMenu.appendChild(adminBtn);
            }
        }
    });
    
    // Close modal
    const closeBtn = adminModal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            adminModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    adminModal.addEventListener('click', (e) => {
        if (e.target === adminModal) {
            adminModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}
// ========== NEW FEATURES ==========

// Dark/Light Mode
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('span');
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light Mode';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            themeIcon.className = 'fas fa-sun';
            themeText.textContent = 'Light Mode';
        } else {
            localStorage.setItem('theme', 'dark');
            themeIcon.className = 'fas fa-moon';
            themeText.textContent = 'Dark Mode';
        }
    });
}

// Live Chat
function initLiveChat() {
    const chatToggle = document.querySelector('.chat-toggle');
    const chatContainer = document.querySelector('.chat-container');
    const chatClose = document.querySelector('.chat-close');
    const chatInput = document.getElementById('chatInput');
    const sendChat = document.getElementById('sendChat');
    const chatMessages = document.querySelector('.chat-messages');
    
    let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
    
    // Load chat history
    chatHistory.forEach(msg => {
        addMessage(msg.text, msg.sender);
    });
    
    chatToggle.addEventListener('click', () => {
        chatContainer.classList.toggle('active');
    });
    
    chatClose.addEventListener('click', () => {
        chatContainer.classList.remove('active');
    });
    
    sendChat.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Save to history
        chatHistory.push({ text: message, sender: 'user' });
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
        
        // Simulate admin response
        setTimeout(() => {
            const responses = [
                "Terima kasih atas pesannya! Admin akan segera membalas via WhatsApp.",
                "Untuk informasi lebih cepat, bisa langsung chat WhatsApp kami ya!",
                "Pertanyaan Anda sudah kami catat. Mohon tunggu beberapa saat.",
                "Untuk order atau konsultasi, silakan hubungi WhatsApp: 081904042009"
            ];
            const response = responses[Math.floor(Math.random() * responses.length)];
            addMessage(response, 'admin');
            
            chatHistory.push({ text: response, sender: 'admin' });
            localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
        }, 1000);
    }
    
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const avatar = sender === 'user' ? currentUser?.avatar || 'U' : 'S';
        const name = sender === 'user' ? currentUser?.name || 'You' : 'Support';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <strong>${name}:</strong> ${text}
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Progress Tracker
function initProgressTracker() {
    const progressModal = document.getElementById('progressModal');
    const progressList = document.getElementById('progressList');
    
    function loadProgress() {
        if (!currentUser) {
            progressList.innerHTML = `
                <div class="empty-progress">
                    <i class="fas fa-tasks"></i>
                    <h3>Belum ada order aktif</h3>
                    <p>Silakan login untuk melihat progress order</p>
                </div>
            `;
            return;
        }
        
        const userOrders = purchaseHistory.filter(p => 
            p.userId === currentUser.id && 
            (p.status === 'processing' || p.status === 'pending')
        );
        
        if (userOrders.length === 0) {
            progressList.innerHTML = `
                <div class="empty-progress">
                    <i class="fas fa-tasks"></i>
                    <h3>Belum ada order aktif</h3>
                    <p>Silakan pesan jasa joki untuk melihat progress</p>
                    <a href="#games" class="btn btn-primary">Pesan Sekarang</a>
                </div>
            `;
            return;
        }
        
        progressList.innerHTML = userOrders.map(order => `
            <div class="progress-item">
                <div class="progress-header">
                    <div class="progress-title">${gamePackages[order.game]?.name || order.game} - ${order.package.name}</div>
                    <div class="progress-status status-${order.status}">
                        ${order.status === 'processing' ? 'Sedang Diproses' : 'Menunggu'}
                    </div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${order.status === 'processing' ? '60%' : '10%'}"></div>
                </div>
                <div class="progress-details">
                    <div class="progress-detail">
                        <strong>Order ID:</strong> ${order.id}
                    </div>
                    <div class="progress-detail">
                        <strong>Tanggal:</strong> ${order.date}
                    </div>
                    <div class="progress-detail">
                        <strong>Game:</strong> ${gamePackages[order.game]?.name || order.game}
                    </div>
                    <div class="progress-detail">
                        <strong>Total:</strong> Rp ${order.total.toLocaleString('id-ID')}
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Add progress button to user menu
    document.addEventListener('DOMContentLoaded', () => {
        const userMenu = document.querySelector('.user-menu');
        if (userMenu) {
            const progressBtn = document.createElement('a');
            progressBtn.className = 'user-menu-item';
            progressBtn.innerHTML = '<i class="fas fa-tasks"></i> Progress Order';
            progressBtn.href = '#';
            progressBtn.addEventListener('click', (e) => {
                e.preventDefault();
                loadProgress();
                progressModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
            userMenu.prepend(progressBtn);
        }
    });
    
    // Close modal
    progressModal.querySelector('.modal-close').addEventListener('click', () => {
        progressModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    progressModal.addEventListener('click', (e) => {
        if (e.target === progressModal) {
            progressModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Referral System
function initReferralSystem() {
    const referralModal = document.getElementById('referralModal');
    const referralCount = document.getElementById('referralCount');
    const referralEarnings = document.getElementById('referralEarnings');
    const referralCode = document.getElementById('referralCode');
    const referralLink = document.getElementById('referralLink');
    const referralHistory = document.getElementById('referralHistory');
    
    let referralData = JSON.parse(localStorage.getItem('referralData')) || {
        code: `JR-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
        referrals: [],
        earnings: 0
    };
    
    function loadReferralData() {
        referralCode.textContent = referralData.code;
        referralLink.value = `https://jockeyrealm.com/ref/${referralData.code}`;
        referralCount.textContent = referralData.referrals.length;
        referralEarnings.textContent = `Rp ${referralData.earnings.toLocaleString('id-ID')}`;
        
        // Load history
        if (referralData.referrals.length === 0) {
            referralHistory.innerHTML = `
                <div class="empty-history">
                    <p>Belum ada referral berhasil</p>
                </div>
            `;
        } else {
            referralHistory.innerHTML = referralData.referrals.map(ref => `
                <div class="referral-history-item">
                    <div>
                        <strong>${ref.name}</strong>
                        <p>${ref.date} - ${ref.game}</p>
                    </div>
                    <div class="referral-amount">
                        +Rp ${ref.commission.toLocaleString('id-ID')}
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Copy buttons
    document.querySelectorAll('.btn-copy').forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-copy');
            const target = document.getElementById(targetId);
            
            if (target.tagName === 'INPUT') {
                target.select();
            } else {
                const tempInput = document.createElement('input');
                tempInput.value = target.textContent;
                document.body.appendChild(tempInput);
                tempInput.select();
                document.body.removeChild(tempInput);
            }
            
            document.execCommand('copy');
            showToast('Berhasil disalin ke clipboard!', 'success');
        });
    });
    
    // Add referral button to user menu
    document.addEventListener('DOMContentLoaded', () => {
        const userMenu = document.querySelector('.user-menu');
        if (userMenu) {
            const referralBtn = document.createElement('a');
            referralBtn.className = 'user-menu-item';
            referralBtn.innerHTML = '<i class="fas fa-user-friends"></i> Referral';
            referralBtn.href = '#';
            referralBtn.addEventListener('click', (e) => {
                e.preventDefault();
                loadReferralData();
                referralModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
            userMenu.appendChild(referralBtn);
        }
    });
    
    // Close modal
    referralModal.querySelector('.modal-close').addEventListener('click', () => {
        referralModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    referralModal.addEventListener('click', (e) => {
        if (e.target === referralModal) {
            referralModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Save referral data
    localStorage.setItem('referralData', JSON.stringify(referralData));
}

// Admin Panel
function initAdminPanel() {
    const adminModal = document.getElementById('adminModal');
    const adminTabs = document.querySelectorAll('.admin-tab');
    const adminTabContents = document.querySelectorAll('.admin-tab-content');
    
    // Only show admin panel for specific users (simulate admin)
    function checkAdminAccess() {
        // Simple admin check - in real app, use proper authentication
        return currentUser && currentUser.email === 'admin@jockeyrealm.com';
    }

    function loadAdmin() {
        if (!checkAdminAccess()) {
            showToast('Akses admin tidak tersedia', 'error');
            return;
        }
        
        // Load admin data
        const adminData = JSON.parse(localStorage.getItem('adminData') || '{}');
        
        // Update UI with admin data
        document.getElementById('adminUserCount').textContent = adminData.userCount || 0;
        document.getElementById('adminOrderCount').textContent = adminData.orderCount || 0;
        document.getElementById('adminRevenue').textContent = `Rp ${adminData.revenue?.toLocaleString('id-ID') || '0'}`;
    }
}
