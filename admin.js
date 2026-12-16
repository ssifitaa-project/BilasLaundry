const SESSION_TOKEN_KEY = "bilas_admin_token";
const SESSION_USER_KEY = "bilas_admin_user";

const ORDER_STATUSES = [
  "Menunggu Konfirmasi",
  "Sedang Diproses",
  "Sedang Disetrika",
  "Siap Diambil / Diantar",
  "Selesai",
];

const adminState = {
  token: sessionStorage.getItem(SESSION_TOKEN_KEY) || "",
  username: sessionStorage.getItem(SESSION_USER_KEY) || "",
  products: [],
  orders: [],
  deleteTargetId: null,
};

const escapeHtml = (str) =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatRupiah = (amount) => {
  if (Number(amount) === 0) return "Rp 0";
  return "Rp " + Math.round(Number(amount) || 0).toLocaleString("id-ID");
};

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function setSession(token, username) {
  adminState.token = token || "";
  adminState.username = username || "";
  if (token) {
    sessionStorage.setItem(SESSION_TOKEN_KEY, token);
    sessionStorage.setItem(SESSION_USER_KEY, username);
  } else {
    sessionStorage.removeItem(SESSION_TOKEN_KEY);
    sessionStorage.removeItem(SESSION_USER_KEY);
  }
}

function showView(isLoggedIn) {
  document.getElementById("loginView").hidden = isLoggedIn;
  document.getElementById("dashboardView").hidden = !isLoggedIn;
  if (isLoggedIn) {
    document.getElementById("adminUserBadge").textContent = `Masuk sebagai ${adminState.username || "admin"}`;
  }
}

function handleSessionError(reason) {
  const msg = String(reason || "");
  if (msg.toLowerCase().includes("sesi admin")) {
    setSession("", "");
    showView(false);
    showToast("Sesi berakhir, silakan login ulang.");
    return true;
  }
  return false;
}

function updateStats() {
  const total = adminState.products.length;
  const localCount = adminState.products.filter((p) => p.zone === "local").length;
  const outsideCount = adminState.products.filter((p) => p.zone === "outside").length;
  document.getElementById("statTotalProducts").textContent = String(total);
  document.getElementById("statLocalProducts").textContent = String(localCount);
  document.getElementById("statOutsideProducts").textContent = String(outsideCount);
  document.getElementById("statTotalOrders").textContent = String(adminState.orders.length);
}

function renderProductsTable() {
  const tbody = document.getElementById("productsTableBody");
  const zoneFilter = document.getElementById("filterZone").value;
  const catFilter = document.getElementById("filterCategory").value;
  const search = document.getElementById("searchProduct").value.trim().toLowerCase();

  const filtered = adminState.products.filter((p) => {
    if (zoneFilter !== "all" && p.zone !== zoneFilter) return false;
    if (catFilter !== "all" && p.category !== catFilter) return false;
    if (search && !p.name.toLowerCase().includes(search) && !(p.meta || "").toLowerCase().includes(search)) {
      return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="table-empty">Tidak ada produk yang cocok dengan filter.</td></tr>`;
    return;
  }

  const zoneLabel = (z) => (z === "local" ? "Pengadegan & Cikoko" : "Luar Wilayah");
  const catLabel = (c) => {
    if (c === "kiloan") return "Kiloan";
    if (c === "extra") return "Layanan Extra";
    return "Satuan";
  };

  tbody.innerHTML = filtered
    .map(
      (p) => `
      <tr>
        <td>
          <span class="prod-title">${escapeHtml(p.name)}</span>
          ${p.meta ? `<span class="prod-meta">${escapeHtml(p.meta)}</span>` : ""}
          ${p.highlight ? `<span class="pill pill-gold">Highlight</span>` : ""}
        </td>
        <td><span class="pill">${escapeHtml(zoneLabel(p.zone))}</span></td>
        <td>${escapeHtml(catLabel(p.category))}</td>
        <td><strong>${p.is_free ? '<span class="pill pill-green">FREE</span>' : escapeHtml(formatRupiah(p.price))}</strong></td>
        <td>${escapeHtml(p.sort_order)}</td>
        <td>
          <span class="pill ${p.is_active ? "pill-green" : "pill-gray"}">
            ${p.is_active ? "Aktif" : "Nonaktif"}
          </span>
        </td>
        <td>
          <div class="row-actions">
            <button type="button" class="btn btn-outline btn-sm" data-edit-id="${escapeHtml(p.id)}">✏️ Edit</button>
            <button type="button" class="btn btn-danger-soft btn-sm" data-delete-id="${escapeHtml(p.id)}">🗑️</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderOrdersTable() {
  const tbody = document.getElementById("ordersTableBody");
  if (adminState.orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="table-empty">Belum ada pesanan yang masuk.</td></tr>`;
    return;
  }

  tbody.innerHTML = adminState.orders
    .map((o) => {
      const created = new Date(o.created_at).toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      });
      const zoneName = o.zone === "local" ? "Pengadegan & Cikoko" : "Luar Wilayah";
      const satuanCount = Array.isArray(o.satuan_items)
        ? o.satuan_items.reduce((sum, i) => sum + (Number(i.qty) || 0), 0)
        : 0;
      const details = [];
      if (Number(o.weight_kg) > 0) {
        details.push(`${o.kiloan_service || "Kiloan"} (${o.weight_kg} kg)`);
      }
      if (satuanCount > 0) {
        details.push(`${satuanCount} item satuan`);
      }

      const statusOpts = ORDER_STATUSES.map(
        (st) => `<option value="${escapeHtml(st)}" ${o.status === st ? "selected" : ""}>${escapeHtml(st)}</option>`
      ).join("");

      return `
        <tr>
          <td>
            <span class="prod-title">${escapeHtml(o.order_code)}</span>
            <span class="prod-meta">${escapeHtml(created)}</span>
          </td>
          <td>
            <span class="prod-title">${escapeHtml(o.customer_name)}</span>
            <span class="prod-meta">${escapeHtml(o.customer_whatsapp || "-")} · ${escapeHtml(zoneName)}</span>
            ${o.notes ? `<span class="prod-meta">📝 ${escapeHtml(o.notes)}</span>` : ""}
          </td>
          <td>${escapeHtml(details.join(" + ") || "-")}</td>
          <td><strong>${escapeHtml(formatRupiah(o.total_price))}</strong></td>
          <td>
            <select class="form-control order-status-select" data-order-id="${escapeHtml(o.id)}" aria-label="Status pesanan ${escapeHtml(o.order_code)}">
              ${statusOpts}
            </select>
          </td>
        </tr>
      `;
    })
    .join("");
}

async function loadProducts() {
  const res = await window.BilasSupabase.adminListPricing(adminState.token);
  if (!res.ok) {
    if (!handleSessionError(res.reason)) {
      showToast("Gagal memuat produk: " + res.reason);
    }
    return false;
  }
  adminState.products = Array.isArray(res.data) ? res.data : [];
  updateStats();
  renderProductsTable();
  return true;
}

async function loadOrders() {
  const res = await window.BilasSupabase.adminListOrders(adminState.token);
  if (!res.ok) {
    if (!handleSessionError(res.reason)) {
      showToast("Gagal memuat pesanan: " + res.reason);
    }
    return false;
  }
  adminState.orders = Array.isArray(res.data) ? res.data : [];
  updateStats();
  renderOrdersTable();
  return true;
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openProductFormModal(product = null) {
  const isEdit = Boolean(product);
  document.getElementById("productModalTitle").textContent = isEdit
    ? "Ubah Produk / Tarif"
    : "Tambah Produk / Tarif Baru";
  document.getElementById("prodId").value = isEdit ? product.id : "";
  document.getElementById("prodZone").value = isEdit ? product.zone : "local";
  document.getElementById("prodCategory").value = isEdit ? product.category : "satuan";
  document.getElementById("prodName").value = isEdit ? product.name : "";
  document.getElementById("prodMeta").value = isEdit ? product.meta || "" : "";
  document.getElementById("prodIsFree").checked = isEdit ? Boolean(product.is_free) : false;
  document.getElementById("prodPrice").value = isEdit ? Number(product.price) || 0 : 10000;
  document.getElementById("prodPrice").disabled = document.getElementById("prodIsFree").checked;
  document.getElementById("prodHighlight").checked = isEdit ? Boolean(product.highlight) : false;
  document.getElementById("prodIsActive").checked = isEdit ? Boolean(product.is_active) : true;

  const nextSort = isEdit
    ? Number(product.sort_order) || 0
    : adminState.products.length + 1;
  document.getElementById("prodSort").value = String(nextSort);

  openModal("productModal");
  document.getElementById("prodName").focus();
}

function initLogin() {
  const loginForm = document.getElementById("adminLoginForm");
  const errorBox = document.getElementById("loginErrorBox");
  const submitBtn = document.getElementById("loginSubmitBtn");
  const pwdInput = document.getElementById("loginPassword");

  document.getElementById("togglePasswordBtn").addEventListener("click", () => {
    pwdInput.type = pwdInput.type === "password" ? "text" : "password";
  });

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.hidden = true;
    const username = document.getElementById("loginUsername").value.trim();
    const password = pwdInput.value;

    submitBtn.disabled = true;
    submitBtn.textContent = "⏳ Memeriksa login...";

    const res = await window.BilasSupabase.adminLogin(username, password);

    submitBtn.disabled = false;
    submitBtn.textContent = "🔐 Masuk ke Admin Panel";

    if (!res.ok) {
      errorBox.hidden = false;
      errorBox.textContent = res.reason?.includes("Could not find the function")
        ? "Fungsi admin di Supabase belum aktif. Jalankan supabase-schema.sql terbaru di Supabase SQL Editor."
        : "Gagal terhubung ke Supabase: " + res.reason;
      return;
    }

    if (!res.data || !res.data.ok) {
      errorBox.hidden = false;
      errorBox.textContent = res.data?.message || "Username atau password salah.";
      return;
    }

    setSession(res.data.token, res.data.username);
    pwdInput.value = "";
    showView(true);
    showToast("Berhasil login sebagai " + res.data.username);
    await Promise.all([loadProducts(), loadOrders()]);
  });
}

function initDashboardEvents() {
  // Tabs
  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const target = tab.dataset.tab;
      document.getElementById("tabProducts").hidden = target !== "products";
      document.getElementById("tabOrders").hidden = target !== "orders";
    });
  });

  // Filters
  document.getElementById("filterZone").addEventListener("change", renderProductsTable);
  document.getElementById("filterCategory").addEventListener("change", renderProductsTable);
  document.getElementById("searchProduct").addEventListener("input", renderProductsTable);

  document.getElementById("refreshProductsBtn").addEventListener("click", async () => {
    await loadProducts();
    showToast("Daftar produk diperbarui");
  });

  document.getElementById("refreshOrdersBtn").addEventListener("click", async () => {
    await loadOrders();
    showToast("Daftar pesanan diperbarui");
  });

  // Add Product
  document.getElementById("addProductBtn").addEventListener("click", () => {
    openProductFormModal(null);
  });

  // Free checkbox toggle
  document.getElementById("prodIsFree").addEventListener("change", (e) => {
    const priceInput = document.getElementById("prodPrice");
    if (e.target.checked) {
      priceInput.value = "0";
      priceInput.disabled = true;
    } else {
      priceInput.disabled = false;
    }
  });

  // Table Row Actions (Edit / Delete)
  document.getElementById("productsTableBody").addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-id]");
    if (editBtn) {
      const prod = adminState.products.find((p) => p.id === editBtn.dataset.editId);
      if (prod) openProductFormModal(prod);
      return;
    }

    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) {
      const prod = adminState.products.find((p) => p.id === delBtn.dataset.deleteId);
      if (!prod) return;
      adminState.deleteTargetId = prod.id;
      document.getElementById("deleteProductName").textContent = `${prod.name} (${
        prod.zone === "local" ? "Pengadegan & Cikoko" : "Luar Wilayah"
      })`;
      openModal("deleteModal");
    }
  });

  // Save Product Form
  document.getElementById("productForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const saveBtn = document.getElementById("saveProductBtn");
    const isFree = document.getElementById("prodIsFree").checked;

    const payload = {
      id: document.getElementById("prodId").value.trim(),
      zone: document.getElementById("prodZone").value,
      category: document.getElementById("prodCategory").value,
      name: document.getElementById("prodName").value.trim(),
      meta: document.getElementById("prodMeta").value.trim(),
      price: isFree ? 0 : Number(document.getElementById("prodPrice").value) || 0,
      sort_order: Number(document.getElementById("prodSort").value) || 0,
      is_free: isFree,
      highlight: document.getElementById("prodHighlight").checked,
      is_active: document.getElementById("prodIsActive").checked,
    };

    saveBtn.disabled = true;
    saveBtn.textContent = "⏳ Menyimpan...";

    const res = await window.BilasSupabase.adminUpsertPricing(adminState.token, payload);

    saveBtn.disabled = false;
    saveBtn.textContent = "💾 Simpan Produk";

    if (!res.ok) {
      if (!handleSessionError(res.reason)) {
        showToast("Gagal menyimpan produk: " + res.reason);
      }
      return;
    }

    closeModal("productModal");
    showToast(payload.id ? "Produk berhasil diperbarui!" : "Produk baru berhasil ditambahkan!");
    await loadProducts();
  });

  // Confirm Delete
  document.getElementById("confirmDeleteBtn").addEventListener("click", async () => {
    if (!adminState.deleteTargetId) return;
    const btn = document.getElementById("confirmDeleteBtn");
    btn.disabled = true;
    btn.textContent = "⏳ Menghapus...";

    const res = await window.BilasSupabase.adminDeletePricing(
      adminState.token,
      adminState.deleteTargetId
    );

    btn.disabled = false;
    btn.textContent = "🗑️ Ya, Hapus";

    if (!res.ok) {
      if (!handleSessionError(res.reason)) {
        showToast("Gagal menghapus produk: " + res.reason);
      }
      return;
    }

    adminState.deleteTargetId = null;
    closeModal("deleteModal");
    showToast("Produk berhasil dihapus.");
    await loadProducts();
  });

  // Update Order Status
  document.getElementById("ordersTableBody").addEventListener("change", async (e) => {
    const select = e.target.closest(".order-status-select");
    if (!select) return;
    const orderId = select.dataset.orderId;
    const nextStatus = select.value;

    const res = await window.BilasSupabase.adminUpdateOrderStatus(
      adminState.token,
      orderId,
      nextStatus
    );

    if (!res.ok) {
      if (!handleSessionError(res.reason)) {
        showToast("Gagal ubah status: " + res.reason);
      }
      await loadOrders();
      return;
    }

    showToast("Status pesanan diperbarui menjadi: " + nextStatus);
  });

  // Change Password
  document.getElementById("openChangePwdBtn").addEventListener("click", () => {
    document.getElementById("changePasswordForm").reset();
    document.getElementById("pwdErrorBox").hidden = true;
    openModal("passwordModal");
  });

  document.getElementById("changePasswordForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errBox = document.getElementById("pwdErrorBox");
    errBox.hidden = true;

    const oldPwd = document.getElementById("oldPwd").value;
    const newPwd = document.getElementById("newPwd").value;
    const confirmPwd = document.getElementById("confirmNewPwd").value;

    if (newPwd !== confirmPwd) {
      errBox.hidden = false;
      errBox.textContent = "Konfirmasi password baru tidak sama.";
      return;
    }

    const btn = document.getElementById("savePasswordBtn");
    btn.disabled = true;
    btn.textContent = "⏳ Menyimpan...";

    const res = await window.BilasSupabase.adminChangePassword(adminState.token, oldPwd, newPwd);

    btn.disabled = false;
    btn.textContent = "Simpan Password";

    if (!res.ok) {
      if (!handleSessionError(res.reason)) {
        errBox.hidden = false;
        errBox.textContent = res.reason;
      }
      return;
    }

    if (!res.data?.ok) {
      errBox.hidden = false;
      errBox.textContent = res.data?.message || "Gagal mengganti password.";
      return;
    }

    closeModal("passwordModal");
    showToast("Password admin berhasil diperbarui!");
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", async () => {
    const token = adminState.token;
    setSession("", "");
    showView(false);
    if (token) {
      await window.BilasSupabase.adminLogout(token);
    }
    showToast("Anda telah keluar dari Admin Panel.");
  });

  // Modal Close Controls
  [
    ["closeProductModalBtn", "productModal"],
    ["cancelProductModalBtn", "productModal"],
    ["closeDeleteModalBtn", "deleteModal"],
    ["cancelDeleteBtn", "deleteModal"],
    ["closePasswordModalBtn", "passwordModal"],
    ["cancelPasswordModalBtn", "passwordModal"],
  ].forEach(([btnId, modalId]) => {
    document.getElementById(btnId).addEventListener("click", () => closeModal(modalId));
  });

  ["productModal", "deleteModal", "passwordModal"].forEach((modalId) => {
    const modal = document.getElementById(modalId);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modalId);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["productModal", "deleteModal", "passwordModal"].forEach(closeModal);
    }
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  initLogin();
  initDashboardEvents();

  if (adminState.token) {
    showView(true);
    const ok = await loadProducts();
    if (ok) {
      await loadOrders();
    }
  } else {
    showView(false);
  }
});
