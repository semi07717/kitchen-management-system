import { db } from "./firebase-config.js";
import { RESTAURANT_INFO, INITIAL_STOCK, SEED_MENU_ITEMS } from "./seed-data.js";
import {
  collection,
  doc,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Restaurant header
document.getElementById("rest-name").textContent = RESTAURANT_INFO.name;
document.getElementById("rest-desc").textContent =
  `${RESTAURANT_INFO.cuisine} — ${RESTAURANT_INFO.description}`;

let menuItems = [];
let stockItems = [];
let orders = [];

// Tabs
document.querySelectorAll("nav button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("nav button").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Idempotent Load Data (no duplicates, never resets existing stock quantities)
const loadDataBtn = document.getElementById("load-data-btn");
const seedStatus = document.getElementById("seed-status");

loadDataBtn.addEventListener("click", async () => {
  loadDataBtn.disabled = true;
  seedStatus.textContent = "Checking Firestore...";

  try {
    let addedMenu = 0;
    let addedStock = 0;

    for (const item of SEED_MENU_ITEMS) {
      const ref = doc(db, "menuItems", item.id);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          name: item.name,
          category: item.category,
          description: item.description,
          price: item.price,
          prepTime: item.prepTime,
          photoPath: item.photoPath,
          recipe: item.recipe
        });
        addedMenu++;
      }
    }

    for (const ing of INITIAL_STOCK) {
      const ref = doc(db, "stock", ing.id);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          name: ing.name,
          quantity: ing.quantity,
          unit: ing.unit,
          minLevel: ing.minLevel,
          storageArea: ing.storageArea
        });
        addedStock++;
      }
    }

    seedStatus.textContent = `Loaded (+${addedMenu} menu, +${addedStock} stock)`;
  } catch (err) {
    console.error(err);
    seedStatus.textContent = "Load failed (check Firestore rules)";
  } finally {
    loadDataBtn.disabled = false;
  }
});

// Realtime listeners
onSnapshot(collection(db, "menuItems"), (snap) => {
  menuItems = snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => a.id.localeCompare(b.id));
  renderMenu();
  renderOrderForm();
  renderReport();
});

onSnapshot(collection(db, "stock"), (snap) => {
  stockItems = snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => a.name.localeCompare(b.name));
  renderStock();
  renderReport();
});

onSnapshot(query(collection(db, "orders"), orderBy("createdAt", "desc")), (snap) => {
  orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderOrders();
  renderReport();
});

function renderMenu() {
  const grid = document.getElementById("menu-grid");
  if (!menuItems.length) {
    grid.innerHTML = `<div class="card">No menu items yet. Click <strong>Load data</strong> above.</div>`;
    return;
  }

  grid.innerHTML = menuItems
    .map((item) => {
      const recipeText = (item.recipe || [])
        .map((r) => `${r.ingredientId}: ${r.quantity}`)
        .join(", ");
      return `
        <div class="card">
          <img src="${item.photoPath}" alt="${item.name}" onerror="this.style.background='#e5e7eb';" />
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">
            <span class="badge">${item.category}</span>
            <strong>$${Number(item.price).toFixed(2)}</strong>
          </div>
          <h3 style="margin:8px 0 4px;">${item.name}</h3>
          <p style="margin:0 0 8px;font-size:13px;color:#4b5563;">${item.description}</p>
          <div style="font-size:12px;color:#6b7280;">Prep: ${item.prepTime} min</div>
          <div style="font-size:12px;color:#374151;margin-top:6px;"><strong>Recipe (1 portion):</strong> ${recipeText}</div>
        </div>
      `;
    })
    .join("");
}

function renderOrderForm() {
  const container = document.getElementById("order-items-list");
  if (!menuItems.length) {
    container.innerHTML = `<p>Load menu data first.</p>`;
    return;
  }

  container.innerHTML = menuItems
    .map(
      (item) => `
      <div class="card" style="padding:10px;">
        <div style="font-weight:700;">${item.name}</div>
        <div style="font-size:12px;color:#6b7280;margin-bottom:6px;">$${Number(item.price).toFixed(2)}</div>
        <label style="font-size:12px;">Qty:
          <input type="number" min="0" value="0" data-dish-id="${item.id}" style="width:72px;" />
        </label>
      </div>
    `
    )
    .join("");
}

document.getElementById("submit-order-btn").addEventListener("click", async () => {
  const inputs = document.querySelectorAll("#order-items-list input[data-dish-id]");
  const selected = [];

  inputs.forEach((inp) => {
    const qty = Number(inp.value);
    if (qty > 0) {
      const dish = menuItems.find((m) => m.id === inp.dataset.dishId);
      selected.push({
        dishId: dish.id,
        name: dish.name,
        quantity: qty,
        recipe: dish.recipe || []
      });
    }
  });

  const msg = document.getElementById("order-msg");
  if (!selected.length) {
    msg.textContent = "Select at least one dish.";
    return;
  }

  try {
    await addDoc(collection(db, "orders"), {
      items: selected,
      status: "New",
      stockDeducted: false,
      createdAt: serverTimestamp(),
      completedAt: null
    });
    inputs.forEach((inp) => (inp.value = 0));
    msg.textContent = "Order sent to kitchen (New).";
  } catch (err) {
    console.error(err);
    msg.textContent = "Failed to create order.";
  }
});

function renderOrders() {
  const newCol = document.getElementById("orders-new");
  const prepCol = document.getElementById("orders-preparing");
  const readyCol = document.getElementById("orders-ready");

  newCol.innerHTML = "";
  prepCol.innerHTML = "";
  readyCol.innerHTML = "";

  for (const ord of orders) {
    const itemsText = (ord.items || []).map((i) => `${i.quantity}x ${i.name}`).join(", ");
    const createdStr = ord.createdAt?.toDate ? ord.createdAt.toDate().toLocaleTimeString() : "-";
    const completedStr = ord.completedAt?.toDate ? ord.completedAt.toDate().toLocaleTimeString() : "-";

    let actionBtn = "";
    if (ord.status === "New") {
      actionBtn = `<button onclick="window.moveOrderToPreparing('${ord.id}')">Start Preparing</button>`;
    } else if (ord.status === "Preparing") {
      actionBtn = `<button class="success" onclick="window.markOrderReady('${ord.id}')">Mark Ready</button>`;
    }

    const html = `
      <div class="card order-card">
        <div style="display:flex;justify-content:space-between;">
          <strong>#${ord.id.slice(0, 6)}</strong>
          <span class="badge">${ord.status}</span>
        </div>
        <p style="margin:8px 0;font-size:14px;">${itemsText}</p>
        <div style="font-size:12px;color:#6b7280;">Received: ${createdStr} | Completed: ${completedStr}</div>
        <div style="margin-top:10px;">${actionBtn}</div>
      </div>
    `;

    if (ord.status === "New") newCol.innerHTML += html;
    else if (ord.status === "Preparing") prepCol.innerHTML += html;
    else readyCol.innerHTML += html;
  }
}

window.moveOrderToPreparing = async (orderId) => {
  try {
    await runTransaction(db, async (tx) => {
      const orderRef = doc(db, "orders", orderId);
      const orderSnap = await tx.get(orderRef);
      if (!orderSnap.exists()) throw new Error("Order not found.");

      const order = orderSnap.data();
      if (order.status !== "New") return;

      // Aggregate required ingredients
      const needed = new Map();
      for (const item of order.items || []) {
        for (const r of item.recipe || []) {
          const prev = needed.get(r.ingredientId) || 0;
          needed.set(r.ingredientId, prev + Number(r.quantity) * Number(item.quantity));
        }
      }

      // Read & verify stock
      const stockUpdates = [];
      for (const [ingId, reqQty] of needed.entries()) {
        const stockRef = doc(db, "stock", ingId);
        const stockSnap = await tx.get(stockRef);
        if (!stockSnap.exists()) {
          throw new Error(`Missing stock document: ${ingId}`);
        }
        const currentQty = Number(stockSnap.data().quantity || 0);
        if (currentQty < reqQty) {
          throw new Error(
            `Not enough stock for ${stockSnap.data().name} (need ${reqQty.toFixed(2)}, have ${currentQty.toFixed(2)}).`
          );
        }
        stockUpdates.push({ stockRef, ingId, nextQty: currentQty - reqQty, change: -reqQty });
      }

      // Deduct once
      if (!order.stockDeducted) {
        for (const u of stockUpdates) {
          tx.update(u.stockRef, { quantity: Number(u.nextQty.toFixed(3)) });
          const movRef = doc(collection(db, "stockMovements"));
          tx.set(movRef, {
            ingredient: u.ingId,
            change: Number(u.change.toFixed(3)),
            reason: `Order ${orderId.slice(0, 6)} Preparing`,
            createdAt: serverTimestamp()
          });
        }
      }

      tx.update(orderRef, { status: "Preparing", stockDeducted: true });
    });
  } catch (err) {
    alert(err.message || "Could not start preparing order.");
  }
};

window.markOrderReady = async (orderId) => {
  try {
    await updateDoc(doc(db, "orders", orderId), {
      status: "Ready",
      completedAt: serverTimestamp()
    });
  } catch (err) {
    console.error(err);
  }
};

function renderStock() {
  const select = document.getElementById("delivery-item");
  const tbody = document.getElementById("stock-table-body");
  const alertBox = document.getElementById("global-alert");

  select.innerHTML = stockItems
    .map((s) => `<option value="${s.id}">${s.name} (${s.unit})</option>`)
    .join("");

  const lowItems = stockItems.filter((s) => Number(s.quantity) < Number(s.minLevel));
  alertBox.innerHTML = lowItems.length
    ? `<div class="alert">Low Stock Alert: ${lowItems.map((i) => `${i.name} (${i.quantity} ${i.unit})`).join(", ")}</div>`
    : "";

  tbody.innerHTML = stockItems
    .map((s) => {
      const isLow = Number(s.quantity) < Number(s.minLevel);
      return `
        <tr class="${isLow ? "low-row" : ""}">
          <td>${s.name}</td>
          <td>${s.quantity}</td>
          <td>${s.unit}</td>
          <td>${s.minLevel}</td>
          <td>${s.storageArea}</td>
          <td>${isLow ? "LOW STOCK" : "OK"}</td>
        </tr>
      `;
    })
    .join("");
}

document.getElementById("delivery-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const ingId = document.getElementById("delivery-item").value;
  const qty = Number(document.getElementById("delivery-qty").value);
  const note = document.getElementById("delivery-note").value.trim() || "Delivery";

  if (!ingId || qty <= 0) return;

  try {
    await runTransaction(db, async (tx) => {
      const stockRef = doc(db, "stock", ingId);
      const snap = await tx.get(stockRef);
      if (!snap.exists()) return;
      const nextQty = Number(snap.data().quantity || 0) + qty;
      tx.update(stockRef, { quantity: Number(nextQty.toFixed(3)) });

      const movRef = doc(collection(db, "stockMovements"));
      tx.set(movRef, {
        ingredient: ingId,
        change: qty,
        reason: note,
        createdAt: serverTimestamp()
      });
    });
    e.target.reset();
  } catch (err) {
    console.error(err);
    alert("Failed to add delivery.");
  }
});

function renderReport() {
  const total = orders.length;
  const completed = orders.filter((o) => o.status === "Ready").length;
  const lowItems = stockItems.filter((s) => Number(s.quantity) < Number(s.minLevel));

  document.getElementById("kpi-total").textContent = total;
  document.getElementById("kpi-completed").textContent = completed;
  document.getElementById("kpi-low").textContent = lowItems.length;

  const dishCounts = new Map();
  for (const ord of orders) {
    for (const item of ord.items || []) {
      dishCounts.set(item.name, (dishCounts.get(item.name) || 0) + Number(item.quantity || 0));
    }
  }

  const topDishes = [...dishCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  document.getElementById("report-top-dishes").innerHTML = topDishes.length
    ? topDishes.map(([name, count]) => `<li>${name}: <strong>${count}</strong></li>`).join("")
    : "<li>No orders yet.</li>";

  document.getElementById("report-low-stock").innerHTML = lowItems.length
    ? lowItems.map((s) => `<li>${s.name}: ${s.quantity} / min ${s.minLevel} ${s.unit}</li>`).join("")
    : "<li>All ingredients above minimum level.</li>";
}
