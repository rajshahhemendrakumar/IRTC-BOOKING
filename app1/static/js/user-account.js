// User Account JavaScript

// User Data
let userData = {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    dob: "1990-05-15",
    gender: "male",
    about: "Food enthusiast and avid traveler",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    memberSince: "2022",
    tier: "premium",

    stats: {
        totalBookings: 12,
        totalOrders: 47,
        totalReviews: 8,
        totalFavorites: 7
    },

    dietaryPreferences: {
        vegetarian: true,
        vegan: false,
        glutenFree: false,
        dairyFree: false,
        nutAllergy: false,
        spicyFood: true
    },

    cuisinePreferences: ["Italian", "Mexican", "Indian", "Japanese", "Mediterranean"],

    addresses: [
        {
            id: 1,
            type: "home",
            name: "Home",
            address: "123 Main Street, Apt 4B",
            city: "New York",
            state: "NY",
            zip: "10001",
            isDefault: true,
            phone: "+1 (555) 123-4567"
        },
        {
            id: 2,
            type: "work",
            name: "Office",
            address: "456 Business Ave, Floor 15",
            city: "New York",
            state: "NY",
            zip: "10002",
            isDefault: false,
            phone: "+1 (555) 987-6543"
        }
    ],

    paymentMethods: [
        {
            id: 1,
            type: "card",
            name: "Visa ending in 4242",
            lastFour: "4242",
            expiry: "12/25",
            isDefault: true
        },
        {
            id: 2,
            type: "paypal",
            name: "PayPal",
            email: "john.doe@example.com",
            isDefault: false
        }
    ],

    bookings: [
        {
            id: "BK-2023-001",
            restaurantId: 1,
            restaurantName: "La Bella Vista",
            restaurantImage: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            date: "2023-12-20",
            time: "19:00",
            guests: 4,
            table: "A3",
            status: "confirmed",
            createdAt: "2023-12-10"
        },
        {
            id: "BK-2023-002",
            restaurantId: 2,
            restaurantName: "Spice Garden",
            restaurantImage: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            date: "2023-12-22",
            time: "20:00",
            guests: 2,
            table: "B2",
            status: "pending",
            createdAt: "2023-12-11"
        },
        {
            id: "BK-2023-003",
            restaurantId: 3,
            restaurantName: "Ocean Blue",
            restaurantImage: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            date: "2023-12-25",
            time: "18:30",
            guests: 6,
            table: "C1",
            status: "confirmed",
            createdAt: "2023-12-12"
        }
    ],

    orders: [
        {
            id: "ORD-2023-001",
            restaurantId: 1,
            restaurantName: "La Bella Vista",
            restaurantImage: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            date: "2023-12-15",
            items: [
                { name: "Bruschetta Italiana", quantity: 2, price: 1169.10 },
                { name: "Black Truffle Pasta", quantity: 1, price: 2249.10 },
                { name: "Tiramisu Classico", quantity: 1, price: 1349.10 }
            ],
            subtotal: 5936.40,
            delivery: 359.10,
            tax: 594.00,
            total: 6889.50,
            status: "delivered",
            deliveryType: "delivery",
            deliveryAddress: "123 Main Street, Apt 4B, New York, NY 10001"
        },
        {
            id: "ORD-2023-002",
            restaurantId: 2,
            restaurantName: "Spice Garden",
            restaurantImage: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
            date: "2023-12-14",
            items: [
                { name: "Butter Chicken", quantity: 2, price: 1529.10 },
                { name: "Garlic Naan", quantity: 4, price: 359.10 }
            ],
            subtotal: 4134.60,
            delivery: 359.10,
            tax: 414.00,
            total: 4907.70,
            status: "preparing",
            deliveryType: "pickup",
            pickupTime: "ASAP"
        }
    ],

    reviews: [
        {
            id: 1,
            restaurantId: 1,
            restaurantName: "La Bella Vista",
            rating: 5,
            comment: "Absolutely fantastic! The truffle pasta was divine and service was impeccable.",
            date: "2023-12-15",
            helpful: 12
        },
        {
            id: 2,
            restaurantId: 2,
            restaurantName: "Spice Garden",
            rating: 4,
            comment: "Great authentic Indian food. The butter chicken was particularly good.",
            date: "2023-12-10",
            helpful: 8
        }
    ],

    favorites: [
        {
            id: 1,
            name: "La Bella Vista",
            cuisine: "Italian",
            rating: 4.8,
            price: "Premium",
            image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
            location: "Downtown"
        },
        {
            id: 2,
            name: "Spice Garden",
            cuisine: "Indian",
            rating: 4.5,
            price: "Standard",
            image: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
            location: "Uptown"
        }
    ],

    notifications: [
        {
            id: 1,
            type: "booking",
            title: "Booking Confirmed",
            message: "Your table at La Bella Vista for Dec 20 at 7:00 PM has been confirmed.",
            time: "2 hours ago",
            read: false
        },
        {
            id: 2,
            type: "order",
            title: "Order on the way",
            message: "Your order from Spice Garden is out for delivery.",
            time: "1 day ago",
            read: false
        },
        {
            id: 3,
            type: "promo",
            title: "Special Offer",
            message: "Get 20% off your next order with code WELCOME20",
            time: "2 days ago",
            read: true
        }
    ],

    loginSessions: [
        {
            id: 1,
            device: "Chrome on Windows",
            location: "New York, USA",
            ip: "192.168.1.1",
            time: "Current",
            active: true
        },
        {
            id: 2,
            device: "Safari on iPhone",
            location: "New York, USA",
            ip: "192.168.1.2",
            time: "2 days ago",
            active: false
        }
    ]
};

// Current state
let currentState = {
    activeSection: 'dashboard',
    bookingFilter: 'all',
    orderFilter: 'all',
    selectedCuisines: [...userData.cuisinePreferences]
};

let trackingTimer = null;
let trackingState = null;
let trackingGeoWatchId = null;
let trackingApiTimer = null;
let trackingMap = null;
let trackingMarkers = {
    restaurant: null,
    rider: null,
    destination: null
};
let trackingRouteLine = null;
const deliveryPartnerOptions = ['Ravi Sharma', 'Anita Patel', 'Kabir Singh', 'Nisha Verma'];
const receivingPartnerOptions = ['Self', 'Family Member', 'Office Reception', 'Security Guard'];

// Available cuisines for selection
const availableCuisines = [
    "Italian", "Mexican", "Indian", "Japanese", "Chinese",
    "Mediterranean", "French", "Thai", "American", "Spanish",
    "Greek", "Vietnamese", "Korean", "Middle Eastern", "Brazilian"
];

function normalizeOrderStatus(status) {
    const raw = (status || '').toLowerCase();
    if (raw === 'confirmed') return 'preparing';
    if (raw === 'pending' || raw === 'preparing' || raw === 'delivered' || raw === 'cancelled') return raw;
    return 'pending';
}

function hydrateOrdersFromServer() {
    if (!Array.isArray(window.SERVER_ORDERS) || window.SERVER_ORDERS.length === 0) return;

    userData.orders = window.SERVER_ORDERS.map((order) => ({
        ...order,
        status: normalizeOrderStatus(order.status)
    }));
    userData.stats.totalOrders = userData.orders.length;
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function () {
    hydrateOrdersFromServer();

    // Load user data
    loadUserData();

    // Load dashboard
    loadDashboard();

    // Load cuisine tags
    loadCuisineTags();

    // Load bookings
    loadBookings();

    // Load orders
    loadOrders();

    // Load reviews
    loadReviews();

    // Load favorites
    loadFavorites();

    // Load addresses
    loadAddresses();

    // Load payment methods
    loadPaymentMethods();

    // Load notifications
    loadNotifications();

    // Load login sessions
    loadLoginSessions();

    // Setup event listeners
    setupEventListeners();

    // Update badges
    updateBadges();

    // Handle deep links like /user-account/?tab=orders&track=ORD-2023-002
    handleQueryParams();

    document.getElementById('trackOrderModal')?.addEventListener('hidden.bs.modal', closeTrackingModal);
});

// Load User Data
function loadUserData() {
    // Update profile card
    document.getElementById('userName').textContent = `${userData.firstName} ${userData.lastName}`;
    document.getElementById('userEmail').textContent = userData.email;
    document.getElementById('greetingName').textContent = userData.firstName;

    // Update stats
    document.getElementById('totalBookings').textContent = userData.stats.totalBookings;
    document.getElementById('totalOrders').textContent = userData.stats.totalOrders;
    document.getElementById('memberSince').textContent = userData.memberSince;

    // Update form fields
    document.getElementById('firstName').value = userData.firstName;
    document.getElementById('lastName').value = userData.lastName;
    document.getElementById('email').value = userData.email;
    document.getElementById('phone').value = userData.phone;
    document.getElementById('dob').value = userData.dob;
    document.getElementById('gender').value = userData.gender;
    document.getElementById('about').value = userData.about;

    // Update dietary preferences
    document.getElementById('vegPreference').checked = userData.dietaryPreferences.vegetarian;
    document.getElementById('veganPreference').checked = userData.dietaryPreferences.vegan;
    document.getElementById('glutenFree').checked = userData.dietaryPreferences.glutenFree;
    document.getElementById('dairyFree').checked = userData.dietaryPreferences.dairyFree;
    document.getElementById('nutAllergy').checked = userData.dietaryPreferences.nutAllergy;
    document.getElementById('spicyFood').checked = userData.dietaryPreferences.spicyFood;
}

// Load Cuisine Tags
function loadCuisineTags() {
    const cuisineTags = document.getElementById('cuisineTags');
    if (!cuisineTags) return;

    const tagsHTML = availableCuisines.map(cuisine => `
        <div class="cuisine-tag ${currentState.selectedCuisines.includes(cuisine) ? 'selected' : ''}" 
             onclick="toggleCuisine('${cuisine}')">
            ${cuisine}
        </div>
    `).join('');

    cuisineTags.innerHTML = tagsHTML;
}

// Toggle Cuisine Selection
function toggleCuisine(cuisine) {
    const index = currentState.selectedCuisines.indexOf(cuisine);
    if (index === -1) {
        currentState.selectedCuisines.push(cuisine);
    } else {
        currentState.selectedCuisines.splice(index, 1);
    }

    loadCuisineTags();
}

// Load Dashboard
function loadDashboard() {
    // Load upcoming bookings
    const upcomingBookings = userData.bookings.filter(booking =>
        new Date(booking.date) >= new Date() && booking.status === 'confirmed'
    ).slice(0, 3);

    const bookingsHTML = upcomingBookings.map(booking => `
        <div class="booking-item">
            <div class="booking-info">
                <div class="booking-restaurant">${booking.restaurantName}</div>
                <div class="booking-details">
                    ${formatDate(booking.date)} at ${booking.time} • ${booking.guests} guests
                </div>
            </div>
            <div class="booking-status status-confirmed">Confirmed</div>
        </div>
    `).join('');

    document.getElementById('upcomingBookings').innerHTML = bookingsHTML || `
        <div class="text-center py-3 text-muted">
            No upcoming bookings
        </div>
    `;

    // Load recent orders
    const recentOrders = userData.orders.slice(0, 3);

    const ordersHTML = recentOrders.map(order => `
        <div class="order-item">
            <div class="order-info">
                <div class="order-restaurant">${order.restaurantName}</div>
                <div class="order-details">
                    ${formatDate(order.date)} • ${order.items.length} items
                </div>
            </div>
            <div class="order-status status-${order.status}">
                ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </div>
        </div>
    `).join('');

    document.getElementById('recentOrders').innerHTML = ordersHTML || `
        <div class="text-center py-3 text-muted">
            No recent orders
        </div>
    `;
}

// Load Bookings
function loadBookings() {
    const bookingsTable = document.getElementById('bookingsTable');
    const noBookingsMessage = document.getElementById('noBookingsMessage');

    if (!bookingsTable || !noBookingsMessage) return;

    let filteredBookings = [...userData.bookings];

    // Apply filter
    if (currentState.bookingFilter !== 'all') {
        filteredBookings = filteredBookings.filter(booking => booking.status === currentState.bookingFilter);
    }

    // Sort by date (newest first)
    filteredBookings.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (filteredBookings.length === 0) {
        bookingsTable.innerHTML = '';
        noBookingsMessage.style.display = 'block';
        return;
    }

    noBookingsMessage.style.display = 'none';

    const bookingsHTML = filteredBookings.map(booking => `
        <tr>
            <td>
                <div class="d-flex align-items-center">
                    <img src="${booking.restaurantImage}" alt="${booking.restaurantName}" 
                         class="rounded me-2" width="40" height="40">
                    <div>
                        <div class="fw-semibold">${booking.restaurantName}</div>
                        <small class="text-muted">Booking ID: ${booking.id}</small>
                    </div>
                </div>
            </td>
            <td>
                <div>${formatDate(booking.date)}</div>
                <small class="text-muted">${booking.time}</small>
            </td>
            <td>
                <span class="badge bg-light text-dark">${booking.guests} guests</span>
            </td>
            <td>
                <span class="badge bg-light text-dark">Table ${booking.table}</span>
            </td>
            <td>
                <span class="booking-status status-${booking.status}">
                    ${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
            </td>
            <td>
                <div class="booking-actions">
                    <button class="btn btn-sm btn-outline-warning" onclick="viewBooking('${booking.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    ${booking.status === 'confirmed' ? `
                        <button class="btn btn-sm btn-outline-danger" onclick="cancelBooking('${booking.id}')">
                            <i class="fas fa-times"></i>
                        </button>
                    ` : ''}
                </div>
            </td>
        </tr>
    `).join('');

    bookingsTable.innerHTML = bookingsHTML;
}

// Load Orders
function loadOrders() {
    const ordersContainer = document.getElementById('ordersContainer');
    const noOrdersMessage = document.getElementById('noOrdersMessage');

    if (!ordersContainer || !noOrdersMessage) return;

    let filteredOrders = [...userData.orders];

    // Apply filter
    if (currentState.orderFilter !== 'all') {
        filteredOrders = filteredOrders.filter(order => order.status === currentState.orderFilter);
    }

    // Sort by date (newest first)
    filteredOrders.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (filteredOrders.length === 0) {
        ordersContainer.innerHTML = '';
        noOrdersMessage.style.display = 'block';
        return;
    }

    noOrdersMessage.style.display = 'none';

    const ordersHTML = filteredOrders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-info">
                    <div class="order-id">Order #${order.id}</div>
                    <div class="order-date">${formatDate(order.date)}</div>
                </div>
                <div class="order-status status-${order.status}">
                    ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </div>
            </div>
            
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item-row">
                        <div>
                            <div>${item.name}</div>
                            <small class="text-muted">Qty: ${item.quantity}</small>
                        </div>
                        <div>\u20B9${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                `).join('')}
            </div>
            
            <div class="order-footer">
                <div>
                    <div class="text-muted small">${order.deliveryType === 'delivery' ? 'Delivered to' : 'Pickup from'}</div>
                    <div>${order.deliveryType === 'delivery' ? order.deliveryAddress : order.restaurantName}</div>
                </div>
                <div class="order-total">\u20B9${order.total.toFixed(2)}</div>
            </div>
            
            <div class="order-actions p-3 border-top">
                <button class="btn btn-sm btn-outline-warning" onclick="reorder('${order.id}')">
                    <i class="fas fa-redo"></i> Reorder
                </button>
                <button class="btn btn-sm btn-outline-secondary" onclick="viewOrder('${order.id}')">
                    <i class="fas fa-eye"></i> View Details
                </button>
                ${order.status !== 'delivered' && order.status !== 'cancelled' ? `
                    <button class="btn btn-sm btn-warning" onclick="trackOrder('${order.id}')">
                        <i class="fas fa-map-marker-alt"></i> Track Order
                    </button>
                ` : ''}
                ${order.status === 'preparing' ? `
                    <button class="btn btn-sm btn-outline-danger" onclick="cancelOrder('${order.id}')">
                        <i class="fas fa-times"></i> Cancel Order
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');

    ordersContainer.innerHTML = ordersHTML;
}

// Load Reviews
function loadReviews() {
    const reviewsContainer = document.getElementById('reviewsContainer');
    const noReviewsMessage = document.getElementById('noReviewsMessage');

    if (!reviewsContainer || !noReviewsMessage) return;

    if (userData.reviews.length === 0) {
        reviewsContainer.innerHTML = '';
        noReviewsMessage.style.display = 'block';
        return;
    }

    noReviewsMessage.style.display = 'none';

    const reviewsHTML = userData.reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div>
                    <div class="review-restaurant">${review.restaurantName}</div>
                    <div class="review-date">${formatDate(review.date)}</div>
                </div>
                <div class="review-rating">
                    ${getStarRating(review.rating)}
                </div>
            </div>
            <div class="review-text">
                ${review.comment}
            </div>
            <div class="review-footer mt-3">
                <small class="text-muted">
                    <i class="fas fa-thumbs-up"></i> ${review.helpful} people found this helpful
                </small>
                <button class="btn btn-sm btn-outline-secondary" onclick="editReview(${review.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
            </div>
        </div>
    `).join('');

    reviewsContainer.innerHTML = reviewsHTML;
}

// Load Favorites
function loadFavorites() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    const noFavoritesMessage = document.getElementById('noFavoritesMessage');

    if (!favoritesGrid || !noFavoritesMessage) return;

    if (userData.favorites.length === 0) {
        favoritesGrid.innerHTML = '';
        noFavoritesMessage.style.display = 'block';
        return;
    }

    noFavoritesMessage.style.display = 'none';

    const favoritesHTML = userData.favorites.map(favorite => `
        <div class="favorite-card">
            <div class="favorite-image">
                <img src="${favorite.image}" alt="${favorite.name}">
            </div>
            <div class="favorite-content">
                <h5 class="favorite-name">${favorite.name}</h5>
                <p class="favorite-cuisine">${favorite.cuisine} • ${favorite.location} • ${favorite.price}</p>
                <div class="favorite-rating">
                    <i class="fas fa-star"></i>
                    <span>${favorite.rating}</span>
                    <span class="text-muted ms-auto">
                        <button class="btn btn-sm btn-outline-danger" onclick="removeFavorite(${favorite.id})">
                            <i class="fas fa-heart-broken"></i> Remove
                        </button>
                    </span>
                </div>
            </div>
        </div>
    `).join('');

    favoritesGrid.innerHTML = favoritesHTML;
}

// Load Addresses
function loadAddresses() {
    const addressesGrid = document.getElementById('addressesGrid');
    if (!addressesGrid) return;

    const addressesHTML = userData.addresses.map(address => `
        <div class="address-card ${address.isDefault ? 'default' : ''}">
            ${address.isDefault ? '<span class="address-type">Default</span>' : ''}
            <h5 class="address-name">${address.name}</h5>
            <div class="address-details">
                ${address.address}<br>
                ${address.city}, ${address.state} ${address.zip}<br>
                Phone: ${address.phone}
            </div>
            <div class="address-actions">
                <button class="btn btn-sm btn-outline-warning" onclick="editAddress(${address.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                ${!address.isDefault ? `
                    <button class="btn btn-sm btn-outline-secondary" onclick="setDefaultAddress(${address.id})">
                        <i class="fas fa-star"></i> Set Default
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteAddress(${address.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');

    addressesGrid.innerHTML = addressesHTML;
}

// Load Payment Methods
function loadPaymentMethods() {
    const paymentMethods = document.getElementById('paymentMethods');
    if (!paymentMethods) return;

    const paymentHTML = userData.paymentMethods.map(method => `
        <div class="payment-card ${method.isDefault ? 'default' : ''}">
            <div class="payment-type">
                <div class="payment-icon">
                    ${method.type === 'card' ? '<i class="far fa-credit-card"></i>' : '<i class="fab fa-paypal"></i>'}
                </div>
                <div class="payment-details">
                    <div class="payment-name">${method.name}</div>
                    ${method.type === 'card' ?
            `<div class="payment-number">Expires ${method.expiry}</div>` :
            `<div class="payment-number">${method.email}</div>`
        }
                </div>
            </div>
            <div class="payment-actions">
                ${method.isDefault ?
            '<span class="badge bg-warning">Default</span>' :
            '<button class="btn btn-sm btn-outline-secondary" onclick="setDefaultPayment(' + method.id + ')">Set Default</button>'
        }
                <button class="btn btn-sm btn-outline-danger" onclick="removePayment(${method.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    paymentMethods.innerHTML = paymentHTML;
}

// Load Notifications
function loadNotifications() {
    const notificationsList = document.getElementById('notificationsList');
    if (!notificationsList) return;

    const notificationsHTML = userData.notifications.map(notification => `
        <div class="notification-item ${notification.read ? '' : 'unread'}">
            <div class="notification-icon">
                ${notification.type === 'booking' ? '<i class="fas fa-calendar-check"></i>' :
            notification.type === 'order' ? '<i class="fas fa-shopping-bag"></i>' :
                '<i class="fas fa-tag"></i>'}
            </div>
            <div class="notification-content">
                <h6 class="notification-title">${notification.title}</h6>
                <p class="notification-text">${notification.message}</p>
                <div class="notification-time">${notification.time}</div>
            </div>
            ${!notification.read ? `
                <button class="btn btn-sm btn-outline-warning" onclick="markAsRead(${notification.id})">
                    Mark as read
                </button>
            ` : ''}
        </div>
    `).join('');

    notificationsList.innerHTML = notificationsHTML;

    // Update badge count
    const unreadCount = userData.notifications.filter(n => !n.read).length;
    document.getElementById('notificationBadge').textContent = unreadCount;
}

// Load Login Sessions
function loadLoginSessions() {
    const loginSessions = document.getElementById('loginSessions');
    if (!loginSessions) return;

    const sessionsHTML = userData.loginSessions.map(session => `
        <div class="session-item">
            <div class="session-info">
                <div class="session-device">${session.device}</div>
                <div class="session-details">
                    ${session.location} • ${session.ip} • ${session.time}
                </div>
            </div>
            <div class="session-actions">
                ${session.active ?
            '<span class="badge bg-success">Current</span>' :
            '<button class="btn btn-sm btn-outline-danger" onclick="logoutSession(' + session.id + ')">Logout</button>'
        }
            </div>
        </div>
    `).join('');

    loginSessions.innerHTML = sessionsHTML;
}

// Setup Event Listeners
function setupEventListeners() {
    // Profile form submission
    document.getElementById('profileForm')?.addEventListener('submit', function (e) {
        e.preventDefault();
        saveProfile();
    });

    // Password form submission
    document.getElementById('passwordForm')?.addEventListener('submit', function (e) {
        e.preventDefault();
        changePassword();
    });

    // Notification settings
    document.getElementById('bookingReminders')?.addEventListener('change', updateNotificationSettings);
    document.getElementById('orderUpdates')?.addEventListener('change', updateNotificationSettings);
    document.getElementById('promotionalOffers')?.addEventListener('change', updateNotificationSettings);
    document.getElementById('restaurantNews')?.addEventListener('change', updateNotificationSettings);
}

// Update Badges
function updateBadges() {
    // Booking badge
    const upcomingBookings = userData.bookings.filter(booking =>
        new Date(booking.date) >= new Date() && booking.status === 'confirmed'
    ).length;
    document.getElementById('bookingBadge').textContent = upcomingBookings;

    // Order badge
    const activeOrders = userData.orders.filter(order =>
        order.status === 'pending' || order.status === 'preparing'
    ).length;
    document.getElementById('orderBadge').textContent = activeOrders;
}

// Show Section
function showSection(sectionId) {
    event.preventDefault();

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.nav-item').classList.add('active');

    // Update active section
    document.querySelectorAll('.account-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId + 'Section').classList.add('active');

    // Update current state
    currentState.activeSection = sectionId;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function activateSection(sectionId) {
    document.querySelectorAll('.sidebar-menu .nav-item').forEach(item => {
        item.classList.remove('active');
    });

    const targetNav = document.querySelector(`.sidebar-menu .nav-item[onclick="showSection('${sectionId}')"]`);
    if (targetNav) {
        targetNav.classList.add('active');
    }

    document.querySelectorAll('.account-section').forEach(section => {
        section.classList.remove('active');
    });

    const sectionEl = document.getElementById(sectionId + 'Section');
    if (sectionEl) {
        sectionEl.classList.add('active');
    }

    currentState.activeSection = sectionId;
}

function handleQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    const track = params.get('track');

    if (tab && document.getElementById(tab + 'Section')) {
        activateSection(tab);
    }

    if (track) {
        activateSection('orders');
        setTimeout(() => trackOrder(track, { fromDeepLink: true }), 250);
    }
}

function resolveOrderForTracking(orderId) {
    if (!Array.isArray(userData.orders) || userData.orders.length === 0) return null;

    if (!orderId || orderId === 'latest') {
        return userData.orders[0];
    }

    const directMatch = userData.orders.find((order) => order.id === orderId);
    if (directMatch) return directMatch;

    const normalized = String(orderId).toUpperCase();
    const tail = normalized.split('-').pop();
    if (tail && /^\d+$/.test(tail)) {
        const numericTail = Number(tail);
        const byOrderPk = userData.orders.find((order) => Number(order.order_pk) === numericTail);
        if (byOrderPk) return byOrderPk;
    }

    return userData.orders[0];
}

function updateTrackingPartnerSelectors(order) {
    const deliverySelect = document.getElementById('trackingDeliveryPartner');
    const receivingSelect = document.getElementById('trackingReceivingPartner');
    if (!deliverySelect || !receivingSelect) return;

    const deliveryValue = order?.deliveryPartner || trackingState?.deliveryPartner || deliveryPartnerOptions[0];
    const receivingValue = order?.receivingPartner || trackingState?.receivingPartner || receivingPartnerOptions[0];

    const deliveryList = deliveryPartnerOptions.includes(deliveryValue)
        ? deliveryPartnerOptions
        : [deliveryValue, ...deliveryPartnerOptions];
    const receivingList = receivingPartnerOptions.includes(receivingValue)
        ? receivingPartnerOptions
        : [receivingValue, ...receivingPartnerOptions];

    deliverySelect.innerHTML = deliveryList
        .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
        .join('');
    receivingSelect.innerHTML = receivingList
        .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
        .join('');

    deliverySelect.value = deliveryValue;
    receivingSelect.value = receivingValue;
}

// Filter Bookings
function filterBookings() {
    currentState.bookingFilter = document.getElementById('bookingFilter').value;
    loadBookings();
}

// Filter Orders
function filterOrders() {
    currentState.orderFilter = document.getElementById('orderFilter').value;
    loadOrders();
}

// Save Profile
function saveProfile() {
    // Get form values
    userData.firstName = document.getElementById('firstName').value.trim();
    userData.lastName = document.getElementById('lastName').value.trim();
    userData.email = document.getElementById('email').value.trim();
    userData.phone = document.getElementById('phone').value.trim();
    userData.dob = document.getElementById('dob').value;
    userData.gender = document.getElementById('gender').value;
    userData.about = document.getElementById('about').value.trim();

    // Update dietary preferences
    userData.dietaryPreferences.vegetarian = document.getElementById('vegPreference').checked;
    userData.dietaryPreferences.vegan = document.getElementById('veganPreference').checked;
    userData.dietaryPreferences.glutenFree = document.getElementById('glutenFree').checked;
    userData.dietaryPreferences.dairyFree = document.getElementById('dairyFree').checked;
    userData.dietaryPreferences.nutAllergy = document.getElementById('nutAllergy').checked;
    userData.dietaryPreferences.spicyFood = document.getElementById('spicyFood').checked;

    // Update cuisine preferences
    userData.cuisinePreferences = [...currentState.selectedCuisines];

    // Update display
    loadUserData();

    showNotification('Profile updated successfully!', 'success');
}

// Cancel Edit
function cancelEdit() {
    // Reset form to original values
    loadUserData();
    loadCuisineTags();
    showNotification('Changes discarded', 'info');
}

// Change Password
function changePassword() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (newPassword !== confirmPassword) {
        showNotification('New passwords do not match', 'error');
        return;
    }

    if (newPassword.length < 8) {
        showNotification('Password must be at least 8 characters', 'error');
        return;
    }

    // In a real app, this would make an API call
    showNotification('Password changed successfully!', 'success');

    // Reset form
    document.getElementById('passwordForm').reset();
}

// Edit Avatar
function editAvatar() {
    showNotification('Avatar upload feature would open here', 'info');
}

// New Booking
function newBooking() {
    window.location.href = '/table-booking/';
}

// View Booking
function viewBooking(bookingId) {
    const booking = userData.bookings.find(b => b.id === bookingId);
    if (booking) {
        showNotification(`Viewing booking ${bookingId} for ${booking.restaurantName}`, 'info');
        // In a real app, this would open a modal or redirect to booking details
    }
}

// Cancel Booking
function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        const bookingIndex = userData.bookings.findIndex(b => b.id === bookingId);
        if (bookingIndex !== -1) {
            userData.bookings[bookingIndex].status = 'cancelled';
            loadBookings();
            updateBadges();
            loadDashboard();
            showNotification('Booking cancelled successfully', 'success');
        }
    }
}

// New Order
function newOrder() {
    window.location.href = '/ordering/';
}

// View Order
function viewOrder(orderId) {
    const order = userData.orders.find(o => o.id === orderId);
    if (order) {
        showNotification(`Viewing order ${orderId} from ${order.restaurantName}`, 'info');
        // In a real app, this would open a modal or redirect to order details
    }
}

function getTrackingStep(status) {
    if (status === 'pending') return 1;
    if (status === 'preparing') return 2;
    if (status === 'confirmed') return 3;
    if (status === 'delivered') return 4;
    return 1;
}

function kmBetween(a, b) {
    const toRad = (v) => (v * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);

    const sinLat = Math.sin(dLat / 2);
    const sinLng = Math.sin(dLng / 2);
    const haversine = (sinLat * sinLat) + (Math.cos(lat1) * Math.cos(lat2) * sinLng * sinLng);
    const c = 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
    return earthRadiusKm * c;
}

function escapeHtml(value) {
    const text = String(value ?? '');
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function showMapFallback(show) {
    const fallback = document.getElementById('mapFallback');
    if (!fallback) return;
    fallback.style.display = show ? 'flex' : 'none';
}

function ensureTrackingMap(center) {
    const mapContainer = document.getElementById('trackingMap');
    if (!mapContainer || !window.L) return false;

    if (!trackingMap) {
        trackingMap = L.map(mapContainer).setView([center.lat, center.lng], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(trackingMap);
    } else {
        trackingMap.setView([center.lat, center.lng], trackingMap.getZoom(), { animate: true });
    }
    return true;
}

function updateMapRoute(riderPosition, destinationPosition) {
    if (!trackingMap || !window.L) return;

    if (!trackingRouteLine) {
        trackingRouteLine = L.polyline([], {
            color: '#ffc107',
            weight: 4,
            opacity: 0.95
        }).addTo(trackingMap);
    }

    trackingRouteLine.setLatLngs([
        [riderPosition.lat, riderPosition.lng],
        [destinationPosition.lat, destinationPosition.lng]
    ]);
}

function fetchLiveLocation() {
    if (!trackingState || !window.TRACKING_LIVE_API_URL) return;

    const requestUrl = `${window.TRACKING_LIVE_API_URL}?order_id=${encodeURIComponent(trackingState.orderId)}`;
    fetch(requestUrl)
        .then((res) => {
            if (!res.ok) throw new Error('Failed to fetch live location');
            return res.json();
        })
        .then((data) => {
            if (!trackingState) return;
            trackingState.start = data.restaurant || trackingState.start;
            trackingState.end = data.destination || trackingState.end;
            trackingState.rider = data.rider || trackingState.rider;
            trackingState.progress = typeof data.progress === 'number' ? data.progress : trackingState.progress;
            trackingState.serverStage = data.stage || null;
            trackingState.hasLiveFeed = true;
            if (typeof data.distance_km === 'number') {
                trackingState.serverDistanceKm = data.distance_km;
            }
            if (typeof data.eta_minutes === 'number') {
                trackingState.serverEtaMin = data.eta_minutes;
            }
            if (data.delivery_partner) {
                trackingState.deliveryPartner = data.delivery_partner;
            }
            if (data.receiving_partner) {
                trackingState.receivingPartner = data.receiving_partner;
            }
            if (data.destination_name) {
                trackingState.destinationLabel = data.destination_name;
            }
            updateTrackingView();
        })
        .catch(() => { });
}

function updateOrderLiveLocation(orderId, riderLat, riderLng, status = '') {
    if (!window.TRACKING_LIVE_UPDATE_API_URL) return Promise.reject(new Error('Update API unavailable'));

    const formData = new FormData();
    formData.append('order_id', orderId);
    formData.append('rider_lat', String(riderLat));
    formData.append('rider_lng', String(riderLng));
    if (status) {
        formData.append('status', status);
    }

    return fetch(window.TRACKING_LIVE_UPDATE_API_URL, {
        method: 'POST',
        body: formData,
        headers: {
            'X-CSRFToken': getCsrfToken()
        }
    }).then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data.ok) {
            throw new Error(data.message || 'Failed to update live location');
        }
        return data;
    });
}

function getCsrfToken() {
    const cookieValue = document.cookie
        .split('; ')
        .find((row) => row.startsWith('csrftoken='))
        ?.split('=')[1];
    return cookieValue || '';
}

function trackOrder(orderId, options = {}) {
    const order = resolveOrderForTracking(orderId);
    if (!order) {
        if (options.fromDeepLink) {
            showNotification('No orders available to track yet.', 'info');
        } else {
            showNotification(`Order ${orderId} not found`, 'error');
        }
        return;
    }

    if (order.id !== orderId && !options.fromDeepLink) {
        showNotification(`Order ${orderId} not found. Showing latest order ${order.id}.`, 'info');
    }

    const modalEl = document.getElementById('trackOrderModal');
    if (!modalEl) {
        showNotification('Tracking panel not available', 'error');
        return;
    }

    const mapConfig = window.TRACKING_MAP_CONFIG || {};
    const start = mapConfig.restaurant || { lat: 23.03, lng: 72.58 };
    const end = mapConfig.destination || { lat: 23.0225, lng: 72.5714 };
    const startProgress = getTrackingStep(order.status) / 4;

    trackingState = {
        orderId: order.id,
        restaurantName: order.restaurantName,
        start,
        end,
        progress: Math.max(0.15, startProgress),
        rider: null,
        hasLiveFeed: false,
        serverStage: null,
        serverDistanceKm: null,
        serverEtaMin: null,
        deliveryPartner: order.deliveryPartner || deliveryPartnerOptions[0],
        receivingPartner: order.receivingPartner || receivingPartnerOptions[0],
        destinationLabel: order.destinationLabel || order.deliveryAddress || 'Destination',
    };

    document.getElementById('trackingOrderId').textContent = order.id;
    document.getElementById('trackingRestaurant').textContent = order.restaurantName;
    updateTrackingPartnerSelectors(order);

    showMapFallback(!window.L);
    initializeLiveDestination();

    if (trackingTimer) {
        clearInterval(trackingTimer);
    }
    if (trackingApiTimer) {
        clearInterval(trackingApiTimer);
    }

    trackingApiTimer = setInterval(fetchLiveLocation, 5000);

    trackingTimer = setInterval(() => {
        if (!trackingState) return;
        if (!trackingState.hasLiveFeed) {
            trackingState.progress = Math.min(1, trackingState.progress + 0.03);
        }
        updateTrackingView();
        if (trackingState.progress >= 1) {
            clearInterval(trackingTimer);
            trackingTimer = null;
        }
    }, 2500);

    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    // Repeated clicks can happen while modal is already open; refresh immediately in that case.
    if (modalEl.classList.contains('show')) {
        updateTrackingView();
        fetchLiveLocation();
        if (trackingMap) {
            trackingMap.invalidateSize();
        }
        return;
    }

    modalEl.addEventListener('shown.bs.modal', () => {
        updateTrackingView();
        fetchLiveLocation();
        if (trackingMap) {
            trackingMap.invalidateSize();
        }
    }, { once: true });
    modalInstance.show();
}

function updateTrackingView() {
    if (!trackingState) return;

    const { start, end, progress } = trackingState;
    const riderPosition = trackingState.rider || {
        lat: start.lat + ((end.lat - start.lat) * progress),
        lng: start.lng + ((end.lng - start.lng) * progress),
    };

    const remainingKm = trackingState.serverDistanceKm ?? kmBetween(riderPosition, end);
    const etaMinutes = trackingState.serverEtaMin ?? Math.max(1, Math.round((1 - progress) * 28));

    const trackProgress = document.getElementById('trackProgress');
    const deliveryEta = document.getElementById('deliveryEta');
    const distanceLeft = document.getElementById('distanceLeft');
    const trackingStage = document.getElementById('trackingStage');
    const destinationText = document.getElementById('trackingDestinationText');

    if (window.L) {
        ensureTrackingMap(riderPosition);

        if (!trackingMarkers.restaurant) {
            trackingMarkers.restaurant = L.marker([start.lat, start.lng]).addTo(trackingMap);
            trackingMarkers.restaurant.bindPopup('Restaurant');
        } else {
            trackingMarkers.restaurant.setLatLng([start.lat, start.lng]);
        }
        if (!trackingMarkers.destination) {
            trackingMarkers.destination = L.marker([end.lat, end.lng]).addTo(trackingMap);
            trackingMarkers.destination.bindPopup(`Destination (${escapeHtml(trackingState.receivingPartner || 'Receiver')})`);
        } else {
            trackingMarkers.destination.setLatLng([end.lat, end.lng]);
            trackingMarkers.destination.bindPopup(`Destination (${escapeHtml(trackingState.receivingPartner || 'Receiver')})`);
        }
        if (!trackingMarkers.rider) {
            trackingMarkers.rider = L.marker([riderPosition.lat, riderPosition.lng]).addTo(trackingMap);
            trackingMarkers.rider.bindPopup(`Delivery Partner: ${escapeHtml(trackingState.deliveryPartner || 'Rider')}`);
        } else {
            trackingMarkers.rider.setLatLng([riderPosition.lat, riderPosition.lng]);
            trackingMarkers.rider.bindPopup(`Delivery Partner: ${escapeHtml(trackingState.deliveryPartner || 'Rider')}`);
        }

        updateMapRoute(riderPosition, end);
        setTimeout(() => trackingMap.invalidateSize(), 50);
    }

    if (trackProgress) {
        trackProgress.style.width = `${Math.round(progress * 100)}%`;
    }

    if (deliveryEta) {
        deliveryEta.textContent = `${etaMinutes} min`;
    }

    if (distanceLeft) {
        distanceLeft.textContent = `${remainingKm.toFixed(1)} km`;
    }

    if (destinationText) {
        destinationText.textContent = `${trackingState.destinationLabel || 'Destination'} (${trackingState.receivingPartner || 'Receiver'})`;
    }

    let stageText = trackingState.serverStage || 'Order Confirmed';
    if (!trackingState.serverStage) {
        if (progress >= 0.2) stageText = 'Preparing Food';
        if (progress >= 0.45) stageText = 'Picked Up';
        if (progress >= 0.7) stageText = 'Out For Delivery';
        if (progress >= 1) stageText = 'Delivered';
    }

    if (trackingStage) {
        trackingStage.textContent = stageText;
    }
}

function closeTrackingModal() {
    if (trackingTimer) {
        clearInterval(trackingTimer);
        trackingTimer = null;
    }
    if (trackingApiTimer) {
        clearInterval(trackingApiTimer);
        trackingApiTimer = null;
    }
    if (trackingGeoWatchId !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(trackingGeoWatchId);
        trackingGeoWatchId = null;
    }
    Object.keys(trackingMarkers).forEach((key) => {
        if (trackingMarkers[key] && trackingMap) {
            trackingMap.removeLayer(trackingMarkers[key]);
        }
        trackingMarkers[key] = null;
    });
    if (trackingRouteLine && trackingMap) {
        trackingMap.removeLayer(trackingRouteLine);
    }
    trackingRouteLine = null;
    trackingState = null;
}

function initializeLiveDestination() {
    if (!trackingState || !navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
        (position) => {
            trackingState.end = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };
            updateTrackingView();
        },
        () => { },
        { enableHighAccuracy: true, maximumAge: 20000, timeout: 6000 }
    );

    if (trackingGeoWatchId !== null) {
        navigator.geolocation.clearWatch(trackingGeoWatchId);
    }

    trackingGeoWatchId = navigator.geolocation.watchPosition(
        (position) => {
            if (!trackingState) return;
            trackingState.end = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };
            updateTrackingView();
        },
        () => { },
        { enableHighAccuracy: false, maximumAge: 20000, timeout: 10000 }
    );
}

document.addEventListener('change', function (event) {
    if (!trackingState) return;

    if (event.target?.id === 'trackingDeliveryPartner') {
        trackingState.deliveryPartner = event.target.value;
        updateTrackingView();
    }

    if (event.target?.id === 'trackingReceivingPartner') {
        trackingState.receivingPartner = event.target.value;
        updateTrackingView();
    }
});

// Reorder
function reorder(orderId) {
    const order = userData.orders.find(o => o.id === orderId);
    if (order) {
        showNotification(`Adding items from order ${orderId} to cart...`, 'info');
        // In a real app, this would add items to cart
    }
}

// Cancel Order
function cancelOrder(orderId) {
    if (confirm('Are you sure you want to cancel this order?')) {
        const orderIndex = userData.orders.findIndex(o => o.id === orderId);
        if (orderIndex !== -1) {
            userData.orders[orderIndex].status = 'cancelled';
            loadOrders();
            updateBadges();
            loadDashboard();
            showNotification('Order cancelled successfully', 'success');
        }
    }
}

// Edit Review
function editReview(reviewId) {
    const review = userData.reviews.find(r => r.id === reviewId);
    if (review) {
        showNotification(`Editing review for ${review.restaurantName}`, 'info');
        // In a real app, this would open an edit modal
    }
}

// Browse Restaurants
function browseRestaurants() {
    window.location.href = '/restaurants/';
}

// Remove Favorite
function removeFavorite(favoriteId) {
    if (confirm('Remove from favorites?')) {
        userData.favorites = userData.favorites.filter(f => f.id !== favoriteId);
        loadFavorites();
        userData.stats.totalFavorites = userData.favorites.length;
        loadUserData();
        showNotification('Removed from favorites', 'info');
    }
}

// Add New Address
function addNewAddress() {
    showNotification('Add new address feature would open here', 'info');
}

// Edit Address
function editAddress(addressId) {
    const address = userData.addresses.find(a => a.id === addressId);
    if (address) {
        showNotification(`Editing address: ${address.name}`, 'info');
        // In a real app, this would open an edit modal
    }
}

// Set Default Address
function setDefaultAddress(addressId) {
    userData.addresses.forEach(address => {
        address.isDefault = address.id === addressId;
    });
    loadAddresses();
    showNotification('Default address updated', 'success');
}

// Delete Address
function deleteAddress(addressId) {
    if (confirm('Delete this address?')) {
        userData.addresses = userData.addresses.filter(a => a.id !== addressId);
        loadAddresses();
        showNotification('Address deleted', 'success');
    }
}

// Add Payment Method
function addPaymentMethod() {
    showNotification('Add payment method feature would open here', 'info');
}

// Set Default Payment
function setDefaultPayment(paymentId) {
    userData.paymentMethods.forEach(method => {
        method.isDefault = method.id === paymentId;
    });
    loadPaymentMethods();
    showNotification('Default payment method updated', 'success');
}

// Remove Payment
function removePayment(paymentId) {
    if (confirm('Remove this payment method?')) {
        userData.paymentMethods = userData.paymentMethods.filter(p => p.id !== paymentId);
        loadPaymentMethods();
        showNotification('Payment method removed', 'success');
    }
}

// Mark Notification as Read
function markAsRead(notificationId) {
    const notification = userData.notifications.find(n => n.id === notificationId);
    if (notification) {
        notification.read = true;
        loadNotifications();
        showNotification('Notification marked as read', 'info');
    }
}

// Update Notification Settings
function updateNotificationSettings() {
    showNotification('Notification settings updated', 'success');
}

// Enable Two-Factor Authentication
function enableTwoFactor() {
    showNotification('Two-factor authentication setup would open here', 'info');
}

// Logout Session
function logoutSession(sessionId) {
    if (confirm('Logout from this device?')) {
        userData.loginSessions = userData.loginSessions.filter(s => s.id !== sessionId);
        loadLoginSessions();
        showNotification('Logged out from device', 'success');
    }
}

// Save Preferences
function savePreferences() {
    showNotification('Preferences saved successfully!', 'success');
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        showNotification('Logging out...', 'info');
        // In a real app, this would clear session and redirect to login
        setTimeout(() => {
            window.location.href = '/';
        }, 1500);
    }
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

function getStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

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

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'info'} alert-dismissible fade show position-fixed`;
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    notification.innerHTML = `
        <strong>${type === 'success' ? 'Success!' : type === 'error' ? 'Error!' : 'Info!'}</strong> 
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

// Initialize animations on scroll
window.addEventListener('scroll', function () {
    const elements = document.querySelectorAll('.account-section, .stat-card, .order-card, .review-card');

    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Set initial state for animation
window.addEventListener('load', function () {
    const animatedElements = document.querySelectorAll('.account-section, .stat-card, .order-card, .review-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // Trigger animation
    setTimeout(() => {
        animatedElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }, 100);
});



