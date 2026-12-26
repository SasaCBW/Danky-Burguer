import { auth, db } from "./firebase-config.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  limit
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const $ = (id) => document.getElementById(id);
let products = [];
let orders = [];

const money = (value) => Number(value || 0).toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

let isAdmin = false;

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  try {
    const adminDoc = await getDocs(
      query(collection(db, "admins"))
    );

    isAdmin = adminDoc.docs.some((item) => item.id === user.uid);

    if (!isAdmin) {
      await signOut(auth);
      alert("Esta conta não tem autorização administrativa.");
      window.location.href = "login.html";
      return;
    }

    await loadProducts();
    await loadOrders();
  } catch (error) {
    console.error(error);
    alert("Não foi possível verificar o acesso administrativo. Confira as regras do Firestore.");
    await signOut(auth);
    window.location.href = "login.html";
  }
});

async function loadProducts() {
  const snapshot = await getDocs(collection(db, "products"));
  products = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));

  $("productCount").textContent = products.length;
  renderProducts();
}

function renderProducts() {
  if (!products.length) {
    $("productsTable").innerHTML = '<tr><td colspan="5">Nenhum produto cadastrado.</td></tr>';
    return;
  }

  $("productsTable").innerHTML = products.map((product) => `
    <tr>
      <td>${escapeHTML(product.name)}</td>
      <td>${escapeHTML(product.category)}</td>
      <td>${money(product.price)}</td>
      <td><span class="status ${product.available === false ? "off" : ""}">
        ${product.available === false ? "Indisponível" : "Disponível"}
      </span></td>
      <td>
        <button class="table-action" data-edit="${escapeHTML(product.id)}">Editar</button>
        <button class="table-action" data-toggle="${escapeHTML(product.id)}">
          ${product.available === false ? "Ativar" : "Desativar"}
        </button>
        <button class="table-action delete" data-delete="${escapeHTML(product.id)}">Excluir</button>
      </td>
    </tr>
  `).join("");

  $("productsTable").querySelectorAll("[data-edit]").forEach((button) => {
    button.addEventListener("click", () => editProduct(button.dataset.edit));
  });

  $("productsTable").querySelectorAll("[data-toggle]").forEach((button) => {
    button.addEventListener("click", () => toggleProduct(button.dataset.toggle));
  });

  $("productsTable").querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => removeProduct(button.dataset.delete));
  });
}

function clearForm() {
  $("productForm").reset();
  $("productId").value = "";
  $("productAvailable").checked = true;
  $("productMessage").textContent = "";
  $("saveProductButton").textContent = "SALVAR PRODUTO";
}

function editProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  $("productId").value = id;
  $("productName").value = product.name || "";
  $("productCategory").value = product.category || "";
  $("productPrice").value = product.price ?? "";
  $("productImage").value = product.image || "";
  $("productDescription").value = product.description || "";
  $("productAvailable").checked = product.available !== false;
  $("productFeatured").checked = product.featured === true;
  $("saveProductButton").textContent = "ATUALIZAR PRODUTO";

  $("productForm").scrollIntoView({ behavior: "smooth", block: "center" });
}

async function saveProduct(event) {
  event.preventDefault();
  if (!isAdmin) return;

  const id = $("productId").value;
  const price = Number($("productPrice").value);
  const image = $("productImage").value.trim();

  if (!Number.isFinite(price) || price < 0) {
    $("productMessage").textContent = "Informe um preço válido.";
    return;
  }

  if (image && !/^https?:\/\//i.test(image)) {
    $("productMessage").textContent = "A imagem precisa ser um endereço HTTP ou HTTPS válido.";
    return;
  }

  const data = {
    name: $("productName").value.trim(),
    category: $("productCategory").value.trim(),
    price,
    image,
    description: $("productDescription").value.trim(),
    available: $("productAvailable").checked,
    featured: $("productFeatured").checked
  };

  if (!data.name || !data.category) {
    $("productMessage").textContent = "Preencha o nome e a categoria.";
    return;
  }

  const button = $("saveProductButton");
  button.disabled = true;
  $("productMessage").textContent = "Salvando...";

  try {
    if (id) {
      await updateDoc(doc(db, "products", id), data);
    } else {
      await addDoc(collection(db, "products"), data);
    }

    $("productMessage").textContent = "Produto salvo com sucesso.";
    clearForm();
    await loadProducts();
  } catch (error) {
    console.error(error);
    $("productMessage").textContent = "Não foi possível salvar. Verifique as permissões do Firestore.";
  } finally {
    button.disabled = false;
  }
}

async function toggleProduct(id) {
  if (!isAdmin) return;
  const product = products.find((item) => item.id === id);
  if (!product) return;

  try {
    await updateDoc(doc(db, "products", id), {
      available: product.available === false
    });
    await loadProducts();
  } catch (error) {
    console.error(error);
    alert("Não foi possível alterar a disponibilidade.");
  }
}

async function removeProduct(id) {
  if (!isAdmin || !confirm("Tem certeza de que deseja excluir este produto?")) return;

  try {
    await deleteDoc(doc(db, "products", id));
    await loadProducts();
  } catch (error) {
    console.error(error);
    alert("Não foi possível excluir o produto.");
  }
}

async function loadOrders() {
  const snapshot = await getDocs(
    query(collection(db, "orders"), orderBy("createdAt", "desc"), limit(100))
  );

  orders = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));

  $("orderCount").textContent = orders.length;
  $("newOrderCount").textContent = orders.filter((item) => item.status === "novo").length;

  renderOrders();
}

function renderOrders() {
  if (!orders.length) {
    $("ordersList").innerHTML = "<p>Nenhum pedido recebido ainda.</p>";
    return;
  }

  $("ordersList").innerHTML = orders.map((order) => {
    const items = Array.isArray(order.items) ? order.items : [];
    const date = order.createdAt?.toDate
      ? order.createdAt.toDate().toLocaleString("pt-BR")
      : "Data não disponível";

    return `
      <article class="order-card">
        <div class="order-top">
          <div>
            <h3>${escapeHTML(order.customerName || "Cliente")}</h3>
            <p>${escapeHTML(order.customerPhone || "")} · ${escapeHTML(date)}</p>
          </div>
          <p class="order-total">${money(order.total)}</p>
        </div>
        <p><strong>Endereço:</strong> ${escapeHTML(order.customerAddress || "")}</p>
        <p><strong>Observações:</strong> ${escapeHTML(order.notes || "Nenhuma")}</p>
        <ul>
          ${items.map((item) => `
            <li>${Number(item.quantity) || 0}x ${escapeHTML(item.name)} — ${money(item.price)}</li>
          `).join("")}
        </ul>
        <div class="order-status">
          <label for="status-${escapeHTML(order.id)}">Status:</label>
          <select id="status-${escapeHTML(order.id)}">
            ${["novo", "em preparo", "pronto", "concluído", "cancelado"].map((status) => `
              <option value="${status}" ${order.status === status ? "selected" : ""}>${status}</option>
            `).join("")}
          </select>
          <button data-save-status="${escapeHTML(order.id)}">ATUALIZAR STATUS</button>
        </div>
      </article>
    `;
  }).join("");

  $("ordersList").querySelectorAll("[data-save-status]").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.saveStatus;
      const status = $(`status-${id}`).value;

      try {
        await updateDoc(doc(db, "orders", id), { status });
        await loadOrders();
      } catch (error) {
        console.error(error);
        alert("Não foi possível atualizar o pedido.");
      }
    });
  });
}

$("productForm").addEventListener("submit", saveProduct);
$("cancelEditButton").addEventListener("click", clearForm);
$("refreshOrdersButton").addEventListener("click", loadOrders);

$("logoutButton").addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});
