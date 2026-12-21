<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>POS Helwa — Helwa Group</title>
  <meta name="theme-color" content="#0b4fa2" />
  <link rel="manifest" href="./manifest.webmanifest" />
  <style>
    :root {
      --helwa-blue: #0b4fa2;
      --helwa-blue-dark: #062f63;
      --helwa-blue-mid: #1463bd;
      --helwa-gold: #f2c400;
      --helwa-bg: #eef4fb;
      --helwa-card: #ffffff;
      --helwa-border: #d3e1f1;
      --helwa-text: #0f2238;
      --helwa-muted: #526882;
      --danger: #b42318;
      --success: #15803d;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(circle at 12% 10%, rgba(11, 79, 162, 0.12), transparent 42%),
        radial-gradient(circle at 90% 85%, rgba(242, 196, 0, 0.16), transparent 40%),
        var(--helwa-bg);
      color: var(--helwa-text);
    }

    .auth-wrap {
      min-height: 100vh;
      display: grid;
      grid-template-columns: 1.05fr 1fr;
    }

    .auth-art {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 44px;
      background: linear-gradient(150deg, var(--helwa-blue-dark) 0%, var(--helwa-blue) 58%, var(--helwa-blue-mid) 100%);
      color: #ffffff;
      overflow: hidden;
    }

    .auth-art-badge {
      position: absolute;
      top: 32px;
      left: 44px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(242, 196, 0, 0.55);
      font-size: 12px;
      font-weight: 700;
    }

    .auth-art .eyebrow {
      color: var(--helwa-gold);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 10px;
    }

    .auth-art h1 {
      margin: 0 0 12px;
      font-size: clamp(2rem, 3.2vw, 2.8rem);
      line-height: 1.1;
      letter-spacing: -0.02em;
    }

    .auth-art p {
      margin: 0;
      max-width: 440px;
      color: rgba(255, 255, 255, 0.88);
      line-height: 1.6;
      font-size: 0.95rem;
    }

    .auth-panel {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 28px 20px;
    }

    .auth-card {
      width: 100%;
      max-width: 420px;
      background: var(--helwa-card);
      border: 1px solid var(--helwa-border);
      border-radius: 18px;
      padding: 28px;
      box-shadow: 0 18px 40px rgba(6, 47, 99, 0.08);
    }

    .top-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 18px;
      flex-wrap: wrap;
    }

    .btn-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 9px;
      border: 1px solid var(--helwa-border);
      background: #f5f9fe;
      color: var(--helwa-blue-dark);
      font-size: 12.5px;
      font-weight: 700;
      text-decoration: none;
    }

    .btn-link:hover { background: #e4eefb; }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 14px;
    }

    .brand-mark {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: linear-gradient(145deg, var(--helwa-blue-dark), var(--helwa-blue));
      border: 2px solid rgba(242, 196, 0, 0.75);
      color: var(--helwa-gold);
      display: grid;
      place-items: center;
      font-weight: 900;
      font-size: 1rem;
      flex-shrink: 0;
    }

    .brand-name {
      font-size: 1.3rem;
      font-weight: 800;
      color: var(--helwa-blue-dark);
    }

    .auth-card .eyebrow {
      color: var(--helwa-blue);
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    .auth-card h2 { margin: 4px 0 4px; font-size: 1.5rem; }
    .sub { margin: 0 0 18px; color: var(--helwa-muted); font-size: 0.9rem; }
    .field { margin-bottom: 14px; }

    .field label {
      display: block;
      font-size: 12.5px;
      font-weight: 700;
      margin-bottom: 6px;
    }

    input {
      width: 100%;
      border: 1px solid var(--helwa-border);
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 0.95rem;
      color: var(--helwa-text);
      background: #fff;
      outline: none;
    }

    input:focus {
      border-color: var(--helwa-blue);
      box-shadow: 0 0 0 3px rgba(11, 79, 162, 0.14);
    }

    .password-wrap { position: relative; display: flex; align-items: center; }
    .password-wrap input { padding-right: 72px; }

    .toggle-pass-btn {
      position: absolute;
      right: 10px;
      background: transparent;
      border: 0;
      color: var(--helwa-blue);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      padding: 4px 6px;
    }

    .check-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 14px;
      font-size: 12.5px;
      color: var(--helwa-muted);
    }

    .check-row input { width: auto; }

    .btn {
      border: 0;
      border-radius: 10px;
      padding: 11px 16px;
      font-weight: 700;
      font-size: 0.92rem;
      cursor: pointer;
    }

    .btn:disabled { opacity: 0.65; cursor: not-allowed; }

    .btn-primary {
      background: linear-gradient(135deg, var(--helwa-blue) 0%, var(--helwa-blue-dark) 100%);
      color: #ffffff;
      box-shadow: 0 10px 20px rgba(11, 79, 162, 0.22);
    }

    .btn-secondary {
      background: #e9f1fb;
      color: var(--helwa-blue-dark);
      border: 1px solid var(--helwa-border);
    }

    .btn-block { width: 100%; }

    .message {
      min-height: 18px;
      margin-top: 10px;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--helwa-muted);
    }

    .message.is-error { color: var(--danger); }
    .message.is-success { color: var(--success); }

    .app {
      max-width: 820px;
      margin: 0 auto;
      padding: 20px 16px 40px;
      display: grid;
      gap: 14px;
    }

    .app.locked { display: none; }

    .card {
      background: var(--helwa-card);
      border: 1px solid var(--helwa-border);
      border-radius: 16px;
      padding: 16px 18px;
      box-shadow: 0 8px 24px rgba(6, 47, 99, 0.05);
    }

    .row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
    .row-between { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .meta { color: var(--helwa-muted); font-size: 0.85rem; }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-top: 12px;
    }

    .stat-box {
      background: #f5f9fe;
      border: 1px solid var(--helwa-border);
      border-radius: 12px;
      padding: 12px;
    }

    .stat-box strong {
      display: block;
      margin-top: 4px;
      font-size: 1.15rem;
      color: var(--helwa-blue-dark);
    }

    ul { margin: 10px 0 0; padding-left: 18px; display: grid; gap: 6px; }

    @media (max-width: 860px) {
      .auth-wrap { grid-template-columns: 1fr; }
      .auth-art { display: none; }
      .stats { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <section id="loginGate" class="auth-wrap">
    <aside class="auth-art">
      <div class="auth-art-badge">Outlet: helwa · PWA POS</div>
      <div>
        <div class="eyebrow">Finance &amp; Cash Flow System</div>
        <h1>Arus Kas Rapi.<br />Keputusan Tepat.</h1>
        <p>
          Catat transaksi kasir secara lokal (offline-ready) dan sinkronkan otomatis ke
          Google Sheets &amp; laporan keuangan Helwa Group.
        </p>
      </div>
    </aside>

    <main class="auth-panel">
      <div class="auth-card">
        <div class="top-actions">
          <a id="backToHomeBtn" class="btn-link" href="#" target="_top">← Home Apps Script</a>
          <span class="meta">Session Storage</span>
        </div>

        <div class="brand">
          <div class="brand-mark">HG</div>
          <div class="brand-name">Helwa Group</div>
        </div>

        <div class="eyebrow">POS Kasir Helwa</div>
        <h2>Selamat Datang</h2>
        <p class="sub">Masuk dengan ID kasir &amp; PIN untuk membuka POS atau lanjut ke Home.</p>

        <form id="loginForm" novalidate>
          <div class="field">
            <label for="kasirName">Nama / ID Kasir</label>
            <input id="kasirName" type="text" required placeholder="Contoh: kasir_helwa_01" autocomplete="username" />
          </div>

          <div class="field">
            <label for="kasirPin">PIN Kasir</label>
            <div class="password-wrap">
              <input id="kasirPin" type="password" inputmode="numeric" required placeholder="Masukkan PIN" autocomplete="current-password" />
              <button type="button" class="toggle-pass-btn" id="togglePassBtn">Lihat</button>
            </div>
          </div>

          <label class="check-row">
            <input id="redirectHomeCheck" type="checkbox" />
            <span>Buka halaman Home Apps Script setelah login</span>
          </label>

          <button class="btn btn-primary btn-block" id="loginBtn" type="submit">Masuk ke POS Helwa →</button>
          <button class="btn btn-secondary btn-block" id="testConnBtn" type="button" style="margin-top: 8px;">
            Tes Koneksi Apps Script
          </button>

          <div class="message" id="loginMessage" role="status" aria-live="polite"></div>
        </form>

        <p class="meta" style="margin-top: 22px; font-size: 11.5px;">
          © 2026 Helwa Group · Internal POS Access
        </p>
      </div>
    </main>
  </section>

  <div class="app locked">
    <div class="card row-between">
      <div class="brand" style="margin: 0;">
        <div class="brand-mark">HG</div>
        <div>
          <strong id="brandTitle" style="color: var(--helwa-blue-dark); font-size: 1.05rem;">POS Helwa</strong>
          <div class="meta" id="outletMeta">Outlet: helwa · DB: pos_db_helwa</div>
        </div>
      </div>
      <div class="row">
        <span class="meta" id="netStatus">Mengecek koneksi...</span>
        <button id="openHomeBtn" type="button" class="btn btn-secondary">Buka Home (Apps Script)</button>
        <button id="logoutBtn" type="button" class="btn btn-secondary">Logout</button>
      </div>
    </div>

    <div class="card">
      <form id="txForm" class="row">
        <input id="itemName" placeholder="Nama item (mis. Paket Helwa)" required />
        <input id="itemQty" type="number" min="1" value="1" style="max-width: 96px;" required />
        <input id="itemPrice" type="number" min="0" placeholder="Harga" required />
        <button type="submit" class="btn btn-primary">Simpan Transaksi</button>
      </form>
      <div class="row" style="margin-top: 12px;">
        <button id="syncBtn" type="button" class="btn btn-secondary">Sync ke Apps Script</button>
        <span class="meta" id="queueInfo">Antrean sync: 0</span>
      </div>
    </div>

    <div class="card">
      <div class="row-between">
        <div>
          <strong>Omzet Harian (Helwa)</strong>
          <div class="meta" id="summaryDateMeta">Tanggal: -</div>
        </div>
        <button id="refreshSummaryBtn" type="button" class="btn btn-secondary">Refresh Rekap</button>
      </div>
      <div class="stats">
        <div class="stat-box"><span class="meta">Total Omzet</span><strong id="dailyRevenue">Rp0</strong></div>
        <div class="stat-box"><span class="meta">Transaksi</span><strong id="dailyCount">0</strong></div>
        <div class="stat-box"><span class="meta">Item Terjual</span><strong id="dailyQty">0</strong></div>
      </div>
    </div>

    <div class="card">
      <strong>Riwayat Lokal (Helwa)</strong>
      <ul id="txList"></ul>
    </div>
  </div>

  <script>
    const POS_CONFIG = Object.freeze({
      outlet_id: "helwa",
      brandName: "POS Helwa",
      dbName: "pos_db_helwa",
      dbVersion: 1,
      cachePrefix: "pos-helwa-v3",
      swPath: "./sw-helwa.js",
      swScope: "./",
      endpoint: "https://script.google.com/macros/s/AKfycbxdW8uPiuAw6WrztqfQh6A11IYTec-TlrGXEWD--o35IPFUnZr0Mr6kQ8QtaMfaL06g/exec"
    });

    const SESSION_KEY = "helwa_pos_session_v1";
    const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

    function getHelwaHomeUrl(auth = {}) {
      if (auth && auth.redirectUrl) return String(auth.redirectUrl).trim();
      const page = String(auth.redirect || "home").trim().toLowerCase() || "home";
      const sep = POS_CONFIG.endpoint.includes("?") ? "&" : "?";
      return `${POS_CONFIG.endpoint}${sep}page=${encodeURIComponent(page)}`;
    }

    function setLoginMessage(text, type = "") {
      const el = document.getElementById("loginMessage");
      if (!el) return;
      el.textContent = text || "";
      el.classList.remove("is-error", "is-success");
      if (type === "error") el.classList.add("is-error");
      if (type === "success") el.classList.add("is-success");
    }

    async function parseJsonResponse(res) {
      const text = await res.text();
      try {
        return JSON.parse(text);
      } catch {
        if (/accounts\.google\.com|ServiceLogin|Sign in/i.test(text)) {
          throw new Error("Web App butuh akses 'Anyone'. Perbarui deployment Apps Script.");
        }
        throw new Error(`Respons Apps Script bukan JSON (HTTP ${res.status}).`);
      }
    }

    async function postAppsScript(payload) {
      if (!navigator.onLine) throw new Error("Perangkat sedang offline.");
      const res = await fetch(POS_CONFIG.endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const data = await parseJsonResponse(res);
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      return data;
    }

    function getHelwaSession() {
      try {
        const raw = sessionStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        const s = JSON.parse(raw);
        if (!s || s.outlet_id !== POS_CONFIG.outlet_id) return null;
        if (Date.now() > Number(s.expires_at || 0)) {
          sessionStorage.removeItem(SESSION_KEY);
          return null;
        }
        return s;
      } catch {
        return null;
      }
    }

    function applyAuthGate() {
      const session = getHelwaSession();
      const gateEl = document.getElementById("loginGate");
      const appEl = document.querySelector(".app");
      const metaEl = document.getElementById("outletMeta");

      if (!session) {
        gateEl.style.display = "grid";
        appEl.classList.add("locked");
        return false;
      }

      gateEl.style.display = "none";
      appEl.classList.remove("locked");
      if (metaEl) {
        metaEl.textContent = `Outlet: ${session.outlet_id} · Kasir: ${session.cashier} · DB: ${POS_CONFIG.dbName}`;
      }
      return true;
    }

    document.getElementById("backToHomeBtn").href = getHelwaHomeUrl({ redirect: "home" });
    document.getElementById("openHomeBtn").addEventListener("click", () => {
      const url = getHelwaHomeUrl(getHelwaSession() || { redirect: "home" });
      window.open(url, "_blank", "noopener,noreferrer");
    });

    document.getElementById("togglePassBtn").addEventListener("click", () => {
      const input = document.getElementById("kasirPin");
      const btn = document.getElementById("togglePassBtn");
      const hidden = input.type === "password";
      input.type = hidden ? "text" : "password";
      btn.textContent = hidden ? "Sembunyi" : "Lihat";
    });

    document.getElementById("testConnBtn").addEventListener("click", async () => {
      setLoginMessage("Menguji koneksi ke Apps Script...");
      try {
        const dateKey = getLocalDateKey();
        const url = new URL(POS_CONFIG.endpoint);
        url.searchParams.set("action", "summary");
        url.searchParams.set("outlet_id", POS_CONFIG.outlet_id);
        url.searchParams.set("date", dateKey);
        const res = await fetch(url.toString(), { method: "GET" });
        const data = await parseJsonResponse(res);
        if (!data.ok) throw new Error(data.error || "Respons ok: false");
        setLoginMessage(
          `Terhubung ke ${data.sheet || "Transaksi_Helwa"} · Omzet: Rp${Number(data.total_revenue || 0).toLocaleString("id-ID")}`,
          "success"
        );
      } catch (err) {
        setLoginMessage(err.message || "Gagal terhubung.", "error");
      }
    });

    document.getElementById("loginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = document.getElementById("loginBtn");
      const cashier = document.getElementById("kasirName").value.trim();
      const pin = document.getElementById("kasirPin").value.trim();
      const shouldRedirectHome = document.getElementById("redirectHomeCheck").checked;

      if (!cashier || !pin) {
        setLoginMessage("Kasir dan PIN wajib diisi.", "error");
        return;
      }

      btn.disabled = true;
      btn.textContent = "Memeriksa...";
      setLoginMessage("Memverifikasi login...");

      try {
        const auth = await postAppsScript({
          action: "login",
          outlet_id: POS_CONFIG.outlet_id,
          cashier,
          pin
        });
        if (!auth.ok) throw new Error(auth.error || "PIN atau ID kasir tidak valid.");

        const homeUrl = getHelwaHomeUrl(auth);
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({
          outlet_id: POS_CONFIG.outlet_id,
          cashier: auth.cashier || cashier,
          token: auth.token || "",
          redirectUrl: homeUrl,
          login_at: Date.now(),
          expires_at: Date.now() + SESSION_TTL_MS
        }));

        document.getElementById("kasirPin").value = "";
        setLoginMessage("Login berhasil.", "success");

        if (shouldRedirectHome) {
          window.location.assign(homeUrl);
          return;
        }

        if (applyAuthGate()) {
          await render();
          await fetchHelwaSummary();
        }
      } catch (err) {
        setLoginMessage(err.message || "Gagal login.", "error");
      } finally {
        btn.disabled = false;
        btn.textContent = "Masuk ke POS Helwa →";
      }
    });

    document.getElementById("logoutBtn").addEventListener("click", async () => {
      const session = getHelwaSession();
      sessionStorage.removeItem(SESSION_KEY);
      applyAuthGate();
      if (session && session.token && navigator.onLine) {
        try {
          await postAppsScript({ action: "logout", outlet_id: POS_CONFIG.outlet_id, token: session.token });
        } catch {}
      }
    });

    function openHelwaDB() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(POS_CONFIG.dbName, POS_CONFIG.dbVersion);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains("transactions")) {
            const store = db.createObjectStore("transactions", { keyPath: "id" });
            store.createIndex("by_outlet", "outlet_id", { unique: false });
            store.createIndex("by_sync", "synced", { unique: false });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async function saveTransaction(tx) {
      const db = await openHelwaDB();
      return new Promise((resolve, reject) => {
        const trx = db.transaction("transactions", "readwrite");
        trx.objectStore("transactions").put({ ...tx, outlet_id: POS_CONFIG.outlet_id, synced: 0 });
        trx.oncomplete = () => resolve();
        trx.onerror = () => reject(trx.error);
      });
    }

    async function getTransactions() {
      const db = await openHelwaDB();
      return new Promise((resolve, reject) => {
        const trx = db.transaction("transactions", "readonly");
        const req = trx.objectStore("transactions").index("by_outlet").getAll(POS_CONFIG.outlet_id);
        req.onsuccess = () => resolve(req.result.sort((a, b) => b.created_at - a.created_at));
        req.onerror = () => reject(req.error);
      });
    }

    async function markSynced(ids) {
      const db = await openHelwaDB();
      return new Promise((resolve, reject) => {
        const trx = db.transaction("transactions", "readwrite");
        const store = trx.objectStore("transactions");
        ids.forEach((id) => {
          const getReq = store.get(id);
          getReq.onsuccess = () => {
            if (getReq.result) store.put({ ...getReq.result, synced: 1 });
          };
        });
        trx.oncomplete = () => resolve();
        trx.onerror = () => reject(trx.error);
      });
    }

    async function render() {
      const rows = await getTransactions();
      const pending = rows.filter((r) => r.synced === 0);
      document.getElementById("queueInfo").textContent = `Antrean sync: ${pending.length}`;
      document.getElementById("txList").innerHTML = rows.map((r) =>
        `<li>${r.item} × ${r.qty} — Rp${Number(r.total).toLocaleString("id-ID")} ` +
        `<span class="meta">(${r.synced ? "synced" : "pending"})</span></li>`
      ).join("");
    }

    function updateNetStatus() {
      document.getElementById("netStatus").textContent =
        navigator.onLine ? "Online" : "Offline (tersimpan lokal)";
    }

    function getLocalDateKey(date = new Date()) {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).formatToParts(date);
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      return `${map.year}-${map.month}-${map.day}`;
    }

    async function fetchHelwaSummary(dateKey = getLocalDateKey()) {
      const metaEl = document.getElementById("summaryDateMeta");
      metaEl.textContent = `Tanggal: ${dateKey} · Memuat...`;
      if (!navigator.onLine) {
        metaEl.textContent = `Tanggal: ${dateKey} · Offline`;
        return;
      }
      const url = new URL(POS_CONFIG.endpoint);
      url.searchParams.set("action", "summary");
      url.searchParams.set("outlet_id", POS_CONFIG.outlet_id);
      url.searchParams.set("date", dateKey);
      try {
        const res = await fetch(url.toString(), { method: "GET" });
        const data = await parseJsonResponse(res);
        if (!data.ok) throw new Error(data.error || "Gagal rekap");
        document.getElementById("dailyRevenue").textContent = "Rp" + Number(data.total_revenue || 0).toLocaleString("id-ID");
        document.getElementById("dailyCount").textContent = String(data.total_transactions ?? 0);
        document.getElementById("dailyQty").textContent = String(data.total_qty ?? 0);
        metaEl.textContent = `Tanggal: ${data.date || dateKey} · Sheet: ${data.sheet}`;
      } catch (err) {
        metaEl.textContent = `Tanggal: ${dateKey} · ${err.message || "Gagal rekap"}`;
      }
    }

    async function syncPendingTransactions(silent = false) {
      const session = getHelwaSession();
      if (!session) return applyAuthGate();
      const rows = await getTransactions();
      const pending = rows.filter((r) => r.synced === 0);
      if (!pending.length) return;

      try {
        const data = await postAppsScript({
          action: "sync_transactions",
          outlet_id: POS_CONFIG.outlet_id,
          token: session.token || "",
          transactions: pending
        });
        if (!data.ok) {
          if (data.code === "UNAUTHORIZED") {
            sessionStorage.removeItem(SESSION_KEY);
            applyAuthGate();
          }
          if (!silent) alert(data.error || "Sync ditolak");
          return;
        }
        const ids = Array.isArray(data.synced_ids) && data.synced_ids.length
          ? data.synced_ids
          : pending.map((p) => p.id);
        await markSynced(ids);
        await render();
        await fetchHelwaSummary();
      } catch (err) {
        if (!silent) alert(err.message || "Gagal sync");
      }
    }

    document.getElementById("refreshSummaryBtn").addEventListener("click", () => fetchHelwaSummary());
    document.getElementById("syncBtn").addEventListener("click", () => syncPendingTransactions(false));

    document.getElementById("txForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const session = getHelwaSession();
      if (!session) return applyAuthGate();
      const item = document.getElementById("itemName").value.trim();
      const qty = Number(document.getElementById("itemQty").value || 1);
      const price = Number(document.getElementById("itemPrice").value || 0);
      await saveTransaction({
        id: `HLW-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        outlet_id: POS_CONFIG.outlet_id,
        cashier: session.cashier,
        item,
        qty,
        price,
        total: qty * price,
        created_at: Date.now()
      });
      e.target.reset();
      document.getElementById("itemQty").value = 1;
      await render();
    });

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register(POS_CONFIG.swPath, { scope: POS_CONFIG.swScope }).catch(() => {});
        if (getHelwaSession()) fetchHelwaSummary();
      });
    }

    window.addEventListener("online", () => {
      updateNetStatus();
      if (getHelwaSession()) {
        fetchHelwaSummary();
        syncPendingTransactions(true);
      }
    });
    window.addEventListener("offline", updateNetStatus);
    updateNetStatus();
    if (applyAuthGate()) {
      render();
      fetchHelwaSummary();
    }
  </script>
</body>
</html>
