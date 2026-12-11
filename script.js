/* =========================================================
   Mariam's Modest Wear: script.js
   Milestone 6: shop data (variables, object, array of products)
   Milestone 7: meaningful interaction
     - Mobile menu          - Product list built by renderServices()
     - Category & occasion filters
     - Shopping cart with WhatsApp checkout
     - Contact form (saveMessage) and review form with validation
   Milestone 10: Supabase database
     - Products load from the "services" table (with loading and error states)
     - Contact form saves to the "messages" table
     - Reviews load from and save to the "reviews" table
   ========================================================= */


// ---------- 0. SUPABASE CONNECTION ----------
// Only the Project URL and the PUBLISHABLE key go here. Both are safe to be public:
// Row Level Security (RLS) in the database decides what visitors may do.
// Never put the secret key or the database password in this file.
const SUPABASE_URL = "https://ahwmjmldlmyqekoyvvhw.supabase.co";
const SUPABASE_KEY = "sb_publishable_4EcE3HtQK9UPsFooeqKa9A_fr4bBSuX";

// window.supabase comes from the Supabase library loaded in index.html
const supabaseClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;


// ---------- 1. CONNECTION CHECK ----------
// If you see this message in the Console, script.js is linked correctly.
console.log("script.js is connected. Welcome to Mariam's Modest Wear!");


// ---------- 2. VARIABLES: basic shop information ----------
// const = a value that will not change
const businessName = "Mariam's Modest Wear";
const tagline = "Modest in every detail. Elegant at every moment.";
const currency = "NLe";

// An OBJECT groups related information together using key: value pairs
const contactInfo = {
  phone: "072 320 584",
  whatsapp: "23272320584",          // used to build WhatsApp links (232 = Sierra Leone)
  email: "mariamdollymanskhanu@gmail.com",
  location: "Mongegba Garage, off Grafton, Freetown",
  payment: ["Orange Money", "Afrimoney", "Cash"]
};


// ---------- 3. ARRAY OF OBJECTS: backup copy of all products ----------
// An ARRAY is a list. Each item in this list is an OBJECT describing one product.
// Since Milestone 10 the real list comes from the Supabase "services" table.
// This copy is only used if the database cannot be reached, so the shop never shows a blank page.
const backupProducts = [
  {
    id: 1,
    name: "Safiya Gold-Trim Abaya",
    category: "Abayas",
    occasions: ["Eid", "Weddings"],
    price: 1250,
    image: "images/safiya-abaya.jpg",
    alt: "Olive green open abaya with gold heart-shaped trim on the front and sleeves",
    description: "Olive open abaya with hand-finished gold trim. Perfect for Eid and weddings.",
    featured: true
  },
  {
    id: 2,
    name: "Amira Embroidered Blush Abaya",
    category: "Abayas",
    occasions: ["Weddings", "Eid"],
    price: 1150,
    image: "images/amira-abaya.jpg",
    alt: "Blush pink belted abaya with delicate embroidery and a flowing skirt",
    description: "Soft blush chiffon with floral embroidery and a tie belt. Made for special days.",
    featured: true
  },
  {
    id: 3,
    name: "Khadija Paisley Abaya",
    category: "Abayas",
    occasions: ["Iftar", "Eid"],
    price: 950,
    image: "images/khadija-kaftan.jpg",
    alt: "Mauve paisley open abaya worn over a white dress, with a cream clutch bag",
    description: "Soft mauve paisley woven fabric over a white inner dress, graceful for Iftar and Eid.",
    featured: true
  },
  {
    id: 4,
    name: "Sumayyah Work Set",
    category: "Tops & Sets",
    occasions: ["Work"],
    price: 850,
    image: "images/sumayyah-set.jpg",
    position: "top",
    alt: "Brown peplum blouse with a gold brooch worn with beige wide-leg trousers",
    description: "Brown peplum blouse with a gold brooch and beige wide-leg trousers.",
    featured: true
  },
  {
    id: 5,
    name: "Noor Scalloped Black Abaya",
    category: "Abayas",
    occasions: ["Everyday", "Work"],
    price: 700,
    image: "images/noor-abaya.jpg",
    alt: "Black abaya with white scalloped trim down the front and on the sleeves",
    description: "A timeless black abaya with delicate white scalloped trim.",
    featured: false
  },
  {
    id: 6,
    name: "Yasmin Mint Satin Abaya",
    category: "Abayas",
    occasions: ["Eid", "Weddings"],
    price: 1100,
    image: "images/yasmin-abaya.jpg",
    alt: "Mint satin open abaya with sparkling silver trim and ruffled cuffs",
    description: "Mint satin with sparkling silver trim and ruffled cuffs.",
    featured: false
  },
  {
    id: 7,
    name: "Zainab Satin Blouse",
    category: "Tops & Sets",
    occasions: ["Work"],
    price: 380,
    image: "images/zainab-blouse.jpg",
    alt: "Champagne satin blouse with long sleeves and a pleated neckline",
    description: "Champagne satin blouse with full sleeves, polished for the office.",
    featured: false
  },
  {
    id: 8,
    name: "Iman Pinstripe Linen Set",
    category: "Tops & Sets",
    occasions: ["College", "Everyday"],
    price: 450,
    image: "images/iman-shirt.jpg",
    position: "top",
    alt: "Cream pinstripe linen top and matching wide-leg trousers with a beige hijab",
    description: "Breathable linen top and wide trousers for easy, modest days.",
    featured: false
  },
  {
    id: 9,
    name: "Premium Jersey Hijab",
    category: "Hijabs",
    occasions: ["Everyday", "College", "Work"],
    price: 120,
    image: "images/jersey-hijab.jpg",
    alt: "Jersey hijabs in navy, maroon, mauve and beige",
    description: "Soft, stretchy jersey that stays in place all day.",
    featured: false
  },
  {
    id: 10,
    name: "Soft Chiffon Hijab",
    category: "Hijabs",
    occasions: ["Weddings", "Eid"],
    price: 100,
    image: "images/chiffon-hijab.jpg",
    alt: "Folded hijabs in many colours arranged in baskets",
    description: "Light chiffon in many colours, elegant for special occasions.",
    featured: false
  },
  {
    id: 11,
    name: "Hijab Essentials Kit",
    category: "Accessories",
    occasions: ["Everyday"],
    price: 75,
    image: "images/hijab-kit.jpg",
    alt: "Hijab essentials: satin scrunchie, undercap, loop pin, hijab magnets and pins",
    description: "Satin scrunchie, undercap, loop pin, magnets and pins.",
    featured: false
  },
  {
    id: 12,
    name: "Hafsa Tiered Skirt Set",
    category: "Tops & Sets",
    occasions: ["Everyday", "College"],
    price: 550,
    image: "images/hafsa-set.jpg",
    alt: "Chocolate brown button-up shirt with a matching tiered maxi skirt and brown hijab",
    description: "Chocolate brown shirt with a matching tiered maxi skirt.",
    featured: false
  }
];


// The list the page actually uses. It is filled by loadServices() below.
let products = backupProducts;


// ---------- 4. HELPER FUNCTIONS ----------

// Makes text safe to put inside HTML (stops anyone injecting code)
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

// Turns a number into a price, e.g. 1250 -> "NLe 1,250"
function formatPrice(amount) {
  return currency + " " + amount.toLocaleString("en-US");
}

// Finds one product in the array by its id
function findProduct(id) {
  return products.find(function (product) {
    return product.id === id;
  });
}


/* =========================================================
   5. PAGE ELEMENTS: grab the HTML parts we need once
   ========================================================= */
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

const productList = document.getElementById("product-list");
const filterButtons = document.querySelectorAll(".filter-btn");
const occasionTiles = document.querySelectorAll(".occasion-tile");
const filterNote = document.getElementById("filter-note");
const occasionName = document.getElementById("occasion-name");
const clearOccasionBtn = document.getElementById("clear-occasion");

const cartBtn = document.getElementById("cart-btn");
const cartCount = document.getElementById("cart-count");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartClose = document.getElementById("cart-close");
const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const toast = document.getElementById("toast");

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const reviewForm = document.getElementById("review-form");
const reviewStatus = document.getElementById("review-status");
const reviewsList = document.getElementById("reviews-list");
const ratingAverage = document.getElementById("rating-average");
const ratingStars = document.getElementById("rating-stars");
const ratingCount = document.getElementById("rating-count");


/* =========================================================
   6. MOBILE MENU: the ☰ button opens and closes the menu
   ========================================================= */
function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");   // add or remove the "open" class
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the menu after a link is tapped
mainNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", closeMenu);
});


/* =========================================================
   7. renderServices(): builds a product card for each item
   ========================================================= */
function renderServices(list) {
  productList.innerHTML = "";   // clear old cards

  if (list.length === 0) {
    productList.innerHTML = '<p class="empty-message">No pieces match this choice yet. Try another category.</p>';
    return;
  }

  list.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";
    const imageClass = product.position ? "pos-" + product.position : "";

    card.innerHTML = `
      <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.alt)}" class="${imageClass}" loading="lazy">
      <div class="card-body">
        <p class="card-category">${escapeHTML(product.category)}</p>
        <h3>${escapeHTML(product.name)}</h3>
        <p class="price">${formatPrice(product.price)}</p>
        <button type="button" class="btn btn-small add-to-cart" data-id="${product.id}">Add to Cart</button>
      </div>
    `;
    productList.appendChild(card);
  });
}


/* =========================================================
   7b. loadServices(): get the products from Supabase
   ========================================================= */

// Stops waiting after a few seconds, so customers never stare at "Loading…" for long
function withTimeout(promise, milliseconds) {
  const timer = new Promise(function (resolve, reject) {
    setTimeout(function () {
      reject(new Error("The database took too long to answer"));
    }, milliseconds);
  });
  return Promise.race([promise, timer]);
}

// Turns one database row into the product shape the page uses
function rowToProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    occasions: row.occasions || [],
    price: Number(row.price_nle),
    image: row.image_url,
    alt: row.alt_text,
    description: row.description,
    featured: row.is_featured,
    position: row.image_position
  };
}

async function loadServices() {
  // LOADING STATE: shown while we wait for the database
  productList.innerHTML = '<p class="loading-message">Loading collection…</p>';

  try {
    if (!supabaseClient) throw new Error("Supabase library did not load");

    const { data, error } = await withTimeout(
      supabaseClient.from("services").select("*").order("id"),
      4000
    );

    if (error) throw error;
    if (!data || data.length === 0) throw new Error("No products found in the database");

    products = data.map(rowToProduct);
    console.log("Loaded " + products.length + " products from Supabase.");
  } catch (error) {
    // ERROR STATE: tell the customer, then show the saved backup list
    console.error("Could not load products from Supabase:", error.message);
    products = backupProducts;
    showToast("We couldn't reach our live catalogue, so we're showing our saved collection.");
  }

  showProducts();
  updateCart();
}


/* =========================================================
   8. FILTERS: by category (buttons) and by occasion (tiles)
   ========================================================= */
let activeCategory = "All";
let activeOccasion = "";

function showProducts() {
  let list = products;

  if (activeCategory !== "All") {
    list = list.filter(function (product) {
      return product.category === activeCategory;
    });
  }

  if (activeOccasion !== "") {
    list = list.filter(function (product) {
      return product.occasions.includes(activeOccasion);
    });
    occasionName.textContent = activeOccasion;
    filterNote.hidden = false;
  } else {
    filterNote.hidden = true;
  }

  renderServices(list);
}

function setActiveButton(category) {
  filterButtons.forEach(function (button) {
    const isActive = button.dataset.category === category;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive);
  });
}

// Category buttons: All, Abayas, Tops & Sets, Hijabs, Accessories
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    activeCategory = button.dataset.category;
    setActiveButton(activeCategory);
    showProducts();
  });
});

// Occasion tiles: Weddings, Eid, Iftar, Work, College, Everyday
// (the link itself scrolls down to the Collection)
occasionTiles.forEach(function (tile) {
  tile.addEventListener("click", function () {
    activeOccasion = tile.dataset.occasion;
    activeCategory = "All";
    setActiveButton("All");
    showProducts();
  });
});

clearOccasionBtn.addEventListener("click", function () {
  activeOccasion = "";
  showProducts();
});


/* =========================================================
   9. SHOPPING CART
   The cart is a list like [{ id: 1, qty: 2 }].
   It is saved in the browser (localStorage) so it stays after a refresh.
   ========================================================= */
let cart = loadCart();

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("mmw-cart")) || [];
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("mmw-cart", JSON.stringify(cart));
  } catch (error) {
    // If the browser blocks storage, the cart still works until refresh
  }
}

function addToCart(id) {
  const product = findProduct(id);
  if (!product) return;

  const item = cart.find(function (cartItem) {
    return cartItem.id === id;
  });

  if (item) {
    item.qty = item.qty + 1;
  } else {
    cart.push({ id: id, qty: 1 });
  }

  saveCart();
  updateCart();
  showToast(product.name + " added to your cart");
}

function changeQuantity(id, change) {
  const item = cart.find(function (cartItem) {
    return cartItem.id === id;
  });
  if (!item) return;

  item.qty = item.qty + change;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(function (cartItem) {
    return cartItem.id !== id;
  });
  saveCart();
  updateCart();
}

function getCartTotal() {
  let total = 0;
  cart.forEach(function (item) {
    const product = findProduct(item.id);
    if (product) total = total + product.price * item.qty;
  });
  return total;
}

// Redraws the cart: counter badge, item list, total and checkout button
function updateCart() {
  let itemCount = 0;
  cart.forEach(function (item) {
    itemCount = itemCount + item.qty;
  });
  cartCount.textContent = itemCount;

  cartItems.innerHTML = "";
  cart.forEach(function (item) {
    const product = findProduct(item.id);
    if (!product) return;

    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <img src="${escapeHTML(product.image)}" alt="">
      <div class="cart-item-info">
        <p class="cart-item-name">${escapeHTML(product.name)}</p>
        <p class="cart-item-price">${formatPrice(product.price)}</p>
        <div class="qty-controls">
          <button type="button" data-action="decrease" data-id="${product.id}" aria-label="Remove one ${product.name}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-action="increase" data-id="${product.id}" aria-label="Add one more ${product.name}">+</button>
        </div>
      </div>
      <button type="button" class="cart-remove" data-action="remove" data-id="${product.id}">Remove</button>
    `;
    cartItems.appendChild(li);
  });

  cartEmpty.hidden = cart.length > 0;
  cartTotal.textContent = formatPrice(getCartTotal());
  checkoutBtn.disabled = cart.length === 0;
}

// One listener for ALL "Add to Cart" buttons, including cards made by JavaScript
document.addEventListener("click", function (event) {
  const button = event.target.closest(".add-to-cart");
  if (button) {
    addToCart(Number(button.dataset.id));
  }
});

// +, − and Remove buttons inside the cart
cartItems.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  const id = Number(button.dataset.id);
  if (button.dataset.action === "increase") changeQuantity(id, 1);
  if (button.dataset.action === "decrease") changeQuantity(id, -1);
  if (button.dataset.action === "remove") removeFromCart(id);
});

// Open and close the cart drawer
function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
  cartClose.focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;
  cartBtn.focus();
}

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});

// Checkout: builds the order message and opens WhatsApp
checkoutBtn.addEventListener("click", function () {
  let message = "Hello Mariam, I would like to order:\n";
  cart.forEach(function (item) {
    const product = findProduct(item.id);
    message += "- " + product.name + " x" + item.qty + " = " + formatPrice(product.price * item.qty) + "\n";
  });
  message += "Total: " + formatPrice(getCartTotal()) + "\n\n";
  message += "My name:\nSize:\nDelivery address (or pickup):";

  const url = "https://wa.me/" + contactInfo.whatsapp + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank");
});

// Small pop-up message at the bottom of the screen
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2500);
}


/* =========================================================
   10. FORM HELPERS: show success or error messages
   ========================================================= */
function showStatus(element, text, type) {
  element.textContent = text;
  element.className = "form-status " + type;   // "success" or "error"
}

function markField(field, isValid) {
  field.classList.toggle("invalid", !isValid);
  field.setAttribute("aria-invalid", !isValid);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Sierra Leone numbers: 9 digits starting with 0 (072 320 584)
// or 11 digits starting with 232 (+232 72 320 584)
function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, "");   // keep numbers only
  return /^0\d{8}$/.test(digits) || /^232\d{8}$/.test(digits);
}


/* =========================================================
   11. CONTACT FORM: check the fields, then saveMessage()
   ========================================================= */
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  const nameField = document.getElementById("full-name");
  const phoneField = document.getElementById("phone");
  const emailField = document.getElementById("email");
  const messageField = document.getElementById("message");

  const data = {
    full_name: nameField.value.trim(),
    phone: phoneField.value.trim(),
    email: emailField.value.trim(),
    interest: document.getElementById("interest").value,
    message: messageField.value.trim()
  };

  const nameOk = data.full_name.length >= 2;
  const phoneOk = isValidPhone(data.phone);
  const emailOk = data.email === "" || isValidEmail(data.email);   // email is optional
  const messageOk = data.message.length >= 10;

  markField(nameField, nameOk);
  markField(phoneField, phoneOk);
  markField(emailField, emailOk);
  markField(messageField, messageOk);

  if (!nameOk) return showStatus(formStatus, "Please enter your full name.", "error");
  if (!phoneOk) return showStatus(formStatus, "Please enter a valid Sierra Leone number, e.g. 076 123 456.", "error");
  if (!emailOk) return showStatus(formStatus, "Please check your email address, or leave it empty.", "error");
  if (!messageOk) return showStatus(formStatus, "Please write a short message (at least 10 characters).", "error");

  saveMessage(data);
});

// saveMessage(): sends the message to the Supabase "messages" table,
// then shows a thank-you message (or a clear error if it fails)
async function saveMessage(data) {
  const sendButton = contactForm.querySelector('button[type="submit"]');
  sendButton.disabled = true;
  sendButton.textContent = "Sending…";
  showStatus(formStatus, "Sending your message…", "info");

  try {
    if (!supabaseClient) throw new Error("Supabase library did not load");

    const { error } = await supabaseClient.from("messages").insert({
      full_name: data.full_name,
      phone: data.phone,
      email: data.email === "" ? null : data.email,
      interest: data.interest,
      message: data.message
    });

    if (error) throw error;

    const firstName = data.full_name.split(" ")[0];
    showStatus(formStatus, "Thank you, " + firstName + "! Mariam will reply on WhatsApp within 24 hours.", "success");
    contactForm.reset();
  } catch (error) {
    console.error("Message not saved:", error.message);
    showStatus(formStatus, "Sorry, your message could not be sent right now. Please try again or chat with us on WhatsApp.", "error");
  } finally {
    sendButton.disabled = false;
    sendButton.textContent = "Send Message";
  }
}


/* =========================================================
   12. REVIEWS: check the form, show the review and the average
   ========================================================= */
let reviews = [];   // filled from the Supabase "reviews" table by loadReviews()

function renderReviews() {
  if (reviews.length === 0) {
    ratingAverage.textContent = "0.0";
    ratingStars.textContent = "☆☆☆☆☆";
    ratingCount.textContent = "No reviews yet";
    reviewsList.innerHTML = '<p class="no-reviews">Bought from Mariam\'s? Be the first to share your experience.</p>';
    return;
  }

  // Average rating, e.g. 4.7
  let sum = 0;
  reviews.forEach(function (review) {
    sum = sum + review.rating;
  });
  const average = sum / reviews.length;
  const rounded = Math.round(average);

  ratingAverage.textContent = average.toFixed(1);
  ratingStars.textContent = "★".repeat(rounded) + "☆".repeat(5 - rounded);
  ratingCount.textContent = "Based on " + reviews.length + (reviews.length === 1 ? " review" : " reviews");

  // List of reviews (textContent keeps customer text safe: no code can run)
  reviewsList.innerHTML = "";
  reviews.forEach(function (review) {
    const card = document.createElement("div");
    card.className = "review-card";

    const stars = document.createElement("p");
    stars.className = "review-stars";
    stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

    const comment = document.createElement("p");
    comment.className = "review-comment";
    comment.textContent = "“" + review.comment + "”";

    const author = document.createElement("p");
    author.className = "review-author";
    author.textContent = "— " + review.customer_name + (review.product_name ? ", " + review.product_name : "");

    card.append(stars, comment, author);
    reviewsList.appendChild(card);
  });
}

reviewForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameField = document.getElementById("review-name");
  const commentField = document.getElementById("review-comment");
  const checkedStar = reviewForm.querySelector('input[name="rating"]:checked');

  const review = {
    customer_name: nameField.value.trim(),
    rating: checkedStar ? Number(checkedStar.value) : 0,
    product_name: document.getElementById("review-product").value.trim(),
    comment: commentField.value.trim()
  };

  const nameOk = review.customer_name.length >= 2;
  const commentOk = review.comment.length >= 10;
  markField(nameField, nameOk);
  markField(commentField, commentOk);

  if (!nameOk) return showStatus(reviewStatus, "Please enter your name.", "error");
  if (review.rating === 0) return showStatus(reviewStatus, "Please choose a star rating.", "error");
  if (!commentOk) return showStatus(reviewStatus, "Please write a short review (at least 10 characters).", "error");

  saveReview(review);
});

// loadReviews(): gets the latest reviews from Supabase (newest first)
async function loadReviews() {
  try {
    if (!supabaseClient) throw new Error("Supabase library did not load");

    const { data, error } = await withTimeout(
      supabaseClient
        .from("reviews")
        .select("customer_name, rating, product_name, comment, created_at")
        .order("created_at", { ascending: false })
        .limit(20),
      4000
    );

    if (error) throw error;
    reviews = data || [];
  } catch (error) {
    console.error("Could not load reviews:", error.message);
    ratingCount.textContent = "Reviews are unavailable right now";
    return;   // keep the message instead of "No reviews yet"
  }
  renderReviews();
}

// saveReview(): saves a new review to Supabase, then shows it at the top
async function saveReview(review) {
  const submitButton = reviewForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Submitting…";

  try {
    if (!supabaseClient) throw new Error("Supabase library did not load");

    const { error } = await supabaseClient.from("reviews").insert({
      customer_name: review.customer_name,
      rating: review.rating,
      product_name: review.product_name === "" ? null : review.product_name,
      comment: review.comment
    });

    if (error) throw error;

    reviews.unshift(review);   // newest first
    renderReviews();
    showStatus(reviewStatus, "Thank you for your review, " + review.customer_name + "!", "success");
    reviewForm.reset();
  } catch (error) {
    console.error("Review not saved:", error.message);
    showStatus(reviewStatus, "Sorry, your review could not be saved right now. Please try again later.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit Review";
  }
}


/* =========================================================
   13. START: build the page when it loads
   ========================================================= */
updateCart();      // show any items already in the cart
loadServices();    // get products from Supabase
loadReviews();     // get reviews from Supabase