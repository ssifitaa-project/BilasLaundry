const WHATSAPP_NUMBER = "6285882623565";
const OUTLET_ADDRESS =
  "Jl. Pengadegan Timur Raya No. 8, RT.10/RW.2, Kel. Pengadegan, Kec. Pancoran, Kota Jakarta Selatan, 12270";

const PRICING_DATA = {
  local: {
    label: "Khusus Wilayah Pengadegan & Cikoko",
    shortLabel: "Pengadegan & Cikoko",
    extraNote: "Tarif Layanan Extra berlaku per 1 kg pakaian untuk wilayah Pengadegan & Cikoko.",
    kiloan: [
      { id: "loc-k-cks", name: "Cuci + Kering + Setrika", meta: "Estimasi 3 Hari", price: 6000 },
      { id: "loc-k-ck", name: "Cuci + Kering", meta: "Reguler", price: 4000 },
      { id: "loc-k-s", name: "Setrika", meta: "Reguler", price: 4000 },
    ],
    extra: [
      { id: "loc-e-1d", name: "1 Hari Selesai", meta: "Layanan Extra", price: 10000, highlight: false },
      { id: "loc-e-6h", name: "Express 6 Jam", meta: "Kilat Hari Ini", price: 15000, highlight: true },
    ],
    satuan: [
      { id: "loc-s-bc-s", name: "Badcover Kecil", price: 10000 },
      { id: "loc-s-bc-m", name: "Badcover Sedang", price: 15000 },
      { id: "loc-s-bc-l", name: "Badcover Besar", price: 20000 },
      { id: "loc-s-batik", name: "Baju Batik", price: 10000 },
      { id: "loc-s-cpendek", name: "Celana Pendek", price: 10000 },
      { id: "loc-s-cpanjang", name: "Celana Panjang", price: 15000 },
      { id: "loc-s-kpendek", name: "Kemeja Pendek", price: 10000 },
      { id: "loc-s-kpanjang", name: "Kemeja Panjang", price: 15000 },
      { id: "loc-s-kaos", name: "Kaos / T-Shirt", price: 10000 },
      { id: "loc-s-gpendek", name: "Gaun Pendek", price: 15000 },
      { id: "loc-s-gpanjang", name: "Gaun Panjang", price: 20000 },
      { id: "loc-s-hkecil", name: "Handuk Kecil", price: 10000 },
      { id: "loc-s-hbesar", name: "Handuk Besar", price: 15000 },
      { id: "loc-s-sprei", name: "Sprei / Selimut", price: 15000 },
      { id: "loc-s-jas", name: "Jas", price: 25000 },
      { id: "loc-s-jaket", name: "Jaket Biasa", price: 15000 },
      { id: "loc-s-jkulit", name: "Jaket Kulit", price: 25000 },
      { id: "loc-s-blezer", name: "Blezer", price: 20000 },
      { id: "loc-s-kebaya-p", name: "Kebaya Pendek", price: 10000 },
      { id: "loc-s-kebaya-l", name: "Kebaya Panjang", price: 15000 },
      { id: "loc-s-mukena", name: "Mukena 1 Set", price: 0, isFree: true },
    ],
  },
  outside: {
    label: "Di Luar Wilayah Pengadegan - Cikoko",
    shortLabel: "Luar Pengadegan - Cikoko",
    extraNote: "*Harga tertera per 1 kg pakaian untuk pelanggan di luar wilayah Pengadegan & Cikoko.",
    kiloan: [
      { id: "out-r-cks", name: "Cuci + Kering + Setrika", meta: "3 Hari Reguler", price: 7000 },
      { id: "out-r-ck", name: "Cuci Kering", meta: "3 Hari Reguler", price: 6000 },
      { id: "out-r-s", name: "Setrika", meta: "3 Hari Reguler", price: 6000 },
    ],
    extra: [
      { id: "out-e-cks", name: "1 Hari Express — Cuci + Kering + Setrika", meta: "Selesai 1 Hari", price: 13000, highlight: false },
      { id: "out-e-ck", name: "1 Hari Express — Cuci Kering", meta: "Selesai 1 Hari", price: 10000, highlight: false },
      { id: "out-e-s", name: "1 Hari Express — Setrika", meta: "Selesai 1 Hari", price: 10000, highlight: false },
      { id: "out-k-cks", name: "6 Jam Kilat — Cuci + Kering + Setrika", meta: "Kilat 6 Jam", price: 15000, highlight: true },
      { id: "out-k-ck", name: "6 Jam Kilat — Cuci Kering", meta: "Kilat 6 Jam", price: 13000, highlight: true },
      { id: "out-k-s", name: "6 Jam Kilat — Setrika", meta: "Kilat 6 Jam", price: 13000, highlight: true },
    ],
    satuan: [
      { id: "out-s-bc-s", name: "Badcover Kecil", price: 20000 },
      { id: "out-s-bc-m", name: "Badcover Sedang", price: 25000 },
      { id: "out-s-bc-l", name: "Badcover Besar", price: 35000 },
      { id: "out-s-batik", name: "Baju Batik", price: 15000 },
      { id: "out-s-cpanjang", name: "Celana Panjang", price: 20000 },
      { id: "out-s-cpendek", name: "Celana Pendek", price: 15000 },
      { id: "out-s-kpanjang", name: "Kemeja Panjang", price: 20000 },
      { id: "out-s-kpendek", name: "Kemeja Pendek", price: 15000 },
      { id: "out-s-kaos", name: "Kaos / T-Shirt", price: 15000 },
      { id: "out-s-gpendek", name: "Gaun Pendek", price: 20000 },
      { id: "out-s-gpanjang", name: "Gaun Panjang", price: 25000 },
      { id: "out-s-hkecil", name: "Handuk Kecil", price: 15000 },
      { id: "out-s-hbesar", name: "Handuk Besar", price: 20000 },
      { id: "out-s-sprai", name: "Sprai 1 Set", price: 20000 },
      { id: "out-s-selimut", name: "Selimut", price: 20000 },
      { id: "out-s-jas", name: "Jas", price: 20000 },
      { id: "out-s-jaket", name: "Jaket Biasa", price: 20000 },
    ],
  },
};

const state = {
  priceZone: "local",
  priceSearch: "",
  calcZone: "local",
  calcKiloanId: PRICING_DATA.local.kiloan[0].id,
  calcWeight: 0,
  calcSatuanSearch: "",
  satuanQty: {},
  lastSavedOrderCode: "",
};

const escapeHtml = (str) =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatRupiah = (amount) => {
  if (amount === 0) return "Rp 0";
  return "Rp " + Math.round(amount).toLocaleString("id-ID");
};

const showToast = (message) => {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
};

// Render Pricing Section
function renderPricingSection() {
  const kiloanList = document.getElementById("priceKiloanList");
  const extraList = document.getElementById("priceExtraList");
  const extraNote = document.getElementById("extraNote");
  const satuanGrid = document.getElementById("priceSatuanGrid");
  if (!kiloanList || !extraList || !extraNote || !satuanGrid) return;

  const data = PRICING_DATA[state.priceZone];

  kiloanList.innerHTML = data.kiloan
    .map(
      (item) => `
      <div class="price-row">
        <div>
          <span class="price-row-name">${item.name}</span>
          <span class="price-row-meta">${item.meta}</span>
        </div>
        <span class="price-row-val">${formatRupiah(item.price)} / kg</span>
      </div>
    `
    )
    .join("");

  extraList.innerHTML = data.extra
    .map(
      (item) => `
      <div class="price-row ${item.highlight ? "highlight" : ""}">
        <div>
          <span class="price-row-name">${item.name}</span>
          <span class="price-row-meta">${item.meta}</span>
        </div>
        <span class="price-row-val">${formatRupiah(item.price)} / kg</span>
      </div>
    `
    )
    .join("");

  extraNote.textContent = data.extraNote;

  const query = state.priceSearch.trim().toLowerCase();
  const filteredSatuan = data.satuan.filter((item) =>
    item.name.toLowerCase().includes(query)
  );

  if (filteredSatuan.length === 0) {
    satuanGrid.innerHTML = `<div class="summary-empty" style="grid-column: 1 / -1;">Item "${state.priceSearch}" tidak ditemukan.</div>`;
    return;
  }

  satuanGrid.innerHTML = filteredSatuan
    .map(
      (item) => `
      <div class="satuan-item ${item.isFree ? "is-free" : ""}">
        <span class="satuan-item-name">${item.name}</span>
        <span class="satuan-item-price">${item.isFree ? "FREE" : formatRupiah(item.price)}</span>
      </div>
    `
    )
    .join("");
}

// Calculator Helpers
function getAllKiloanOptions(zone) {
  const data = PRICING_DATA[zone];
  return [...data.kiloan, ...data.extra];
}

function renderCalculatorOptions() {
  const select = document.getElementById("calcKiloanSelect");
  if (!select) return;
  const options = getAllKiloanOptions(state.calcZone);
  const data = PRICING_DATA[state.calcZone];

  const kiloanOpts = data.kiloan
    .map(
      (o) =>
        `<option value="${o.id}">${o.name} (${o.meta}) — ${formatRupiah(o.price)}/kg</option>`
    )
    .join("");

  const extraOpts = data.extra
    .map(
      (o) =>
        `<option value="${o.id}">${o.name} (${o.meta}) — ${formatRupiah(o.price)}/kg</option>`
    )
    .join("");

  select.innerHTML = `
    <optgroup label="Harga Kiloan Reguler">
      ${kiloanOpts}
    </optgroup>
    <optgroup label="Layanan Extra (1 Hari / Express 6 Jam)">
      ${extraOpts}
    </optgroup>
  `;

  const stillExists = options.some((o) => o.id === state.calcKiloanId);
  if (!stillExists) {
    state.calcKiloanId = options[0].id;
  }
  select.value = state.calcKiloanId;
}

function renderCalculatorSatuanList() {
  const container = document.getElementById("calcSatuanList");
  if (!container) return;
  const items = PRICING_DATA[state.calcZone].satuan;
  const query = state.calcSatuanSearch.trim().toLowerCase();
  const filtered = items.filter((item) => item.name.toLowerCase().includes(query));

  if (filtered.length === 0) {
    container.innerHTML = `<div class="summary-empty" style="grid-column: 1 / -1;">Item "${state.calcSatuanSearch}" tidak ditemukan.</div>`;
    return;
  }

  container.innerHTML = filtered
    .map((item) => {
      const qty = state.satuanQty[item.id] || 0;
      return `
        <div class="calc-satuan-row ${qty > 0 ? "active" : ""} ${item.isFree ? "is-free" : ""}">
          <div class="calc-satuan-info">
            <strong>${item.name}</strong>
            <span>${item.isFree ? "FREE (Rp 0)" : formatRupiah(item.price)}</span>
          </div>
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Kurangi ${item.name}">−</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Tambah ${item.name}">+</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function computeCalculation() {
  const data = PRICING_DATA[state.calcZone];
  const allKiloan = getAllKiloanOptions(state.calcZone);
  const selectedKiloan = allKiloan.find((o) => o.id === state.calcKiloanId) || allKiloan[0];
  const weight = Math.max(0, Number(state.calcWeight) || 0);
  const subtotalKiloan = Math.round(weight * selectedKiloan.price);

  const selectedSatuan = [];
  let subtotalSatuan = 0;
  let totalSatuanQty = 0;

  data.satuan.forEach((item) => {
    const qty = state.satuanQty[item.id] || 0;
    if (qty > 0) {
      const lineTotal = qty * item.price;
      subtotalSatuan += lineTotal;
      totalSatuanQty += qty;
      selectedSatuan.push({ ...item, qty, lineTotal });
    }
  });

  return {
    zoneLabel: data.shortLabel,
    selectedKiloan,
    weight,
    subtotalKiloan,
    selectedSatuan,
    totalSatuanQty,
    subtotalSatuan,
    grandTotal: subtotalKiloan + subtotalSatuan,
  };
}

function buildOrderMessage(calc) {
  const customerName = document.getElementById("customerName")?.value.trim();
  const customerWhatsapp = document.getElementById("customerWhatsapp")?.value.trim();
  const customerNotes = document.getElementById("customerNotes")?.value.trim();
  const lines = [
    "Halo *Bilas Laundry*, saya ingin estimasi/pesan layanan laundry:",
    "",
    state.lastSavedOrderCode ? `Kode Pesanan: *${state.lastSavedOrderCode}*` : null,
    customerName ? `Nama: ${customerName}` : null,
    customerWhatsapp ? `No. WA: ${customerWhatsapp}` : null,
    `Wilayah: ${calc.zoneLabel}`,
    customerNotes ? `Catatan: ${customerNotes}` : null,
    "",
  ].filter((l) => l !== null);

  if (calc.weight > 0) {
    lines.push(
      `*Laundry Kiloan / Extra:*`,
      `- ${calc.selectedKiloan.name} (${calc.weight} kg × ${formatRupiah(calc.selectedKiloan.price)}) = ${formatRupiah(calc.subtotalKiloan)}`,
      ""
    );
  }

  if (calc.selectedSatuan.length > 0) {
    lines.push(`*Laundry Satuan:*`);
    calc.selectedSatuan.forEach((item) => {
      const priceStr = item.isFree ? "FREE" : formatRupiah(item.lineTotal);
      lines.push(`- ${item.name} × ${item.qty} = ${priceStr}`);
    });
    lines.push("");
  }

  if (calc.weight === 0 && calc.selectedSatuan.length === 0) {
    lines.push("Saya ingin menanyakan informasi layanan laundry di Bilas Laundry.");
  } else {
    lines.push(`*Total Estimasi Pembayaran: ${formatRupiah(calc.grandTotal)}*`);
  }

  return lines.join("\n");
}

function renderSummary() {
  const summaryZoneBadge = document.getElementById("summaryZoneBadge");
  if (!summaryZoneBadge) return;
  const calc = computeCalculation();

  summaryZoneBadge.textContent = `📍 Wilayah: ${calc.zoneLabel}`;
  document.getElementById("subtotalKiloan").textContent = formatRupiah(calc.subtotalKiloan);
  document.getElementById("subtotalSatuan").textContent = formatRupiah(calc.subtotalSatuan);
  document.getElementById("totalSatuanQty").textContent = String(calc.totalSatuanQty);
  document.getElementById("grandTotal").textContent = formatRupiah(calc.grandTotal);

  const itemsWrap = document.getElementById("summaryItems");
  const summaryRows = [];

  if (calc.weight > 0) {
    summaryRows.push(`
      <div class="summary-line">
        <div>
          <span class="summary-line-title">${calc.selectedKiloan.name}</span>
          <span class="summary-line-sub">${calc.weight} kg × ${formatRupiah(calc.selectedKiloan.price)}</span>
        </div>
        <span class="summary-line-price">${formatRupiah(calc.subtotalKiloan)}</span>
      </div>
    `);
  }

  calc.selectedSatuan.forEach((item) => {
    summaryRows.push(`
      <div class="summary-line">
        <div>
          <span class="summary-line-title">${item.name}</span>
          <span class="summary-line-sub">${item.qty} pcs × ${item.isFree ? "FREE" : formatRupiah(item.price)}</span>
        </div>
        <span class="summary-line-price">${item.isFree ? "FREE" : formatRupiah(item.lineTotal)}</span>
      </div>
    `);
  });

  if (summaryRows.length === 0) {
    itemsWrap.innerHTML = `
      <div class="summary-empty">
        Masukkan berat kiloan atau pilih item satuan untuk menghitung total biaya.
      </div>
    `;
  } else {
    itemsWrap.innerHTML = summaryRows.join("");
  }

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage(calc))}`;
  document.getElementById("waOrderBtn").setAttribute("href", waUrl);
}

// Event Setup
function initNavigation() {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (!navToggle || !mainNav) return;

  const navLinks = mainNav.querySelectorAll(".nav-link");

  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll spy hanya untuk mode single-page jika ada banyak section[id]
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if (sections.length > 1) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((l) => {
              l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function initPricingEvents() {
  const searchInput = document.getElementById("priceSearchInput");
  const zoneButtons = document.querySelectorAll(".zone-btn");
  if (!searchInput || zoneButtons.length === 0) return;

  zoneButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      zoneButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.priceZone = btn.dataset.zone;
      renderPricingSection();
    });
  });

  searchInput.addEventListener("input", (e) => {
    state.priceSearch = e.target.value;
    renderPricingSection();
  });
}

function initCalculatorEvents() {
  const kiloanSelect = document.getElementById("calcKiloanSelect");
  const weightInput = document.getElementById("calcWeightInput");
  if (!kiloanSelect || !weightInput) return;

  // Terapkan preset dari query ?preset=kiloan|express|satuan
  const urlPreset = new URLSearchParams(window.location.search).get("preset");
  if (urlPreset === "express") {
    const options = getAllKiloanOptions(state.calcZone);
    const expressOpt =
      options.find((o) => o.name.toLowerCase().includes("6 jam")) || options[options.length - 1];
    state.calcKiloanId = expressOpt.id;
    state.calcWeight = 3;
    weightInput.value = 3;
  } else if (urlPreset === "kiloan") {
    const options = getAllKiloanOptions(state.calcZone);
    state.calcKiloanId = options[0].id;
    state.calcWeight = 3;
    weightInput.value = 3;
  }

  document.querySelectorAll('input[name="calcZone"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.calcZone = e.target.value;
      state.satuanQty = {};
      renderCalculatorOptions();
      renderCalculatorSatuanList();
      renderSummary();
    });
  });

  kiloanSelect.addEventListener("change", (e) => {
    state.calcKiloanId = e.target.value;
    renderSummary();
  });

  const updateWeight = (val) => {
    const clean = Math.max(0, Math.min(500, Math.round(val * 10) / 10));
    state.calcWeight = clean;
    weightInput.value = clean;
    renderSummary();
  };

  weightInput.addEventListener("input", (e) => {
    const parsed = parseFloat(e.target.value);
    state.calcWeight = Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
    renderSummary();
  });

  document.getElementById("weightMinus").addEventListener("click", () => {
    updateWeight((parseFloat(weightInput.value) || 0) - 0.5);
  });

  document.getElementById("weightPlus").addEventListener("click", () => {
    updateWeight((parseFloat(weightInput.value) || 0) + 0.5);
  });

  document.querySelectorAll(".chip-btn[data-weight]").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateWeight(parseFloat(btn.dataset.weight));
    });
  });

  document.getElementById("calcSatuanSearch").addEventListener("input", (e) => {
    state.calcSatuanSearch = e.target.value;
    renderCalculatorSatuanList();
  });

  document.getElementById("calcSatuanList").addEventListener("click", (e) => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;
    const { action, id } = btn.dataset;
    const current = state.satuanQty[id] || 0;
    const next = action === "inc" ? current + 1 : Math.max(0, current - 1);
    if (next === 0) {
      delete state.satuanQty[id];
    } else {
      state.satuanQty[id] = next;
    }
    renderCalculatorSatuanList();
    renderSummary();
  });

  document.getElementById("customerName").addEventListener("input", renderSummary);
  document.getElementById("customerWhatsapp").addEventListener("input", renderSummary);
  document.getElementById("customerNotes").addEventListener("input", renderSummary);

  document.getElementById("resetCalcBtn").addEventListener("click", () => {
    state.satuanQty = {};
    state.calcSatuanSearch = "";
    state.lastSavedOrderCode = "";
    document.getElementById("calcSatuanSearch").value = "";
    document.getElementById("customerName").value = "";
    document.getElementById("customerWhatsapp").value = "";
    document.getElementById("customerNotes").value = "";
    document.getElementById("orderSavedBox").hidden = true;
    updateWeight(0);
    renderCalculatorSatuanList();
    renderSummary();
    showToast("Kalkulator berhasil direset");
  });

  document.getElementById("copySummaryBtn").addEventListener("click", async () => {
    const msg = buildOrderMessage(computeCalculation()).replace(/\*/g, "");
    try {
      await navigator.clipboard.writeText(msg);
      showToast("Rincian harga berhasil disalin!");
    } catch {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
  });

  // Simpan pesanan ke Supabase
  const saveOrderBtn = document.getElementById("saveOrderBtn");
  const orderSavedBox = document.getElementById("orderSavedBox");
  const savedOrderCodeEl = document.getElementById("savedOrderCode");

  saveOrderBtn.addEventListener("click", async () => {
    const calc = computeCalculation();
    const customerName = document.getElementById("customerName").value.trim();
    const customerWhatsapp = document.getElementById("customerWhatsapp").value.trim();
    const customerNotes = document.getElementById("customerNotes").value.trim();

    if (calc.weight === 0 && calc.totalSatuanQty === 0) {
      showToast("Pilih berat kiloan atau item satuan terlebih dahulu.");
      return;
    }

    if (!customerName) {
      showToast("Mohon isi Nama Anda terlebih dahulu.");
      document.getElementById("customerName").focus();
      return;
    }

    if (!window.BilasSupabase || !window.BilasSupabase.client) {
      showToast("Koneksi Supabase belum tersedia.");
      return;
    }

    const now = new Date();
    const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    const randPart = String(Math.floor(1000 + Math.random() * 9000));
    const orderCode = `BLS-${datePart}-${randPart}`;

    const payload = {
      order_code: orderCode,
      customer_name: customerName,
      customer_whatsapp: customerWhatsapp,
      zone: state.calcZone,
      kiloan_service: calc.weight > 0 ? calc.selectedKiloan.name : "",
      weight_kg: calc.weight,
      subtotal_kiloan: calc.subtotalKiloan,
      satuan_items: calc.selectedSatuan.map((i) => ({
        name: i.name,
        qty: i.qty,
        price: i.price,
        line_total: i.lineTotal,
      })),
      subtotal_satuan: calc.subtotalSatuan,
      total_price: calc.grandTotal,
      notes: customerNotes,
    };

    const originalLabel = saveOrderBtn.textContent;
    saveOrderBtn.disabled = true;
    saveOrderBtn.textContent = "⏳ Menyimpan pesanan...";

    const result = await window.BilasSupabase.saveLaundryOrderToSupabase(payload);

    saveOrderBtn.disabled = false;
    saveOrderBtn.textContent = originalLabel;

    if (!result.ok) {
      console.warn("Supabase insert error:", result.reason);
      showToast("Tabel Supabase belum siap. Silakan jalankan supabase-schema.sql dulu.");
      return;
    }

    state.lastSavedOrderCode = orderCode;
    savedOrderCodeEl.textContent = orderCode;
    orderSavedBox.hidden = false;
    document.getElementById("orderCodeInput").value = orderCode;
    renderSummary();
    showToast(`Pesanan ${orderCode} tersimpan di Supabase!`);
  });

  document.getElementById("copyOrderCodeBtn").addEventListener("click", async () => {
    const code = savedOrderCodeEl.textContent.trim();
    if (!code || code === "-") return;
    try {
      await navigator.clipboard.writeText(code);
      showToast("Kode pesanan berhasil disalin!");
    } catch {
      showToast(`Kode pesanan: ${code}`);
    }
  });

  // Lacak pesanan di Supabase
  const trackerForm = document.getElementById("orderTrackerForm");
  const trackResultEl = document.getElementById("orderTrackResult");

  trackerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const code = document.getElementById("orderCodeInput").value.trim().toUpperCase();
    if (!code) return;

    if (!window.BilasSupabase || !window.BilasSupabase.client) {
      trackResultEl.hidden = false;
      trackResultEl.className = "tracker-result is-error";
      trackResultEl.textContent = "Koneksi Supabase belum tersedia.";
      return;
    }

    const trackBtn = document.getElementById("trackOrderBtn");
    trackBtn.disabled = true;
    trackBtn.textContent = "⏳ Mencari...";

    const res = await window.BilasSupabase.trackLaundryOrderInSupabase(code);

    trackBtn.disabled = false;
    trackBtn.textContent = "🔍 Cek Status";

    trackResultEl.hidden = false;
    if (!res.ok) {
      trackResultEl.className = "tracker-result is-error";
      trackResultEl.textContent = res.notFound
        ? `Pesanan dengan kode "${code}" tidak ditemukan.`
        : `Belum dapat melacak pesanan (${res.reason}).`;
      return;
    }

    const o = res.order;
    const isDone = o.status === "Siap Diambil / Diantar" || o.status === "Selesai";
    const zoneName = o.zone === "local" ? "Pengadegan & Cikoko" : "Luar Pengadegan - Cikoko";
    const createdStr = new Date(o.created_at).toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    trackResultEl.className = "tracker-result";
    trackResultEl.innerHTML = `
      <div class="tracker-status-head">
        <strong>${escapeHtml(o.order_code)} — ${escapeHtml(o.customer_name)}</strong>
        <span class="status-pill ${isDone ? "done" : ""}">${escapeHtml(o.status)}</span>
      </div>
      <div class="tracker-meta">
        <span>📍 ${escapeHtml(zoneName)}</span>
        <span>💰 Total: <strong>${escapeHtml(formatRupiah(o.total_price))}</strong></span>
        <span>🕒 ${escapeHtml(createdStr)}</span>
      </div>
    `;
  });

  // Preset links from Service cards
  document.querySelectorAll("[data-preset]").forEach((link) => {
    link.addEventListener("click", () => {
      const preset = link.dataset.preset;
      const options = getAllKiloanOptions(state.calcZone);
      if (preset === "express") {
        const expressOpt =
          options.find((o) => o.name.toLowerCase().includes("6 jam")) || options[options.length - 1];
        state.calcKiloanId = expressOpt.id;
        if (state.calcWeight === 0) {
          state.calcWeight = 3;
          weightInput.value = 3;
        }
        renderCalculatorOptions();
        renderSummary();
      } else if (preset === "kiloan") {
        state.calcKiloanId = options[0].id;
        if (state.calcWeight === 0) {
          state.calcWeight = 3;
          weightInput.value = 3;
        }
        renderCalculatorOptions();
        renderSummary();
      }
    });
  });
}

function fixFileProtocolLinks() {
  if (window.location.protocol !== "file:") return;
  document.querySelectorAll("a[href]").forEach((a) => {
    const href = a.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("#")) return;
    const [pathPart, hashPart] = href.split("#");
    if (pathPart === "./" || pathPart === "../" || pathPart.endsWith("/")) {
      a.setAttribute("href", pathPart + "index.html" + (hashPart ? "#" + hashPart : ""));
    }
  });
}

function initUtilities() {
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  fixFileProtocolLinks();

  const copyAddrBtn = document.getElementById("copyAddressBtn");
  if (copyAddrBtn) {
    copyAddrBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`Bilas Laundry - ${OUTLET_ADDRESS}`);
        showToast("Alamat lengkap berhasil disalin!");
      } catch {
        showToast("Alamat: " + OUTLET_ADDRESS);
      }
    });
  }

  // Poster modal
  const modal = document.getElementById("posterModal");
  const openBtn = document.getElementById("openPosterBtn");
  const closeBtn = document.getElementById("closePosterBtn");

  if (modal && openBtn && closeBtn) {
    const closeModal = () => {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    openBtn.addEventListener("click", () => {
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }
}

async function syncPricingFromSupabase() {
  const badge = document.getElementById("pricingSourceBadge");
  if (!window.BilasSupabase) return;

  const res = await window.BilasSupabase.fetchLivePricingFromSupabase();
  if (!res.ok) {
    return;
  }

  const nextLocal = { kiloan: [], extra: [], satuan: [] };
  const nextOutside = { kiloan: [], extra: [], satuan: [] };

  res.rows.forEach((row) => {
    const targetZone = row.zone === "outside" ? nextOutside : nextLocal;
    if (!targetZone[row.category]) return;
    targetZone[row.category].push({
      id: row.id,
      name: row.name,
      meta: row.meta || "",
      price: Number(row.price) || 0,
      highlight: Boolean(row.highlight),
      isFree: Boolean(row.is_free),
    });
  });

  if (nextLocal.kiloan.length > 0) PRICING_DATA.local.kiloan = nextLocal.kiloan;
  if (nextLocal.extra.length > 0) PRICING_DATA.local.extra = nextLocal.extra;
  if (nextLocal.satuan.length > 0) PRICING_DATA.local.satuan = nextLocal.satuan;
  if (nextOutside.kiloan.length > 0) PRICING_DATA.outside.kiloan = nextOutside.kiloan;
  if (nextOutside.extra.length > 0) PRICING_DATA.outside.extra = nextOutside.extra;
  if (nextOutside.satuan.length > 0) PRICING_DATA.outside.satuan = nextOutside.satuan;

  if (badge) {
    badge.textContent = "🟢 Tarif Live Supabase";
    badge.classList.add("is-live");
  }

  renderPricingSection();
  renderCalculatorOptions();
  renderCalculatorSatuanList();
  renderSummary();
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initPricingEvents();
  initCalculatorEvents();
  initUtilities();

  renderPricingSection();
  renderCalculatorOptions();
  renderCalculatorSatuanList();
  renderSummary();
  syncPricingFromSupabase();
});
