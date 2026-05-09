"use strict";

// Foodie Express demo data for restaurants and food items.
const restaurants = [
  {
    id: 1,
    name: "Urban Bites Kitchen",
    rating: 4.8,
    eta: "24-30 mins",
    cuisine: "Burgers, Fast Food",
    banner: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    name: "Spice Route Diner",
    rating: 4.7,
    eta: "28-35 mins",
    cuisine: "Indian, Biryani",
    banner: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    name: "Ocean Bowl House",
    rating: 4.6,
    eta: "30-38 mins",
    cuisine: "Asian, Sushi",
    banner: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80"
  }
];

const foodItems = [
  {
    id: 101,
    restaurantId: 1,
    name: "Smoky Beef Burger",
    category: "Burger",
    price: 269,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 102,
    restaurantId: 1,
    name: "Peri Peri Fries",
    category: "Snacks",
    price: 149,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 103,
    restaurantId: 1,
    name: "Chicken Supreme Pizza",
    category: "Pizza",
    price: 349,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 104,
    restaurantId: 1,
    name: "Loaded Nachos",
    category: "Snacks",
    price: 189,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 201,
    restaurantId: 2,
    name: "Hyderabadi Chicken Biryani",
    category: "Biryani",
    price: 329,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1701579231349-d7459c40919d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 202,
    restaurantId: 2,
    name: "Paneer Tikka Bowl",
    category: "Indian",
    price: 259,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 203,
    restaurantId: 2,
    name: "Butter Naan Combo",
    category: "Indian",
    price: 219,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 204,
    restaurantId: 2,
    name: "Masala Chai Dessert",
    category: "Dessert",
    price: 119,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1579954115563-e72bf1381629?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 301,
    restaurantId: 3,
    name: "Salmon Sushi Set",
    category: "Sushi",
    price: 399,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 302,
    restaurantId: 3,
    name: "Teriyaki Noodles",
    category: "Noodles",
    price: 279,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 303,
    restaurantId: 3,
    name: "Avocado Crunch Salad",
    category: "Salad",
    price: 209,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 304,
    restaurantId: 3,
    name: "Mochi Ice Cream",
    category: "Dessert",
    price: 169,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=900&q=80"
  }
];

const state = {
  currentPage: "login",
  selectedRestaurantId: 1,
  activeCategory: "All",
  cart: {},
  menuQuantities: {},
  searchText: ""
};

// Cache elements once for better performance and cleaner code.
const pageElements = document.querySelectorAll(".page");
const bottomNav = document.getElementById("bottomNav");
const navButtons = document.querySelectorAll(".nav-btn");
const categoryRow = document.getElementById("categoryRow");
const restaurantList = document.getElementById("restaurantList");
const homeFoodGrid = document.getElementById("homeFoodGrid");
const menuGrid = document.getElementById("menuGrid");
const cartList = document.getElementById("cartList");
const emptyCartState = document.getElementById("emptyCartState");
const cartTotalCard = document.getElementById("cartTotalCard");
const cartSubtotal = document.getElementById("cartSubtotal");
const deliveryFee = document.getElementById("deliveryFee");
const cartGrandTotal = document.getElementById("cartGrandTotal");
const quickCartCount = document.getElementById("quickCartCount");
const navCartCount = document.getElementById("navCartCount");
const paymentSummaryItems = document.getElementById("paymentSummaryItems");
const paymentTotal = document.getElementById("paymentTotal");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");
const successModal = document.getElementById("successModal");
const restaurantBanner = document.getElementById("restaurantBanner");
const restaurantName = document.getElementById("restaurantName");
const restaurantRating = document.getElementById("restaurantRating");
const restaurantEta = document.getElementById("restaurantEta");

function formatCurrency(amount) {
  return `Rs ${amount.toFixed(0)}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 1900);
}

function showPage(pageName) {
  pageElements.forEach((page) => {
    const isTarget = page.dataset.page === pageName;
    page.classList.toggle("active", isTarget);
  });

  state.currentPage = pageName;
  bottomNav.classList.toggle("hidden", pageName === "login");

  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.nav === pageName);
  });

  if (pageName === "restaurant") {
    renderRestaurantPage();
  }

  if (pageName === "cart") {
    renderCart();
  }

  if (pageName === "payment") {
    renderPaymentSummary();
  }
}

function getFoodById(id) {
  return foodItems.find((item) => item.id === id);
}

function getCartCount() {
  return Object.values(state.cart).reduce((sum, qty) => sum + qty, 0);
}

function calculateTotals() {
  const subtotal = Object.entries(state.cart).reduce((sum, [id, qty]) => {
    const food = getFoodById(Number(id));
    return food ? sum + food.price * qty : sum;
  }, 0);

  const delivery = subtotal > 0 ? 39 : 0;
  return {
    subtotal,
    delivery,
    total: subtotal + delivery
  };
}

function updateCartBadges() {
  const count = getCartCount();
  quickCartCount.textContent = count;
  navCartCount.textContent = count;

  quickCartCount.classList.toggle("hidden", count === 0);
  navCartCount.classList.toggle("hidden", count === 0);
}

function addToCart(itemId, quantity) {
  const safeQty = Math.max(1, Number(quantity) || 1);
  state.cart[itemId] = (state.cart[itemId] || 0) + safeQty;
  updateCartBadges();
  showToast("Item added to cart");

  if (state.currentPage === "cart") {
    renderCart();
  }

  if (state.currentPage === "payment") {
    renderPaymentSummary();
  }
}

function changeCartQuantity(itemId, delta) {
  if (!state.cart[itemId]) {
    return;
  }

  state.cart[itemId] += delta;

  if (state.cart[itemId] <= 0) {
    delete state.cart[itemId];
  }

  updateCartBadges();
  renderCart();
}

function createCategories() {
  const categories = ["All", ...new Set(foodItems.map((item) => item.category))];

  categoryRow.innerHTML = categories
    .map((category) => {
      const activeClass = category === state.activeCategory ? "active" : "";
      return `<button type="button" class="category-chip ${activeClass}" data-category="${category}">${category}</button>`;
    })
    .join("");
}

function renderRestaurants() {
  restaurantList.innerHTML = restaurants
    .map((restaurant, index) => {
      return `
        <article class="restaurant-card" style="animation-delay:${index * 0.08}s">
          <img src="${restaurant.banner}" alt="${restaurant.name}" />
          <div class="restaurant-content">
            <h4>${restaurant.name}</h4>
            <p>
              <i class="fa-solid fa-star"></i>
              ${restaurant.rating} - ${restaurant.cuisine}
            </p>
            <button type="button" class="text-btn open-restaurant-btn" data-restaurant-id="${restaurant.id}">Open Menu</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function getFilteredHomeItems() {
  const search = state.searchText.trim().toLowerCase();

  return foodItems.filter((item) => {
    const categoryMatch = state.activeCategory === "All" || item.category === state.activeCategory;
    const searchMatch =
      !search ||
      item.name.toLowerCase().includes(search) ||
      restaurants.find((restaurant) => restaurant.id === item.restaurantId)?.name.toLowerCase().includes(search);

    return categoryMatch && searchMatch;
  });
}

function renderHomeFoods() {
  const items = getFilteredHomeItems();

  if (items.length === 0) {
    homeFoodGrid.innerHTML = `
      <article class="glass-card" style="grid-column:1 / -1; padding:1rem; text-align:center;">
        <p style="margin:0; color:var(--text-muted); font-weight:700;">No food found for your search.</p>
      </article>
    `;
    return;
  }

  homeFoodGrid.innerHTML = items
    .map((item, index) => {
      return `
        <article class="food-card" style="animation-delay:${index * 0.05}s">
          <img src="${item.image}" alt="${item.name}" />
          <div class="food-info">
            <div class="food-title">
              <h4>${item.name}</h4>
              <span>${formatCurrency(item.price)}</span>
            </div>
            <p class="food-meta">
              <i class="fa-solid fa-star"></i>
              ${item.rating}
            </p>
            <button type="button" class="primary-btn add-home-btn" data-food-id="${item.id}">Add to Cart</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderRestaurantPage() {
  const restaurant = restaurants.find((entry) => entry.id === state.selectedRestaurantId) || restaurants[0];

  restaurantBanner.src = restaurant.banner;
  restaurantBanner.alt = restaurant.name;
  restaurantName.textContent = restaurant.name;
  restaurantRating.textContent = `${restaurant.rating} Rating`;
  restaurantEta.textContent = restaurant.eta;

  const menuItems = foodItems.filter((item) => item.restaurantId === restaurant.id);

  menuGrid.innerHTML = menuItems
    .map((item, index) => {
      const qty = state.menuQuantities[item.id] || 1;
      return `
        <article class="menu-card glass-card" style="animation-delay:${index * 0.06}s" data-food-id="${item.id}">
          <img src="${item.image}" alt="${item.name}" />
          <div class="menu-details">
            <h4>${item.name}</h4>
            <p>
              <i class="fa-solid fa-star"></i>
              ${item.rating} - ${formatCurrency(item.price)}
            </p>
            <div class="menu-actions">
              <div class="qty-wrap">
                <button type="button" class="qty-btn qty-minus" data-food-id="${item.id}">-</button>
                <span class="qty-value" data-qty-id="${item.id}">${qty}</span>
                <button type="button" class="qty-btn qty-plus" data-food-id="${item.id}">+</button>
              </div>
              <button type="button" class="add-menu-btn" data-food-id="${item.id}">Add</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCart() {
  const cartEntries = Object.entries(state.cart);

  if (cartEntries.length === 0) {
    emptyCartState.classList.remove("hidden");
    cartTotalCard.classList.add("hidden");
    cartList.innerHTML = "";
    return;
  }

  emptyCartState.classList.add("hidden");
  cartTotalCard.classList.remove("hidden");

  cartList.innerHTML = cartEntries
    .map(([id, qty], index) => {
      const food = getFoodById(Number(id));
      if (!food) {
        return "";
      }

      const total = food.price * qty;
      return `
        <li class="cart-item" style="animation-delay:${index * 0.05}s">
          <img src="${food.image}" alt="${food.name}" />
          <div class="cart-main">
            <h4>${food.name}</h4>
            <p>${formatCurrency(food.price)} each</p>
            <div class="qty-row">
              <button type="button" class="cart-minus" data-food-id="${food.id}">-</button>
              <span>${qty}</span>
              <button type="button" class="cart-plus" data-food-id="${food.id}">+</button>
            </div>
          </div>
          <div class="item-total">
            <strong>${formatCurrency(total)}</strong>
            <button type="button" class="remove-btn" data-food-id="${food.id}">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </li>
      `;
    })
    .join("");

  const totals = calculateTotals();
  cartSubtotal.textContent = formatCurrency(totals.subtotal);
  deliveryFee.textContent = formatCurrency(totals.delivery);
  cartGrandTotal.textContent = formatCurrency(totals.total);
}

function renderPaymentSummary() {
  const cartEntries = Object.entries(state.cart);

  if (cartEntries.length === 0) {
    paymentSummaryItems.innerHTML = `<p class="muted" style="margin:0.6rem 0 0;">No items selected yet.</p>`;
    paymentTotal.textContent = formatCurrency(0);
    return;
  }

  paymentSummaryItems.innerHTML = cartEntries
    .map(([id, qty]) => {
      const food = getFoodById(Number(id));
      if (!food) {
        return "";
      }

      return `
        <div class="summary-item">
          <span>${food.name} x ${qty}</span>
          <strong>${formatCurrency(food.price * qty)}</strong>
        </div>
      `;
    })
    .join("");

  const totals = calculateTotals();
  paymentTotal.textContent = formatCurrency(totals.total);
}

function clearCart() {
  state.cart = {};
  updateCartBadges();
  renderCart();
  renderPaymentSummary();
}

function handleCategoryClick(event) {
  const chip = event.target.closest(".category-chip");
  if (!chip) {
    return;
  }

  state.activeCategory = chip.dataset.category;
  createCategories();
  renderHomeFoods();
}

function handleHomeFoodActions(event) {
  const addButton = event.target.closest(".add-home-btn");
  if (!addButton) {
    return;
  }

  addToCart(Number(addButton.dataset.foodId), 1);
}

function handleRestaurantListActions(event) {
  const openButton = event.target.closest(".open-restaurant-btn");
  if (!openButton) {
    return;
  }

  state.selectedRestaurantId = Number(openButton.dataset.restaurantId);
  showPage("restaurant");
}

function handleMenuActions(event) {
  const foodId = Number(event.target.dataset.foodId);
  if (!foodId) {
    return;
  }

  const currentQty = state.menuQuantities[foodId] || 1;

  if (event.target.classList.contains("qty-plus")) {
    state.menuQuantities[foodId] = Math.min(10, currentQty + 1);
    const valueEl = menuGrid.querySelector(`[data-qty-id="${foodId}"]`);
    if (valueEl) {
      valueEl.textContent = state.menuQuantities[foodId];
    }
  }

  if (event.target.classList.contains("qty-minus")) {
    state.menuQuantities[foodId] = Math.max(1, currentQty - 1);
    const valueEl = menuGrid.querySelector(`[data-qty-id="${foodId}"]`);
    if (valueEl) {
      valueEl.textContent = state.menuQuantities[foodId];
    }
  }

  if (event.target.classList.contains("add-menu-btn")) {
    addToCart(foodId, state.menuQuantities[foodId] || 1);
  }
}

function handleCartActions(event) {
  const button = event.target.closest("button[data-food-id], .remove-btn");
  if (!button) {
    return;
  }

  const idAttr = button.dataset.foodId;
  const foodId = Number(idAttr);
  if (!foodId) {
    return;
  }

  if (button.classList.contains("cart-plus")) {
    changeCartQuantity(foodId, 1);
  } else if (button.classList.contains("cart-minus")) {
    changeCartQuantity(foodId, -1);
  } else {
    delete state.cart[foodId];
    updateCartBadges();
    renderCart();
  }

  renderPaymentSummary();
}

function bindEvents() {
  document.getElementById("loginForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("emailInput").value.trim();
    const password = document.getElementById("passwordInput").value.trim();

    if (!email || !password || password.length < 6) {
      showToast("Enter valid email and password");
      return;
    }

    showToast("Login successful");
    showPage("home");
  });

  document.getElementById("forgotPassword").addEventListener("click", (event) => {
    event.preventDefault();
    showToast("Password reset is a demo action");
  });

  document.querySelectorAll(".social-btn").forEach((button) => {
    button.addEventListener("click", () => {
      showToast(`${button.dataset.social} login is a demo action`);
    });
  });

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.nav === "payment" && getCartCount() === 0) {
        showToast("Add items to cart before payment");
        return;
      }

      showPage(button.dataset.nav);
    });
  });

  document.getElementById("openRestaurantFromHome").addEventListener("click", () => {
    showPage("restaurant");
  });

  document.getElementById("cartQuickBtn").addEventListener("click", () => {
    showPage("cart");
  });

  searchInput.addEventListener("input", (event) => {
    state.searchText = event.target.value;
    renderHomeFoods();
  });

  categoryRow.addEventListener("click", handleCategoryClick);
  homeFoodGrid.addEventListener("click", handleHomeFoodActions);
  restaurantList.addEventListener("click", handleRestaurantListActions);
  menuGrid.addEventListener("click", handleMenuActions);
  cartList.addEventListener("click", handleCartActions);

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (getCartCount() === 0) {
      showToast("Your cart is empty");
      return;
    }

    showPage("payment");
  });

  document.getElementById("clearCartBtn").addEventListener("click", () => {
    clearCart();
    showToast("Cart cleared");
  });

  document.getElementById("paymentForm").addEventListener("submit", (event) => {
    event.preventDefault();

    if (getCartCount() === 0) {
      showToast("Add items before placing order");
      return;
    }

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    successModal.classList.add("show");
    successModal.setAttribute("aria-hidden", "false");
  });

  document.getElementById("closeSuccessBtn").addEventListener("click", () => {
    successModal.classList.remove("show");
    successModal.setAttribute("aria-hidden", "true");

    // Reset form and cart after successful order for a clean next order cycle.
    document.getElementById("paymentForm").reset();
    clearCart();
    showPage("home");
    showToast("Enjoy your meal");
  });
}

function init() {
  createCategories();
  renderRestaurants();
  renderHomeFoods();
  renderRestaurantPage();
  renderCart();
  renderPaymentSummary();
  updateCartBadges();
  bindEvents();
}

init();
