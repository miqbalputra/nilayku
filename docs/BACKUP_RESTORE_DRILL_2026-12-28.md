# Bukti Backup & Restore Drill — 2026-12-28

## Tujuan
Memastikan dump PostgreSQL terbaru dapat dipulihkan ke database bersih dan
data inti terbaca kembali.

## Bahan
- Dump: `/opt/nilayku/backups/nilayku-20261227.sql.gz` (mode 600, milik root).
- PostgreSQL container: `nilayku-pg` (PostgreSQL 16).
- Database uji terisolasi: `nilayku_restore_drill_20261228`.

## Langkah yang dijalankan
1. Membuat database sementara kosong `nilayku_restore_drill_20261228`.
2. Memulihkan dump:
   `sudo zcat /opt/nilayku/backups/nilayku-20261227.sql.gz | sudo docker exec -i nilayku-pg psql -U nilayku -d nilayku_restore_drill_20261228 -v ON_ERROR_STOP=1`
3. Menghitung jumlah baris tabel inti.
4. Menghapus database uji setelah verifikasi.

## Hasil verifikasi
| Tabel | Jumlah baris |
|---|---:|
| tenants | 1 |
| users | 2 |
| students | 30 |
| classes | 3 |
| question_sets | 1 |
| exams | 1 |
| attempts | 0 |
| audit_logs | 0 |

Status: **PASS** — dump dapat direstore tanpa error dan tabel inti terisi.

## Catatan
- Drill dilakukan pada database terisolasi, bukan menimpa database produksi.
- Data hasil rotasi kredensial setelah tanggal backup tidak akan kembali bila
  restore dilakukan ke snapshot ini; jalankan rotasi ulang setelah restore
  darurat.
- Offsite backup dan restore media upload belum termasuk drill ini; tetap
  jadwalkan latihan berkala di lingkungan staging.
