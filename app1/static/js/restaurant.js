
// Restaurant Detail Page JavaScript

// Restaurant Data
const restaurantData = {
    id: 1,
    name: "La Bella Vista",
    rating: 4.8,
    totalReviews: 1247,
    location: "123 Downtown Avenue",
    cuisine: "Italian Fine Dining",
    priceRange: "Premium",
    hours: {
        weekdays: "11:00 AM - 10:00 PM",
        weekends: "11:00 AM - 11:00 PM",
        sunday: "12:00 PM - 9:00 PM"
    },
    features: ["Free WiFi", "Valet Parking", "Premium Bar", "Live Music", "AC"],
    phone: "+1 (555) 123-4567",
    email: "info@labelvista.com",
    website: "www.labelvista.com"
};

// Reviews Data
const reviewsData = [
    {
        id: 1,
        name: "Michael Rodriguez",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 5,
        date: "2 days ago",
        comment: "Absolutely fantastic experience! The truffle pasta was divine. Service was impeccable and the ambiance was perfect for our anniversary dinner.",
        helpful: 24
    },
    {
        id: 2,
        name: "Sarah Chen",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        rating: 4,
        date: "1 week ago",
        comment: "Great food and wonderful service. The wine selection is excellent. Would definitely recommend the seafood risotto!",
        helpful: 18
    },
    {
        id: 3,
        name: "James Wilson",
        avatar: "https://randomuser.me/api/portraits/men/67.jpg",
        rating: 5,
        date: "3 weeks ago",
        comment: "Best Italian restaurant in the city! Authentic flavors and generous portions. The tiramisu is to die for!",
        helpful: 32
    },
    {
        id: 4,
        name: "Emily Parker",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        rating: 4,
        date: "1 month ago",
        comment: "Lovely atmosphere and delicious food. Perfect for a romantic dinner. Will be coming back soon!",
        helpful: 15
    }
];

// Menu Items Data
const featuredMenuItems = [
    {
        id: 1,
        name: "Black Truffle Pasta",
        description: "Handmade pasta with imported Italian black truffle, cream, and parmesan",
        price: 2249.10,
        category: "Pasta",
        isVeg: true,
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "Chef's Special"
    },
    {
        id: 2,
        name: "Wood-fired Margherita Pizza",
        description: "Classic pizza with San Marzano tomatoes, fresh mozzarella, and basil",
        price: 1709.10,
        category: "Pizza",
        isVeg: true,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "Popular"
    }
];

// Gallery Images
const galleryImages = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
];

function requireLoginOrRedirect() {
    if (window.IS_AUTHENTICATED === false) {
        const next = encodeURIComponent(window.location.pathname + window.location.search);
        window.location.href = `/login/?next=${next}`;
        return false;
    }
    return true;
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function () {
    // Set minimum date for booking to today
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const minDate = tomorrow.toISOString().split('T')[0];
    document.getElementById('bookingDate').min = minDate;
    document.getElementById('bookingDate').value = minDate;

    // Load reviews
    loadReviews();

    // Set up rating bars
    setupRatingBars();

    // Animate elements on scroll
    animateOnScroll();

    // Initialize tooltips
    initTooltips();

    // Update guest count display
    updateGuestCount();

    // Add event listener for scroll
    window.addEventListener('scroll', animateOnScroll);
});

// Load Reviews
function loadReviews() {
    const reviewList = document.getElementById('reviewList');
    if (!reviewList) return;

    const reviewsHTML = reviewsData.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="reviewer-info">
                    <img src="${review.avatar}" alt="${review.name}" class="reviewer-avatar">
                    <div>
                        <div class="reviewer-name">${review.name}</div>
                        <div class="review-date">${review.date}</div>
                    </div>
                </div>
                <div class="review-rating">
                    ${getStarRating(review.rating)}
                </div>
            </div>
            <div class="review-content">
                ${review.comment}
            </div>
            <div class="review-helpful mt-2">
                <small class="text-muted">
                    <i class="fas fa-thumbs-up"></i> ${review.helpful} people found this helpful
                </small>
            </div>
        </div>
    `).join('');

    reviewList.innerHTML = reviewsHTML;
}

// Setup Rating Bars
function setupRatingBars() {
    const ratingBars = document.querySelector('.rating-bars');
    if (!ratingBars) return;

    // Simulated rating distribution
    const distribution = [
        { stars: 5, percentage: 65 },
        { stars: 4, percentage: 20 },
        { stars: 3, percentage: 8 },
        { stars: 2, percentage: 4 },
        { stars: 1, percentage: 3 }
    ];

    const barsHTML = distribution.map(item => `
        <div class="rating-bar">
            <div class="stars">${item.stars} <i class="fas fa-star"></i></div>
            <div class="bar">
                <div class="fill" style="width: ${item.percentage}%"></div>
            </div>
            <div class="count">${item.percentage}%</div>
        </div>
    `).join('');

    ratingBars.innerHTML = barsHTML;
}

// Get Star Rating HTML
function getStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }

    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Gallery Functions
function openGallery(index) {
    const modalImage = document.getElementById('modalImage');
    if (modalImage && galleryImages[index]) {
        modalImage.src = galleryImages[index];
        const galleryModal = new bootstrap.Modal(document.getElementById('galleryModal'));
        galleryModal.show();
    }
}

// Booking Functions
function changeGuests(change) {
    const guestInput = document.getElementById('guestCount');
    let currentGuests = parseInt(guestInput.value) || 2;
    let newGuests = currentGuests + change;

    // Limit between 1 and 20 guests
    if (newGuests < 1) newGuests = 1;
    if (newGuests > 20) newGuests = 20;

    guestInput.value = newGuests;
    updateGuestCount();
}

function updateGuestCount() {
    const guestCount = document.getElementById('guestCount').value;
    // Update any other displays that show guest count
}

function selectTable(type) {
    // Remove active class from all buttons
    document.querySelectorAll('.table-option').forEach(btn => {
        btn.classList.remove('active');
    });

    // Add active class to clicked button
    event.target.classList.add('active');
}

function checkAvailability() {
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;
    const guests = document.getElementById('guestCount').value;

    if (!date || !time) {
        showNotification('Please select both date and time', 'warning');
        return;
    }

    // Simulate availability check
    setTimeout(() => {
        // Update modal content
        document.getElementById('modalGuests').textContent = guests;
        document.getElementById('modalDate').textContent = formatDate(date);
        document.getElementById('modalTime').textContent = time;

        // Show booking modal
        const bookingModal = new bootstrap.Modal(document.getElementById('bookingModal'));
        bookingModal.show();

        // Log booking attempt
        console.log(`Booking check: ${date} at ${time} for ${guests} guests`);
    }, 1000);
}

function proceedToBooking() {
    // Close modal
    const bookingModal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
    bookingModal.hide();

    // Redirect to booking page with parameters
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;
    const guests = document.getElementById('guestCount').value;

    // In a real app, this would redirect to booking page
    showNotification(`Redirecting to booking page for ${guests} guests on ${formatDate(date)} at ${time}`, 'success');

    // Simulate redirect
    setTimeout(() => {
        window.location.href = `/table-booking/?restaurant=1&date=${date}&time=${time}&guests=${guests}`;
    }, 1500);
}

// Action Functions
function bookTable() {
    const bookingWidget = document.querySelector('.booking-widget');
    if (bookingWidget) {
        bookingWidget.scrollIntoView({ behavior: 'smooth' });
        showNotification('Scroll to booking widget to select your preferred time', 'info');
    }
}

function viewMenu() {
    if (!requireLoginOrRedirect()) return;
    window.location.href = '/menu/?restaurant=1';
}

function orderOnline() {
    if (!requireLoginOrRedirect()) return;
    window.location.href = '/ordering/?restaurant=1';
}

function shareRestaurant() {
    if (navigator.share) {
        navigator.share({
            title: restaurantData.name,
            text: `Check out ${restaurantData.name} on RestroDining Hub!`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(window.location.href);
        showNotification('Link copied to clipboard!', 'success');
    }
}

function openDirections() {
    const address = encodeURIComponent(restaurantData.location);
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${address}`;
    window.open(mapsUrl, '_blank');
}

function downloadMenu() {
    showNotification('Downloading menu PDF...', 'info');
    // In a real app, this would trigger a PDF download
    setTimeout(() => {
        showNotification('Menu downloaded successfully!', 'success');
    }, 1500);
}

function makeReservation() {
    window.open(`tel:${restaurantData.phone}`, '_self');
}

function addToCart(itemId) {
    if (!requireLoginOrRedirect()) return;

    const item = featuredMenuItems.find(i => i.id === itemId);
    if (item) {
        showNotification(`Added ${item.name} to cart!`, 'success');

        // Animate the button
        const button = event.target;
        button.innerHTML = '<i class="fas fa-check"></i> Added!';
        button.classList.add('btn-success');
        button.classList.remove('btn-warning');

        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-plus"></i> Add to Cart';
            button.classList.remove('btn-success');
            button.classList.add('btn-warning');
        }, 2000);
    }
}

function loadMoreReviews() {
    showNotification('Loading more reviews...', 'info');
    // Simulate loading more reviews
    setTimeout(() => {
        // In a real app, this would fetch more reviews from API
        showNotification('More reviews loaded!', 'success');
    }, 1500);
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    notification.innerHTML = `
        <strong>${type === 'success' ? 'Success!' : type === 'warning' ? 'Warning!' : 'Info!'}</strong> 
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

function animateOnScroll() {
    const elements = document.querySelectorAll('.section-card, .menu-item-card, .review-item');

    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Set initial state for animation
window.addEventListener('load', function () {
    const animatedElements = document.querySelectorAll('.section-card, .menu-item-card, .review-item');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // Trigger animation
    setTimeout(animateOnScroll, 100);
});
