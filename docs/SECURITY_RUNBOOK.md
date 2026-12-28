# Runbook Keamanan & Alerting Nilayku

## Tujuan
Menjaga waktu deteksi insiden keamanan tetap singkat dan langkah respons tidak
ambigu. Runbook ini melengkapi `docs/SECURITY_AUDIT_2026-12-28.md`.

## Sumber log & metrik
- Log API: `journalctl -u nilayku-api -f`; request log memuat method, path,
  status, durasi, IP, `X-Request-Id`.
- Log webserve: `journalctl -u nilayku-webserve -f`.
- Status layanan: `/healthz`, `/readyz`, `/livez`; watchdog systemd
  `nilayku-watchdog.timer` menulis status ke `/opt/nilayku/data/status.txt`.
- Metrik Prometheus: aktifkan `METRICS_TOKEN` lalu scrape `/metrics` dengan
  `Authorization: Bearer <token>` dari jaringan internal saja.
- Webhook watchdog: isi `WATCH_WEBHOOK_URL` pada environment service (jangan
  pernah commit nilainya ke repo).

## Ambang alert yang disarankan
| Sinyal | Ambang | Tindakan awal |
|---|---|---|
| Lonjakan `401/403` | > 100 per 5 menit per IP atau total | Cek pola credential stuffing; blokir IP di Traefik/nginx |
| Lonjakan `429` | > 200 per 5 menit | Pastikan bukan serangan DDoS; naikkan hanya jika sah |
| Login gagal akun yang sama | 10+ dalam 15 menit | Akun otomatis terkunci; verifikasi pemilik saat unlock |
| Perubahan role/admin baru | Setiap kejadian | Audit `audit_logs`, verifikasi perubahan sah |
| Error `5xx` API | > 1% request 5 menit | Cek DB/backend; pertimbangkan maintenance page |
| `readyz` gagal | 2x berturut-turut | Cek PostgreSQL & koneksi pool; ikuti prosedur rollback |
| Kegagalan backup | 1x | Jalankan backup manual & verifikasi checksum/restore |
| Webhook payment gagal | 3x berturut-turut | Cek secret/signature & status payment gateway |

## Respons insiden singkat
1. **Identifikasi:** catat waktu, endpoint, IP, `X-Request-Id`, akun terdampak;
   jangan menyalin token/password ke tiket.
2. **Kurangi dampak:** blokir IP/rate limit, nonaktifkan akun, atau cabut
   `refresh_tokens` terkait (`UPDATE refresh_tokens SET revoked=true ...`).
3. **Rotasi:** jika secret/token terekspos, rotasi `JWT_SECRET` (mencabut semua
   sesi), password akun terdampak, token WhatsApp/payment, dan token GitHub/APK
   signing key bila relevan.
4. **Pemulihan:** pulihkan dari backup terverifikasi bila data tercemar; uji
   login & health check.
5. **Post-mortem:** isi `docs/INCIDENT-TEMPLATE.md`, tambahkan regression test,
   dan perbarui audit.

## Checklist rutin
- Mingguan: tinjau login gagal, 429, 5xx, audit log admin, dan status backup.
- Bulanan: `npm audit --omit=dev --audit-level=high`,
  `govulncheck ./...`, `go vet ./...`, tinjau dependency & izin akses.
- Kuartalan: uji restore backup, tabletop incident response, rotasi kredensial
  operator, dan review aturan firewall/rate limit.
