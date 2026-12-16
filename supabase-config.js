const SUPABASE_URL = "https://lakfkkspaieuifbxzjbw.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_kLxigr-qkWxahuVlkYRGvQ_Sa3RjCst";

function createSupabaseClient() {
  if (typeof window === "undefined" || !window.supabase || !window.supabase.createClient) {
    return null;
  }
  return window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
}

const supabaseClient = createSupabaseClient();

async function fetchLivePricingFromSupabase() {
  if (!supabaseClient) {
    return { ok: false, reason: "SDK tidak termuat" };
  }

  try {
    const { data, error } = await supabaseClient
      .from("services_pricing")
      .select("id, zone, category, name, meta, price, highlight, is_free, sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error) {
      return { ok: false, reason: error.message, code: error.code };
    }

    if (!data || data.length === 0) {
      return { ok: false, reason: "Tabel services_pricing masih kosong" };
    }

    return { ok: true, rows: data };
  } catch (err) {
    return { ok: false, reason: err.message || "Gagal terhubung ke Supabase" };
  }
}

async function saveLaundryOrderToSupabase(orderPayload) {
  if (!supabaseClient) {
    return { ok: false, reason: "Supabase SDK belum siap" };
  }

  try {
    // Insert tanpa .select() agar tetap aman dengan kebijakan RLS INSERT-only untuk publik
    const { error } = await supabaseClient.from("laundry_orders").insert([orderPayload]);

    if (error) {
      return { ok: false, reason: error.message, code: error.code };
    }

    return { ok: true, orderCode: orderPayload.order_code };
  } catch (err) {
    return { ok: false, reason: err.message || "Gagal menyimpan pesanan ke Supabase" };
  }
}

async function trackLaundryOrderInSupabase(orderCode) {
  if (!supabaseClient) {
    return { ok: false, reason: "Supabase SDK belum siap" };
  }

  try {
    const { data, error } = await supabaseClient.rpc("track_laundry_order", {
      p_order_code: orderCode,
    });

    if (error) {
      return { ok: false, reason: error.message, code: error.code };
    }

    const row = Array.isArray(data) ? data[0] : data;
    if (!row) {
      return { ok: false, notFound: true, reason: "Kode pesanan tidak ditemukan." };
    }

    return { ok: true, order: row };
  } catch (err) {
    return { ok: false, reason: err.message || "Gagal melacak pesanan" };
  }
}

async function callAdminRpc(fnName, params = {}) {
  if (!supabaseClient) {
    return { ok: false, reason: "Supabase SDK belum siap." };
  }

  try {
    const { data, error } = await supabaseClient.rpc(fnName, params);
    if (error) {
      return { ok: false, reason: error.message, code: error.code };
    }
    return { ok: true, data };
  } catch (err) {
    return { ok: false, reason: err.message || "Terjadi kesalahan jaringan." };
  }
}

window.BilasSupabase = {
  url: SUPABASE_URL,
  client: supabaseClient,
  fetchLivePricingFromSupabase,
  saveLaundryOrderToSupabase,
  trackLaundryOrderInSupabase,
  adminLogin: (username, password) =>
    callAdminRpc("admin_login", { p_username: username, p_password: password }),
  adminLogout: (token) =>
    callAdminRpc("admin_logout", { p_token: token }),
  adminChangePassword: (token, oldPassword, newPassword) =>
    callAdminRpc("admin_change_password", {
      p_token: token,
      p_old_password: oldPassword,
      p_new_password: newPassword,
    }),
  adminListPricing: (token) =>
    callAdminRpc("admin_list_pricing", { p_token: token }),
  adminUpsertPricing: (token, product) =>
    callAdminRpc("admin_upsert_pricing", {
      p_token: token,
      p_id: product.id || "",
      p_zone: product.zone,
      p_category: product.category,
      p_name: product.name,
      p_meta: product.meta || "",
      p_price: Number(product.price) || 0,
      p_highlight: Boolean(product.highlight),
      p_is_free: Boolean(product.is_free),
      p_sort_order: Number(product.sort_order) || 0,
      p_is_active: product.is_active !== false,
    }),
  adminDeletePricing: (token, id) =>
    callAdminRpc("admin_delete_pricing", { p_token: token, p_id: id }),
  adminListOrders: (token) =>
    callAdminRpc("admin_list_orders", { p_token: token }),
  adminUpdateOrderStatus: (token, orderId, status) =>
    callAdminRpc("admin_update_order_status", {
      p_token: token,
      p_order_id: orderId,
      p_status: status,
    }),
};
