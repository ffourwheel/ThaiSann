/* ========================================
   ThaiSann — Shopping Cart Logic
   ======================================== */

const cart = {
    items: [],

    init() {
        this.load();
        this.updateUI(); // Initial check
    },

    load() {
        const storedCart = localStorage.getItem('thaisann_cart');
        if (storedCart) {
            this.items = JSON.parse(storedCart);
        }
    },

    save() {
        localStorage.setItem('thaisann_cart', JSON.stringify(this.items));
        this.updateUI();
    },

    add(productOrId, quantity = 1) {
        let product = productOrId;

        // Check if added by ID (dynamic)
        if ((typeof productOrId === 'string' || typeof productOrId === 'number') && typeof getProductById === 'function') {
            product = getProductById(productOrId);
        }

        if (!product) {
            console.error('Product not found');
            return;
        }

        const existingItem = this.items.find(item => item.id == product.id);
        if (existingItem) {
            existingItem.quantity += parseInt(quantity);
        } else {
            this.items.push({ ...product, quantity: parseInt(quantity) });
        }
        this.save();
        this.showFeedback();
    },

    remove(productId) {
        this.items = this.items.filter(item => item.id != productId);
        this.save();
        this.renderModal(); // Re-render modal if open
    },

    updateQuantity(productId, change) {
        const item = this.items.find(item => item.id == productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.remove(productId);
            } else {
                this.save();
                this.renderModal(); // Re-render modal
            }
        }
    },

    clear() {
        this.items = [];
        this.save();
        this.renderModal();
    },

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    getCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    },

    updateUI() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const count = this.getCount();
            cartCount.textContent = count;
            cartCount.style.display = count > 0 ? 'flex' : 'none';

            // Animate badge
            cartCount.classList.add('bump');
            setTimeout(() => cartCount.classList.remove('bump'), 300);
        }
    },

    showFeedback() {
        const feedback = document.createElement('div');
        feedback.className = 'cart-feedback';
        feedback.textContent = 'Added to Cart!';
        document.body.appendChild(feedback);

        // Trigger animation
        requestAnimationFrame(() => {
            feedback.classList.add('show');
        });

        setTimeout(() => {
            feedback.classList.remove('show');
            setTimeout(() => feedback.remove(), 300);
        }, 2000);
    },

    showModal() {
        // Create/Reuse modal overlay
        let overlay = document.querySelector('.cart-modal-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'cart-modal-overlay';
            document.body.appendChild(overlay);

            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) this.closeModal();
            });
        }

        this.renderModal();
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    },

    closeModal() {
        const overlay = document.querySelector('.cart-modal-overlay');
        if (overlay) {
            overlay.classList.remove('open');
            setTimeout(() => {
                if (!overlay.classList.contains('open')) {
                    document.body.style.overflow = '';
                }
            }, 300);
        }
    },

    renderModal() {
        const overlay = document.querySelector('.cart-modal-overlay');
        if (!overlay) return;

        overlay.innerHTML = `
      <div class="cart-modal">
        <div class="cart-header">
          <h2>Your Cart (${this.getCount()})</h2>
          <button class="close-cart" onclick="cart.closeModal()">×</button>
        </div>
        
        <div class="cart-items">
          ${this.items.length === 0 ?
                '<div class="empty-cart"><p>Your cart is empty.</p><a href="shop.html" onclick="cart.closeModal()">Start Shopping</a></div>' :
                this.items.map(item => `
              <div class="cart-item">
                <div class="cart-item-details">
                  <h4>${item.name}</h4>
                  <p>฿${item.price.toLocaleString()}</p>
                </div>
                <div class="cart-item-controls">
                  <button class="qty-btn-sm" onclick="cart.updateQuantity('${item.id}', -1)">−</button>
                  <span>${item.quantity}</span>
                  <button class="qty-btn-sm" onclick="cart.updateQuantity('${item.id}', 1)">+</button>
                </div>
                <div class="cart-item-price">
                  ฿${(item.price * item.quantity).toLocaleString()}
                </div>
                <button class="remove-item-btn" onclick="cart.remove('${item.id}')">&times;</button>
              </div>
            `).join('')}
        </div>
        
        <div class="cart-footer">
          <div class="cart-total-row">
            <span>Total:</span>
            <span class="total-price">฿${this.getTotal().toLocaleString()}</span>
          </div>
          <button class="checkout-btn" onclick="window.location.href='checkout.html'" ${this.items.length === 0 ? 'disabled' : ''}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    `;
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    cart.init();

    // Bind Cart Icon
    const cartIcon = document.getElementById('cart-icon-btn');
    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            cart.showModal();
        });
    }
});

// Expose globally for inline onclick handlers
window.cart = cart;
