document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartSummary = document.querySelector('.cart-summary');
    const checkoutBtn = document.querySelector('.btn-checkout');
    
    // Cart state
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const TAX_RATE = 0.08; // 8% tax rate
    const FREE_SHIPPING_THRESHOLD = 100; // Free shipping over $100

    // Initialize the cart
    function init() {
        renderCart();
        updateCartSummary();
        updateCartCount();
    }

    // Render cart items
    function renderCart() {
        if (!cartItemsContainer) return;
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <span class="material-icons-round">shopping_cart</span>
                    <h3>Your cart is empty</h3>
                    <p>Looks like you haven't added anything to your cart yet.</p>
                    <a href="products.html" class="btn-primary">Continue Shopping</a>
                </div>
            `;
            return;
        }

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="item-details">
                    <div class="item-header">
                        <h3>${item.name}</h3>
                        <button class="remove-item" aria-label="Remove item">
                            <span class="material-icons-round">close</span>
                        </button>
                    </div>
                    <p class="item-sku">SKU: ${item.sku}</p>
                    <div class="item-actions">
                        <div class="quantity-selector">
                            <button class="qty-btn decrease">-</button>
                            <input type="number" class="qty-input" value="${item.quantity}" min="1">
                            <button class="qty-btn increase">+</button>
                        </div>
                        <div class="item-price">
                            $${(item.price * item.quantity).toFixed(2)}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Add event listeners
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', handleRemoveItem);
        });

        document.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', handleQuantityChange);
        });

        document.querySelectorAll('.qty-input').forEach(input => {
            input.addEventListener('change', handleManualQuantity);
        });
    }

    // Handle quantity changes
    function handleQuantityChange(e) {
        const itemElement = e.target.closest('.cart-item');
        const itemId = itemElement.dataset.id;
        const isIncrease = e.target.classList.contains('increase');
        
        const item = cart.find(item => item.id === itemId);
        if (!item) return;

        if (isIncrease) {
            item.quantity += 1;
        } else {
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                return; // Don't go below 1
            }
        }

        saveCart();
        renderCart();
        updateCartSummary();
    }

    // Handle manual quantity input
    function handleManualQuantity(e) {
        const itemElement = e.target.closest('.cart-item');
        const itemId = itemElement.dataset.id;
        const newQuantity = parseInt(e.target.value) || 1;

        const item = cart.find(item => item.id === itemId);
        if (!item) return;

        item.quantity = Math.max(1, newQuantity); // Ensure at least 1
        saveCart();
        renderCart();
        updateCartSummary();
    }

    // Handle item removal
    function handleRemoveItem(e) {
        const itemElement = e.target.closest('.cart-item');
        const itemId = itemElement.dataset.id;
        
        cart = cart.filter(item => item.id !== itemId);
        saveCart();
        renderCart();
        updateCartSummary();
    }

    // Update cart summary
    function updateCartSummary() {
        if (!cartSummary) return;
        
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * TAX_RATE;
        const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 9.99;
        const total = subtotal + tax + shipping;

        // Update the DOM
        document.querySelector('.summary-row:nth-child(2) span:last-child').textContent = `$${subtotal.toFixed(2)}`;
        document.querySelector('.shipping-cost').textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
        document.querySelector('.tax-amount').textContent = `$${tax.toFixed(2)}`;
        document.querySelector('.total-amount').textContent = `$${total.toFixed(2)}`;
        
        // Update item count in summary
        const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
        document.querySelector('.summary-row:first-child span:first-child').textContent = `Subtotal (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`;
    }

    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    }

    // Update cart count in header
    function updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (!cartCount) return;
        
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    // Handle checkout
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty');
                return;
            }
            alert('Proceeding to checkout...');
            // In a real app, redirect to checkout page
            // window.location.href = 'checkout.html';
        });
    }

    // Initialize everything
    init();
});