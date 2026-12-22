const SESSION_TOKEN_KEY = "bilas_admin_token";
const SESSION_USER_KEY = "bilas_admin_user";
const PATH_NAME = window.location.pathname;
const IN_SUBFOLDER = /\/(admin|login)\/(index\.html)?$/i.test(PATH_NAME);
const IS_CLEAN_PATH = !/\.html$/i.test(PATH_NAME) && window.location.protocol !== "file:";
const ADMIN_URL = IN_SUBFOLDER ? "../admin/" : (IS_CLEAN_PATH ? "admin" : "admin.html");

document.addEventListener("DOMContentLoaded", async () => {
  const existingToken = sessionStorage.getItem(SESSION_TOKEN_KEY);
  if (existingToken && window.BilasSupabase) {
    const check = await window.BilasSupabase.adminListPricing(existingToken);
    if (check.ok) {
      window.location.replace(ADMIN_URL);
      return;
    }
    sessionStorage.removeItem(SESSION_TOKEN_KEY);
    sessionStorage.removeItem(SESSION_USER_KEY);
  }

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

    sessionStorage.setItem(SESSION_TOKEN_KEY, res.data.token);
    sessionStorage.setItem(SESSION_USER_KEY, res.data.username);
    window.location.href = ADMIN_URL;
  });
});
