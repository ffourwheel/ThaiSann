/* ========================================
   ThaiSann — Shop JavaScript (API Driven)
   ======================================== */

// Global state for cart to access
window.products = [];

window.getProductById = function (id) {
  return window.products.find(p => p.id == id);
};

document.addEventListener('DOMContentLoaded', () => {

  const productGrid = document.getElementById('product-grid-container');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // -------- Fetch Data --------
  fetchProducts();

  async function fetchProducts() {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to load products');
      window.products = await res.json();

      // Render after load
      renderProducts('all');
    } catch (err) {
      console.error(err);
      if (productGrid) productGrid.innerHTML = '<p class="error">Failed to load products. Please try again later.</p>';
    }
  }

  // -------- Filter Events --------
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.dataset.category;
      renderProducts(category);
    });
  });

  // -------- Render Function --------
  function renderProducts(category) {
    if (!productGrid) return;

    // Clear grid
    productGrid.innerHTML = '';

    // Filter local data
    const filteredProducts = category === 'all'
      ? window.products
      : window.products.filter(p => p.category === category);

    if (filteredProducts.length === 0) {
      productGrid.innerHTML = '<p class="no-products">No products found in this category.</p>';
      return;
    }

    // Generate HTML
    filteredProducts.forEach((product, index) => {
      const card = document.createElement('a');
      card.href = `product.html?id=${product.id}`;
      card.className = 'product-card';

      // Animation delay
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 50);

      // Image Logic
      let imageContent;
      if (product.image && product.image.trim() !== '' && !product.image.endsWith('-icon')) {
        imageContent = `<img src="${product.image}" alt="${product.name}" style="width:100%; height:100%; object-fit: cover;">`;
      } else {
        // Fallback to SVG
        let svgIcon = getCategoryIcon(product.category);
        imageContent = `<div class="product-image-placeholder">${svgIcon}</div>`;
      }

      card.innerHTML = `
        <div class="product-image" style="--accent: ${product.color || '#999'};">
          ${imageContent}
          ${product.badge ? `<span class="product-badge ${(product.badge === 'Best Seller' ? 'bestseller' : '')}">${product.badge}</span>` : ''}
          
          <!-- Add to Cart Overlay Button -->
          <button class="shop-add-btn" onclick="event.preventDefault(); cart.add(${product.id});">
            Add to Cart
          </button>
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-name-en">${product.nameEn || ''}</p>
          <p class="product-price">฿${(product.price || 0).toLocaleString()}</p>
        </div>
      `;

      productGrid.appendChild(card);
    });
  }

  function getCategoryIcon(category) {
    if (category === 'silverware') {
      return `
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="30" r="18" stroke="currentColor" stroke-width="1.5"/>
          <path d="M32 48 L40 72 L48 48" stroke="currentColor" stroke-width="1.5" fill="none"/>
          <circle cx="40" cy="30" r="8" stroke="currentColor" stroke-width="1" opacity="0.5"/>
        </svg>`;
    } else if (category === 'textile') {
      return `
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="40" height="45" rx="4" stroke="currentColor" stroke-width="1.5"/>
          <path d="M30 20 L40 10 L50 20" stroke="currentColor" stroke-width="1.5" fill="none"/>
           <line x1="28" y1="32" x2="52" y2="32" stroke="currentColor" stroke-width="0.8" opacity="0.5"/>
        </svg>`;
    } else {
      return `
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="40" cy="38" rx="22" ry="8" stroke="currentColor" stroke-width="1.5"/>
          <path d="M18 38 Q18 60 40 65 Q62 60 62 38" stroke="currentColor" stroke-width="1.5" fill="none"/>
        </svg>`;
    }
  }

});
