document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const form = document.getElementById('registerForm');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const togglePasswordBtns = document.querySelectorAll('.toggle-password, .toggle-confirm-password');
    const strengthSegments = document.querySelectorAll('.strength-segment');
    const strengthText = document.getElementById('strengthText');
    const passwordMatchFeedback = document.getElementById('passwordMatch');
    
    // Toggle password visibility
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('span');
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            icon.textContent = type === 'password' ? 'visibility_off' : 'visibility';
            this.setAttribute('aria-label', 
                type === 'password' ? 'Show password' : 'Hide password');
        });
    });
    
    // Check password strength
    function checkPasswordStrength(password) {
        let strength = 0;
        const strengthTexts = ['Very Weak', 'Weak', 'Medium', 'Strong', 'Very Strong'];
        const strengthClasses = ['weak', 'weak', 'medium', 'strong', 'very-strong'];
        
        // Length check
        if (password.length >= 8) strength++;
        // Contains lowercase
        if (/[a-z]/.test(password)) strength++;
        // Contains uppercase
        if (/[A-Z]/.test(password)) strength++;
        // Contains number
        if (/[0-9]/.test(password)) strength++;
        // Contains special character
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        // Cap at 5 (very strong)
        strength = Math.min(strength, 5);
        
        // Update UI
        strengthSegments.forEach((segment, index) => {
            if (index < strength) {
                segment.style.backgroundColor = getStrengthColor(strength);
                segment.style.flex = '1';
            } else {
                segment.style.backgroundColor = '#E0E0E0';
                segment.style.flex = '0.5';
            }
        });
        
        if (strength > 0) {
            strengthText.textContent = strengthTexts[strength - 1];
            strengthText.style.color = getStrengthColor(strength);
        } else {
            strengthText.textContent = 'Very Weak';
            strengthText.style.color = '#9E9E9E';
        }
        
        return strength;
    }
    
    function getStrengthColor(strength) {
        switch(strength) {
            case 1: return '#F44336'; // Red
            case 2: return '#FF9800'; // Orange
            case 3: return '#FFC107'; // Yellow
            case 4: return '#4CAF50'; // Green
            case 5: return '#2196F3'; // Blue
            default: return '#9E9E9E'; // Grey
        }
    }
    
    // Check if passwords match
    function checkPasswordsMatch() {
        if (passwordInput.value && confirmPasswordInput.value) {
            if (passwordInput.value === confirmPasswordInput.value) {
                passwordMatchFeedback.textContent = 'Passwords match';
                passwordMatchFeedback.className = 'password-feedback valid';
                return true;
            } else {
                passwordMatchFeedback.textContent = 'Passwords do not match';
                passwordMatchFeedback.className = 'password-feedback invalid';
                return false;
            }
        }
        return false;
    }
    
    // Event listeners
    passwordInput.addEventListener('input', function() {
        checkPasswordStrength(this.value);
        if (confirmPasswordInput.value) {
            checkPasswordsMatch();
        }
    });
    
    confirmPasswordInput.addEventListener('input', checkPasswordsMatch);
    
    // Form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                firstName: document.getElementById('firstName').value.trim(),
                lastName: document.getElementById('lastName').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                password: passwordInput.value,
                terms: document.getElementById('terms').checked,
                newsletter: document.getElementById('newsletter').checked
            };
            
            // Validate form
            if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
                showToast('Please fill in all required fields', 'error');
                return;
            }
            
            if (!formData.terms) {
                showToast('You must agree to the terms and conditions', 'error');
                return;
            }
            
            if (!checkPasswordsMatch()) {
                showToast('Passwords do not match', 'error');
                return;
            }
            
            // Show loading state
            const submitButton = form.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="spinner"></span> Creating account...';
            
            // Simulate API call (replace with actual API call)
            setTimeout(() => {
                // For demo purposes, we'll consider it successful
                showToast('Account created successfully! Redirecting...', 'success');
                
                // Store user data (in a real app, this would be handled by the backend)
                const userData = {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    phone: formData.phone || null,
                    newsletter: formData.newsletter,
                    createdAt: new Date().toISOString()
                };
                
                // Store in localStorage (for demo purposes)
                localStorage.setItem('userData', JSON.stringify(userData));
                
                // Redirect to login page after a short delay
                setTimeout(() => {
                    window.location.href = 'login.html?registered=true';
                }, 1500);
                
            }, 1500);
            
            // Reset button state (in case of error handling)
            setTimeout(() => {
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;
            }, 3000);
        });
    }
    
    // Check if redirected from registration
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('registered') === 'true') {
        showToast('Registration successful! Please log in.', 'success');
        // Remove the parameter from the URL without refreshing
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});

// Toast notification helper (reuse from login.js if available)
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

// Add toast styles if not already present (same as login.js)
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
