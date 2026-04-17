const products = [
  {
    name: "Golden Watch",
    price: "$400",
    category: "Watches",
    image: "images/GoldenWatch.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Silver Necklace",
    price: "$150",
    category: "Necklace",
    image: "images/silverNecklace.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Golden Earrings",
    price: "$200",
    category: "Earrings",
    image: "images/GoldenEarrings.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Diamond Watch",
    price: "$600",
    category: "Watches",
    image: "images/DiamondWatch.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Rose Gold Watch",
    price: "$450",
    category: "Watches",
    image: "images/RoseGoldWatch.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Platinum Watch",
    price: "$700",
    category: "Watches",
    image: "images/PlatinumWatch.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Pearl Necklace",
    price: "$250",
    category: "Necklace",
    image: "images/PearlNecklace.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Gold Chain Necklace",
    price: "$300",
    category: "Necklace",
    image: "images/GoldChainNecklace.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Emerald Necklace",
    price: "$350",
    category: "Necklace",
    image: "images/EmeraldNecklace.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Silver Hoop Earrings",
    price: "$180",
    category: "Earrings",
    image: "images/SilverHoopEarrings.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Diamond Stud Earrings",
    price: "$280",
    category: "Earrings",
    image: "images/DiamondStudEarrings.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  },
  {
    name: "Rose Gold Drop Earrings",
    price: "$220",
    category: "Earrings",
    image: "images/RoseGoldDropEarrings.jpg",
    inCart: false,
    isFavorited: false,
    quantity: 0
  }
];

// Load products from local storage
function loadProducts() {
  const savedProducts = localStorage.getItem('products');
  if (!savedProducts) return;

  const parsed = JSON.parse(savedProducts);
  if (!Array.isArray(parsed) || parsed.length === 0) return;

  products.forEach((product) => {
    const saved = parsed.find((p) => p.name === product.name);
    if (saved) {
      product.inCart = saved.inCart || false;
      product.isFavorited = saved.isFavorited || false;
      product.quantity = saved.quantity || 0;
      product.image = saved.image || product.image;
    }
  });
}

function saveProducts() {
  localStorage.setItem('products', JSON.stringify(products));
}

function renderProducts(filtered = products) {
  const productsDiv = document.getElementById('products');
  if (!productsDiv) {
    console.error('Products container not found');
    return;
  }
  productsDiv.innerHTML = '';
  filtered.forEach((product, index) => {
    productsDiv.innerHTML += `
      <div class="product-card">
        <img src="${product.image || 'https://via.placeholder.com/150'}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/150'">
        <div class="product-info">
          <div class="product-title">${product.name}</div>
          <div class="product-price">Price: ${product.price}</div>
          <div class="product-actions">
            <button class="add-to-cart ${product.inCart ? 'remove' : ''}" onclick="toggleCart(${index})">
              ${product.inCart ? 'Remove from Cart' : 'Add to Cart'}
            </button>
            <button class="heart-icon ${product.isFavorited ? 'filled' : ''}" onclick="toggleFavorite(${index})">
              ${product.isFavorited ? '❤️' : '🤍'}
            </button>
          </div>
          ${product.inCart ? `
            <div class="quantity-controls">
              <button onclick="changeQuantity(${index}, -1)">-</button>
              <span>${product.quantity}</span>
              <button onclick="changeQuantity(${index}, 1)">+</button>
            </div>
            <button class="remove-button" onclick="removeFromCart(${index})">Remove</button>
          ` : ''}
          <div class="product-category">Category: ${product.category}</div>
        </div>
      </div>
    `;
  });
}

function toggleCart(index) {
  if (localStorage.getItem('loggedIn') !== 'true') {
    alert('Please login or register to add items to cart or favorites');
    return;
  }
  const product = products[index];
  if (product.inCart) {
    product.quantity = 0;
    product.inCart = false;
  } else {
    product.quantity = 1;
    product.inCart = true;
  }
  saveProducts();
  renderProducts();
  renderCartDropdown();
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
  renderProducts();
  renderCartDropdown();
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
  renderProducts();
  renderCartDropdown();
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
  renderProducts();
  renderCartDropdown();
}

function toggleFilters() {
  const searchType = document.getElementById('searchType').value;
  const productFilter = document.getElementById('productFilter');
  const categoryFilter = document.getElementById('categoryFilter');
  if (searchType === 'product') {
    productFilter.style.display = 'block';
    categoryFilter.style.display = 'none';
    renderProducts(products);
  } else {
    productFilter.style.display = 'none';
    categoryFilter.style.display = 'block';
    if (categoryFilter.value !== '') {
      filterProducts();
    } else {
      renderProducts(products);
    }
  }
}

function filterProducts() {
  const searchType = document.getElementById('searchType').value;
  const filterValue = searchType === 'product' ?
    document.getElementById('productFilter').value.toLowerCase() :
    document.getElementById('categoryFilter').value.toLowerCase();
  const searchValue = document.getElementById('searchInput').value.toLowerCase();

  const filtered = products.filter(product => {
    if (searchType === 'product') {
      return (
        (filterValue === '' || product.name.toLowerCase().includes(filterValue)) &&
        (searchValue === '' || product.name.toLowerCase().includes(searchValue))
      );
    } else {
      return (
        (filterValue === '' || product.category.toLowerCase() === filterValue) &&
        (searchValue === '' || product.name.toLowerCase().includes(searchValue) || product.category.toLowerCase().includes(searchValue))
      );
    }
  });
  renderProducts(filtered);
}

function renderHeader() {
  const authButtons = document.getElementById('authButtons');
  const username = localStorage.getItem('username') || 'User';
  if (localStorage.getItem('loggedIn') === 'true') {
    authButtons.innerHTML = `
      <span class="username-display">Hello, ${username}</span>
      <button onclick="logout()" class="logout">Logout</button>
      <button onclick="toggleCartDropdown()" class="cart-icon">🛒</button>
    `;
  } else {
    authButtons.innerHTML = `
      <button onclick="location.href='login.html'" class="login">Login</button>
      <button onclick="location.href='register.html'" class="register">Register</button>
    `;
  }
}

function logout() {
  localStorage.setItem('loggedIn', 'false');
  localStorage.removeItem('username');
  localStorage.removeItem('firstName');
  localStorage.removeItem('lastName');
  localStorage.removeItem('products');
  window.location.href = 'index.html';
}

function toggleCartDropdown() {
  const cartDropdown = document.getElementById('cartDropdown');
  if (!cartDropdown) {
    console.error('Cart dropdown container not found');
    return;
  }
  const isVisible = cartDropdown.style.display !== 'none';
  cartDropdown.style.display = isVisible ? 'none' : 'block';
  if (!isVisible) {
    renderCartDropdown();
    // Add event listener to close dropdown when clicking outside
    setTimeout(() => {
      document.addEventListener('click', closeCartDropdownOnClickOutside);
    }, 0);
  } else {
    document.removeEventListener('click', closeCartDropdownOnClickOutside);
  }
}

function closeCartDropdownOnClickOutside(event) {
  const cartDropdown = document.getElementById('cartDropdown');
  const cartIcon = document.querySelector('.cart-icon');
  if (cartDropdown && !cartDropdown.contains(event.target) && !cartIcon.contains(event.target)) {
    cartDropdown.style.display = 'none';
    document.removeEventListener('click', closeCartDropdownOnClickOutside);
  }
}

function renderCartDropdown() {
  const cartDropdown = document.getElementById('cartDropdown');
  if (!cartDropdown) {
    console.error('Cart dropdown container not found');
    return;
  }
  cartDropdown.innerHTML = '';
  const cartItems = products.filter(p => p.inCart && p.quantity > 0);
  if (cartItems.length === 0) {
    cartDropdown.innerHTML = '<p>No items in cart</p>';
  } else {
    cartItems.forEach((product, index) => {
      const productIndex = products.findIndex(p => p.name === product.name); // Use name for unique identification
      cartDropdown.innerHTML += `
        <div class="cart-item">
          <img src="${product.image || 'https://via.placeholder.com/150'}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/150'">
          <div class="cart-item-info">
            <span class="product-title">${product.name}</span>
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
    cartDropdown.innerHTML += '<button onclick="location.href=\'cart.html\'" class="show-cart-button">Show All in Cart</button>';
  }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  renderHeader();
  const searchType = document.getElementById('searchType');
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  if (searchType) searchType.addEventListener('change', toggleFilters);
  if (searchInput) searchInput.addEventListener('input', filterProducts);
  if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
  toggleFilters();
  renderProducts();
});