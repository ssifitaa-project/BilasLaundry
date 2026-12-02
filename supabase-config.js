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

window.BilasSupabase = {
  url: SUPABASE_URL,
  client: supabaseClient,
  fetchLivePricingFromSupabase,
  saveLaundryOrderToSupabase,
  trackLaundryOrderInSupabase,
};
