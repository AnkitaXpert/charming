
// ===================== STORE SETTINGS =====================

const WHATSAPP_NUMBER = "917263062612";
const INSTAGRAM_URL = "https://www.instagram.com/charmbyankuu/";

// ===================== PRODUCT DETAILS =====================

const products = [
  {
    id: 1,
    name: "Burgundy Flower Pot",
    category: "gifts",
    price: 299,
    image: "./images/burgundyfp.png",
    tag: "GIFT IDEA",
    description: "A little bundle of handmade joy, ready to gift."
  },
  {
    id: 2,
    name: "Sunflower Keychain",
    category: "keychains",
    price: 99,
    image: "./images/sunflowerkey.png",
    tag: "BESTSELLER",
    description: "A cheerful handmade flower charm for your everyday bag."
  },
  {
    id: 3,
    name: "Shoeblackplant Keychain",
    category: "keychains",
    price: 99,
    image: "./images/ShoeblackplantB.png",
    tag: "GIFT FAVOURITE",
    description: "A little bundle of handmade joy, ready to gift."
  },
  {
    id: 4,
    name: "Sunflower Bouquet",
    category: "bouquets",
    price: 399,
    image: "./images/sunflowerbqt.png",
    tag: "GIFT FAVOURITE",
    description: "A sweet handmade bouquet for someone special."
  },
  {
    id: 5,
    name: "Rainbow Keychain",
    category: "keychains",
    price: 49,
    image: "./images/rainbow.png",
    tag: "GIFT IDEA",
    description: "A little bundle of handmade joy, ready to gift."
  },
  {
    id: 6,
    name: "Shoeblackplant Keychain",
    category: "keychains",
    price: 99,
    image: "./images/ShoeblackplantR.png",
    tag: "HANDMADE",
    description: "A tiny lily to carry a little happiness everywhere."
  },
  {
    id: 7,
    name: "Purple Flower Pot",
    category: "gifts",
    price: 299,
    image: "./images/purplefp.png",
    tag: "CUSTOMISABLE",
    description: "Choose your favourite colours and make it yours."
  },
  {
    id: 8,
    name: "Pastel Flower Charm",
    category: "keychains",
    price: 139,
    image: "./images/pastel-flower.jpg",
    tag: "",
    description: "A soft pastel accessory, thoughtfully made by hand."
  }
];

// ===================== CART SETTINGS =====================

let cart = [];

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

// ===================== HELPER FUNCTIONS =====================

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// ===================== IMAGE HANDLING =====================

function handleImageError(img) {
  img.onerror = null;
  img.style.display = "none";

  const fallback = document.createElement("div");
  fallback.className = "image-fallback";
  fallback.textContent = "🌸 Image unavailable";

  img.parentElement.appendChild(fallback);
}

// ===================== DISPLAY PRODUCTS =====================

function renderProducts(category = "all") {

  const visibleProducts = category === "all"
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">

      <div class="product-image">

        ${product.tag
          ? `<span class="product-tag">${product.tag}</span>`
          : ""
        }

        <img
          src="${product.image}"
          alt="${product.name}"
          class="product-photo"
          loading="lazy"
          onerror="handleImageError(this)"
        >

      </div>

      <div class="product-info">

        <h3>${product.name}</h3>

        <p class="product-description">
          ${product.description}
        </p>

        <div class="product-bottom">

          <span class="product-price">
            ${formatPrice(product.price)}
          </span>

          <button class="add-button" data-add="${product.id}">
            + Add to bag
          </button>

        </div>
      </div>

    </article>
  `).join("");
}

// ===================== ADD TO CART =====================

function addToCart(id) {

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  renderCart();
  showToast("Added to your little bag ♡");
}

// ===================== CHANGE QUANTITY =====================

function changeQuantity(id, amount) {

  const item = cart.find(entry => entry.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(entry => entry.id !== id);
  }

  renderCart();
}

// ===================== DISPLAY CART =====================

function renderCart() {

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const total = cart.reduce((sum, item) => {

    const product = products.find(p => p.id === item.id);

    return sum + (product ? product.price * item.quantity : 0);

  }, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(total);

  if (!cart.length) {

    cartItems.innerHTML = `
      <p class="empty-cart">
        Your bag is waiting for something lovely ♡
      </p>
    `;

    return;
  }

  cartItems.innerHTML = cart.map(item => {

    const product = products.find(p => p.id === item.id);

    return `
      <div class="cart-item">

        <div class="cart-item-art">
          <img
            src="${product.image}"
            alt="${product.name}"
            onerror="handleImageError(this)"
          >
        </div>

        <div>

          <h4>${product.name}</h4>

          <small>${formatPrice(product.price)} each</small>

          <div class="quantity">

            <button data-minus="${product.id}">
              −
            </button>

            <span>${item.quantity}</span>

            <button data-plus="${product.id}">
              +
            </button>

          </div>

        </div>

        <button class="remove-item" data-remove="${product.id}">
          Remove
        </button>

      </div>
    `;

  }).join("");
}

// ===================== OPEN AND CLOSE CART =====================

function openCart() {

  cartDrawer.classList.add("open");
  overlay.classList.add("show");

  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {

  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");

  cartDrawer.setAttribute("aria-hidden", "true");
}

// ===================== WHATSAPP ORDERING =====================

function isWhatsAppConfigured() {
  return /^\d{10,15}$/.test(WHATSAPP_NUMBER);
}

function sendWhatsApp(message) {

  if (!isWhatsAppConfigured()) {
    showToast("Check your WhatsApp number in script.js.");
    return;
  }

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

// ===================== PRODUCT BUTTON EVENTS =====================

productGrid.addEventListener("click", event => {

  const button = event.target.closest("[data-add]");

  if (button) {
    addToCart(Number(button.dataset.add));
  }

});

// ===================== CART BUTTON EVENTS =====================

cartItems.addEventListener("click", event => {

  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (plus) {
    changeQuantity(Number(plus.dataset.plus), 1);
  }

  if (minus) {
    changeQuantity(Number(minus.dataset.minus), -1);
  }

  if (remove) {

    cart = cart.filter(
      item => item.id !== Number(remove.dataset.remove)
    );

    renderCart();
  }

});

// ===================== PRODUCT FILTERS =====================

document.getElementById("filters").addEventListener("click", event => {

  const button = event.target.closest("[data-filter]");

  if (!button) return;

  document.querySelectorAll(".filter").forEach(filter => {
    filter.classList.remove("active");
  });

  button.classList.add("active");

  renderProducts(button.dataset.filter);

});

// ===================== CART CONTROLS =====================

document.getElementById("cartOpen").addEventListener("click", openCart);

document.getElementById("cartClose").addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

// ===================== CHECKOUT =====================

document.getElementById("checkoutButton").addEventListener("click", () => {

  if (!cart.length) {
    showToast("Your bag is empty for now ♡");
    return;
  }

  const lines = cart.map(item => {

    const product = products.find(p => p.id === item.id);

    return `• ${product.name} × ${item.quantity} = ${formatPrice(product.price * item.quantity)}`;

  });

  const total = cart.reduce((sum, item) => {

    const product = products.find(p => p.id === item.id);

    return sum + product.price * item.quantity;

  }, 0);

  const message = `
Hi CharmByAnkuu! I'd like to place an order:

${lines.join("\n")}

Subtotal: ${formatPrice(total)}

Please confirm availability, delivery charges and payment details.
`;

  sendWhatsApp(message);

});

// ===================== CUSTOM ORDERS =====================

document.getElementById("customWhatsApp").addEventListener("click", event => {

  event.preventDefault();

  sendWhatsApp(
    "Hi CharmByAnkuu! I'd like to enquire about a custom order. Here is my idea: "
  );

});

// ===================== INSTAGRAM =====================

document.getElementById("instagramLink").href = INSTAGRAM_URL;

// ===================== CURRENT YEAR =====================

document.getElementById("year").textContent =
  new Date().getFullYear();

// ===================== MOBILE MENU =====================

document.getElementById("menuToggle").addEventListener("click", () => {

  document.getElementById("mainNav").classList.toggle("open");

});

document.querySelectorAll("#mainNav a").forEach(link => {

  link.addEventListener("click", () => {

    document.getElementById("mainNav").classList.remove("open");

  });

});

// ===================== INITIALIZE WEBSITE =====================

renderProducts();
renderCart();
