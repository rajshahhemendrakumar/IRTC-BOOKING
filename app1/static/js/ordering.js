
// Online Ordering JavaScript

// Order Data
let orderData = {
    restaurant: {
        id: 1,
        name: "La Bella Vista",
        type: "Italian Fine Dining",
        rating: 4.8,
        logo: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        address: "123 Downtown Avenue, City Center",
        phone: "+1 (555) 123-4567"
    },
    items: [
        {
            id: 101,
            name: "Bruschetta Italiana",
            description: "Toasted bread with tomatoes, garlic, and basil",
            price: 1169.10,
            quantity: 2,
            image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
            customizations: ["Extra Garlic"]
        },
        {
            id: 201,
            name: "Black Truffle Pasta",
            description: "Handmade pasta with imported Italian black truffle",
            price: 2249.10,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
            customizations: []
        },
        {
            id: 301,
            name: "Wood-fired Margherita Pizza",
            description: "Classic pizza with fresh mozzarella and basil",
            price: 1709.10,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
            customizations: ["Extra Cheese"]
        }
    ],
    delivery: {
        option: "delivery", // 'delivery' or 'pickup'
        name: "John Doe",
        phone: "+1 (555) 123-4567",
        address: "123 Main Street, Apt 4B",
        city: "New York",
        zip: "10001",
        apartment: "4B",
        instructions: "Leave at door",
        pickupTime: "asap"
    },
    payment: {
        method: "card", // 'card', 'paypal', 'applepay', 'cash'
        card: {
            number: "4242424242424242",
            expiry: "12/25",
            cvv: "123",
            name: "John Doe"
        }
    },
    promo: {
        code: "",
        discount: 0,
        discountType: "percentage", // 'percentage' or 'fixed'
        applied: false
    },
    fees: {
        subtotal: 0,
        delivery: 359.10,
        tax: 0,
        total: 0
    }
};

// Current state
let currentState = {
    currentStep: 1,
    totalSteps: 4,
    deliveryOption: 'delivery',
    paymentMethod: 'card',
    promoApplied: false,
    paymentVerified: false
};

let paymentModalInstance = null;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function () {
    // Calculate initial fees
    calculateFees();

    // Load cart items
    loadCartItems();

    // Load sidebar summary
    loadSidebarSummary();

    // Load summary for step 4
    loadOrderSummary();

    // Update progress
    updateProgress();

    // Setup event listeners
    setupEventListeners();

    // Update navigation buttons
    updateNavigationButtons();

    // Update cart count
    updateCartCount();
});

// Calculate Fees
function calculateFees() {
    // Calculate subtotal
    let subtotal = 0;
    orderData.items.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    // Calculate tax (10%)
    const tax = subtotal * 0.10;

    // Apply promo discount if applicable
    let discount = 0;
    if (orderData.promo.applied) {
        if (orderData.promo.discountType === 'percentage') {
            discount = (subtotal * orderData.promo.discount) / 100;
        } else {
            discount = orderData.promo.discount;
        }
    }

    // Calculate total
    const total = subtotal + orderData.fees.delivery + tax - discount;

    // Update order data
    orderData.fees.subtotal = subtotal;
    orderData.fees.tax = tax;
    orderData.fees.total = total;

    return { subtotal, delivery: orderData.fees.delivery, tax, discount, total };
}

// Load Cart Items
function loadCartItems() {
    const cartItemsList = document.getElementById('cartItemsList');
    if (!cartItemsList) return;

    if (orderData.items.length === 0) {
        cartItemsList.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <h5>Your cart is empty</h5>
                <p class="text-muted">Add items from the menu to get started</p>
                <button class="btn btn-warning" onclick="addMoreItems()">
                    <i class="fas fa-utensils"></i> Browse Menu
                </button>
            </div>
        `;
        return;
    }

    const cartHTML = orderData.items.map(item => `
        <div class="cart-item" data-item-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h6 class="cart-item-name">${item.name}</h6>
                <p class="cart-item-description">${item.description}</p>
                ${item.customizations.length > 0 ? `
                    <div class="customizations">
                        <small class="text-muted">
                            <i class="fas fa-plus-circle"></i> 
                            ${item.customizations.join(', ')}
                        </small>
                    </div>
                ` : ''}
                <div class="cart-item-price">\u20B9${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateItemQuantity(${item.id}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateItemQuantity(${item.id}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="remove-item" onclick="removeItem(${item.id})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `).join('');

    cartItemsList.innerHTML = cartHTML;

    // Update cart header
    const cartHeader = document.querySelector('.cart-header h5');
    if (cartHeader) {
        const totalItems = orderData.items.reduce((sum, item) => sum + item.quantity, 0);
        cartHeader.textContent = `Your Items (${totalItems})`;
    }
}

// Load Sidebar Summary
function loadSidebarSummary() {
    const sidebarItems = document.getElementById('sidebarItems');
    if (!sidebarItems) return;

    const fees = calculateFees();

    // Load items
    const itemsHTML = orderData.items.map(item => `
        <div class="sidebar-item">
            <span>${item.name} × ${item.quantity}</span>
            <span>\u20B9${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    sidebarItems.innerHTML = itemsHTML;

    // Update fee displays
    document.getElementById('sidebarSubtotal').textContent = `\u20B9${fees.subtotal.toFixed(2)}`;
    document.getElementById('sidebarDelivery').textContent = `\u20B9${fees.delivery.toFixed(2)}`;
    document.getElementById('sidebarTax').textContent = `\u20B9${fees.tax.toFixed(2)}`;
    document.getElementById('sidebarDiscount').textContent = `-\u20B9${fees.discount.toFixed(2)}`;
    document.getElementById('sidebarTotal').textContent = `\u20B9${fees.total.toFixed(2)}`;

    // Update delivery estimate
    const deliveryEstimate = document.querySelector('.delivery-estimate strong');
    if (deliveryEstimate) {
        deliveryEstimate.textContent = currentState.deliveryOption === 'delivery' ? '35 minutes' : '25 minutes';
    }
}

// Load Order Summary for Step 4
function loadOrderSummary() {
    const summaryItems = document.getElementById('summaryItems');
    if (!summaryItems) return;

    const fees = calculateFees();

    // Load items
    const itemsHTML = orderData.items.map(item => `
        <div class="summary-item">
            <div>
                <div>${item.name} × ${item.quantity}</div>
                ${item.customizations.length > 0 ? `
                    <small class="text-muted">
                        ${item.customizations.join(', ')}
                    </small>
                ` : ''}
            </div>
            <div>\u20B9${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');

    summaryItems.innerHTML = itemsHTML;

    // Update fee displays
    document.getElementById('summarySubtotal').textContent = `\u20B9${fees.subtotal.toFixed(2)}`;
    document.getElementById('summaryDelivery').textContent = `\u20B9${fees.delivery.toFixed(2)}`;
    document.getElementById('summaryTax').textContent = `\u20B9${fees.tax.toFixed(2)}`;
    document.getElementById('summaryDiscount').textContent = `-\u20B9${fees.discount.toFixed(2)}`;
    document.getElementById('summaryTotal').textContent = `\u20B9${fees.total.toFixed(2)}`;

    // Update payment method display
    const summaryPayment = document.getElementById('summaryPayment');
    if (summaryPayment) {
        let paymentHTML = '';
        switch (currentState.paymentMethod) {
            case 'card':
                paymentHTML = `<i class="far fa-credit-card"></i> <span>Credit Card ending in 4242</span>`;
                break;
            case 'paypal':
                paymentHTML = `<i class="fab fa-paypal"></i> <span>PayPal</span>`;
                break;
            case 'applepay':
                paymentHTML = `<i class="fab fa-apple"></i> <span>Apple Pay</span>`;
                break;
            case 'cash':
                paymentHTML = `<i class="fas fa-money-bill-wave"></i> <span>Cash on Delivery</span>`;
                break;
        }
        summaryPayment.innerHTML = paymentHTML;
    }

    // Update delivery address display
    const summaryAddress = document.getElementById('summaryAddress');
    if (summaryAddress && currentState.deliveryOption === 'delivery') {
        const delivery = orderData.delivery;
        summaryAddress.textContent = `${delivery.address}, ${delivery.apartment ? 'Apt ' + delivery.apartment + ', ' : ''}${delivery.city}, ${delivery.zip}`;
    } else if (summaryAddress) {
        summaryAddress.textContent = `Pickup from ${orderData.restaurant.address}`;
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation buttons
    document.getElementById('prevStep')?.addEventListener('click', goToPreviousStep);
    document.getElementById('nextStep')?.addEventListener('click', goToNextStep);
    document.getElementById('placeOrder')?.addEventListener('click', placeOrder);

    // Delivery option changes
    document.querySelectorAll('input[name="deliveryOption"]').forEach(radio => {
        radio.addEventListener('change', function () {
            if (this.checked) {
                const option = this.closest('.option-card');
                selectDeliveryOption(option.dataset.option || 'delivery');
            }
        });
    });

    // Payment method changes
    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
        radio.addEventListener('change', function () {
            if (this.checked) {
                const option = this.closest('.option-card');
                selectPaymentMethod(option.dataset.method || 'card');
            }
        });
    });

    // Form validation
    document.getElementById('deliveryName')?.addEventListener('input', validateDeliveryForm);
    document.getElementById('deliveryPhone')?.addEventListener('input', validateDeliveryForm);
    document.getElementById('deliveryAddress')?.addEventListener('input', validateDeliveryForm);
    document.getElementById('cardNumber')?.addEventListener('input', validatePaymentForm);
    document.getElementById('termsAgree')?.addEventListener('change', validatePaymentForm);
}

// Update Item Quantity
function updateItemQuantity(itemId, change) {
    const itemIndex = orderData.items.findIndex(item => item.id === itemId);

    if (itemIndex === -1) return;

    const newQuantity = orderData.items[itemIndex].quantity + change;

    if (newQuantity < 1) {
        // Remove item if quantity becomes 0
        orderData.items.splice(itemIndex, 1);
    } else {
        orderData.items[itemIndex].quantity = newQuantity;
    }

    // Update all displays
    loadCartItems();
    loadSidebarSummary();
    loadOrderSummary();
    updateCartCount();

    showNotification('Cart updated', 'info');
}

// Remove Item
function removeItem(itemId) {
    const itemIndex = orderData.items.findIndex(item => item.id === itemId);

    if (itemIndex === -1) return;

    const itemName = orderData.items[itemIndex].name;
    orderData.items.splice(itemIndex, 1);

    // Update all displays
    loadCartItems();
    loadSidebarSummary();
    loadOrderSummary();
    updateCartCount();

    showNotification(`Removed ${itemName} from cart`, 'info');
}

// Clear Cart
function clearCart() {
    if (orderData.items.length === 0) {
        showNotification('Your cart is already empty', 'info');
        return;
    }

    if (confirm('Are you sure you want to clear your cart? This action cannot be undone.')) {
        orderData.items = [];

        // Update all displays
        loadCartItems();
        loadSidebarSummary();
        loadOrderSummary();
        updateCartCount();

        showNotification('Cart cleared successfully', 'success');
    }
}

// Select Delivery Option
function selectDeliveryOption(option) {
    currentState.deliveryOption = option;
    orderData.delivery.option = option;

    // Update UI
    document.querySelectorAll('.option-card').forEach(card => {
        card.classList.remove('active');
    });

    const activeCard = event?.target.closest('.option-card');
    if (activeCard) {
        activeCard.classList.add('active');
    }

    // Show/hide forms
    const deliveryForm = document.getElementById('deliveryForm');
    const pickupForm = document.getElementById('pickupForm');

    if (option === 'delivery') {
        deliveryForm.classList.remove('d-none');
        pickupForm.classList.add('d-none');

        // Update delivery fee
        orderData.fees.delivery = 359.10;
    } else {
        deliveryForm.classList.add('d-none');
        pickupForm.classList.remove('d-none');

        // Remove delivery fee for pickup
        orderData.fees.delivery = 0;
    }

    // Update fee displays
    loadSidebarSummary();
    loadOrderSummary();

    showNotification(`${option === 'delivery' ? 'Delivery' : 'Pickup'} option selected`, 'success');
}

// Select Payment Method
function selectPaymentMethod(method) {
    currentState.paymentMethod = method;
    orderData.payment.method = method;
    currentState.paymentVerified = method === 'cash';

    // Update UI
    document.querySelectorAll('.option-card').forEach(card => {
        card.classList.remove('active');
    });

    const activeCard = event?.target.closest('.option-card');
    if (activeCard) {
        activeCard.classList.add('active');
    }

    // Show/hide card form
    const cardForm = document.getElementById('cardPaymentForm');
    if (method === 'card') {
        cardForm.style.display = 'block';
    } else {
        cardForm.style.display = 'none';
    }

    showNotification(`${getPaymentMethodName(method)} selected`, 'success');
}

function getPaymentMethodName(method) {
    switch (method) {
        case 'card': return 'Credit/Debit Card';
        case 'paypal': return 'PayPal';
        case 'applepay': return 'Apple Pay';
        case 'cash': return 'Cash on Delivery';
        default: return 'Payment Method';
    }
}

// Apply Promo Code
function applyPromoCode() {
    const promoCode = document.getElementById('promoCode').value.trim();
    const promoMessage = document.getElementById('promoMessage');
    const subtotal = orderData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);

    if (!promoCode) {
        promoMessage.innerHTML = '<span class="text-danger">Please enter a promo code</span>';
        return;
    }

    fetch(`/api/promo/validate/?code=${encodeURIComponent(promoCode)}&subtotal=${encodeURIComponent(subtotal)}`)
        .then(async (res) => {
            const data = await res.json();
            if (!res.ok || !data.valid) {
                throw new Error(data.message || 'Invalid promo code');
            }
            return data;
        })
        .then((promo) => {
            orderData.promo.code = promo.code;
            orderData.promo.discount = promo.discount_value;
            orderData.promo.discountType = promo.discount_type;
            orderData.promo.applied = true;

            promoMessage.innerHTML = `<span class="text-success"><i class="fas fa-check-circle"></i> Promo code applied! ${promo.discount_type === 'percentage' ? promo.discount_value + '% off' : '\u20B9' + promo.discount_value + ' off'}</span>`;

            loadSidebarSummary();
            loadOrderSummary();
            showNotification('Promo code applied successfully!', 'success');
        })
        .catch((error) => {
            orderData.promo.applied = false;
            promoMessage.innerHTML = `<span class="text-danger"><i class="fas fa-times-circle"></i> ${error.message}</span>`;
            showNotification(error.message, 'error');
        });
}

// Navigation Functions
function goToNextStep() {
    // Validate current step before proceeding
    if (!validateCurrentStep()) {
        return;
    }

    // Step 3 -> Step 4 requires popup payment confirmation for online methods
    if (currentState.currentStep === 3 && currentState.paymentMethod !== 'cash' && !currentState.paymentVerified) {
        openPaymentModal();
        return;
    }

    proceedToNextStep();
}

function proceedToNextStep() {
    if (currentState.currentStep >= currentState.totalSteps) {
        return;
    }

    // Hide current step
    document.getElementById(`step${currentState.currentStep}`).classList.remove('active');

    // Move to next step
    currentState.currentStep++;

    // Show next step
    document.getElementById(`step${currentState.currentStep}`).classList.add('active');

    // Update progress
    updateProgress();

    // Update navigation buttons
    updateNavigationButtons();

    // Load summary for step 4
    if (currentState.currentStep === 4) {
        loadOrderSummary();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openPaymentModal() {
    const paymentModalEl = document.getElementById('paymentModal');
    if (!paymentModalEl) {
        // Fallback if modal was removed
        currentState.paymentVerified = true;
        proceedToNextStep();
        return;
    }

    const fees = calculateFees();
    const amount = fees.total.toFixed(2);
    const methodLabel = getPaymentMethodName(currentState.paymentMethod);
    const reference = `RDH-${Date.now()}`;

    document.getElementById('paymentModalAmount').textContent = `\u20B9${amount}`;
    document.getElementById('paymentMethodText').textContent = `Method: ${methodLabel}`;
    document.getElementById('paymentRefText').textContent = `Reference: ${reference}`;

    const qrPayload = [
        `merchant=RestroDiningHub`,
        `amount=${amount}`,
        `currency=INR`,
        `method=${currentState.paymentMethod}`,
        `ref=${reference}`
    ].join('&');
    const qrImageUrl = `https://quickchart.io/qr?size=260&text=${encodeURIComponent(qrPayload)}`;
    document.getElementById('paymentQrImage').src = qrImageUrl;

    paymentModalInstance = bootstrap.Modal.getOrCreateInstance(paymentModalEl);
    paymentModalInstance.show();
}

function confirmPaymentFromPopup() {
    currentState.paymentVerified = true;
    if (paymentModalInstance) {
        paymentModalInstance.hide();
    }
    showNotification('Payment verified successfully', 'success');
    proceedToNextStep();
}

function goToPreviousStep() {
    // Hide current step
    document.getElementById(`step${currentState.currentStep}`).classList.remove('active');

    // Move to previous step
    currentState.currentStep--;

    // Show previous step
    document.getElementById(`step${currentState.currentStep}`).classList.add('active');

    // Update progress
    updateProgress();

    // Update navigation buttons
    updateNavigationButtons();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Validate Current Step
function validateCurrentStep() {
    switch (currentState.currentStep) {
        case 1: // Cart
            if (orderData.items.length === 0) {
                showNotification('Please add items to your cart before proceeding', 'warning');
                return false;
            }
            break;

        case 2: // Delivery
            if (currentState.deliveryOption === 'delivery') {
                const name = document.getElementById('deliveryName').value.trim();
                const phone = document.getElementById('deliveryPhone').value.trim();
                const address = document.getElementById('deliveryAddress').value.trim();

                if (!name || !phone || !address) {
                    showNotification('Please fill all required delivery details', 'warning');
                    return false;
                }

                // Save delivery data
                orderData.delivery.name = name;
                orderData.delivery.phone = phone;
                orderData.delivery.address = address;
                orderData.delivery.city = document.getElementById('deliveryCity').value.trim();
                orderData.delivery.zip = document.getElementById('deliveryZip').value.trim();
                orderData.delivery.apartment = document.getElementById('deliveryApartment').value.trim();
                orderData.delivery.instructions = document.getElementById('deliveryInstructions').value.trim();
            } else {
                const name = document.getElementById('pickupName').value.trim();
                const phone = document.getElementById('pickupPhone').value.trim();
                const time = document.getElementById('pickupTime').value;

                if (!name || !phone || !time) {
                    showNotification('Please fill all required pickup details', 'warning');
                    return false;
                }

                // Save pickup data
                orderData.delivery.name = name;
                orderData.delivery.phone = phone;
                orderData.delivery.pickupTime = time;
            }
            break;

        case 3: // Payment
            if (currentState.paymentMethod === 'card') {
                const cardNumber = document.getElementById('cardNumber').value.trim();
                const cardExpiry = document.getElementById('cardExpiry').value.trim();
                const cardCVV = document.getElementById('cardCVV').value.trim();
                const cardName = document.getElementById('cardName').value.trim();
                const termsAgree = document.getElementById('termsAgree').checked;

                if (!cardNumber || !cardExpiry || !cardCVV || !cardName) {
                    showNotification('Please fill all card details', 'warning');
                    return false;
                }

                if (!termsAgree) {
                    showNotification('Please agree to the terms and conditions', 'warning');
                    return false;
                }

                // Save card data
                orderData.payment.card.number = cardNumber;
                orderData.payment.card.expiry = cardExpiry;
                orderData.payment.card.cvv = cardCVV;
                orderData.payment.card.name = cardName;
            } else if (!document.getElementById('termsAgree').checked) {
                showNotification('Please agree to the terms and conditions', 'warning');
                return false;
            }
            break;
    }
    return true;
}

// Update Progress
function updateProgress() {
    // Update progress bar
    const progressBar = document.getElementById('orderProgress');
    if (progressBar) {
        const progressPercentage = (currentState.currentStep / currentState.totalSteps) * 100;
        progressBar.style.width = `${progressPercentage}%`;
    }

    // Update progress steps
    document.querySelectorAll('.progress-step').forEach((step, index) => {
        const stepNumber = index + 1;
        if (stepNumber <= currentState.currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });

    // Update order progress circles
    document.querySelectorAll('.order-progress .progress-step').forEach((step, index) => {
        const stepNumber = index + 1;
        if (stepNumber <= currentState.currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Update Navigation Buttons
function updateNavigationButtons() {
    const prevButton = document.getElementById('prevStep');
    const nextButton = document.getElementById('nextStep');
    const placeOrderButton = document.getElementById('placeOrder');

    if (!prevButton || !nextButton || !placeOrderButton) return;

    // Previous button
    if (currentState.currentStep === 1) {
        prevButton.disabled = true;
    } else {
        prevButton.disabled = false;
    }

    // Next/Place Order button
    if (currentState.currentStep === currentState.totalSteps) {
        nextButton.classList.add('d-none');
        placeOrderButton.classList.remove('d-none');
    } else {
        nextButton.classList.remove('d-none');
        placeOrderButton.classList.add('d-none');

        // Update next button text
        switch (currentState.currentStep) {
            case 1:
                nextButton.innerHTML = 'Continue to Delivery <i class="fas fa-arrow-right"></i>';
                break;
            case 2:
                nextButton.innerHTML = 'Continue to Payment <i class="fas fa-arrow-right"></i>';
                break;
            case 3:
                nextButton.innerHTML = 'Review Order <i class="fas fa-arrow-right"></i>';
                break;
        }
    }
}

// Validate Delivery Form
function validateDeliveryForm() {
    // Real-time validation would go here
}

// Validate Payment Form
function validatePaymentForm() {
    // Real-time validation would go here
}

// Place Order
function placeOrder() {
    // Final validation
    if (!validateCurrentStep()) {
        return;
    }

    // Generate order ID
    const orderId = 'ORD-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);

    // Show loading state
    const placeOrderButton = document.getElementById('placeOrder');
    const originalText = placeOrderButton.innerHTML;
    placeOrderButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    placeOrderButton.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Update confirmation modal
        document.getElementById('confirmationOrderId').textContent = orderId;
        document.getElementById('confirmationRestaurant').textContent = orderData.restaurant.name;
        document.getElementById('confirmationDelivery').textContent =
            currentState.deliveryOption === 'delivery' ? '35 minutes' : 'Ready for pickup in 25 minutes';
        document.getElementById('confirmationTotal').textContent = `\u20B9${orderData.fees.total.toFixed(2)}`;

        // Show success modal
        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();

        // Reset button
        placeOrderButton.innerHTML = originalText;
        placeOrderButton.disabled = false;

        // In a real app, you would:
        // 1. Send order to server
        // 2. Clear cart
        // 3. Redirect to order tracking

        console.log('Order placed:', {
            orderId,
            orderData,
            timestamp: new Date().toISOString()
        });

    }, 2000);
}

// Action Functions
function changeRestaurant() {
    showNotification('Restaurant selection feature would open here', 'info');
}

function addMoreItems() {
    window.location.href = '/menu/';
}

function openSupportChat() {
    showNotification('Live chat support would open here', 'info');
}

function callSupport() {
    window.open('tel:+15551234567', '_self');
}

function trackOrder() {
    const successModal = bootstrap.Modal.getInstance(document.getElementById('successModal'));
    successModal.hide();

    showNotification('Redirecting to order tracking...', 'info');

    const confirmationOrderId = document.getElementById('confirmationOrderId')?.textContent || '';
    const isSyntheticDemoId = /^ORD-\d{4}-\d{4}$/.test(confirmationOrderId);
    const trackValue = isSyntheticDemoId ? 'latest' : confirmationOrderId;

    // Redirect to account orders and open tracking panel
    setTimeout(() => {
        window.location.href = `/user-account/?tab=orders&track=${encodeURIComponent(trackValue)}`;
    }, 1500);
}

function viewOrderDetails() {
    const successModal = bootstrap.Modal.getInstance(document.getElementById('successModal'));
    successModal.hide();

    showNotification('Opening order details...', 'info');

    // In a real app, redirect to order details page
    setTimeout(() => {
        window.location.href = '/user-account/?tab=orders&order=' + document.getElementById('confirmationOrderId').textContent;
    }, 1500);
}

// Utility Functions
function updateCartCount() {
    const cartBadge = document.querySelector('.cart-badge');
    if (!cartBadge) return;

    const totalItems = orderData.items.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;

    if (totalItems > 0) {
        cartBadge.style.display = 'inline-flex';
    } else {
        cartBadge.style.display = 'none';
    }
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
    const elements = document.querySelectorAll('.order-step, .option-card, .order-summary-card');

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
    const animatedElements = document.querySelectorAll('.order-step, .option-card, .order-summary-card');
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
