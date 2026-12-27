// Helper identitas peserta yang murni (mudah diuji) — dipakai kartu identitas,
// halaman konfirmasi, mulai ujian, dashboard, dan riwayat.

export function initialsOf(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase() || 'S'
}

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

/** Format tanggal YYYY-MM-DD tanpa bergeser zona waktu. */
export function formatDateID(date?: string): string {
  const raw = (date ?? '').trim()
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw)
  if (!m) return raw
  const month = Number(m[2])
  if (month < 1 || month > 12) return raw
  return `${Number(m[3])} ${MONTHS_ID[month - 1]} ${m[1]}`
}

/** Gabungan tempat & tanggal lahir untuk kartu peserta. */
export function birthLabel(place?: string, date?: string): string {
  const p = (place ?? '').trim()
  const d = formatDateID(date)
  if (p && d) return `${p}, ${d}`
  return p || d || '—'
}

/** Hanya izinkan path media internal untuk foto peserta. */
export function safePhotoPath(url?: string): string | null {
  const value = (url ?? '').trim()
  if (!value.startsWith('/api/v1/media/')) return null
  if (value.includes('..') || value.includes('\\') || value.includes('\n') || value.includes('\r')) return null
  return value
}
