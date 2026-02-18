// Hostels Management - Add, List, and Rate Hostels

let hostels = JSON.parse(localStorage.getItem('hostels')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

document.addEventListener('DOMContentLoaded', function() {
    loadHostels();
    setupHostelForm();
    setupRatingStars();
});

// Toggle Add Hostel Form
function toggleAddHostelForm() {
    // Check if user is logged in
    if (!isLoggedIn || !currentUser) {
        showNotification('Please login to advertise your hostel', 'error');
        setTimeout(() => {
            window.location.href = '/login';
        }, 1500);
        return;
    }

    const form = document.getElementById('addHostelForm');
    const section = document.getElementById('addHostelSection');
    
    if (form.style.display === 'none') {
        form.style.display = 'block';
        section.style.display = 'none';
    } else {
        form.style.display = 'none';
        section.style.display = 'block';
        document.getElementById('hostelForm').reset();
    }
}

// Setup Hostel Form
function setupHostelForm() {
    const form = document.getElementById('hostelForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Check login
            if (!isLoggedIn || !currentUser) {
                showNotification('Please login to add a hostel', 'error');
                return;
            }

            // Get amenities
            const amenities = [];
            document.querySelectorAll('.amenities-grid input[type="checkbox"]:checked').forEach(checkbox => {
                amenities.push(checkbox.value);
            });

            const hostelData = {
                id: 'hostel_' + Date.now(),
                name: document.getElementById('hostelName').value.trim(),
                location: document.getElementById('hostelLocation').value.trim(),
                description: document.getElementById('hostelDescription').value.trim(),
                price: parseFloat(document.getElementById('hostelPrice').value),
                image: document.getElementById('hostelImage').value || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                amenities: amenities,
                ownerId: currentUser.userId,
                ownerName: currentUser.firstName + ' ' + currentUser.lastName,
                createdAt: new Date().toISOString(),
                ratings: []
            };

            // Add to hostels array
            hostels.push(hostelData);
            localStorage.setItem('hostels', JSON.stringify(hostels));

            showNotification('Hostel added successfully!', 'success');
            form.reset();
            toggleAddHostelForm();
            loadHostels();
        });
    }
}

// Load and Display Hostels
function loadHostels() {
    const grid = document.getElementById('hostellsGrid');
    const emptyState = document.getElementById('emptyState');

    if (!grid) return;

    grid.innerHTML = '';

    if (hostels.length === 0) {
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    hostels.forEach(hostel => {
        const hostelCard = createHostelCard(hostel);
        grid.innerHTML += hostelCard;
    });

    // Add event listeners to rate buttons
    document.querySelectorAll('.btn-rate').forEach(btn => {
        btn.addEventListener('click', function() {
            openRatingModal(this.dataset.hostelId);
        });
    });
}

// Create Hostel Card HTML
function createHostelCard(hostel) {
    const avgRating = calculateAverageRating(hostel.ratings);
    const ratingStars = generateStarHTML(avgRating);

    return `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="hostel-card">
                <div class="hostel-image" style="background-image: url('${hostel.image}')"></div>
                <div class="hostel-content">
                    <div class="hostel-header">
                        <h5 class="hostel-title">${hostel.name}</h5>
                    </div>
                    <div class="hostel-rating">
                        ${ratingStars}
                        <span style="color: #666; font-size: 0.9rem; margin-left: 0.5rem;">
                            (${hostel.ratings.length})
                        </span>
                    </div>
                    <div class="hostel-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${hostel.location}</span>
                    </div>
                    <p class="hostel-description">${hostel.description}</p>
                    ${hostel.amenities.length > 0 ? `
                        <div class="hostel-amenities">
                            ${hostel.amenities.slice(0, 3).map(amenity => 
                                `<span class="amenity-badge">${amenity}</span>`
                            ).join('')}
                            ${hostel.amenities.length > 3 ? `<span class="amenity-badge">+${hostel.amenities.length - 3}</span>` : ''}
                        </div>
                    ` : ''}
                    <div class="hostel-footer">
                        <div class="hostel-price">
                            $${hostel.price.toFixed(2)}
                            <small>/night</small>
                        </div>
                        <button class="btn-rate" data-hostel-id="${hostel.id}" data-bs-toggle="modal" data-bs-target="#ratingModal">
                            <i class="fas fa-star"></i> Rate
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Generate Star HTML
function generateStarHTML(rating) {
    let html = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            html += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            html += '<i class="fas fa-star-half-alt"></i>';
        } else {
            html += '<i class="fas fa-star" style="color: #ddd;"></i>';
        }
    }

    return html;
}

// Calculate Average Rating
function calculateAverageRating(ratings) {
    if (ratings.length === 0) return 0;
    const sum = ratings.reduce((total, rating) => total + rating.rating, 0);
    return (sum / ratings.length).toFixed(1);
}

// Setup Rating Stars in Modal
function setupRatingStars() {
    const stars = document.querySelectorAll('.star-btn');
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = this.dataset.rating;
            document.getElementById('ratingValue').value = rating;
            
            stars.forEach(s => {
                if (s.dataset.rating <= rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });

        star.addEventListener('mouseenter', function() {
            const rating = this.dataset.rating;
            stars.forEach(s => {
                if (s.dataset.rating <= rating) {
                    s.style.color = '#ffc107';
                } else {
                    s.style.color = '#ddd';
                }
            });
        });
    });

    document.getElementById('ratingStars').addEventListener('mouseleave', function() {
        setupRatingStars();
    });
}

// Open Rating Modal
function openRatingModal(hostelId) {
    // Check if user is logged in
    if (!isLoggedIn || !currentUser) {
        showNotification('Please login to rate a hostel', 'error');
        setTimeout(() => {
            window.location.href = '/login';
        }, 1500);
        return;
    }

    const hostel = hostels.find(h => h.id === hostelId);
    if (hostel) {
        document.getElementById('ratingModalTitle').textContent = `Rate ${hostel.name}`;
        document.getElementById('hostelIdForRating').value = hostelId;
        document.getElementById('ratingValue').value = 0;
        document.getElementById('reviewText').value = '';
        
        // Reset stars
        document.querySelectorAll('.star-btn').forEach(star => {
            star.classList.remove('active');
            star.style.color = '#ddd';
        });
    }
}

// Submit Rating
function submitRating() {
    const hostelId = document.getElementById('hostelIdForRating').value;
    const rating = parseInt(document.getElementById('ratingValue').value);
    const review = document.getElementById('reviewText').value.trim();

    if (rating === 0) {
        showNotification('Please select a rating', 'error');
        return;
    }

    // Find and update hostel
    const hostelIndex = hostels.findIndex(h => h.id === hostelId);
    if (hostelIndex !== -1) {
        hostels[hostelIndex].ratings.push({
            userId: currentUser.userId,
            userName: currentUser.firstName + ' ' + currentUser.lastName,
            rating: rating,
            review: review,
            timestamp: new Date().toISOString()
        });

        localStorage.setItem('hostels', JSON.stringify(hostels));
        showNotification('Thank you for your rating!', 'success');
        
        // Close modal
        document.querySelector('[data-bs-dismiss="modal"]').click();
        
        // Reload hostels
        loadHostels();
    }
}

// Notification function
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