// Initialize menu items with default data - using specific Indian food images
// Using reliable image sources that show actual food items
const defaultMenuItems = [
    { id: 1, name: 'idli', price: 40, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&q=80' },
    { id: 2, name: 'poori', price: 50, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&q=80' },
    { id: 3, name: 'pongal', price: 60, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&q=80' },
    { id: 4, name: 'vada', price: 45, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&q=80' },
    { id: 5, name: 'tea', price: 15, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop&q=80' }
];

// Initialize storage
function initStorage() {
    if (!localStorage.getItem('menuItems')) {
        localStorage.setItem('menuItems', JSON.stringify(defaultMenuItems));
    }
    if (!localStorage.getItem('orders')) {
        localStorage.setItem('orders', JSON.stringify([]));
    }
}

// Get menu items from storage
function getMenuItems() {
    return JSON.parse(localStorage.getItem('menuItems')) || [];
}

// Save menu items to storage
function saveMenuItems(items) {
    localStorage.setItem('menuItems', JSON.stringify(items));
}

// Get orders from storage
function getOrders() {
    return JSON.parse(localStorage.getItem('orders')) || [];
}

// Save order to storage
function saveOrder(order) {
    const orders = getOrders();
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Cart management
let cart = JSON.parse(localStorage.getItem('currentCart')) || [];

function saveCart() {
    localStorage.setItem('currentCart', JSON.stringify(cart));
}

function addToCart(item) {
    console.log('addToCart called with item:', item);
    console.log('Current cart before adding:', cart);
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
        existingItem.quantity += 1;
        console.log('Item exists, increased quantity:', existingItem);
    } else {
        const newItem = { ...item, quantity: 1 };
        cart.push(newItem);
        console.log('New item added to cart:', newItem);
    }
    console.log('Cart after adding:', cart);
    saveCart();
    renderCart();
    console.log('Cart rendered');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    renderCart();
}

function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            saveCart();
            renderCart();
        }
    }
}

function clearCart() {
    cart = [];
    saveCart();
    renderCart();
}

// Render menu items
function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    const menuItems = getMenuItems();
    
    if (menuItems.length === 0) {
        menuGrid.innerHTML = '<p>No menu items available. Please add items in Menu Management.</p>';
        return;
    }
    
    menuGrid.innerHTML = menuItems.map(item => {
        // Create a simple placeholder image using data URI
        const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="#e0e0e0" width="200" height="200"/><text fill="#999" font-family="Arial" font-size="18" x="100" y="110" text-anchor="middle">${item.name}</text></svg>`;
        const placeholder = 'data:image/svg+xml,' + encodeURIComponent(svgContent);
        
        return `
        <div class="menu-item" data-item-id="${item.id}" onclick="handleMenuClick(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="menu-item-image" 
                 onerror="this.onerror=null; this.src='${placeholder}'">
            <div class="menu-item-name">${item.name}</div>
            <div class="menu-item-price">₹${item.price.toFixed(2)}</div>
        </div>
    `;
    }).join('');
}

// Render cart
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Cart is empty</p>';
        subtotalEl.textContent = '₹0.00';
        taxEl.textContent = '₹0.00';
        totalEl.textContent = '₹0.00';
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-details">
                    <span>₹${item.price.toFixed(2)} × </span>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <span class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    taxEl.textContent = `₹${tax.toFixed(2)}`;
    totalEl.textContent = `₹${total.toFixed(2)}`;
}

// Generate QR Code
function generateQRCode() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    
    const modal = document.getElementById('qrModal');
    const qrContainer = document.getElementById('qrcode');
    const qrAmount = document.getElementById('qrAmount');
    
    qrAmount.textContent = `₹${total.toFixed(2)}`;
    qrContainer.innerHTML = '';
    
    // Generate QR code with payment details
    const paymentData = `Payment Amount: ₹${total.toFixed(2)}\nDate: ${new Date().toLocaleString()}`;
    
    // Use QRCode library - pass container directly, library will create canvas
    try {
        if (typeof QRCode !== 'undefined') {
            QRCode.toCanvas(qrContainer, paymentData, {
                width: 256,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                }
            }, function (error) {
                if (error) {
                    console.error(error);
                    qrContainer.innerHTML = '<div style="padding: 20px; text-align: center;"><p style="font-size: 1.2em; font-weight: bold;">₹' + total.toFixed(2) + '</p><p style="color: #666;">Payment Amount</p></div>';
                }
            });
        } else {
            // Fallback if QRCode library not loaded
            qrContainer.innerHTML = '<div style="padding: 20px; text-align: center; border: 2px solid #667eea; border-radius: 10px; background: #f8f9fa;"><p style="font-size: 1.5em; font-weight: bold; color: #667eea;">₹' + total.toFixed(2) + '</p><p style="color: #666;">Payment Amount</p></div>';
        }
    } catch (error) {
        console.error('QR Code generation error:', error);
        qrContainer.innerHTML = '<div style="padding: 20px; text-align: center;"><p style="font-size: 1.2em; font-weight: bold;">₹' + total.toFixed(2) + '</p><p style="color: #666;">Payment Amount</p></div>';
    }
    
    modal.style.display = 'block';
}

// Confirm Payment
function confirmPayment() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    
    const order = {
        id: Date.now(),
        items: cart.map(item => ({ ...item })),
        subtotal: subtotal,
        tax: tax,
        total: total,
        date: new Date().toISOString()
    };
    
    saveOrder(order);
    clearCart();
    
    const modal = document.getElementById('qrModal');
    modal.style.display = 'none';
    
    alert('Payment confirmed! Order saved.');
}

// Print Bill
function printBill() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    
    window.print();
}

// Modal close functionality
function setupModal() {
    const modal = document.getElementById('qrModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.onclick = function() {
        modal.style.display = 'none';
    };
    
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// Handle menu item click - make it available globally before DOM loads
function handleMenuClick(itemId) {
    console.log('handleMenuClick called with itemId:', itemId);
    const menuItems = getMenuItems();
    console.log('Available menu items:', menuItems);
    const item = menuItems.find(menuItem => menuItem.id === itemId);
    console.log('Found item:', item);
    
    if (item) {
        console.log('Adding to cart:', item);
        addToCart(item);
        console.log('Cart after adding:', cart);
        // Visual feedback
        const menuItem = document.querySelector(`[data-item-id="${itemId}"]`);
        if (menuItem) {
            menuItem.style.transform = 'scale(0.95)';
            setTimeout(() => {
                menuItem.style.transform = '';
            }, 200);
        }
    } else {
        console.error('Item not found:', itemId);
        alert('Item not found! Please refresh the page.');
    }
}

// Make functions available globally
window.handleMenuClick = handleMenuClick;
window.updateQuantity = updateQuantity;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initStorage();
    renderMenu();
    renderCart();
    setupModal();
    
    // Event listeners
    document.getElementById('clearCart').addEventListener('click', clearCart);
    document.getElementById('generateQR').addEventListener('click', generateQRCode);
    document.getElementById('printBill').addEventListener('click', printBill);
    document.getElementById('confirmPayment').addEventListener('click', confirmPayment);
});

