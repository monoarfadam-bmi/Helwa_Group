# Helwa_Group

POS Helwa — aplikasi kasir PWA terpisah dari [POS-Oi-cake-pwa](https://github.com/monoarfadam-bmi/POS-Oi-cake-pwa) dengan isolasi data `outlet_id: "helwa"`.

## Struktur File
- `README.md` — dokumentasi repositori
- `index.html` — UI kasir, IndexedDB (`pos_db_helwa`), antrean sinkronisasi offline
- `manifest.webmanifest` — konfigurasi PWA standalone
- `sw-helwa.js` — Service Worker & cache terisolasi (`pos-helwa-v1`)

## Konfigurasi Cepat
- `outlet_id`: `helwa`
- `dbName`: `pos_db_helwa`
- `endpoint`: ganti `YOUR_APPS_SCRIPT_WEB_APP_URL` di `index.html` dengan URL Web App Google Apps Script

## Deploy (GitHub Pages)
1. Commit `README.md`, `index.html`, `manifest.webmanifest`, dan `sw-helwa.js` ke branch `main`.
2. Buka **Settings → Pages** lalu pilih deploy dari branch `main`.
3. Uji 1 transaksi offline dan cek di DevTools → Application → IndexedDB bahwa DB terpisah dari POS Oi Cake.
