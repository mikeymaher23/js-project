const defaultProducts = [
  {
    name: "Golden Watch",
    price: "$400",
    category: "Watches",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=80",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Silver Necklace",
    price: "$150",
    category: "Necklace",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Golden Earrings",
    price: "$200",
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Diamond Watch",
    price: "$600",
    category: "Watches",
    image: "https://via.placeholder.com/150",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Rose Gold Watch",
    price: "$450",
    category: "Watches",
    image: "https://via.placeholder.com/150",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Platinum Watch",
    price: "$700",
    category: "Watches",
    image: "https://via.placeholder.com/150",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Pearl Necklace",
    price: "$250",
    category: "Necklace",
    image: "https://via.placeholder.com/150",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Gold Chain Necklace",
    price: "$300",
    category: "Necklace",
    image: "https://via.placeholder.com/150",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Emerald Necklace",
    price: "$350",
    category: "Necklace",
    image: "https://via.placeholder.com/150",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Silver Hoop Earrings",
    price: "$180",
    category: "Earrings",
    image: "https://via.placeholder.com/150",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Diamond Stud Earrings",
    price: "$280",
    category: "Earrings",
    image: "https://via.placeholder.com/150",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Rose Gold Drop Earrings",
    price: "$220",
    category: "Earrings",
    image: "https://via.placeholder.com/150",
    inCart: false,
    isFavorited: false,
    quantity: 0
  }
];

const products = JSON.parse(localStorage.getItem('products')) || defaultProducts;

function loadProducts() {
  const savedProducts = localStorage.getItem('products');
  if (savedProducts) {
    const parsed = JSON.parse(savedProducts);
    if (Array.isArray(parsed) && parsed.length > 0) {
      products.length = 0; // Clear current products
      defaultProducts.forEach((defaultProduct) => {
        const saved = parsed.find((p) => p.name === defaultProduct.name);
        products.push({
          ...defaultProduct,
          inCart: saved?.inCart || false,
          isFavorited: saved?.isFavorited || false,
          quantity: saved?.quantity || 0,
          image: saved?.image || defaultProduct.image || 'https://via.placeholder.com/150'
        });
      });
      saveProducts();
    } else {
      // If localStorage data is invalid, reset to default
      localStorage.setItem('products', JSON.stringify(defaultProducts));
      products.length = 0;
      products.push(...defaultProducts);
    }
  } else {
    // Initialize localStorage with default products if empty
    localStorage.setItem('products', JSON.stringify(defaultProducts));
    products.length = 0;
    products.push(...defaultProducts);
  }
}

function saveProducts() {
  localStorage.setItem('products', JSON.stringify(products));
}

function renderCartItems() {
  const cartItemsDiv = document.getElementById('cartItems');
  if (!cartItemsDiv) {
    console.error('Cart items container not found');
    return;
  }
  cartItemsDiv.innerHTML = '';
  const cartItems = products.filter(p => p.inCart && p.quantity > 0);
  if (cartItems.length === 0) {
    cartItemsDiv.innerHTML = '<p>No items in cart</p>';
  } else {
    cartItems.forEach((product) => {
      const productIndex = products.findIndex(p => p.name === product.name); // Use name for unique identification
      cartItemsDiv.innerHTML += `
        <div class="cart-item-card">
          <img src="${product.image || 'https://via.placeholder.com/150'}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/150'">
          <div class="cart-item-info">
            <span class="product-title">${product.name}</span>
            <span class="product-price">${product.price}</span>
            <div class="quantity-controls">
              <button onclick="changeQuantity(${productIndex}, -1)">-</button>
              <span>${product.quantity}</span>
              <button onclick="changeQuantity(${productIndex}, 1)">+</button>
            </div>
            <button class="remove-button" onclick="removeFromCart(${productIndex})">Remove</button>
          </div>
        </div>
      `;
    });
  }
  updateTotalPrice();
}

function renderFavoriteItems() {
  const favoriteItemsDiv = document.getElementById('favoriteItems');
  if (!favoriteItemsDiv) {
    console.error('Favorite items container not found');
    return;
  }
  favoriteItemsDiv.innerHTML = '';
  const favorites = products.filter(p => p.isFavorited);
  if (favorites.length === 0) {
    favoriteItemsDiv.innerHTML = '<p>No favorite items</p>';
  } else {
    favorites.forEach((product) => {
      const productIndex = products.findIndex(p => p.name === product.name); // Use name for unique identification
      favoriteItemsDiv.innerHTML += `
        <div class="favorite-item-card">
          <img src="${product.image || 'https://via.placeholder.com/150'}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/150'">
          <div class="product-info">
            <div class="product-title">${product.name}</div>
            <div class="product-price">Price: ${product.price}</div>
            <div class="product-actions">
              <button class="heart-icon ${product.isFavorited ? 'filled' : ''}" onclick="toggleFavorite(${productIndex})">
                ${product.isFavorited ? '❤️' : '🤍'}
              </button>
            </div>
            <div class="product-category">Category: ${product.category}</div>
          </div>
        </div>
      `;
    });
  }
}

function renderHeader() {
  const authButtons = document.getElementById('authButtons');
  if (!authButtons) {
    console.error('Auth buttons container not found');
    return;
  }
  const firstName = localStorage.getItem('firstName') || '';
  const lastName = localStorage.getItem('lastName') || '';
  const username = localStorage.getItem('username') || 'User';
  const displayName = firstName && lastName ? `${firstName} ${lastName}` : username;
  if (localStorage.getItem('loggedIn') === 'true') {
    authButtons.innerHTML = `
      <span class="username-display">Hello, ${displayName}</span>
      <button onclick="logout()" class="logout">Logout</button>
      <button onclick="location.href='index.html'" class="back-home">Back to Products</button>
    `;
  } else {
    window.location.href = 'login.html';
  }
}

function changeQuantity(index, delta) {
  if (localStorage.getItem('loggedIn') !== 'true') {
    alert('Please login or register to add items to cart or favorites');
    return;
  }
  if (index < 0 || index >= products.length) {
    console.error('Invalid product index:', index);
    return;
  }
  const product = products[index];
  product.quantity = Math.max(0, product.quantity + delta);
  if (product.quantity === 0) {
    product.inCart = false;
  } else {
    product.inCart = true;
  }
  saveProducts();
  renderCartItems();
  renderFavoriteItems();
}

function removeFromCart(index) {
  if (localStorage.getItem('loggedIn') !== 'true') {
    alert('Please login or register to add items to cart or favorites');
    return;
  }
  if (index < 0 || index >= products.length) {
    console.error('Invalid product index:', index);
    return;
  }
  const product = products[index];
  product.quantity = 0;
  product.inCart = false;
  saveProducts();
  renderCartItems();
  renderFavoriteItems();
}

function toggleFavorite(index) {
  if (localStorage.getItem('loggedIn') !== 'true') {
    alert('Please login or register to add items to cart or favorites');
    return;
  }
  if (index < 0 || index >= products.length) {
    console.error('Invalid product index:', index);
    return;
  }
  const product = products[index];
  product.isFavorited = !product.isFavorited;
  saveProducts();
  renderCartItems();
  renderFavoriteItems();
}

function updateTotalPrice() {
  const totalPrice = document.getElementById('totalPrice');
  if (!totalPrice) {
    console.error('Total price element not found');
    return;
  }
  const total = products.reduce((sum, p) => sum + (p.inCart && p.quantity > 0 ? parseFloat(p.price.slice(1)) * p.quantity : 0), 0);
  totalPrice.textContent = `Total Price: $${total.toFixed(2)}`;
}

function logout() {
  localStorage.setItem('loggedIn', 'false');
  localStorage.removeItem('username');
  localStorage.removeItem('firstName');
  localStorage.removeItem('lastName');
  localStorage.removeItem('products');
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('loggedIn') !== 'true') {
    window.location.href = 'login.html';
    return;
  }
  loadProducts();
  if (products.length === 0) {
    console.error('No products loaded');
    return;
  }
  renderHeader();
  renderCartItems();
  renderFavoriteItems();
});