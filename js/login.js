document.addEventListener('DOMContentLoaded', function() {
    // Toggle password visibility
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('password');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const icon = this.querySelector('span');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            icon.textContent = type === 'password' ? 'visibility_off' : 'visibility';
            this.setAttribute('aria-label', 
                type === 'password' ? 'Hide password' : 'Show password');
        });
    }

    // Form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('remember').checked;
            
            // Simple validation
            if (!email || !password) {
                showToast('Please fill in all fields', 'error');
                return;
            }
            
            // Here you would typically make an API call to your backend
            // For demo purposes, we'll simulate a successful login
            simulateLogin(email, password, rememberMe);
        });
    }
    
    // Social login handlers
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'Google' : 'Microsoft';
            showToast(`Signing in with ${provider}...`, 'info');
            // Here you would typically redirect to the OAuth provider
            // window.location.href = `/auth/${provider.toLowerCase()}`;
        });
    });
});

// Simulate login (for demo purposes only)
function simulateLogin(email, password, rememberMe) {
    // Show loading state
    const submitButton = document.querySelector('.btn-login');
    const originalButtonText = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.innerHTML = '<span class="spinner"></span> Signing in...';
    
    // Simulate API call
    setTimeout(() => {
        // For demo purposes, any email/password will work
        showToast('Login successful! Redirecting...', 'success');
        
        // Store login state if "Remember me" is checked
        if (rememberMe) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
        } else {
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('userEmail', email);
        }
        
        // Redirect to dashboard or homepage
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    }, 1500);
    
    // Reset button state (in case of error handling)
    setTimeout(() => {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
    }, 3000);
}

// Toast notification helper
function showToast(message, type = 'info') {
    // Check if toast container exists, if not create it
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    
    // Add icon based on type
    let icon = 'info';
    if (type === 'success') icon = 'check_circle';
    if (type === 'error') icon = 'error';
    if (type === 'warning') icon = 'warning';
    
    toast.innerHTML = `
        <span class="material-icons-round">${icon}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" aria-label="Close">
            <span class="material-icons-round">close</span>
        </button>
    `;
    
    // Add to container
    toastContainer.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Auto-remove after delay
    const autoRemoveDelay = type === 'error' ? 5000 : 3000;
    const removeToast = () => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    };
    
    // Remove on close button click
    const closeButton = toast.querySelector('.toast-close');
    closeButton.addEventListener('click', () => {
        removeToast();
    });
    
    // Auto-remove after delay
    setTimeout(removeToast, autoRemoveDelay);
}

// Add toast styles if not already present
if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
        .toast-container {
            position: fixed;
            top: 1rem;
            right: 1rem;
            z-index: 1000;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            max-width: 100%;
            width: 350px;
        }
        
        .toast {
            background: white;
            border-radius: 0.5rem;
            padding: 1rem;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
        }
        
        .toast.show {
            opacity: 1;
            transform: translateX(0);
        }
        
        .toast::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 4px;
            background: currentColor;
            opacity: 0.8;
        }
        
        .toast-info { color: #2196F3; }
        .toast-success { color: #4CAF50; }
        .toast-error { color: #F44336; }
        .toast-warning { color: #FF9800; }
        
        .toast .material-icons-round {
            font-size: 1.25rem;
            flex-shrink: 0;
        }
        
        .toast-message {
            flex: 1;
            font-size: 0.9375rem;
            line-height: 1.5;
            color: #1F2937;
        }
        
        .toast-close {
            background: none;
            border: none;
            color: inherit;
            opacity: 0.7;
            cursor: pointer;
            padding: 0.25rem;
            margin: -0.25rem -0.25rem -0.25rem 0.5rem;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: opacity 0.2s, background-color 0.2s;
        }
        
        .toast-close:hover {
            opacity: 1;
            background-color: rgba(0, 0, 0, 0.05);
        }
        
        .toast-close .material-icons-round {
            font-size: 1.125rem;
        }
        
        /* Spinner animation */
        .spinner {
            display: inline-block;
            width: 1rem;
            height: 1rem;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            border-top-color: white;
            animation: spin 0.8s ease-in-out infinite;
            margin-right: 0.5rem;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}
