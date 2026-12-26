import { db } from "./firebase-config.js";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const $ = (id) => document.getElementById(id);

let products = [];
let cart = JSON.parse(localStorage.getItem("dankyCart") || "[]");
let selectedCategory = "Todos";

const money = (value) =>
  Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

function safeImage(url) {
  if (typeof url !== "string" || !/^https?:\/\//i.test(url)) return "";
  try {
    const parsed = new URL(url);
    return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : "";
  } catch {
    return "";
  }
}

async function loadProducts() {
  const grid = $("productGrid");
  grid.innerHTML = '<p class="loading-message">Carregando cardápio...</p>';

  try {
    const snapshot = await getDocs(collection(db, "products"));

    products = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .filter((product) => product.available !== false)
      .filter((product) =>
        product.name &&
        typeof product.price === "number" &&
        Number.isFinite(product.price) &&
        product.price >= 0
      );

    renderCategories();
    renderProducts();
    renderCart();
  } catch (error) {
    console.error("Erro ao carregar produtos:", error);
    grid.innerHTML = '<p class="empty-products">Não foi possível carregar o cardápio. Tente novamente mais tarde.</p>';
  }
}

function renderCategories() {
  const categories = [
    "Todos",
    ...new Set(products.map((p) => p.category).filter(Boolean))
  ];

  $("categoryList").innerHTML = categories.map((category) => `
    <button class="category ${category === selectedCategory ? "active" : ""}"
      data-category="${escapeHTML(category)}">
      ${escapeHTML(category)}
    </button>
  `).join("");

  $("categoryList").querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

function renderProducts() {
  const query = $("searchInput").value.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "Todos" || product.category === selectedCategory;

    const matchesSearch =
      `${product.name} ${product.description || ""}`.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    $("productGrid").innerHTML =
      '<p class="empty-products">Nenhum produto encontrado.</p>';
    return;
  }

  $("productGrid").innerHTML = filtered.map((product) => {
    const image = safeImage(product.image);

    return `
      <article class="product-card">
        <div class="product-image">
          ${image
            ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(product.name)}" loading="lazy">`
            : ""}
          ${product.featured ? '<span class="featured-tag">DESTAQUE</span>' : ""}
        </div>
        <div class="product-info">
          <h3>${escapeHTML(product.name)}</h3>
          <p>${escapeHTML(product.description || "")}</p>
          <div class="product-bottom">
            <span class="product-price">${money(product.price)}</span>
            <button class="add-button" data-add="${escapeHTML(product.id)}"
              aria-label="Adicionar ${escapeHTML(product.name)}">+</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  $("productGrid").querySelectorAll("[data-add]").forEach((button) => {
    button.addEventListener("click", () => addToCart(button.dataset.add));
  });
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });

  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem("dankyCart", JSON.stringify(cart));
}

function cartDetails() {
  return cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      return { ...product, quantity: item.quantity };
    })
    .filter(Boolean);
}

function renderCart() {
  const items = cartDetails();
  const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  $("cartCount").textContent = quantity;
  $("cartTotal").textContent = money(total);

  if (!items.length) {
    $("cartItems").innerHTML = '<p class="empty-cart">Seu carrinho está vazio.</p>';
    return;
  }

  $("cartItems").innerHTML = items.map((item) => `
    <div class="cart-row">
      <div>
        <h4>${escapeHTML(item.name)}</h4>
        <small>${money(item.price)} cada</small>
      </div>
      <div class="quantity-controls">
        <button data-minus="${escapeHTML(item.id)}" aria-label="Diminuir">−</button>
        <span>${item.quantity}</span>
        <button data-plus="${escapeHTML(item.id)}" aria-label="Aumentar">+</button>
      </div>
    </div>
  `).join("");

  $("cartItems").querySelectorAll("[data-minus]").forEach((button) => {
    button.addEventListener("click", () => changeQuantity(button.dataset.minus, -1));
  });

  $("cartItems").querySelectorAll("[data-plus]").forEach((button) => {
    button.addEventListener("click", () => changeQuantity(button.dataset.plus, 1));
  });
}

function changeQuantity(id, amount) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;

  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== id);

  saveCart();
  renderCart();
}

function openCart() {
  $("cartDrawer").classList.add("open");
  $("overlay").classList.add("visible");
}

function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("overlay").classList.remove("visible");
}

function openCheckout() {
  if (!cartDetails().length) {
    alert("Adicione pelo menos um produto ao carrinho.");
    return;
  }

  closeCart();
  $("checkoutModal").classList.add("open");
  $("checkoutModal").setAttribute("aria-hidden", "false");
}

function closeCheckout() {
  $("checkoutModal").classList.remove("open");
  $("checkoutModal").setAttribute("aria-hidden", "true");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

async function submitOrder(event) {
  event.preventDefault();

  const button = $("sendOrderButton");
  const message = $("formMessage");
  const items = cartDetails();

  if (!items.length) {
    message.textContent = "Seu carrinho está vazio.";
    return;
  }

  const name = $("customerName").value.trim();
  const phone = $("customerPhone").value.trim();
  const address = $("customerAddress").value.trim();
  const notes = $("customerNotes").value.trim();

  if (!name || !phone || !address) {
    message.textContent = "Preencha seu nome, telefone e endereço.";
    return;
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  button.disabled = true;
  button.textContent = "ENVIANDO...";
  message.textContent = "";

  try {
    await addDoc(collection(db, "orders"), {
      customerName: name,
      customerPhone: phone,
      customerAddress: address,
      notes,
      items: items.map((item) => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total,
      status: "novo",
      createdAt: serverTimestamp()
    });

    cart = [];
    saveCart();
    renderCart();
    $("checkoutForm").reset();
    message.textContent = "Pedido enviado! A Danky recebeu sua solicitação.";
    button.textContent = "PEDIDO ENVIADO";

    setTimeout(() => {
      closeCheckout();
      button.disabled = false;
      button.textContent = "ENVIAR PEDIDO";
      message.textContent = "";
    }, 2500);
  } catch (error) {
    console.error("Erro ao enviar pedido:", error);
    message.textContent = "Não foi possível enviar. Confira sua conexão e tente novamente.";
    button.disabled = false;
    button.textContent = "TENTAR NOVAMENTE";
  }
}

$("openCart").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("overlay").addEventListener("click", closeCart);
$("checkoutButton").addEventListener("click", openCheckout);
$("closeCheckout").addEventListener("click", closeCheckout);
$("checkoutForm").addEventListener("submit", submitOrder);
$("searchInput").addEventListener("input", renderProducts);
$("year").textContent = new Date().getFullYear();

loadProducts();
