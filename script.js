// ========== DATOS DE PRODUCTOS ==========
const products = [
  { id: 1,  name: "AirMax Pro X",       category: "Running",    price: 299.90, oldPrice: 349.90, stars: 5,   reviews: 128, emoji: "👟", bg: "linear-gradient(135deg,#1a1a3e,#2d1b69)", badge: "sale",    isNew: false },
  { id: 2,  name: "UrbanStep 3.0",      category: "Casual",     price: 189.90, oldPrice: null,   stars: 4,   reviews: 87,  emoji: "🥾", bg: "linear-gradient(135deg,#1a2e1a,#1b4332)", badge: "new",     isNew: true  },
  { id: 3,  name: "Court King Elite",   category: "Basketball", price: 349.90, oldPrice: 420.00, stars: 5,   reviews: 215, emoji: "🏀", bg: "linear-gradient(135deg,#2e1a1a,#69251b)", badge: "sale",    isNew: false },
  { id: 4,  name: "PowerFlex 500",      category: "Training",   price: 229.90, oldPrice: null,   stars: 4,   reviews: 54,  emoji: "🥊", bg: "linear-gradient(135deg,#2e2a1a,#5c4a1e)", badge: "new",     isNew: true  },
  { id: 5,  name: "GlideRun Ultra",     category: "Running",    price: 379.90, oldPrice: 449.90, stars: 5,   reviews: 303, emoji: "🚀", bg: "linear-gradient(135deg,#1a1a2e,#1b2069)", badge: "sale",    isNew: false },
  { id: 6,  name: "StreetDeck V2",      category: "Skate",      price: 219.90, oldPrice: null,   stars: 4,   reviews: 76,  emoji: "🛹", bg: "linear-gradient(135deg,#1a2a2e,#1b4555)", badge: "new",     isNew: true  },
  { id: 7,  name: "CloudWalk Lite",     category: "Casual",     price: 159.90, oldPrice: 199.90, stars: 4,   reviews: 142, emoji: "☁️", bg: "linear-gradient(135deg,#2a2a2e,#3d3d55)", badge: "sale",    isNew: false },
  { id: 8,  name: "HoopMaster Pro",     category: "Basketball", price: 289.90, oldPrice: null,   stars: 5,   reviews: 189, emoji: "⭐", bg: "linear-gradient(135deg,#2e1a2e,#55255c)", badge: "new",     isNew: true  },
  { id: 9,  name: "TrailBlazer X",      category: "Running",    price: 259.90, oldPrice: 310.00, stars: 4,   reviews: 67,  emoji: "🏔️", bg: "linear-gradient(135deg,#1a2a1a,#243b23)", badge: "sale",    isNew: false },
  { id: 10, name: "GymBeast 2.0",       category: "Training",   price: 199.90, oldPrice: null,   stars: 4,   reviews: 93,  emoji: "💪", bg: "linear-gradient(135deg,#2e2420,#5c3d1e)", badge: "new",     isNew: true  },
  { id: 11, name: "VeniceBoard Low",    category: "Skate",      price: 179.90, oldPrice: 219.90, stars: 4,   reviews: 48,  emoji: "🤘", bg: "linear-gradient(135deg,#20202e,#35354f)", badge: "sale",    isNew: false },
  { id: 12, name: "NeonCity Hi-Top",    category: "Casual",     price: 239.90, oldPrice: null,   stars: 5,   reviews: 261, emoji: "🌆", bg: "linear-gradient(135deg,#1a1e2e,#1f2855)", badge: "new",     isNew: true  },
];

// ========== ESTADO ==========
let cart = JSON.parse(localStorage.getItem('shh_cart') || '[]');
let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'default';
let wishlist = JSON.parse(localStorage.getItem('shh_wish') || '[]');

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();

  // Search en tiempo real
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderProducts();
  });

  // Scroll suave navbar shrink
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    navbar.style.padding = window.scrollY > 60 ? '10px 48px' : '16px 48px';
  });
});

// ========== RENDER PRODUCTOS ==========
function getFilteredProducts() {
  let filtered = products.filter(p => {
    const matchCat = currentCategory === 'all' || p.category === currentCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery) ||
                        p.category.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (currentSort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (currentSort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

  return filtered;
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const countEl = document.getElementById('resultsCount');
  const filtered = getFilteredProducts();

  countEl.textContent = `Mostrando ${filtered.length} producto${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <span class="no-icon">🔍</span>
        <h3>Sin resultados</h3>
        <p>No encontramos productos para "<strong>${searchQuery || currentCategory}</strong>"</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const stars = '★'.repeat(p.stars) + '☆'.repeat(5 - p.stars);
    const isWished = wishlist.includes(p.id);
    const badgeHTML = p.badge
      ? `<span class="product-badge ${p.badge}">${p.badge === 'new' ? '✨ Nuevo' : '🔥 Oferta'}</span>`
      : '';
    const oldPriceHTML = p.oldPrice
      ? `<span class="old-price">S/ ${p.oldPrice.toFixed(2)}</span>`
      : '';

    return `
      <div class="product-card" data-id="${p.id}">
        <div class="product-visual" style="background:${p.bg}">
          ${p.emoji}
          ${badgeHTML}
          <button class="wishlist-btn ${isWished ? 'active' : ''}" onclick="toggleWishlist(${p.id}, this)" title="Lista de deseos">
            ${isWished ? '❤️' : '🤍'}
          </button>
        </div>
        <div class="product-info">
          <div class="product-category">${p.category}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-stars">
            ${stars}
            <span>(${p.reviews} reseñas)</span>
          </div>
          <div class="product-footer">
            <div class="product-price">
              ${oldPriceHTML}
              S/ ${p.price.toFixed(2)}
            </div>
            <button class="add-cart-btn" onclick="addToCart(${p.id})">+ Carrito</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ========== FILTRO CATEGORÍA ==========
function filterCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
  event.currentTarget.classList.add('active');
  renderProducts();
  scrollToProducts();
}

// ========== ORDENAR ==========
function sortProducts() {
  currentSort = document.getElementById('sortSelect').value;
  renderProducts();
}

// ========== WISHLIST ==========
function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(i => i !== id);
    btn.classList.remove('active');
    btn.textContent = '🤍';
    showToast('Eliminado de favoritos', 'error');
  } else {
    wishlist.push(id);
    btn.classList.add('active');
    btn.textContent = '❤️';
    showToast('¡Agregado a favoritos! ❤️', 'success');
  }
  localStorage.setItem('shh_wish', JSON.stringify(wishlist));
}

// ========== CARRITO ==========
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`"${product.name}" agregado al carrito 🛒`, 'success');

  // Animación botón
  const btn = document.querySelector(`.product-card[data-id="${id}"] .add-cart-btn`);
  if (btn) {
    btn.textContent = '✓ Agregado';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    setTimeout(() => {
      btn.textContent = '+ Carrito';
      btn.style.background = '';
    }, 1500);
  }
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  showToast('Producto eliminado', 'error');
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else {
    saveCart();
    updateCartUI();
  }
}

function saveCart() {
  localStorage.setItem('shh_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  countEl.textContent = totalItems;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Tu carrito está vacío 😢</p>';
    footerEl.style.display = 'none';
    return;
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  totalEl.textContent = `S/ ${total.toFixed(2)}`;
  footerEl.style.display = 'block';

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">S/ ${item.price.toFixed(2)} c/u</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <div>
        <div style="font-weight:800;color:var(--primary);margin-bottom:8px;">
          S/ ${(item.price * item.qty).toFixed(2)}
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Eliminar">🗑️</button>
      </div>
    </div>
  `).join('');
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

document.getElementById('cartBtn').addEventListener('click', toggleCart);

function checkout() {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  showToast(`✅ ¡Pedido realizado! Total: S/ ${total.toFixed(2)}`, 'success');
  cart = [];
  saveCart();
  updateCartUI();
  toggleCart();
}

// ========== CONTACTO ==========
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('nameInput').value;
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('contactSuccess').style.display = 'block';
  showToast(`¡Gracias ${name}! Mensaje recibido 📨`, 'success');
  setTimeout(() => {
    document.getElementById('contactForm').reset();
    document.getElementById('contactForm').style.display = 'flex';
    document.getElementById('contactSuccess').style.display = 'none';
  }, 4000);
}

// ========== TOAST ==========
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  setTimeout(() => { toast.className = 'toast'; }, 3200);
}

// ========== SCROLL HELPERS ==========
function scrollToProducts() {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}
function scrollToContact() {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}
