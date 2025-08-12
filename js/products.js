// products.js
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const body = document.body;
    
    // Mobile menu functionality
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('active');
            body.style.overflow = isExpanded ? '' : 'hidden';
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            const isClickInside = mainNav.contains(e.target) || mobileMenuToggle.contains(e.target);
            if (!isClickInside && mainNav.classList.contains('active')) {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
                body.style.overflow = '';
            }
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mainNav.classList.contains('active')) {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
                body.style.overflow = '';
                mobileMenuToggle.focus();
            }
        });
    }

    // Search and Filter Functionality
    const searchInput = document.querySelector('.search-box input');
    const categoryFilter = document.getElementById('category-filter');
    const sortBy = document.getElementById('sort-by');
    const clearFiltersBtn = document.getElementById('clear-filters');
    let searchTimeout;

    // Initialize filters from URL
    function initializeFilters() {
        const params = new URLSearchParams(window.location.search);
        
        if (searchInput && params.has('q')) {
            searchInput.value = params.get('q');
        }
        
        if (categoryFilter && params.has('category')) {
            categoryFilter.value = params.get('category');
        }
        
        if (sortBy && params.has('sort')) {
            sortBy.value = params.get('sort');
        }
        
        applyFilters();
    }

    // Update URL with current filters
    function updateURL() {
        const params = new URLSearchParams();
        
        if (searchInput && searchInput.value.trim() !== '') {
            params.set('q', searchInput.value.trim());
        }
        
        if (categoryFilter && categoryFilter.value !== 'all') {
            params.set('category', categoryFilter.value);
        }
        
        if (sortBy && sortBy.value !== 'featured') {
            params.set('sort', sortBy.value);
        }
        
        const newURL = params.toString() ? `${window.location.pathname}?${params.toString()}` : window.location.pathname;
        window.history.replaceState({}, '', newURL);
    }

    // Apply filters to products
    function applyFilters() {
        const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const category = categoryFilter ? categoryFilter.value : 'all';
        const sort = sortBy ? sortBy.value : 'featured';
        
        const productCards = document.querySelectorAll('.product-card');
        let visibleCount = 0;
        
        productCards.forEach(card => {
            const title = card.querySelector('.product-title').textContent.toLowerCase();
            const cardCategory = card.getAttribute('data-category') || '';
            const matchesSearch = title.includes(searchTerm);
            const matchesCategory = category === 'all' || cardCategory === category;
            
            if (matchesSearch && matchesCategory) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Show/hide no results message
        const noResults = document.querySelector('.no-results');
        if (noResults) {
            noResults.style.display = visibleCount === 0 ? 'block' : 'none';
        }
        
        // Sort products
        if (sort !== 'featured') {
            const productsGrid = document.querySelector('.products-grid');
            if (productsGrid) {
                const cards = Array.from(productsGrid.querySelectorAll('.product-card'));
                cards.sort((a, b) => {
                    const priceA = parseFloat(a.querySelector('.current-price').textContent.replace(/[^0-9.-]+/g, ''));
                    const priceB = parseFloat(b.querySelector('.current-price').textContent.replace(/[^0-9.-]+/g, ''));
                    return sort === 'price-low' ? priceA - priceB : priceB - priceA;
                });
                
                cards.forEach(card => productsGrid.appendChild(card));
            }
        }
        
        updateURL();
    }

    // Event listeners for filters
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(applyFilters, 300);
        });
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    
    if (sortBy) {
        sortBy.addEventListener('change', applyFilters);
    }
    
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            if (searchInput) searchInput.value = '';
            if (categoryFilter) categoryFilter.value = 'all';
            if (sortBy) sortBy.value = 'featured';
            applyFilters();
        });
    }
    
    // Initialize filters
    initializeFilters();

    // Add to cart functionality
    document.addEventListener('click', function(e) {
        if (e.target.closest('.add-to-cart')) {
            const button = e.target.closest('.add-to-cart');
            addToCart(button);
        }
    });

    // Add to cart function
    function addToCart(button) {
        const product = {
            id: button.dataset.id,
            name: button.dataset.name,
            price: parseFloat(button.dataset.price),
            sku: button.dataset.sku,
            image: button.dataset.image,
            quantity: 1
        };

        // Get existing cart or initialize empty array
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // Check if product already in cart
        const existingProduct = cart.find(item => item.id === product.id);
        
        if (existingProduct) {
            // Update quantity if product exists
            existingProduct.quantity += 1;
        } else {
            // Add new product to cart
            cart.push(product);
        }

        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update cart count
        updateCartCount();
        
        // Show success message
        showToast('Product added to cart');
    }

    // Update cart count in header
    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        const cartCount = document.querySelector('.cart-count');
        
        if (cartCount) {
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'inline' : 'none';
        }
    }

    // Show toast notification
    function showToast(message) {
        // Create toast if it doesn't exist
        let toast = document.getElementById('toast-notification');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast-notification';
            toast.className = 'toast-notification';
            document.body.appendChild(toast);
        }
        
        toast.textContent = message;
        toast.classList.add('show');
        
        // Hide after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Initialize cart count on page load
    updateCartCount();
});