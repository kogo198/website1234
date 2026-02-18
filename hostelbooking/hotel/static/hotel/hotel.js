// Hotel Booking Website JavaScript
// Add interactive functionality to the hotel booking site

// Track login status
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Add fade-in animation for trust items
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe trust items for animation
    const trustItems = document.querySelectorAll('.col-lg-3, .col-lg-4');
    trustItems.forEach(item => {
        observer.observe(item);
    });

    // Add click tracking for buttons
    const buttons = document.querySelectorAll('button, .btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Handle Book Now buttons with authentication check
            if (this.textContent.includes('Book')) {
                if (!isLoggedIn || !currentUser) {
                    event.preventDefault();
                    showNotification('Please login to your account to book a hostel', 'error');
                    setTimeout(() => {
                        window.location.href = '/login';
                    }, 1500);
                    return;
                } else {
                    // User is logged in, proceed with booking
                    showNotification(`Welcome, ${currentUser.firstName}! Processing your booking...`, 'success');
                }
            }

            // Add a subtle click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);

            // Track button clicks
            console.log('Button clicked:', this.textContent.trim());
        });
    });

    // Newsletter subscription form handling
    const newsletterForm = document.querySelector('.input-group');
    if (newsletterForm) {
        const subscribeBtn = newsletterForm.querySelector('button');
        const emailInput = newsletterForm.querySelector('input[type="email"]');

        subscribeBtn.addEventListener('click', function(e) {
            e.preventDefault();

            const email = emailInput.value.trim();

            if (validateEmail(email)) {
                // Simulate subscription success
                showNotification('Thank you for subscribing! Check your email for confirmation.', 'success');
                emailInput.value = '';
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }

    // Trust icon hover effects
    const trustIcons = document.querySelectorAll('.trust-icon');
    trustIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });

        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Update Login/Signup links in navbar based on login status
    updateLoginSignupLinks();

    // Add loading animation for page load
    document.body.classList.add('loaded');
});

// Update navbar links based on login status
function updateLoginSignupLinks() {
    const navLinks = document.querySelectorAll('.nav-link');
    const loginSignupItem = document.querySelector('.navbar-nav');

    if (isLoggedIn && currentUser && loginSignupItem) {
        // Remove login/signup links and add user menu
        const existingAuthLinks = loginSignupItem.querySelectorAll('a[href*="login"], a[href*="signup"]');
        existingAuthLinks.forEach(link => link.parentElement.remove());

        // Add user menu
        const userMenu = document.createElement('li');
        userMenu.className = 'nav-item dropdown';
        userMenu.innerHTML = `
            <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                <i class="fas fa-user-circle"></i> ${currentUser.firstName}
            </a>
            <ul class="dropdown-menu dropdown-menu-end">
                <li><a class="dropdown-item" href="#"><i class="fas fa-user"></i> My Profile</a></li>
                <li><a class="dropdown-item" href="#"><i class="fas fa-calendar"></i> My Bookings</a></li>
                <li><a class="dropdown-item" href="#"><i class="fas fa-heart"></i> Favorites</a></li>
                <li><a class="dropdown-item" href="#"><i class="fas fa-cog"></i> Settings</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item" href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
            </ul>
        `;
        loginSignupItem.appendChild(userMenu);
    }
}

// Email validation function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Notification system
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '5px',
        color: 'white',
        fontWeight: 'bold',
        zIndex: '9999',
        opacity: '0',
        transition: 'opacity 0.3s ease',
        maxWidth: '300px'
    });

    if (type === 'success') {
        notification.style.backgroundColor = '#28a745';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#dc3545';
    } else {
        notification.style.backgroundColor = '#667eea';
    }

    // Add to page
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 100);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Logout function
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

// Add some CSS for animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    .navbar-scrolled {
        background-color: rgba(0, 0, 0, 0.9) !important;
        transition: background-color 0.3s ease;
    }

    .fade-in {
        opacity: 0;
        animation: fadeInUp 0.6s ease forwards;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    body {
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    body.loaded {
        opacity: 1;
    }

    .notification {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .dropdown-menu {
        border: none;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        border-radius: 8px;
    }

    .dropdown-item {
        padding: 0.75rem 1rem;
        transition: all 0.3s ease;
    }

    .dropdown-item:hover {
        background-color: #f8f9fa;
        color: #667eea;
    }

    .dropdown-item i {
        margin-right: 0.5rem;
        width: 1.25rem;
    }
`;
document.head.appendChild(style);

// Add some utility functions for future use
window.HostelBooking = {
    // Function to format currency
    formatCurrency: function(amount, currency = 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(amount);
    },

    // Function to calculate nights between dates
    calculateNights: function(checkIn, checkOut) {
        const start = new Date(checkIn);
        const end = new Date(checkOut);
        const diffTime = Math.abs(end - start);
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    },

    // Function to show loading spinner
    showLoading: function(element) {
        element.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
        element.disabled = true;
    },

    // Function to hide loading spinner
    hideLoading: function(element, originalText) {
        element.innerHTML = originalText;
        element.disabled = false;
    },

    // Check if user is logged in
    isLoggedIn: function() {
        return isLoggedIn && currentUser !== null;
    },

    // Get current user data
    getCurrentUser: function() {
        return currentUser;
    },

    // Logout user
    logout: function() {
        logout();
    }
};