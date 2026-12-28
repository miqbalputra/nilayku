# Audit Keamanan Nilayku — 2026-12-28

## Ringkasan

Tidak ada aplikasi yang dapat dijamin **100% aman** tanpa audit independen, uji
penetrasi, dan pemantauan berkelanjutan. Dokumen ini mencatat pemeriksaan yang
dilakukan pada kode/konfigurasi, hardening yang diterapkan, bukti verifikasi,
dan risiko sisa yang harus ditangani operator.

## Hardening yang diterapkan pada audit ini

1. **Validasi JWT diperketat** (`backend/internal/auth/auth.go`):
   - hanya menerima `HS256` (menolak HS384/HS512),
   - wajib issuer `nilayku`,
   - wajib memiliki `exp` (token tanpa kedaluwarsa ditolak).
2. **Header keamanan web diperketat** (`backend/cmd/webserve/main.go`):
   - tambah `Cross-Origin-Opener-Policy: same-origin`,
   - tambah `Cross-Origin-Resource-Policy: same-origin`,
   - tambah `X-Permitted-Cross-Domain-Policies: none`,
   - CSP: tambah `frame-src 'none'`, `object-src 'none'`; `img-src`/`media-src`
     dibatasi ke `'self' data: blob:`; `connect-src` dibatasi ke `'self'`.
3. **Respons API tidak di-cache** (`backend/internal/httpx/httpx.go`):
   - seluruh respons JSON API memakai `Cache-Control: no-store` (kecuali sudah
     diset handler lain).

## Kontrol yang sudah ada dan diverifikasi

- Password memakai **Argon2id** dengan batas konkurensi; login staf memakai
  pembatasan percobaan + lockout sementara, serta rate limit per IP/akun.
- Login siswa dan tamu memiliki rate limit; refresh token dirotasi dan family
  dicabut saat reuse terdeteksi.
- Refresh cookie `HttpOnly`, `SameSite=Lax`, dan `Secure` pada production HTTPS.
- Logout memakai custom CSRF header (`X-Nilayku-Logout: 1`).
- CORS production dibatasi ke origin eksplisit; preflight origin asing tidak
  mendapat `Access-Control-Allow-Origin`.
- CSP produksi: `script-src 'self'`, `frame-ancestors 'none'`, tanpa inline
  script; HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy` terpasang pada halaman dan API.
- Konfigurasi produksi (`APP_ENV=production`) lolos FailFast: secret JWT/seed,
  DSN, snapshot key, `PUBLIC_BASE_URL` HTTPS, CORS eksplisit; file env mode
  `0600` milik root; layanan API/webserve listen loopback di balik proxy.
- Isolasi tenant memakai RLS + transaksi `WithTenant`; query baru
  `/student/me/profile` hanya mengembalikan data identitas non-sensitif
  (tanpa email/HP) dan foto peserta dibatasi hanya untuk pemiliknya.
- Upload/media: batas ukuran, sniffing MIME, penolakan symlink/traversal, dan
  otorisasi objek per tenant/siswa.
- Frontend: sanitasi HTML berlapis untuk konten soal/media, tanpa `eval`/
  `new Function`; `dangerouslySetInnerHTML` hanya lewat renderer tersanitasi.
- Android: `usesCleartextTraffic=false`, `networkSecurityConfig` hanya sistem
  trust anchor, `allowBackup=false`, SSL error dibatalkan, debugging WebView
  dimatikan, navigasi dibatasi host HTTPS, JavaScript bridge hanya mengekspos
  status boolean perangkat + aksi cek perangkat.
- Dependency: `npm audit --omit=dev` di `frontend` = **0 vulnerability** saat
  audit ini; toolchain Go `1.27.5` dan `golang.org/x/net v0.64.0` sudah memuat
  perbaikan yang sebelumnya tercatat di dokumen remediasi.

## Bukti verifikasi

- `go vet ./...` — PASS.
- `go test ./... -count=1` (backend) — PASS seluruh paket.
- `go test ./internal/auth ./internal/httpmw ./internal/httpx ./internal/api ./cmd/webserve ./internal/users ./internal/students ./internal/exams -count=1` — PASS.
- `npm run typecheck` & `npm run build` frontend — PASS.
- `bash scripts/test-frontend.sh` — 222/222 PASS.
- `npm audit --omit=dev --json` frontend — 0 vulnerability.
- Verifikasi langsung header produksi preview via HTTPS: CSP baru, COOP/CORP,
  HSTS, `nosniff`, `X-Permitted-Cross-Domain-Policies`, dan `Cache-Control:
  no-store` pada respons login API terpasang.
- Uji browser setelah CSP diperketat: portal, login siswa, identitas, dan
  simulasi berjalan tanpa console error/CSP violation.

## Tindak lanjut P0 (dikerjakan 2026-12-28)

- **Rotasi kredensial demo:** seluruh 30 akun siswa demo dan akun guru demo
  telah diberi password acak unik; token ujian `DEMO01` dirotasi; seluruh
  refresh token lama dicabut. Login dengan kredensial lama (`Siswa#123`,
  `Guru#12345`, token `DD6367`) sudah terverifikasi gagal `401`. Kredensial
  baru disimpan privat di `/home/ubuntu/project/Nilayku/demo-seed/creds-demo-rotated.json`
  (mode `0600`, di luar repo).
- **Rate limit edge diterapkan:** Traefik preview kini membatasi endpoint auth
  (30 req/menit, burst 20) dan API umum (300 req/menit, burst 120); template
  `deploy/nginx.conf` dan `deploy/nginx-host.conf` ikut diperbarui untuk
  deployment nginx. Uji 30 request beruntun ke `/api/v1/auth/me` menghasilkan
  `401` untuk 20 request pertama lalu `429` untuk sisanya.
- **Konfigurasi Traefik** disimpan sebagai template di
  `deploy/traefik-nilayku.yaml`.
- **Alerting & runbook:** `METRICS_TOKEN` sudah dikonfigurasi di API preview
  (`/metrics` loopback: 401 tanpa token, 200 dengan token), aturan Prometheus
  tersedia di `deploy/prometheus/nilayku-alerts.yml`, dan runbook ada di
  `docs/SECURITY_RUNBOOK.md`. Pengiriman alert ke kanal nyata tetap perlu
  mengisi `WATCH_WEBHOOK_URL`/scraper Prometheus operator.
- **Backup restore drill:** dump `nilayku-20261227.sql.gz` berhasil direstore
  ke database terisolasi dan tabel inti terverifikasi; bukti ada di
  `docs/BACKUP_RESTORE_DRILL_2026-12-28.md`.
- **Systemd non-root:** layanan preview `nilayku-api`, `nilayku-webserve`, dan
  `nilayku-worker` dijalankan sebagai user sistem `nilayku` dengan sandbox
  systemd (`ProtectSystem=strict`, `ProtectHome=true`, `NoNewPrivileges`,
  `PrivateTmp`, `UMask=0077`).
- **Privasi & onboarding:** halaman publik Kebijakan Privasi ditambahkan di
  `/privacy`, tautan consent di registrasi/login/portal, serta panduan
  onboarding & checklist hari-H di `docs/PANDUAN_ONBOARDING_SEKOLAH.md` dan
  `docs/CHECKLIST_HARI_H.md`.
- **Dependabot:** konfigurasi pembaruan otomatis dependency ada di
  `.github/dependabot.yml`.
- **Pengingat 2FA admin:** `/auth/me` kini mengembalikan `totp_enabled`; layout
  guru menampilkan banner peringatan + tautan aktivasi 2FA untuk owner/admin
  yang belum mengaktifkannya (enforcement login penuh tetap backlog P1 agar
  proses enrolment tidak terkunci).

## Risiko sisa yang belum bisa ditutup dari kode saja

1. **Kredensial demo sudah dirotasi** untuk preview. Untuk produksi/nyata:
   nonaktifkan akun demo sepenuhnya atau kelola kredensial lewat distribusi
   kartu peserta resmi; jangan pernah memakai password default.
2. **Rate limiter in-memory per instance** — hilang saat restart dan tidak
   terkoordinasi antar-replica; tambahkan rate limit di reverse proxy/WAF untuk
   deployment multi-instance.
3. **`style-src 'unsafe-inline'`** masih diperlukan untuk atribut style React
   dinamis; jangan menambah script inline. Audit XSS tetap wajib setiap ada
   fitur rich-content baru.
4. **Belum ada uji penetrasi independen, WAF, SIEM/monitoring alert, dan uji
   beban adverarial**; audit ini adalah review kode/konfigurasi, bukan jaminan
   keamanan mutlak.
5. **Android release signing key, distribusi APK, dan keamanan perangkat
   pengguna** di luar cakupan audit kode ini; pastikan keystore produksi aman
   dan APK hanya didistribusikan dari sumber resmi.
