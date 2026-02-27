// Menu Page JavaScript

// Menu Data Structure
const menuData = {
    restaurantId: 1,
    restaurantName: "La Bella Vista",
    categories: [
        {
            id: 1,
            name: "Starters",
            icon: "fas fa-utensils",
            description: "Light beginnings to awaken your palate",
            items: [
                {
                    id: 101,
                    name: "Bruschetta Italiana",
                    description: "Toasted bread topped with fresh tomatoes, garlic, basil, and extra virgin olive oil",
                    price: 1169.10,
                    originalPrice: 1439.10,
                    category: "Starters",
                    dietary: "vegetarian",
                    tags: ["popular", "chef-special"],
                    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    rating: 4.7,
                    ratingCount: 89,
                    preparationTime: "10-15 minutes",
                    customizable: true,
                    customizations: [
                        { name: "Extra Garlic", price: 135.00 },
                        { name: "Add Mozzarella", price: 180.00 },
                        { name: "Add Prosciutto", price: 315.00 }
                    ]
                },
                {
                    id: 102,
                    name: "Calamari Fritti",
                    description: "Crispy fried squid served with lemon aioli and marinara sauce",
                    price: 1529.10,
                    category: "Starters",
                    dietary: "non-vegetarian",
                    tags: ["popular"],
                    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    rating: 4.5,
                    ratingCount: 67,
                    preparationTime: "15 minutes",
                    customizable: false
                }
            ]
        },
        {
            id: 2,
            name: "Pasta",
            icon: "fas fa-pasta",
            description: "Handmade pasta with authentic Italian sauces",
            items: [
                {
                    id: 201,
                    name: "Black Truffle Pasta",
                    description: "Handmade fettuccine with imported Italian black truffle, cream, and parmesan",
                    price: 2249.10,
                    originalPrice: 2699.10,
                    category: "Pasta",
                    dietary: "vegetarian",
                    tags: ["chef-special", "new"],
                    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    rating: 4.9,
                    ratingCount: 124,
                    preparationTime: "20-25 minutes",
                    customizable: true,
                    customizations: [
                        { name: "Add Chicken", price: 450.00 },
                        { name: "Add Shrimp", price: 630.00 },
                        { name: "Extra Truffle", price: 720.00 }
                    ]
                },
                {
                    id: 202,
                    name: "Spaghetti Carbonara",
                    description: "Classic Roman pasta with eggs, pecorino cheese, pancetta, and black pepper",
                    price: 1709.10,
                    category: "Pasta",
                    dietary: "non-vegetarian",
                    tags: ["popular"],
                    image: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    rating: 4.6,
                    ratingCount: 92,
                    preparationTime: "15-20 minutes",
                    customizable: true
                }
            ]
        },
        {
            id: 3,
            name: "Pizza",
            icon: "fas fa-pizza-slice",
            description: "Wood-fired pizzas with fresh ingredients",
            items: [
                {
                    id: 301,
                    name: "Wood-fired Margherita",
                    description: "Classic pizza with San Marzano tomatoes, fresh mozzarella, and basil",
                    price: 1709.10,
                    category: "Pizza",
                    dietary: "vegetarian",
                    tags: ["popular"],
                    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    rating: 4.8,
                    ratingCount: 156,
                    preparationTime: "12-15 minutes",
                    customizable: true,
                    customizations: [
                        { name: "Add Pepperoni", price: 270.00 },
                        { name: "Add Mushrooms", price: 180.00 },
                        { name: "Extra Cheese", price: 225.00 }
                    ]
                }
            ]
        },
        {
            id: 4,
            name: "Main Course",
            icon: "fas fa-drumstick-bite",
            description: "Hearty main dishes for satisfying meals",
            items: [
                {
                    id: 401,
                    name: "Grilled Salmon",
                    description: "Atlantic salmon with lemon butter sauce, served with seasonal vegetables",
                    price: 2609.10,
                    category: "Main Course",
                    dietary: "non-vegetarian",
                    tags: ["chef-special"],
                    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    rating: 4.7,
                    ratingCount: 78,
                    preparationTime: "20-25 minutes",
                    customizable: true
                }
            ]
        },
        {
            id: 5,
            name: "Desserts",
            icon: "fas fa-ice-cream",
            description: "Sweet endings to complete your meal",
            items: [
                {
                    id: 501,
                    name: "Tiramisu Classico",
                    description: "Traditional Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream",
                    price: 1349.10,
                    category: "Desserts",
                    dietary: "vegetarian",
                    tags: ["popular", "chef-special"],
                    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    rating: 4.9,
                    ratingCount: 203,
                    preparationTime: "Pre-made",
                    customizable: false
                }
            ]
        },
        {
            id: 6,
            name: "Beverages",
            icon: "fas fa-glass-cheers",
            description: "Refreshing drinks and fine wines",
            items: [
                {
                    id: 601,
                    name: "Italian Sangria",
                    description: "Red wine with fresh fruits and a hint of citrus",
                    price: 899.10,
                    category: "Beverages",
                    dietary: "vegetarian",
                    tags: ["popular"],
                    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    rating: 4.5,
                    ratingCount: 45,
                    preparationTime: "5 minutes",
                    customizable: false
                }
            ]
        }
    ]
};

const restaurantsData = {
    1: {
        name: "La Bella Vista",
        meta: "Italian Fine Dining | Premium",
        logo: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        stripTitle: "Popular at La Bella Vista",
        stripImages: [
            { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80", alt: "Fine dining restaurant interior" },
            { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=500&q=80", alt: "Restaurant table setup" },
            { src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=500&q=80", alt: "Modern restaurant space" }
        ]
    },
    2: {
        name: "Spice Garden",
        meta: "Indian Cuisine | Family Dining",
        logo: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=100&q=80",
        stripTitle: "Popular at Spice Garden",
        stripImages: [
            { src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80", alt: "Indian dish platter" },
            { src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80", alt: "Spiced curry table setup" },
            { src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=500&q=80", alt: "Restaurant serving pasta and curry fusion" }
        ]
    },
    3: {
        name: "Ocean Pearl",
        meta: "Seafood Speciality | Signature Dining",
        logo: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=100&q=80",
        stripTitle: "Popular at Ocean Pearl",
        stripImages: [
            { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=500&q=80", alt: "Seafood restaurant interior" },
            { src: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=500&q=80", alt: "Fresh seafood platter" },
            { src: "https://images.unsplash.com/photo-1535140728325-a4d3707eee61?auto=format&fit=crop&w=500&q=80", alt: "Grilled fish and sides" }
        ]
    },
    4: {
        name: "Urban Grill House",
        meta: "Grill & BBQ | Contemporary",
        logo: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=100&q=80",
        stripTitle: "Popular at Urban Grill House",
        stripImages: [
            { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=500&q=80", alt: "Urban restaurant interior" },
            { src: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=500&q=80", alt: "Grilled steak plate" },
            { src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=500&q=80", alt: "BBQ platter on table" }
        ]
    }
};

// Cart Data
let cart = JSON.parse(localStorage.getItem('restroCart')) || {
    items: [],
    subtotal: 0,
    tax: 0,
    total: 0
};

// Current state
let currentState = {
    activeCategory: 1,
    filters: {
        priceRange: 4500,
        dietary: {
            vegetarian: true,
            nonVegetarian: true,
            vegan: false,
            spicy: false
        },
        tags: {
            chefSpecial: false,
            popular: false,
            new: false
        },
        sortBy: 'popular',
        searchQuery: ''
    },
    featuredItems: []
};

let voiceRecognitionInstance = null;
let isVoiceListening = false;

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
    initializeRestaurantSelector();

    // Load categories navigation
    loadCategories();

    // Load menu items
    loadMenuItems();

    // Load featured items
    loadFeaturedItems();

    // Load cart
    loadCart();

    // Update cart count
    updateCartCount();

    // Setup event listeners
    setupEventListeners();

    // Initialize filters
    initializeFilters();

    // Animate on scroll
    animateOnScroll();

    // Update item count
    updateItemCount();

    if (!window.isSecureContext) {
        setVoiceStatus('Voice order needs secure context. Open site on localhost or https.', true);
    }
});

// Load Categories
function loadCategories() {
    const categoryNav = document.getElementById('categoryNav');
    if (!categoryNav) return;

    const categoriesHTML = menuData.categories.map(category => {
        const itemCount = category.items.length;
        const isActive = category.id === currentState.activeCategory;

        return `
            <a href="#" class="category-item ${isActive ? 'active' : ''}" 
               onclick="selectCategory(${category.id})">
                <div>
                    <i class="${category.icon} me-2"></i>
                    ${category.name}
                </div>
                <span class="category-count">${itemCount}</span>
            </a>
        `;
    }).join('');

    categoryNav.innerHTML = categoriesHTML;
}

// Load Menu Items
function loadMenuItems() {
    const menuCategories = document.getElementById('menuCategories');
    if (!menuCategories) return;

    // Get active category
    const activeCategory = menuData.categories.find(cat => cat.id === currentState.activeCategory);
    if (!activeCategory) return;

    // Filter items based on current filters
    let filteredItems = filterItems(activeCategory.items);

    // Sort items
    filteredItems = sortItems(filteredItems, currentState.filters.sortBy);

    // Create category section
    const categoryHTML = `
        <div class="category-section">
            <div class="category-header">
                <h3>${activeCategory.name}</h3>
                <p class="category-description">${activeCategory.description}</p>
            </div>
            
            <div class="menu-items-grid">
                ${filteredItems.map(item => createMenuItemHTML(item)).join('')}
            </div>
        </div>
    `;

    menuCategories.innerHTML = categoryHTML;

    // Update item count
    updateItemCount();
}

// Create Menu Item HTML
function createMenuItemHTML(item) {
    const hasDiscount = item.originalPrice && item.originalPrice > item.price;
    const discountPercentage = hasDiscount
        ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
        : 0;

    return `
        <div class="menu-item-card" data-item-id="${item.id}">
            <div class="menu-item-image">
                <img src="${item.image}" alt="${item.name}">
                <div class="menu-item-badges">
                    ${item.tags.includes('chef-special') ?
            '<span class="item-badge badge-chef">Chef\'s Special</span>' : ''}
                    ${item.tags.includes('popular') ?
            '<span class="item-badge badge-popular">Most Popular</span>' : ''}
                    ${item.tags.includes('new') ?
            '<span class="item-badge badge-new">New</span>' : ''}
                    ${hasDiscount ?
            `<span class="item-badge badge-chef">${discountPercentage}% OFF</span>` : ''}
                </div>
            </div>
            
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h4 class="menu-item-title">${item.name}</h4>
                    <div class="menu-item-price">
                        \u20B9${item.price.toFixed(2)}
                        ${hasDiscount ?
            `<small class="text-muted d-block" style="text-decoration: line-through; font-size: 0.9rem;">
                                \u20B9${item.originalPrice.toFixed(2)}
                            </small>` : ''}
                    </div>
                </div>
                
                <div class="menu-item-rating">
                    <div class="rating-stars">
                        ${getStarRating(item.rating)}
                    </div>
                    <span class="rating-count">(${item.ratingCount})</span>
                </div>
                
                <p class="menu-item-description">${item.description}</p>
                
                <div class="menu-item-footer">
                    <div class="menu-item-dietary">
                        ${item.dietary === 'vegetarian' ?
            '<i class="fas fa-circle veg-icon" title="Vegetarian"></i>' : ''}
                        ${item.dietary === 'non-vegetarian' ?
            '<i class="fas fa-circle nonveg-icon" title="Non-Vegetarian"></i>' : ''}
                        ${item.tags.includes('spicy') ?
            '<i class="fas fa-pepper-hot spicy-icon" title="Spicy"></i>' : ''}
                    </div>
                    
                    <div class="menu-item-actions">
                        <button class="btn btn-outline-warning btn-view" 
                                onclick="openQuickView(${item.id})">
                            <i class="fas fa-eye"></i> View
                        </button>
                        <button class="btn btn-warning btn-add-to-cart" 
                                onclick="addToCart(${item.id})">
                            <i class="fas fa-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Load Featured Items
function loadFeaturedItems() {
    const featuredSpecials = document.getElementById('featuredSpecials');
    if (!featuredSpecials) return;

    // Get featured items (chef's special and popular)
    const featuredItems = [];
    menuData.categories.forEach(category => {
        category.items.forEach(item => {
            if (item.tags.includes('chef-special') || item.tags.includes('popular')) {
                featuredItems.push(item);
            }
        });
    });

    // Limit to 3 items
    const displayItems = featuredItems.slice(0, 3);
    currentState.featuredItems = displayItems;

    const featuredHTML = displayItems.map(item => `
        <div class="col-md-4">
            <div class="featured-item">
                <div class="featured-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="featured-item-content">
                    <h5 class="featured-item-title">${item.name}</h5>
                    <div class="featured-item-price">\u20B9${item.price.toFixed(2)}</div>
                    <button class="btn btn-warning btn-sm mt-2 w-100" 
                            onclick="addToCart(${item.id})">
                        <i class="fas fa-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    featuredSpecials.innerHTML = featuredHTML;
}

// Filter Items
function filterItems(items) {
    let filtered = [...items];

    // Filter by dietary preferences
    const dietaryFilters = currentState.filters.dietary;
    filtered = filtered.filter(item => {
        if (item.dietary === 'vegetarian' && !dietaryFilters.vegetarian) return false;
        if (item.dietary === 'non-vegetarian' && !dietaryFilters.nonVegetarian) return false;
        if (item.dietary === 'vegan' && !dietaryFilters.vegan) return false;
        if (item.tags.includes('spicy') && !dietaryFilters.spicy) return false;
        return true;
    });

    // Filter by price range
    filtered = filtered.filter(item => item.price <= currentState.filters.priceRange);

    // Filter by tags
    const tagFilters = currentState.filters.tags;
    if (tagFilters.chefSpecial) {
        filtered = filtered.filter(item => item.tags.includes('chef-special'));
    }
    if (tagFilters.popular) {
        filtered = filtered.filter(item => item.tags.includes('popular'));
    }
    if (tagFilters.new) {
        filtered = filtered.filter(item => item.tags.includes('new'));
    }

    // Filter by search query
    if (currentState.filters.searchQuery) {
        const query = currentState.filters.searchQuery.toLowerCase();
        filtered = filtered.filter(item =>
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        );
    }

    return filtered;
}

// Sort Items
function sortItems(items, sortBy) {
    const sorted = [...items];

    switch (sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
            // In a real app, this would use actual dates
            sorted.sort(() => Math.random() - 0.5);
            break;
        case 'popular':
        default:
            sorted.sort((a, b) => b.rating - a.rating);
            break;
    }

    return sorted;
}

// Get Star Rating HTML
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

// Cart Functions
function loadCart() {
    const cartItems = document.getElementById('cartItems');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTax = document.getElementById('cartTax');
    const cartTotal = document.getElementById('cartTotal');

    if (!cartItems) return;

    if (cart.items.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket"></i>
                <p>Your cart is empty</p>
            </div>
        `;

        if (cartSubtotal) cartSubtotal.textContent = '\u20B90.00';
        if (cartTax) cartTax.textContent = '\u20B90.00';
        if (cartTotal) cartTotal.textContent = '\u20B90.00';

        return;
    }

    // Calculate totals
    let subtotal = 0;
    cart.items.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    const tax = subtotal * 0.10; // 10% tax
    const total = subtotal + tax;

    // Update totals display
    if (cartSubtotal) cartSubtotal.textContent = `\u20B9${subtotal.toFixed(2)}`;
    if (cartTax) cartTax.textContent = `\u20B9${tax.toFixed(2)}`;
    if (cartTotal) cartTotal.textContent = `\u20B9${total.toFixed(2)}`;

    // Update cart in localStorage
    cart.subtotal = subtotal;
    cart.tax = tax;
    cart.total = total;
    localStorage.setItem('restroCart', JSON.stringify(cart));

    // Update cart items display
    const cartItemsHTML = cart.items.map(item => `
        <div class="cart-item" data-item-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">\u20B9${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQuantity(${item.id}, -1)">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQuantity(${item.id}, 1)">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
    `).join('');

    cartItems.innerHTML = cartItemsHTML;
}

function updateCartCount() {
    const cartBadge = document.querySelector('.cart-badge');
    if (!cartBadge) return;

    const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;

    if (totalItems > 0) {
        cartBadge.style.display = 'inline-flex';
    } else {
        cartBadge.style.display = 'none';
    }
}

function addToCart(itemId) {
    if (!requireLoginOrRedirect()) return;

    // Find the item
    let foundItem = null;
    menuData.categories.forEach(category => {
        category.items.forEach(item => {
            if (item.id === itemId) {
                foundItem = item;
            }
        });
    });

    if (!foundItem) {
        showNotification('Item not found', 'error');
        return;
    }

    addItemToCartObject(foundItem, 1, true);
}

function addItemToCartObject(foundItem, quantity = 1, notify = true) {
    if (!foundItem) return;
    const safeQty = Math.max(1, parseInt(quantity, 10) || 1);

    // Check if item already in cart
    const existingItem = cart.items.find(item => item.id === foundItem.id);

    if (existingItem) {
        existingItem.quantity += safeQty;
    } else {
        cart.items.push({
            ...foundItem,
            quantity: safeQty,
            customizations: []
        });
    }

    // Update cart
    loadCart();
    updateCartCount();

    // Show success notification
    if (notify) {
        showNotification(`Added ${safeQty} x ${foundItem.name} to cart!`, 'success');
    }

    // Animate cart icon
    animateCartIcon();
}

function updateCartQuantity(itemId, change) {
    const itemIndex = cart.items.findIndex(item => item.id === itemId);

    if (itemIndex === -1) return;

    const newQuantity = cart.items[itemIndex].quantity + change;

    if (newQuantity < 1) {
        // Remove item from cart
        cart.items.splice(itemIndex, 1);
    } else {
        cart.items[itemIndex].quantity = newQuantity;
    }

    loadCart();
    updateCartCount();

    showNotification('Cart updated', 'info');
}

// Quick View Modal
function openQuickView(itemId) {
    // Find the item
    let foundItem = null;
    menuData.categories.forEach(category => {
        category.items.forEach(item => {
            if (item.id === itemId) {
                foundItem = item;
            }
        });
    });

    if (!foundItem) return;

    // Update modal content
    document.getElementById('modalItemTitle').textContent = foundItem.name;
    document.getElementById('modalItemDescription').textContent = foundItem.description;
    document.getElementById('modalItemCategory').textContent = foundItem.category;
    document.getElementById('modalItemImage').src = foundItem.image;

    // Set dietary info
    let dietaryText = '';
    if (foundItem.dietary === 'vegetarian') dietaryText = 'Vegetarian';
    if (foundItem.dietary === 'non-vegetarian') dietaryText = 'Non-Vegetarian';
    if (foundItem.dietary === 'vegan') dietaryText = 'Vegan';
    document.getElementById('modalItemDietary').textContent = dietaryText;

    // Set price
    const priceElement = document.querySelector('.modal-item-price .price');
    if (priceElement) {
        priceElement.textContent = `\u20B9${foundItem.price.toFixed(2)}`;
    }

    // Set original price if exists
    const originalPriceElement = document.querySelector('.modal-item-price .original-price');
    if (originalPriceElement && foundItem.originalPrice) {
        originalPriceElement.textContent = `\u20B9${foundItem.originalPrice.toFixed(2)}`;
        originalPriceElement.style.display = 'inline';
    } else {
        originalPriceElement.style.display = 'none';
    }

    // Load customizations
    const customOptions = document.getElementById('customOptions');
    if (foundItem.customizable && foundItem.customizations) {
        const customHTML = foundItem.customizations.map((option, index) => `
            <div class="custom-option" onclick="selectCustomOption(this)" data-price="${option.price}">
                <div>
                    <strong>${option.name}</strong>
                    <div class="text-muted small">Add to your order</div>
                </div>
                <div class="option-price">+\u20B9${option.price.toFixed(2)}</div>
            </div>
        `).join('');

        customOptions.innerHTML = customHTML;
        customOptions.style.display = 'block';
    } else {
        customOptions.innerHTML = '<p class="text-muted">No customizations available for this item</p>';
        customOptions.style.display = 'block';
    }

    // Reset quantity
    document.getElementById('itemQuantity').value = 1;
    updateModalTotalPrice(foundItem.price);

    // Store current item for later use
    window.currentModalItem = foundItem;
    window.selectedCustomizations = [];

    // Show modal
    const quickViewModal = new bootstrap.Modal(document.getElementById('quickViewModal'));
    quickViewModal.show();
}

function selectCustomOption(element) {
    element.classList.toggle('selected');

    const price = parseFloat(element.dataset.price);
    const name = element.querySelector('strong').textContent;

    if (element.classList.contains('selected')) {
        window.selectedCustomizations.push({ name, price });
    } else {
        window.selectedCustomizations = window.selectedCustomizations.filter(
            item => item.name !== name
        );
    }

    updateModalTotalPrice(window.currentModalItem.price);
}

function updateModalTotalPrice(basePrice) {
    const quantity = parseInt(document.getElementById('itemQuantity').value) || 1;
    const customizationsTotal = window.selectedCustomizations.reduce((sum, item) => sum + item.price, 0);
    const totalPrice = (basePrice + customizationsTotal) * quantity;

    document.getElementById('modalTotalPrice').textContent = `\u20B9${totalPrice.toFixed(2)}`;
}

function increaseQuantity() {
    const input = document.getElementById('itemQuantity');
    let value = parseInt(input.value) || 1;
    input.value = value + 1;
    updateModalTotalPrice(window.currentModalItem.price);
}

function decreaseQuantity() {
    const input = document.getElementById('itemQuantity');
    let value = parseInt(input.value) || 1;
    if (value > 1) {
        input.value = value - 1;
        updateModalTotalPrice(window.currentModalItem.price);
    }
}

function addToCartFromModal() {
    if (!requireLoginOrRedirect()) return;
    if (!window.currentModalItem) return;

    const quantity = parseInt(document.getElementById('itemQuantity').value) || 1;

    // Check if item already in cart
    const existingItemIndex = cart.items.findIndex(item => item.id === window.currentModalItem.id);

    if (existingItemIndex !== -1) {
        // Update existing item
        cart.items[existingItemIndex].quantity += quantity;
        if (window.selectedCustomizations.length > 0) {
            cart.items[existingItemIndex].customizations = [...window.selectedCustomizations];
        }
    } else {
        // Add new item
        cart.items.push({
            ...window.currentModalItem,
            quantity: quantity,
            customizations: [...window.selectedCustomizations]
        });
    }

    // Update cart
    loadCart();
    updateCartCount();

    // Close modal
    const quickViewModal = bootstrap.Modal.getInstance(document.getElementById('quickViewModal'));
    quickViewModal.hide();

    // Show success notification
    showNotification(`Added ${window.currentModalItem.name} to cart!`, 'success');

    // Animate cart icon
    animateCartIcon();
}

// Setup Event Listeners
function setupEventListeners() {
    // Price range slider
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        priceRange.addEventListener('input', function () {
            currentState.filters.priceRange = parseInt(this.value);
        });
    }

    // Dietary filters
    document.getElementById('vegFilter')?.addEventListener('change', function () {
        currentState.filters.dietary.vegetarian = this.checked;
    });

    document.getElementById('nonvegFilter')?.addEventListener('change', function () {
        currentState.filters.dietary.nonVegetarian = this.checked;
    });

    document.getElementById('veganFilter')?.addEventListener('change', function () {
        currentState.filters.dietary.vegan = this.checked;
    });

    document.getElementById('spicyFilter')?.addEventListener('change', function () {
        currentState.filters.dietary.spicy = this.checked;
    });

    // Tag filters
    document.getElementById('chefSpecialFilter')?.addEventListener('change', function () {
        currentState.filters.tags.chefSpecial = this.checked;
    });

    document.getElementById('popularFilter')?.addEventListener('change', function () {
        currentState.filters.tags.popular = this.checked;
    });

    document.getElementById('newFilter')?.addEventListener('change', function () {
        currentState.filters.tags.new = this.checked;
    });

    // Sort options
    document.getElementById('sortOptions')?.addEventListener('change', function () {
        currentState.filters.sortBy = this.value;
    });

    // Search input
    const menuSearch = document.getElementById('menuSearch');
    if (menuSearch) {
        menuSearch.addEventListener('keyup', function (event) {
            if (event.key === 'Enter') {
                searchMenu();
            }
        });
    }
}

// Initialize Filters
function initializeFilters() {
    // Set initial price range
    const priceRange = document.getElementById('priceRange');
    if (priceRange) {
        priceRange.value = currentState.filters.priceRange;
    }

    // Set initial sort option
    const sortOptions = document.getElementById('sortOptions');
    if (sortOptions) {
        sortOptions.value = currentState.filters.sortBy;
    }
}

// Action Functions
function selectCategory(categoryId) {
    event.preventDefault();
    currentState.activeCategory = categoryId;
    loadCategories();
    loadMenuItems();

    // Scroll to menu section
    document.querySelector('.menu-categories').scrollIntoView({ behavior: 'smooth' });

    showNotification(`Showing ${getCategoryName(categoryId)}`, 'info');
}

function getCategoryName(categoryId) {
    const category = menuData.categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'Menu';
}

function applyFilters() {
    loadMenuItems();
    showNotification('Filters applied successfully', 'success');
}

function resetFilters() {
    // Reset all filters
    currentState.filters = {
        priceRange: 4500,
        dietary: {
            vegetarian: true,
            nonVegetarian: true,
            vegan: false,
            spicy: false
        },
        tags: {
            chefSpecial: false,
            popular: false,
            new: false
        },
        sortBy: 'popular',
        searchQuery: ''
    };

    // Reset UI elements
    document.getElementById('priceRange').value = 4500;
    document.getElementById('vegFilter').checked = true;
    document.getElementById('nonvegFilter').checked = true;
    document.getElementById('veganFilter').checked = false;
    document.getElementById('spicyFilter').checked = false;
    document.getElementById('chefSpecialFilter').checked = false;
    document.getElementById('popularFilter').checked = false;
    document.getElementById('newFilter').checked = false;
    document.getElementById('sortOptions').value = 'popular';
    document.getElementById('menuSearch').value = '';

    loadMenuItems();
    showNotification('All filters have been reset', 'info');
}

function searchMenu() {
    const searchQuery = document.getElementById('menuSearch').value.trim();
    currentState.filters.searchQuery = searchQuery;

    if (searchQuery) {
        // If searching, show all categories
        loadAllMenuItems();
        showNotification(`Search results for "${searchQuery}"`, 'info');
    } else {
        // If search cleared, go back to current category
        loadMenuItems();
        showNotification('Search cleared', 'info');
    }
}

function loadAllMenuItems() {
    const menuCategories = document.getElementById('menuCategories');
    if (!menuCategories) return;

    // Get all items across all categories
    let allItems = [];
    menuData.categories.forEach(category => {
        allItems = allItems.concat(category.items);
    });

    // Filter items based on current filters
    let filteredItems = filterItems(allItems);

    // Sort items
    filteredItems = sortItems(filteredItems, currentState.filters.sortBy);

    // Create items grid
    const itemsHTML = `
        <div class="category-section">
            <div class="category-header">
                <h3>Search Results</h3>
                <p class="category-description">Found ${filteredItems.length} items matching your search</p>
            </div>
            
            <div class="menu-items-grid">
                ${filteredItems.map(item => createMenuItemHTML(item)).join('')}
            </div>
        </div>
    `;

    menuCategories.innerHTML = itemsHTML;
}

function initializeRestaurantSelector() {
    const restaurantSelect = document.getElementById('restaurantSelect');
    if (!restaurantSelect) return;

    restaurantSelect.value = String(menuData.restaurantId || 1);
    changeRestaurant(restaurantSelect.value, false);
}

function changeRestaurant(restaurantId, showToast = true) {
    const selectedId = parseInt(restaurantId, 10) || 1;
    const selectedRestaurant = restaurantsData[selectedId] || restaurantsData[1];

    menuData.restaurantId = selectedId;
    menuData.restaurantName = selectedRestaurant.name;

    const nameElement = document.getElementById('activeRestaurantName');
    const metaElement = document.getElementById('activeRestaurantMeta');
    const imageElement = document.getElementById('activeRestaurantImage');
    const stripTitle = document.getElementById('heroStripTitle');
    const stripImage1 = document.getElementById('heroStripImage1');
    const stripImage2 = document.getElementById('heroStripImage2');
    const stripImage3 = document.getElementById('heroStripImage3');

    if (nameElement) nameElement.textContent = selectedRestaurant.name;
    if (metaElement) metaElement.textContent = selectedRestaurant.meta;
    if (imageElement) {
        imageElement.src = selectedRestaurant.logo;
        imageElement.alt = selectedRestaurant.name;
    }

    if (stripTitle) stripTitle.textContent = selectedRestaurant.stripTitle;
    if (stripImage1) {
        stripImage1.src = selectedRestaurant.stripImages[0].src;
        stripImage1.alt = selectedRestaurant.stripImages[0].alt;
    }
    if (stripImage2) {
        stripImage2.src = selectedRestaurant.stripImages[1].src;
        stripImage2.alt = selectedRestaurant.stripImages[1].alt;
    }
    if (stripImage3) {
        stripImage3.src = selectedRestaurant.stripImages[2].src;
        stripImage3.alt = selectedRestaurant.stripImages[2].alt;
    }

    if (showToast) {
        showNotification(`Changed to ${selectedRestaurant.name}`, 'success');
    }
}

function viewCart() {
    if (!requireLoginOrRedirect()) return;
    window.location.href = '/ordering/';
}

function checkout() {
    if (!requireLoginOrRedirect()) return;
    if (cart.items.length === 0) {
        showNotification('Your cart is empty', 'warning');
        return;
    }

    window.location.href = '/ordering/';
}

function updateItemCount() {
    const activeCategory = menuData.categories.find(cat => cat.id === currentState.activeCategory);
    if (!activeCategory) return;

    const filteredItems = filterItems(activeCategory.items);
    const itemCount = document.getElementById('itemCount');
    if (itemCount) {
        itemCount.textContent = `${filteredItems.length} items available`;
    }
}

function findMenuItemByName(itemName) {
    const target = (itemName || '').toLowerCase().trim();
    if (!target) return null;

    let allItems = [];
    menuData.categories.forEach(category => {
        allItems = allItems.concat(category.items);
    });

    let exact = allItems.find(item => item.name.toLowerCase() === target);
    if (exact) return exact;

    let contains = allItems.find(item => item.name.toLowerCase().includes(target) || target.includes(item.name.toLowerCase()));
    if (contains) return contains;

    // Token overlap fallback
    const targetTokens = new Set(target.split(/\s+/).filter(Boolean));
    let best = null;
    let bestScore = 0;
    allItems.forEach(item => {
        const itemTokens = new Set(item.name.toLowerCase().split(/\s+/).filter(Boolean));
        let overlap = 0;
        itemTokens.forEach(token => {
            if (targetTokens.has(token)) overlap += 1;
        });
        const score = overlap / Math.max(1, itemTokens.size);
        if (score > bestScore) {
            bestScore = score;
            best = item;
        }
    });

    return bestScore >= 0.4 ? best : null;
}

function getCsrfToken() {
    const cookieValue = document.cookie
        .split('; ')
        .find((row) => row.startsWith('csrftoken='))
        ?.split('=')[1];
    return cookieValue || '';
}

function setVoiceStatus(message, isError = false) {
    const statusEl = document.getElementById('voiceOrderStatus');
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.toggle('text-danger', isError);
}

function setVoiceButtonState(listening) {
    const btn = document.getElementById('voiceOrderButton');
    if (!btn) return;
    btn.classList.toggle('active', listening);
    btn.setAttribute('aria-pressed', listening ? 'true' : 'false');
}

function mapSpeechError(errorCode) {
    switch (errorCode) {
        case 'not-allowed':
        case 'service-not-allowed':
            return 'Microphone permission denied. In Chrome: lock icon -> Site settings -> Microphone -> Allow.';
        case 'audio-capture':
            return 'No microphone detected. Please connect or enable your microphone device.';
        case 'no-speech':
            return 'No speech detected. Please speak clearly and try again.';
        case 'network':
            return 'Speech service network error. Please check internet connection and retry.';
        case 'aborted':
            return 'Voice listening stopped.';
        default:
            return 'Could not capture voice. Please allow microphone and try again.';
    }
}

async function ensureMicrophoneAccess() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return { ok: false, message: 'This browser does not support microphone access API.' };
    }
    if (!window.isSecureContext) {
        return { ok: false, message: 'Microphone requires secure context. Use https or localhost.' };
    }
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
        return { ok: true };
    } catch (error) {
        const code = error?.name === 'NotAllowedError' ? 'not-allowed' : error?.name;
        return { ok: false, message: mapSpeechError((code || '').toLowerCase()) };
    }
}

function speakResponse(text) {
    if (!('speechSynthesis' in window) || !text) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
}

async function processVoiceText(transcript) {
    try {
        const response = await fetch('/api/voice/menu-item/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCsrfToken()
            },
            body: JSON.stringify({ text: transcript })
        });
        const data = await response.json();

        if (!response.ok || !data.ok) {
            const errorMessage = data.message || 'Could not process voice order.';
            showNotification(errorMessage, 'error');
            setVoiceStatus(errorMessage, true);
            speakResponse(data.spoken_response || errorMessage);
            return;
        }

        const matchedItem = findMenuItemByName(data.item_name);
        if (!matchedItem) {
            const message = `Matched "${data.item_name}", but item is not in current menu.`;
            showNotification(message, 'error');
            setVoiceStatus(message, true);
            speakResponse(message);
            return;
        }

        addItemToCartObject(matchedItem, data.quantity || 1, true);
        setVoiceStatus(`Heard: "${transcript}" -> ${data.quantity || 1} x ${matchedItem.name}`);
        speakResponse(data.spoken_response || `Added ${matchedItem.name} to your cart`);
    } catch (error) {
        const message = 'Voice order failed. Please try again.';
        showNotification(message, 'error');
        setVoiceStatus(message, true);
        speakResponse(message);
    }
}

async function startVoiceOrder() {
    if (!requireLoginOrRedirect()) return;

    const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionClass) {
        const message = 'Speech recognition is not supported in this browser.';
        showNotification(message, 'error');
        setVoiceStatus(message, true);
        return;
    }

    const micAccess = await ensureMicrophoneAccess();
    if (!micAccess.ok) {
        showNotification(micAccess.message, 'error');
        setVoiceStatus(micAccess.message, true);
        return;
    }

    if (isVoiceListening && voiceRecognitionInstance) {
        voiceRecognitionInstance.stop();
        return;
    }

    voiceRecognitionInstance = new SpeechRecognitionClass();
    voiceRecognitionInstance.lang = 'en-IN';
    voiceRecognitionInstance.interimResults = false;
    voiceRecognitionInstance.maxAlternatives = 1;

    voiceRecognitionInstance.onstart = function () {
        isVoiceListening = true;
        setVoiceStatus('Listening... say your order now');
        setVoiceButtonState(true);
    };

    voiceRecognitionInstance.onresult = function (event) {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim() || '';
        if (!transcript) {
            setVoiceStatus('No voice detected. Please try again.', true);
            return;
        }
        setVoiceStatus(`Heard: "${transcript}"`);
        processVoiceText(transcript);
    };

    voiceRecognitionInstance.onerror = function (event) {
        const message = mapSpeechError((event?.error || '').toLowerCase());
        showNotification(message, 'error');
        setVoiceStatus(message, true);
    };

    voiceRecognitionInstance.onend = function () {
        isVoiceListening = false;
        setVoiceButtonState(false);
    };

    voiceRecognitionInstance.start();
}

// Utility Functions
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

function animateCartIcon() {
    const cartIcon = document.querySelector('.fa-shopping-cart');
    if (cartIcon) {
        cartIcon.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 300);
    }
}

function animateOnScroll() {
    const elements = document.querySelectorAll('.menu-item-card, .featured-item, .category-section');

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
    const animatedElements = document.querySelectorAll('.menu-item-card, .featured-item, .category-section');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // Trigger animation
    setTimeout(animateOnScroll, 100);
});

// Add scroll listener
window.addEventListener('scroll', animateOnScroll);
