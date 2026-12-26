
/* ========================================
   DANKY OFICINAS - CONFIGURAÇÕES
======================================== */

// IMPORTANTE: coloque o WhatsApp oficial da empresa.
// Formato: código do país + DDD + número, somente números.
const WHATSAPP_NUMBER = "5500000000000";

const products = [
  {
    id: 1,
    name: "Danky Costela",
    category: "Hambúrgueres",
    description: "Pão brioche, 180g de costela desfiada, queijo provolone e cebola crispy.",
    price: 38.90,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=700",
    badge: "EDIÇÃO LIMITADA"
  },
  {
    id: 2,
    name: "Danky Burguer - Campeão de Vendas",
    category: "Hambúrgueres",
    description: "Pão brioche, 2 hambúrgueres bovinos de 100g, cheddar e molho da casa. Acompanha fritas.",
    price: 28.90,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
    badge: "MAIS PEDIDO"
  },
  {
    id: 3,
    name: "Dankerão",
    category: "Hambúrgueres",
    description: "Nossa versão especial. Pão brioche, cebola, picles, 2 burgers bovinos de 100g e queijo.",
    price: 30.90,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=700",
    badge: "DESTAQUE"
  },
  {
    id: 4,
    name: "Bacon Cheese",
    category: "Hambúrgueres",
    description: "Pão brioche, 2 burgers bovinos de 100g, cheddar, bacon, cebola caramelizada, picles e molho da casa.",
    price: 36.90,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=700",
    badge: "MAIS PEDIDO"
  },
  {
    id: 5,
    name: "American BBQ",
    category: "Hambúrgueres",
    description: "Pão brioche, 2 burgers bovinos de 100g, muito cheddar, bacon, cebola crispy, molho barbecue e molho da casa.",
    price: 38.90,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=700",
    badge: "ESPECIAL"
  },
  {
    id: 6,
    name: "Combo Duplo | 2x Danky Burguer",
    category: "Combos",
    description: "2 Danky Burguer. Uma combinação especial para compartilhar.",
    price: 48.99,
    oldPrice: 52.99,
    badge: "MAIS PEDIDO",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=700"
  },
  {
    id: 7,
    name: "Combo Duplo | 2x Bacon Cheese",
    category: "Combos",
    description: "2 Bacon Cheese com muito sabor para compartilhar.",
    price: 67.90,
    oldPrice: 73.90,
    badge: "NOVIDADE",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
  },
  {
    id: 8,
    name: "Dankerão - Promoção",
    category: "Promoções",
    description: "Pão brioche, cebola, picles, 2 burgers bovinos de 100g e queijo.",
    price: 31.90,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=700",
    badge: "OFERTA"
  },
  {
    id: 9,
    name: "Água Mineral sem Gás",
    category: "Bebidas",
    description: "Água mineral sem gás.",
    price: 5.00,
    image: "https://images.unsplash.com/photo-1564419320461-6870880221ad?w=700"
  },
  {
    id: 10,
    name: "Água Mineral com Gás",
    category: "Bebidas",
    description: "Água mineral com gás.",
    price: 5.00,
    image: "https://images.unsplash.com/photo-1564419320461-6870880221ad?w=700"
  },
  {
    id: 11,
    name: "Coca-Cola Lata 350ml",
    category: "Bebidas",
    description: "Lata de 350ml.",
    price: 6.00,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700"
  },
  {
    id: 12,
    name: "Coca-Cola Zero 350ml",
    category: "Bebidas",
    description: "Lata de 350ml.",
    price: 6.00,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700"
  },
  {
    id: 13,
    name: "Coca-Cola 600ml",
    category: "Bebidas",
    description: "Garrafa de 600ml.",
    price: 9.00,
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=700"
  },
  {
    id: 14,
    name: "Coca-Cola Zero 600ml",
    category: "Bebidas",
    description: "Garrafa de 600ml.",
    price: 9.00,
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=700"
  },
  {
    id: 15,
    name: "Sprite Original 350ml",
    category: "Bebidas",
    description: "Lata de 350ml.",
    price: 6.00,
    image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=700"
  },
  {
    id: 16,
    name: "Guaraná Antarctica 350ml",
    category: "Bebidas",
    description: "Lata de 350ml.",
    price: 6.00,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700"
  },
  {
    id: 17,
    name: "Fanta Maracujá 350ml",
    category: "Bebidas",
    description: "Lata de 350ml.",
    price: 6.00,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700",
    unavailable: true
  },
  {
    id: 18,
    name: "Fanta Uva 350ml",
    category: "Bebidas",
    description: "Lata de 350ml.",
    price: 6.00,
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=700"
  }
];

/* ========================================
   ESTADO
======================================== */

let cart = JSON.parse(localStorage.getItem("dankyCart") || "[]");
let activeCategory = "Todos";
let searchTerm = "";
let selectedProduct = null;
let modalQuantity = 1;

/* ========================================
   UTILITÁRIOS
======================================== */

function money(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function saveCart() {
  localStorage.setItem("dankyCart", JSON.stringify(cart));
}

function getProduct(id) {
  return products.find(product => product.id === id);
}

/* ========================================
   EXIBIÇÃO DOS PRODUTOS
======================================== */

function renderProducts() {
  const container = document.getElementById("productSections");
  const empty = document.getElementById("emptyMessage");

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);

    const matchesCategory =
      activeCategory === "Todos" ||
      product.category === activeCategory ||
      (activeCategory === "Mais vendidos" &&
        product.badge === "MAIS PEDIDO");

    return matchesSearch && matchesCategory;
  });

  const groups = [
    { name: "Promoções", emoji: "🔥" },
    { name: "Mais vendidos", emoji: "🏆" },
    { name: "Hambúrgueres", emoji: "🍔" },
    { name: "Combos", emoji: "🍟" },
    { name: "Bebidas", emoji: "🥤" }
  ];

  container.innerHTML = "";

  groups.forEach(group => {
    let items = filtered.filter(product => {
      if (group.name === "Mais vendidos") {
        return product.badge === "MAIS PEDIDO";
      }
      return product.category === group.name;
    });

    if (activeCategory === "Mais vendidos") {
      if (group.name !== "Mais vendidos") return;
    } else if (activeCategory !== "Todos" &&
               group.name !== activeCategory) {
      return;
    }

    if (items.length === 0) return;

    const section = document.createElement("section");
    section.className = "product-section";

    section.innerHTML = `
      <div class="product-section-title">
        <h3>${group.emoji} ${group.name}</h3>
        <span>${items.length} produtos</span>
      </div>
      <div class="products-grid">
        ${items.map(product => createProductCard(product)).join("")}
      </div>
    `;

    container.appendChild(section);
  });

  empty.hidden = filtered.length !== 0;

  document.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => {
      openProduct(Number(card.dataset.id));
    });
  });
}

function createProductCard(product) {
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        ${product.unavailable ? `<span class="product-badge">ESGOTADO</span>` : ""}
      </div>

      <div class="product-info">
        <h4>${product.name}</h4>
        <p>${product.description}</p>

        <div class="product-price-row">
          <div>
            <span class="product-price">${money(product.price)}</span>
            ${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span>` : ""}
          </div>
          <button class="add-icon" aria-label="Adicionar ${product.name}">+</button>
        </div>
      </div>
    </article>
  `;
}

/* ========================================
   BUSCA E CATEGORIAS
======================================== */

document.getElementById("search").addEventListener("input", event => {
  searchTerm = event.target.value.toLowerCase().trim();
  renderProducts();
});

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

/* ========================================
   MODAL DO PRODUTO
======================================== */

function openProduct(id) {
  const product = getProduct(id);

  if (!product || product.unavailable) {
    alert("Este produto está indisponível no momento.");
    return;
  }

  selectedProduct = product;
  modalQuantity = 1;

  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalImage").alt = product.name;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalDescription").textContent = product.description;
  document.getElementById("modalPrice").textContent = money(product.price);
  document.getElementById("modalQuantity").textContent = modalQuantity;
  document.getElementById("productNote").value = "";

  document.getElementById("productModal").classList.add("show");
}

function closeProduct() {
  document.getElementById("productModal").classList.remove("show");
}

function changeModalQuantity(amount) {
  modalQuantity = Math.max(1, modalQuantity + amount);
  document.getElementById("modalQuantity").textContent = modalQuantity;
}

document.getElementById("addProductButton").addEventListener("click", () => {
  if (!selectedProduct) return;

  const note = document.getElementById("productNote").value.trim();

  const existing = cart.find(item =>
    item.id === selectedProduct.id &&
    item.note === note
  );

  if (existing) {
    existing.quantity += modalQuantity;
  } else {
    cart.push({
      id: selectedProduct.id,
      quantity: modalQuantity,
      note
    });
  }

  saveCart();
  renderCart();
  closeProduct();
  openCart();
});

/* ========================================
   CARRINHO
======================================== */

function openCart() {
  document.getElementById("cartPanel").classList.add("show");
  document.getElementById("cartBackdrop").classList.add("show");
}

function closeCart() {
  document.getElementById("cartPanel").classList.remove("show");
  document.getElementById("cartBackdrop").classList.remove("show");
}

function changeCartQuantity(id, note, amount) {
  const item = cart.find(item =>
    item.id === id && item.note === note
  );

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(entry => entry !== item);
  }

  saveCart();
  renderCart();
}

function removeCartItem(id, note) {
  cart = cart.filter(item =>
    !(item.id === id && item.note === note)
  );

  saveCart();
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <span>🛍️</span>
        <h3>Sua sacola está vazia</h3>
        <p>Escolha seus favoritos no cardápio.</p>
      </div>
    `;
  } else {
    container.innerHTML = cart.map(item => {
      const product = getProduct(item.id);

      if (!product) return "";

      const subtotal = product.price * item.quantity;

      total += subtotal;
      count += item.quantity;

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}">
          <div class="cart-item-info">
            <h4>${product.name}</h4>
            <p>${money(subtotal)}</p>
            ${item.note ? `<small>Obs.: ${item.note}</small>` : ""}
            <div class="quantity-controls">
              <button onclick="changeCartQuantity(${item.id}, ${JSON.stringify(item.note)}, -1)">−</button>
              <strong>${item.quantity}</strong>
              <button onclick="changeCartQuantity(${item.id}, ${JSON.stringify(item.note)}, 1)">+</button>
              <button class="remove-item" onclick="removeCartItem(${item.id}, ${JSON.stringify(item.note)})">Excluir</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
}

function checkout() {
  if (cart.length === 0) {
    alert("Adicione algum produto antes de finalizar.");
    return;
  }

  if (!/^\d{12,13}$/.test(WHATSAPP_NUMBER)) {
    alert("Configure o número de WhatsApp da Danky no arquivo script.js.");
    return;
  }

  let message = "🍔 *NOVO PEDIDO - DANKY OFICINAS*\n\n";
  let total = 0;

  cart.forEach(item => {
    const product = getProduct(item.id);
    if (!product) return;

    const subtotal = product.price * item.quantity;
    total += subtotal;

    message += `*${item.quantity}x ${product.name}*\n`;
    message += `Valor: ${money(subtotal)}\n`;

    if (item.note) {
      message += `Observação: ${item.note}\n`;
    }

    message += "\n";
  });

  message += `*TOTAL: ${money(total)}*\n\n`;
  message += "Olá! Gostaria de confirmar meu pedido.";

  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
}

/* ========================================
   FECHAR MODAIS
======================================== */

document.getElementById("productModal").addEventListener("click", event => {
  if (event.target.id === "productModal") {
    closeProduct();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeProduct();
  }
});

/* ========================================
   INICIALIZAÇÃO
======================================== */

renderProducts();
renderCart();
