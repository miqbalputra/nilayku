# Nilayku — Brand & Domain Switch Checklist

- **Nama produk:** Nilayku
- **Tagline:** Ujian tenang, nilai jelas.
- **Domain target:** `nilayku.com` (belum dibeli; sementara memakai `https://nilayku.129.226.92.76.sslip.io`)
- **Aplikasi Android:** Nilayku Ujian (`id.nilayku.exam`, versi 1.2.0)

## Identifier internal

Seluruh identifier internal sudah memakai nama **nilayku**:

- Key penyimpanan browser `nilayku.*`, database `nilayku`, cache `nilayku-*`, PWA id `nilayku-siswa`
- Header internal `X-Nilayku-Logout`, `X-Nilayku-Client`
- Jembatan native `window.NilaykuNative`
- Penanda User-Agent aplikasi `NilaykuAndroid/<versi>`
- Package Android `id.nilayku.exam`, namespace `id.nilayku.exam`
- Modul Go `nilayku/backend`, database/role `nilayku` & `nilayku_app`
- Systemd, container Docker, env, dan path runtime `/opt/nilayku`

Karena package Android berubah, versi 1.2.0 adalah aplikasi baru yang harus
di-install ulang (bukan update dari 1.1.0). Karena key storage/domain berubah,
pengguna perlu login ulang sekali.

## Saat `nilayku.com` dibeli

1. **DNS & TLS:** arahkan `nilayku.com` dan `www.nilayku.com` ke VPS, pasang
   router Traefik + sertifikat Let's Encrypt, redirect HTTP → HTTPS.
2. **Env web/API:** ubah `PUBLIC_BASE_URL` dan `CORS_ALLOWED_ORIGINS` ke
   `https://nilayku.com`, restart `nilayku-api` dan `nilayku-webserve`.
3. **APK:** build ulang release dengan base URL baru memakai keystore yang sama:
   ```bash
   ./gradlew assembleRelease -PnilaykuBaseUrl=https://nilayku.com
   ```
   naikkan `versionCode`/`versionName`, lalu publish ke `/download/android`.
4. **Komunikasi:** perbarui tautan email, bantuan, kebijakan privasi, dan sosial
   media. Cek merek di DJKI sebelum pengumuman komersial.
