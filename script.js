const WHATSAPP_NUMBER = "919717534436";

const productSeed = [
  ["photo1.jpeg", "Temple Jewel Silk", "Sarees"],
  ["photo2.jpeg", "Pearl Blush Drape", "Sarees"],
  ["photo3.jpeg", "Rose Atelier Lehenga", "Lehengas"],
  ["photo4 (1).jpeg", "Striped Banarasi Classic", "Sarees"],
  ["photo5.jpeg", "Mint Zari Lehenga", "Lehengas"],
  ["photo6.jpeg", "Cocktail Sequin Sarees", "Bridal"],
  ["photo7.jpeg", "Emerald Floral Saree", "Sarees"],
  ["photo8.jpeg", "Copper Floral Silk", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.06 (3).jpeg", "Mustard Heritage Saree", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.05 (2).jpeg", "Grey Rose Motif Saree", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.06.jpeg", "Black Elephant Weave", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.07 (2).jpeg", "Kota Doria Garden", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.07 (1).jpeg", "Taupe Garden Drape", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.05 (1).jpeg", "Sunlit Bridal Saree", "Bridal"],
  ["WhatsApp Image 2026-05-07 at 22.24.09 (1).jpeg", "Heritage Every Weave", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.02 (1).jpeg", "Fuchsia Floral Suit", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.08 (1).jpeg", "Golden Ceremony Saree", "Bridal"],
  ["WhatsApp Image 2026-05-07 at 22.24.02 (2).jpeg", "Maroon Embroidered Suit", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.08 (2).jpeg", "Riddhi Signature Drape", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.04.jpeg", "Plum Lace Suit Set", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.06 (1).jpeg", "Teal Silk Showcase", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.09 (2).jpeg", "Blue Pink Banarasi", "Bridal"],
  ["WhatsApp Image 2026-05-07 at 22.24.06 (2).jpeg", "Wine Floral Suit", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.03 (1).jpeg", "Wine Block Print Set", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.07.jpeg", "Artisan Block Prints", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.03 (2).jpeg", "Olive Embroidered Suit", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.04 (2).jpeg", "Black Ivory Suit Set", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.03.jpeg", "Indigo Embroidered Suit", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.04 (3).jpeg", "Pink Green Pallu Saree", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.04 (1).jpeg", "Lime Floral Suit", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.08.jpeg", "Rani Striped Saree", "Sarees"],
  ["WhatsApp Image 2026-05-07 at 22.24.09.jpeg", "Blue Festival Saree", "Bridal"],
  ["WhatsApp Image 2026-05-07 at 22.24.09 (3).jpeg", "Pink Brocade Banarasi", "Bridal"],
  ["WhatsApp Image 2026-05-07 at 22.24.02.jpeg", "Rose Occasion Suit", "Suits"],
  ["WhatsApp Image 2026-05-07 at 22.24.05.jpeg", "Elephant Border Weaves", "Sarees"]
];

const categoryCopy = {
  Sarees: "A refined drape with heirloom-inspired detail and a soft festive finish.",
  Bridal: "Statement workmanship for ceremonies, receptions, and grand family occasions.",
  Lehengas: "Rich embroidery and graceful volume designed for celebration dressing.",
  Suits: "Coordinated suit sets with crafted necklines, dupattas, and artisanal accents."
};

const products = productSeed.map(([file, name, category], index) => ({
  id: `p${index + 1}`,
  file,
  name,
  category,
  image: `assets/${file}`,
  description: categoryCopy[category]
}));

const testimonials = [
  {
    quote: "The collection at Riddhi is unmatched in West Vinod Nagar. I found my dream wedding saree here, and the personalized draping service was a lifesaver. A truly luxurious experience.",
    by: "Mrs. Sharma - Press Apartments"
  },
  {
    quote: "Their video shopping experience felt personal and patient. The team showed every border, fabric fall, and blouse option before I decided.",
    by: "Ananya Mehra - East Delhi"
  },
  {
    quote: "Elegant pieces, honest guidance, and beautiful finishing. Riddhi feels like a real couture boutique close to home.",
    by: "Neha Kapoor - West Vinod Nagar"
  }
];

let activeCategory = "All";
let searchTerm = "";
let currentModalProduct = null;
let wishlist = readList("riddhiWishlist");
let cart = readList("riddhiCart");
let recent = readList("riddhiRecent");

const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const productGrid = qs("#productGrid");
const cartButton = qs("#cartButton");
const cartDrawer = qs("#cartDrawer");
const cartItems = qs("#cartItems");
const cartCount = qs("#cartCount");
const quickModal = qs("#quickModal");
const modalImage = qs("#modalImage");
const modalImageWrap = qs("#modalImageWrap");
const modalTitle = qs("#modalTitle");
const modalCategory = qs("#modalCategory");
const modalDesc = qs("#modalDesc");
const modalCart = qs("#modalCart");
const modalWishlist = qs("#modalWishlist");
const relatedList = qs("#relatedList");
const recentStrip = qs("#recentStrip");

document.addEventListener("DOMContentLoaded", init);
window.addEventListener("load", () => hideLoader());
setTimeout(hideLoader, 1200);

function init() {
  setupTheme();
  setupRouting();
  setupNavigation();
  setupScrollEffects();
  setupCursor();
  setupParticles();
  setupReveal();
  setupShop();
  setupModal();
  setupCart();
  setupWhatsApp();
  showPage(getInitialPage(), false);
  renderProducts();
  renderCart();
  renderRecent();
  startTestimonials();
}

function hideLoader() {
  const loader = qs("#pageLoader");
  if (loader) loader.classList.add("hidden");
}

function readList(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function writeList(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getInitialPage() {
  const route = window.location.hash.replace("#", "");
  return route && qs(`[data-page="${route}"]`) ? route : "home";
}

function setupRouting() {
  qsa("[data-route]").forEach((item) => {
    item.addEventListener("click", (event) => {
      event.preventDefault();
      showPage(item.dataset.route);
    });
  });

  window.addEventListener("popstate", () => showPage(getInitialPage(), false));
}

function setupNavigation() {
  const menuToggle = qs("#menuToggle");
  const navMenu = qs("#navMenu");

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  qsa(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function showPage(page, push = true) {
  if (!qs(`[data-page="${page}"]`)) return;

  closeQuickView();
  closeCartDrawer();

  qsa(".page").forEach((section) => {
    section.classList.toggle("active", section.dataset.page === page);
  });

  qsa(".nav-menu a").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === page);
  });

  if (push) history.pushState(null, "", `#${page}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => qsa(".page.active .reveal").forEach((item) => item.classList.add("visible")), 80);
}

function setupTheme() {
  const toggle = qs("#themeToggle");
  const savedTheme = localStorage.getItem("riddhiTheme");

  if (savedTheme === "dark") document.body.classList.add("theme-dark");

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("theme-dark");
    localStorage.setItem("riddhiTheme", document.body.classList.contains("theme-dark") ? "dark" : "light");
  });
}

function setupScrollEffects() {
  const progress = qs("#scrollProgress");
  const header = qs("#siteHeader");
  const fabric = qs(".fabric-layer");
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const percent = height > 0 ? (scrollTop / height) * 100 : 0;
      progress.style.width = `${percent}%`;
      header.classList.toggle("scrolled", scrollTop > 30);
      if (fabric) fabric.style.transform = `translate3d(${scrollTop * 0.015}px, ${scrollTop * -0.01}px, 0)`;
      ticking = false;
    });
  }, { passive: true });
}

function setupCursor() {
  const dot = qs("#cursorDot");
  const ring = qs("#cursorRing");
  if (!window.matchMedia("(pointer: fine)").matches || !dot || !ring) return;

  let lastTrail = 0;

  window.addEventListener("mousemove", (event) => {
    dot.style.left = `${event.clientX}px`;
    dot.style.top = `${event.clientY}px`;
    ring.style.left = `${event.clientX}px`;
    ring.style.top = `${event.clientY}px`;

    const now = Date.now();
    if (now - lastTrail > 65) {
      createTrail(event.clientX, event.clientY);
      lastTrail = now;
    }
  });

  document.addEventListener("mouseover", (event) => {
    if (event.target.closest("a, button, input, textarea")) ring.classList.add("hovering");
  });

  document.addEventListener("mouseout", (event) => {
    if (event.target.closest("a, button, input, textarea")) ring.classList.remove("hovering");
  });
}

function createTrail(x, y) {
  const dot = document.createElement("span");
  dot.className = "trail-dot";
  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 700);
}

function setupParticles() {
  const holder = qs("#particles");
  if (!holder) return;

  for (let index = 0; index < 20; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.bottom = `${Math.random() * 24}%`;
    particle.style.animationDuration = `${7 + Math.random() * 9}s`;
    particle.style.animationDelay = `${Math.random() * 8}s`;
    holder.appendChild(particle);
  }
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });

  qsa(".reveal").forEach((item) => observer.observe(item));
}

function setupShop() {
  const searchInput = qs("#searchInput");
  const tabs = qs("#filterTabs");

  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    renderProducts();
  });

  tabs.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;
    qsa("button", tabs).forEach((item) => item.classList.toggle("active", item === button));
    renderProducts();
  });

  productGrid.addEventListener("click", (event) => {
    const wishlistButton = event.target.closest(".wishlist");
    const actionButton = event.target.closest("[data-action]");
    const card = event.target.closest(".product-card");
    if (!card) return;

    if (wishlistButton) {
      toggleWishlist(card.dataset.id);
      renderProducts();
      return;
    }

    if (!actionButton) return;

    if (actionButton.dataset.action === "quick") openQuickView(card.dataset.id);
    if (actionButton.dataset.action === "cart") addToCart(card.dataset.id, card);
  });
}

function renderProducts() {
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    return matchesCategory && haystack.includes(searchTerm);
  });

  productGrid.innerHTML = filtered.map(productCard).join("") || `<p class="empty-state">No collection pieces matched your search.</p>`;
}

function productCard(product) {
  const liked = wishlist.includes(product.id);
  return `
    <article class="product-card reveal visible" data-id="${product.id}">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async">
        <button class="wishlist ${liked ? "active" : ""}" type="button" aria-label="Add ${product.name} to wishlist">${liked ? "&hearts;" : "&#9825;"}</button>
      </div>
      <div class="product-copy">
        <p class="eyebrow">${product.category}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="card-actions">
          <button type="button" data-action="quick">Quick View</button>
          <button type="button" data-action="cart">Add to Bag</button>
        </div>
      </div>
    </article>
  `;
}

function setupModal() {
  qsa("[data-close-modal]").forEach((item) => item.addEventListener("click", closeQuickView));
  modalCart.addEventListener("click", () => {
    if (currentModalProduct) addToCart(currentModalProduct.id);
  });
  modalWishlist.addEventListener("click", () => {
    if (!currentModalProduct) return;
    toggleWishlist(currentModalProduct.id);
    updateModalWishlist();
    renderProducts();
  });

  modalImageWrap.addEventListener("mousemove", (event) => {
    const rect = modalImageWrap.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    modalImage.style.transformOrigin = `${x}% ${y}%`;
    modalImage.style.transform = "scale(1.45)";
  });

  modalImageWrap.addEventListener("mouseleave", () => {
    modalImage.style.transform = "scale(1)";
    modalImage.style.transformOrigin = "center";
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeQuickView();
      closeCartDrawer();
    }
  });
}

function openQuickView(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  currentModalProduct = product;
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalTitle.textContent = product.name;
  modalCategory.textContent = product.category;
  modalDesc.textContent = product.description;
  renderRelated(product);
  updateModalWishlist();
  addRecent(product.id);
  quickModal.classList.add("open");
  quickModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeQuickView() {
  quickModal.classList.remove("open");
  quickModal.setAttribute("aria-hidden", "true");
  if (!cartDrawer.classList.contains("open")) document.body.classList.remove("no-scroll");
}

function updateModalWishlist() {
  const liked = currentModalProduct && wishlist.includes(currentModalProduct.id);
  modalWishlist.textContent = liked ? "Wishlisted" : "Wishlist";
}

function renderRelated(product) {
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  relatedList.innerHTML = related.map((item) => `
    <button type="button" class="related-thumb" data-related="${item.id}" aria-label="View ${item.name}">
      <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async">
    </button>
  `).join("");

  qsa("[data-related]", relatedList).forEach((button) => {
    button.addEventListener("click", () => openQuickView(button.dataset.related));
  });
}

function toggleWishlist(id) {
  wishlist = wishlist.includes(id) ? wishlist.filter((item) => item !== id) : [...wishlist, id];
  writeList("riddhiWishlist", wishlist);
}

function addRecent(id) {
  recent = [id, ...recent.filter((item) => item !== id)].slice(0, 4);
  writeList("riddhiRecent", recent);
  renderRecent();
}

function renderRecent() {
  const items = (recent.length ? recent : products.slice(0, 4).map((item) => item.id))
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  recentStrip.innerHTML = items.map((item) => `
    <button type="button" class="related-thumb" data-recent="${item.id}" aria-label="Open ${item.name}">
      <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async">
    </button>
  `).join("");

  qsa("[data-recent]", recentStrip).forEach((button) => {
    button.addEventListener("click", () => openQuickView(button.dataset.recent));
  });
}

function setupCart() {
  cartButton.addEventListener("click", openCartDrawer);
  qs("#closeCart").addEventListener("click", closeCartDrawer);
  qs("#checkoutWhatsApp").addEventListener("click", checkoutOnWhatsApp);

  cartItems.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove]");
    if (!remove) return;
    cart = cart.filter((id) => id !== remove.dataset.remove);
    writeList("riddhiCart", cart);
    renderCart();
  });
}

function addToCart(id, card = null) {
  if (!cart.includes(id)) cart = [...cart, id];
  writeList("riddhiCart", cart);
  renderCart();
  if (card) flyToCart(card);
}

function renderCart() {
  cartCount.textContent = String(cart.length);
  const items = cart.map((id) => products.find((product) => product.id === id)).filter(Boolean);

  cartItems.innerHTML = items.length ? items.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async">
      <div>
        <h4>${item.name}</h4>
        <p>${item.category} - Price on request</p>
      </div>
      <button type="button" data-remove="${item.id}" aria-label="Remove ${item.name}">x</button>
    </article>
  `).join("") : `<p class="empty-state">Your bag is waiting for a signature piece.</p>`;
}

function openCartDrawer() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (!quickModal.classList.contains("open")) document.body.classList.remove("no-scroll");
}

function flyToCart(card) {
  const image = qs("img", card);
  const target = cartButton.getBoundingClientRect();
  const source = image.getBoundingClientRect();
  const dot = document.createElement("span");
  dot.className = "fly-dot";
  dot.style.left = `${source.left + source.width / 2}px`;
  dot.style.top = `${source.top + source.height / 2}px`;
  dot.style.setProperty("--fly-x", `${target.left - source.left}px`);
  dot.style.setProperty("--fly-y", `${target.top - source.top}px`);
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 720);
}

function checkoutOnWhatsApp() {
  const items = cart.map((id) => products.find((product) => product.id === id)).filter(Boolean);
  const name = qs("#customerName").value.trim();
  const phone = qs("#customerPhone").value.trim();
  const note = qs("#customerNote").value.trim();
  const productList = items.length ? items.map((item) => `- ${item.name}`).join("\n") : "- I would like styling help";
  const message = [
    "Hello Riddhi Sarees & Garments, I would like to confirm my selected pieces.",
    "",
    productList,
    "",
    name ? `Name: ${name}` : "",
    phone ? `Phone: ${phone}` : "",
    note ? `Note: ${note}` : ""
  ].filter(Boolean).join("\n");

  window.open(whatsAppUrl(message), "_blank", "noopener");
}

function setupWhatsApp() {
  qsa(".whatsapp-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.open(whatsAppUrl(link.dataset.message || "Hello Riddhi Sarees & Garments, I would like to inquire."), "_blank", "noopener");
    });
  });
}

function whatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function startTestimonials() {
  const holder = qs("#testimonialSlider");
  let index = 0;

  const render = () => {
    const item = testimonials[index % testimonials.length];
    holder.innerHTML = `
      <div class="testimonial-slide">
        <p>${item.quote}</p>
        <cite>${item.by}</cite>
      </div>
    `;
    index += 1;
  };

  render();
  setInterval(render, 5200);
}
