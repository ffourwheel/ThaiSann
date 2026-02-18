/* ========================================
   ThaiSann — Product Detail Logic (API Driven)
   ======================================== */

let currentProduct = null;

document.addEventListener('DOMContentLoaded', () => {

  // -------- Get Product ID from URL --------
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  if (productId) {
    loadProduct(productId);
  } else {
    // Redirect or show error if no ID
    window.location.href = 'shop.html';
  }

  // -------- Quantity Logic --------
  const qtyValue = document.getElementById('qty-value');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');

  if (qtyMinus && qtyPlus && qtyValue) {
    qtyMinus.addEventListener('click', () => {
      let val = parseInt(qtyValue.textContent);
      if (val > 1) qtyValue.textContent = val - 1;
    });

    qtyPlus.addEventListener('click', () => {
      let val = parseInt(qtyValue.textContent);
      if (val < 10) qtyValue.textContent = val + 1;
    });
  }

  // -------- Add to Cart Logic --------
  const addToCartBtn = document.getElementById('add-to-cart');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      if (!currentProduct) return;

      const quantity = parseInt(document.getElementById('qty-value').textContent);

      // Pass full object to cart.add to avoid ID lookup issues
      cart.add(currentProduct, quantity);
    });
  }

});

async function loadProduct(id) {
  try {
    const res = await fetch(`/api/products/${id}`);
    if (!res.ok) throw new Error('Product not found');

    currentProduct = await res.json();
    renderProductDetails(currentProduct);
    loadRelatedProducts(currentProduct.category, currentProduct.id);
  } catch (err) {
    console.error(err);
    document.querySelector('.product-container').innerHTML = '<p class="error">Product not found.</p>';
  }
}

function renderProductDetails(product) {
  // Update Text
  document.querySelector('.highlight').textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);
  document.querySelector('h1').textContent = product.name;
  // English name could be added if UI supports it

  document.querySelector('.price strong').textContent = `฿${product.price.toLocaleString()}`;
  document.querySelector('.description').textContent = product.description || 'No description available.';

  // Update Image
  const imgContainer = document.querySelector('.product-image-container');
  if (imgContainer) {
    if (product.image && product.image.trim() !== '' && !product.image.endsWith('-icon')) {
      imgContainer.innerHTML = `<img src="${product.image}" alt="${product.name}" style="width:100%; height:100%; object-fit: cover;">`;
      imgContainer.style.background = 'none';
    } else {
      const svgIcon = getCategoryIcon(product.category, product.color);
      imgContainer.innerHTML = `<div class="product-image-placeholder">${svgIcon}</div>`;
      imgContainer.style.background = `linear-gradient(135deg, #f8f7f5 0%, ${product.color || '#ccc'}22 100%)`;
    }
  }
}

async function loadRelatedProducts(category, currentId) {
  try {
    // Fetch all products and filter locally (simple approach)
    const res = await fetch('/api/products');
    const allProducts = await res.json();

    let related = allProducts.filter(p => p.category === category && p.id !== currentId);

    // Fill with others if needed
    if (related.length < 3) {
      const others = allProducts.filter(p => p.id !== currentId && p.category !== category);
      related = [...related, ...others];
    }

    // Randomize and slice
    related = related.sort(() => 0.5 - Math.random()).slice(0, 3);

    renderRelatedGrid(related);
  } catch (err) {
    console.error('Failed to load related products', err);
  }
}

function renderRelatedGrid(products) {
  const container = document.querySelector('.related-grid');
  if (!container) return;

  container.innerHTML = products.map(p => `
    <a href="product.html?id=${p.id}" class="product-card">
      <div class="product-image" style="background: linear-gradient(135deg, #f8f7f5 0%, ${p.color || '#ccc'}22 100%);">
        <div class="product-image-placeholder" style="color: ${p.color || '#ccc'}">
          ${getCategoryIcon(p.category, p.color, true)}
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">฿${p.price.toLocaleString()}</p>
      </div>
    </a>
  `).join('');
}

function getCategoryIcon(category, color, small = false) {
  const size = small ? 'width:40px;height:40px;' : 'width:50%;height:50%;';
  const colorStyle = `color:${color || 'currentColor'}`;

  if (category === 'silverware') {
    return `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="${size}${colorStyle}"><circle cx="40" cy="30" r="18" stroke="currentColor" stroke-width="1.5"/><path d="M32 48 L40 72 L48 48" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="40" cy="30" r="8" stroke="currentColor" stroke-width="1" opacity="0.5"/></svg>`;
  } else if (category === 'textile') {
    return `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="${size}${colorStyle}"><rect x="20" y="20" width="40" height="45" rx="4" stroke="currentColor" stroke-width="1.5"/><path d="M30 20 L40 10 L50 20" stroke="currentColor" stroke-width="1.5" fill="none"/><line x1="28" y1="32" x2="52" y2="32" stroke="currentColor" stroke-width="0.8" opacity="0.5"/></svg>`;
  } else {
    return `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="${size}${colorStyle}"><ellipse cx="40" cy="38" rx="22" ry="8" stroke="currentColor" stroke-width="1.5"/><path d="M18 38 Q18 60 40 65 Q62 60 62 38" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>`;
  }
}
