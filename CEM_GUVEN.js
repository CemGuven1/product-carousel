(function() {
    'use strict';

    const CONFIG = {
        carouselTitle: 'Beğenebileceğinizi düşündüklerimiz',
        localStorageKeys: {
            products: 'ebebek_products',
            favorites: 'ebebek_favorites'
        },
        apiUrl: 'https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json',
        owlCarousel: {
            cdnCSS: 'https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css',
            cdnJS: 'https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js',
            jqueryJS: 'https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js'
        }
    };

    // Homepage check
    function isHomePage() {
        return window.location.pathname === '/' || window.location.pathname === '/index' || window.location.pathname === '';
    }

    // Local Storage Management
    const StorageManager = {
        saveProducts(products) {
            localStorage.setItem(CONFIG.localStorageKeys.products, JSON.stringify(products));
        },
        
        getProducts() {
            const stored = localStorage.getItem(CONFIG.localStorageKeys.products);
            return stored ? JSON.parse(stored) : null;
        },
        
        getFavorites() {
            const stored = localStorage.getItem(CONFIG.localStorageKeys.favorites);
            return stored ? JSON.parse(stored) : [];
        },
        
        toggleFavorite(productId) {
            let favorites = this.getFavorites();
            const index = favorites.indexOf(productId);
            
            if (index > -1) {
                favorites.splice(index, 1);
            } else {
                favorites.push(productId);
            }
            
            localStorage.setItem(CONFIG.localStorageKeys.favorites, JSON.stringify(favorites));
        },
        
        isFavorite(productId) {
            return this.getFavorites().includes(productId);
        }
    };

    // Data Manager
    const DataManager = {
        async fetchProducts() {
            const cachedProducts = StorageManager.getProducts();
            
            if (cachedProducts) {
                console.log('Loading products from cache');
                return cachedProducts;
            }
            
            console.log('Fetching products from API');
            const response = await fetch(CONFIG.apiUrl);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const products = await response.json();
            StorageManager.saveProducts(products);
            
            return products;
        },
        
        calculateDiscount(originalPrice, currentPrice) {
            if (originalPrice === currentPrice) return null;
            return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
        }
    };

    // CSS Styles
    const styles = `
        @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@500;600;700&display=swap');
        
        .ebebek-carousel-wrapper {
            width: 100%;
            max-width: 1440px;
            margin: 20px auto;
            padding: 0 20px;
            font-family: 'Quicksand-SemiBold';
            font-weight: 700;
        }
        
        .ebebek-carousel-header {
            margin-bottom: 20px;
        }
        
        .ebebek-carousel-title {
            font-size: 24px;
            font-weight: 500;
            color: #2B2F33;
            margin: 0;
        }
        
        .ebebek-carousel-container {
            position: relative;
        }

        .ebebek-product-card {
            background: #fff;
            border: 1px solid transparent;
            border-radius: 8px;
            overflow: hidden;
            cursor: pointer;
            transition: box-shadow 0.3s ease;
            position: relative;
            margin: 0 8px;
        }
        
        .ebebek-product-card:hover {
            border-color: #c1ccd4;
        }
        
        .ebebek-product-image-wrapper {
            position: relative;
            width: 100%;
            padding-top: 100%;
            overflow: hidden;
            background: #e2e2e2ff;
        }
        
        .ebebek-product-image {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: contain;
        }
        
        .ebebek-favorite-btn {
            position: absolute;
            top: 10px;
            right: 10px;
            width: 32px;
            height: 32px;
            background: #fff;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            z-index: 2;
            transition: transform 0.2s ease;
        }
        
        .ebebek-favorite-btn:hover .ebebek-favorite-icon {
            stroke: #ff8a00;
        }
        
        .ebebek-favorite-icon {
            width: 18px;
            height: 18px;
            fill: none;
            stroke: #c1ccd4;
            stroke-width: 2;
            transition: all 0.2s ease;
        }
        
        .ebebek-favorite-btn.active .ebebek-favorite-icon {
            fill: #ff8a00;
            stroke: #ff8a00;
        }
        
        .ebebek-discount-badge {
            position: absolute;
            top: 10px;
            left: 10px;
            background: #ff6b35;
            color: #fff;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 600;
        }
        
        .ebebek-product-info {
            padding: 16px;
        }
        
        .ebebek-product-name {
            font-size: 12px;
            font-family: 'Quicksand-Medium';
            font-weight: 500;
            color: #2B2F33;
            margin-bottom: 12px;
            line-height: 1.2;
            max-height: calc(1.4em * 2);
            overflow: hidden;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            text-overflow: ellipsis;
        }
        
        .ebebek-product-name strong {
            font-weight: 700;
        }
        
        .ebebek-product-prices {
            display: flex;
            flex-direction: column;
            gap: 4px;
            min-height: 52px;
        }
        
        .ebebek-product-price {
            font-size: 18px;
            font-weight: 700;
            color: #2B2F33;
        }
        
        .ebebek-product-price.discounted {
            color: #00a365;
        }
        
        .ebebek-product-original-price-row {
            display: flex;
            align-items: center;
            gap: 6px;
        }
        
        .ebebek-product-original-price {
            font-size: 12px;
            color: #999;
        }
        
        .ebebek-discount-percentage {
            font-size: 12px;
            color: #ffffffff;
            font-weight: 600;
            border-radius: 12px;
            background: #00a365;
            padding: 2px 4px;
        }
        
        /* Custom Owl Carousel Navigation Styling */
        .ebebek-carousel-container .owl-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 100%;
            pointer-events: none;
        }
        
        .ebebek-carousel-container .owl-nav button {
            position: absolute;
            width: 40px;
            height: 40px;
            background: transparent !important;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            pointer-events: all;
            border: none;
            outline: none;
        }
        
        .ebebek-carousel-container .owl-nav button.disabled {
            opacity: 0.3;
            cursor: not-allowed;
        }
        
        .ebebek-carousel-container .owl-nav .owl-prev {
            left: -50px;
        }
        
        .ebebek-carousel-container .owl-nav .owl-next {
            right: -50px;
        }
        
        .ebebek-carousel-container .owl-nav button span {
            display: none;
        }
        
        .ebebek-carousel-container .owl-nav button::before {
            content: '';
            display: block;
            width: 20px;
            height: 20px;
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;
        }
        
        .ebebek-carousel-container .owl-nav .owl-prev::before {
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 18l-6-6 6-6' fill='none' stroke='%232B2F33' stroke-width='2'/%3E%3C/svg%3E");
        }
        
        .ebebek-carousel-container .owl-nav .owl-next::before {
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M9 18l6-6-6-6' fill='none' stroke='%232B2F33' stroke-width='2'/%3E%3C/svg%3E");
        }
        
        /* Hide dots pagination */
        .ebebek-carousel-container .owl-dots {
            display: none;
        }
    `;

    // Load External Scripts
    async function loadScript(src) {
        return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src}"]`)) {
                resolve();
                return;
            }
            
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    async function loadCSS(href) {
        return new Promise((resolve, reject) => {
            if (document.querySelector(`link[href="${href}"]`)) {
                resolve();
                return;
            }
            
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            link.onload = resolve;
            link.onerror = reject;
            document.head.appendChild(link);
        });
    }

    // UI Builder
    function createProductCard(product) {
        const isFavorite = StorageManager.isFavorite(product.id);
        const discount = DataManager.calculateDiscount(product.original_price, product.price);
        const hasDiscount = discount !== null && discount > 0;
        
        const card = document.createElement('div');
        card.className = 'ebebek-product-card';
        card.dataset.productUrl = product.url;
        
        card.innerHTML = `
            <div class="ebebek-product-image-wrapper">
                <img class="ebebek-product-image" src="${product.img}" alt="${product.name}" loading="lazy">
                <button class="ebebek-favorite-btn ${isFavorite ? 'active' : ''}" data-product-id="${product.id}">
                    <svg class="ebebek-favorite-icon" viewBox="0 0 24 24">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
            </div>
            <div class="ebebek-product-info">
                <div class="ebebek-product-name"><strong>${product.brand}</strong> - ${product.name}</div>
                <div class="ebebek-product-prices">
                    ${hasDiscount ? `
                        <div class="ebebek-product-original-price-row">
                            <span class="ebebek-product-original-price">${product.original_price.toFixed(2)} TL</span>
                            <span class="ebebek-discount-percentage">%${discount}</span>
                        </div>
                    ` : ''}
                    <span class="ebebek-product-price ${hasDiscount ? 'discounted' : ''}">${product.price.toFixed(2)} TL</span>
                </div>
            </div>
        `;
        
        return card;
    }

    function createCarousel(products) {
        const wrapper = document.createElement('div');
        wrapper.className = 'ebebek-carousel-wrapper';
        wrapper.id = 'ebebek-custom-carousel';
        
        wrapper.innerHTML = `
            <div class="ebebek-carousel-header">
                <h2 class="ebebek-carousel-title">${CONFIG.carouselTitle}</h2>
            </div>
            <div class="ebebek-carousel-container">
                <div class="owl-carousel owl-theme"></div>
            </div>
        `;
        
        const owlCarousel = wrapper.querySelector('.owl-carousel');
        products.forEach(product => {
            owlCarousel.appendChild(createProductCard(product));
        });
        
        return wrapper;
    }

    // Event Handlers
    function handleProductClick(e) {
        const card = e.target.closest('.ebebek-product-card');
        if (!card || e.target.closest('.ebebek-favorite-btn')) return;
        
        window.open(card.dataset.productUrl, '_blank');
    }

    function handleFavoriteClick(e) {
        e.stopPropagation();
        const productId = parseInt(e.currentTarget.dataset.productId);
        StorageManager.toggleFavorite(productId);
        e.currentTarget.classList.toggle('active');
    }

    // Initialize Owl Carousel
    function initOwlCarousel(wrapper) {
        const $owl = $(wrapper).find('.owl-carousel');
        
        $owl.owlCarousel({
            loop: false,
            margin: 6,
            nav: true,
            dots: false,
            responsive: {
                0: {
                    items: 1
                },
                480: {
                    items: 2
                },
                768: {
                    items: 3
                },
                1024: {
                    items: 4
                },
                1200: {
                    items: 5
                }
            }
        });
        
        // Add event listeners for product cards
        wrapper.querySelectorAll('.ebebek-product-card').forEach(card => {
            card.addEventListener('click', handleProductClick);
        });
        
        // Add event listeners for favorite buttons
        wrapper.querySelectorAll('.ebebek-favorite-btn').forEach(btn => {
            btn.addEventListener('click', handleFavoriteClick);
        });
    }

    // Main Initialization
    async function init() {
        if (!isHomePage()) {
            console.log('Not on homepage');
            return;
        }
        
        // Remove existing carousel and styles
        document.getElementById('ebebek-custom-carousel')?.remove();
        document.getElementById('ebebek-carousel-styles')?.remove();
        
        // Inject custom styles
        const styleElement = document.createElement('style');
        styleElement.id = 'ebebek-carousel-styles';
        styleElement.textContent = styles;
        document.head.appendChild(styleElement);
        
        try {
            // Load jQuery and Owl Carousel
            console.log('Loading dependencies...');
            await loadScript(CONFIG.owlCarousel.jqueryJS);
            await loadCSS(CONFIG.owlCarousel.cdnCSS);
            await loadScript(CONFIG.owlCarousel.cdnJS);
            console.log('Dependencies loaded');
            
            const products = await DataManager.fetchProducts();
            
            if (!products || products.length === 0) {
                console.error('No products available');
                return;
            }
            
            const carousel = createCarousel(products);
            
            // Insert carousel after Section1
            const section1 = document.querySelector('cx-page-layout cx-page-slot[position="Section1"]');
            if (section1) {
                section1.parentNode.insertBefore(carousel, section1.nextSibling);
            } else {
                const fallback = document.querySelector('.hero-section, .banner-section, .main-banner, main, .main-content, #content, cx-page-layout, body');
                fallback?.insertBefore(carousel, fallback.firstChild);
            }
            
            initOwlCarousel(carousel);
            console.log('Owl Carousel initialized');
        } catch (error) {
            console.error('Failed to initialize carousel:', error);
        }
    }

    init();
})();