// Authentication JavaScript - Login & Signup Form Handling

// Track if user is logged in
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

document.addEventListener('DOMContentLoaded', function() {
    // Check which form is on the page
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (loginForm) {
        setupLoginForm();
    }

    if (signupForm) {
        setupSignupForm();
    }

    // Setup password visibility toggle
    setupPasswordToggle();

    // Update navbar based on login status
    updateNavbar();
});

// ==================== LOGIN FORM ====================
function setupLoginForm() {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberMe = document.getElementById('remember');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Validate inputs
        if (!email || !password) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        if (!validateEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate login (in real app, this would be an API call)
        loginUser(email, password, rememberMe.checked);
    });

    // Social login buttons
    document.querySelector('.google-btn').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Google login will be implemented soon', 'info');
    });

    document.querySelector('.facebook-btn').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Facebook login will be implemented soon', 'info');
    });

    // Forgot password
    document.querySelector('.forgot-password').addEventListener('click', function(e) {
        e.preventDefault();
        handleForgotPassword();
    });
}

function loginUser(email, password, rememberMe) {
    // Simulated user database
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user exists and password matches
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Login successful
        const userData = {
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            userId: user.userId
        };

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(userData));

        if (rememberMe) {
            localStorage.setItem('rememberEmail', email);
        }

        showNotification(`Welcome back, ${user.firstName}!`, 'success');

        // Redirect to home after 1.5 seconds
        setTimeout(() => {
            window.location.href = '/';
        }, 1500);
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

function handleForgotPassword() {
    const email = prompt('Enter your email address:');
    
    if (email) {
        if (validateEmail(email)) {
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const userExists = users.some(u => u.email === email);

            if (userExists) {
                showNotification('Password reset link sent to your email', 'success');
            } else {
                showNotification('Email not found in our system', 'error');
            }
        } else {
            showNotification('Please enter a valid email address', 'error');
        }
    }
}

// ==================== SIGNUP FORM ====================
function setupSignupForm() {
    const form = document.getElementById('signupForm');
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('signupEmail');
    const phone = document.getElementById('phone');
    const password = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const terms = document.getElementById('terms');

    // Password strength checker
    password.addEventListener('input', function() {
        checkPasswordStrength(this.value);
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        if (!firstName.value.trim() || !lastName.value.trim()) {
            showNotification('Please enter your full name', 'error');
            return;
        }

        if (!email.value.trim() || !validateEmail(email.value)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        if (password.value.length < 8) {
            showNotification('Password must be at least 8 characters long', 'error');
            return;
        }

        if (password.value !== confirmPassword.value) {
            showNotification('Passwords do not match', 'error');
            return;
        }

        if (!terms.checked) {
            showNotification('Please accept the Terms and Conditions', 'error');
            return;
        }

        // Register user
        registerUser(
            firstName.value.trim(),
            lastName.value.trim(),
            email.value.trim(),
            phone.value.trim(),
            password.value
        );
    });

    // Social signup buttons
    document.querySelector('.google-btn').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Google signup will be implemented soon', 'info');
    });

    document.querySelector('.facebook-btn').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('Facebook signup will be implemented soon', 'info');
    });
}

function checkPasswordStrength(password) {
    const strengthBar = document.querySelector('.password-strength');
    const strengthText = document.getElementById('strengthText');
    const strengthFill = document.getElementById('strengthFill');

    strengthBar.classList.add('show');

    let strength = 0;
    const patterns = {
        lowercase: /[a-z]/,
        uppercase: /[A-Z]/,
        number: /\d/,
        special: /[!@#$%^&*]/
    };

    // Check password patterns
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (patterns.lowercase.test(password)) strength++;
    if (patterns.uppercase.test(password)) strength++;
    if (patterns.number.test(password)) strength++;
    if (patterns.special.test(password)) strength++;

    const strengthLevels = ['weak', 'medium', 'strong', 'very-strong'];
    const strengthLevel = Math.min(Math.floor(strength / 1.5), 3);
    const strengthNames = ['Weak', 'Medium', 'Strong', 'Very Strong'];

    strengthFill.parentElement.className = `strength-bar ${strengthLevels[strengthLevel]}`;
    strengthText.textContent = `Password strength: ${strengthNames[strengthLevel]}`;
}

function registerUser(firstName, lastName, email, phone, password) {
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if user already exists
    if (users.some(u => u.email === email)) {
        showNotification('Email already registered. Please login or use a different email.', 'error');
        return;
    }

    // Create new user
    const newUser = {
        userId: 'user_' + Date.now(),
        firstName,
        lastName,
        email,
        phone,
        password, // In real app, this should be hashed
        createdAt: new Date().toISOString()
    };

    // Save user
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Auto-login
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify({
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        userId: newUser.userId
    }));

    showNotification(`Welcome, ${firstName}! Your account has been created.`, 'success');

    // Redirect to home
    setTimeout(() => {
        window.location.href = '/';
    }, 1500);
}

// ==================== PASSWORD VISIBILITY TOGGLE ====================
function setupPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.toggle-password');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');

            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

// ==================== UTILITY FUNCTIONS ====================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: 'bold',
        zIndex: '9999',
        opacity: '0',
        transition: 'opacity 0.3s ease',
        maxWidth: '300px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
    });

    if (type === 'success') {
        notification.style.backgroundColor = '#28a745';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#dc3545';
    } else {
        notification.style.backgroundColor = '#667eea';
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '1';
    }, 100);

    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ==================== NAVBAR & BOOKING PROTECTION ====================
function updateNavbar() {
    // Update navbar based on login status
    if (isLoggedIn && currentUser) {
        console.log(`User ${currentUser.firstName} is logged in`);
    }
}

// Protect booking functionality
function canBook() {
    if (!isLoggedIn || !currentUser) {
        showNotification('Please login to your account to book a hostel', 'error');
        setTimeout(() => {
            window.location.href = '/login';
        }, 1500);
        return false;
    }
    return true;
}

// Override Book Now buttons to require login
document.addEventListener('DOMContentLoaded', function() {
    const bookButtons = document.querySelectorAll('.btn-success');
    
    bookButtons.forEach(button => {
        if (button.textContent.includes('Book')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                if (canBook()) {
                    showNotification('Redirecting to booking page...', 'success');
                    // Add booking page logic here
                } else {
                    // Already handled in canBook function
                }
            });
        }
    });
});

// Logout function (can be called from navbar)
function logout() {
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('currentUser');
    isLoggedIn = false;
    currentUser = null;
    showNotification('You have been logged out', 'success');
    
    setTimeout(() => {
        window.location.href = '/';
    }, 1000);
}