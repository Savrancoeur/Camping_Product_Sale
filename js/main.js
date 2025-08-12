// Main JavaScript for Camping Products Sales

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    menuToggle.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        mainNav.classList.toggle('active');
    });

    // Close menu when clicking on a nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            mainNav.classList.remove('active');
        });
    });
    // Mobile Navigation Toggle
    const setupMobileNav = () => {
        const header = document.querySelector('header');
        const nav = document.querySelector('nav');
        
        // Create mobile menu toggle button
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-nav-toggle';
        mobileToggle.innerHTML = '<span></span><span></span><span></span>';
        mobileToggle.setAttribute('aria-label', 'Toggle Navigation Menu');
        
        // Insert toggle button before nav
        header.insertBefore(mobileToggle, nav);
        
        // Add mobile class to nav
        nav.classList.add('desktop-nav');
        
        // Toggle mobile menu
        mobileToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileToggle.classList.toggle('active');
            document.body.classList.toggle('nav-open');
        });
    };
    
    // Only setup mobile nav if screen width is below 768px
    if (window.innerWidth < 768) {
        setupMobileNav();
    }
    
    // Window resize event
    window.addEventListener('resize', function() {
        if (window.innerWidth < 768 && !document.querySelector('.mobile-nav-toggle')) {
            setupMobileNav();
        } else if (window.innerWidth >= 768 && document.querySelector('.mobile-nav-toggle')) {
            // Remove mobile nav elements if screen is larger
            const mobileToggle = document.querySelector('.mobile-nav-toggle');
            if (mobileToggle) mobileToggle.remove();
            
            const nav = document.querySelector('nav');
            nav.classList.remove('desktop-nav', 'active');
            
            document.body.classList.remove('nav-open');
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for header
                    behavior: 'smooth'
                });
                
                // Close mobile nav if open
                const nav = document.querySelector('nav');
                const mobileToggle = document.querySelector('.mobile-nav-toggle');
                if (nav && nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    if (mobileToggle) mobileToggle.classList.remove('active');
                    document.body.classList.remove('nav-open');
                }
            }
        });
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email) {
                // In a real application, you would send this to a server
                console.log('Newsletter subscription for:', email);
                
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'alert alert-success';
                successMessage.textContent = 'Thank you for subscribing to our newsletter!';
                
                // Insert message after form
                this.parentNode.insertBefore(successMessage, this.nextSibling);
                
                // Reset form
                this.reset();
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
            }
        });
    }
    
    // Add this code to your existing main.js file
    
    document.addEventListener('DOMContentLoaded', function() {
        // Add shine effect to logo
        const logo = document.querySelector('.logo h1');
        if (logo) {
            logo.classList.add('shine');
        }
        
        // Add pulse effect to call-to-action buttons
        const ctaButtons = document.querySelectorAll('.btn-primary');
        ctaButtons.forEach(button => {
            button.classList.add('pulse');
        });
        
        // Add floating effect to category cards
        const categoryCards = document.querySelectorAll('.category-card');
        categoryCards.forEach(card => {
            card.classList.add('float');
        });
        
        // Navbar scroll effect
        const header = document.querySelector('header');
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(108, 52, 131, 0.95)';
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
            } else {
                header.style.background = 'var(--background-dark)';
                header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
            }
        });
        
        // Add active class to current nav item
        const currentLocation = window.location.pathname;
        const navLinks = document.querySelectorAll('nav ul li a');
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentLocation.split('/').pop()) {
                link.classList.add('active');
            }
        });
    });
});