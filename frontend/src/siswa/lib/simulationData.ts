// Bank soal simulasi statis — sepenuhnya lokal, tidak pernah dikirim ke server
// atau disimpan ke IndexedDB.
import type { FetchedQuestion } from '../types'
import type { AnswerValue } from '../components/QuestionView'

export interface SimulationItem {
  q: FetchedQuestion
  answerKey: string | string[]
  explanation: string
}

export const SIM_DURATION_SECONDS = 10 * 60

export const SIMULATION_RULES = [
  'Simulasi hanya latihan — jawaban dan nilai tidak dicatat pada akun atau laporan sekolah.',
  'Tidak diperlukan login, Kode Pengawas, kamera, atau pemeriksaan perangkat.',
  'Waktu berjalan otomatis; jika habis, simulasi selesai dan hasil langsung ditampilkan.',
  'Gunakan tombol nomor soal atau Riwayat Jawaban untuk berpindah soal dan memeriksa jawaban.',
]

export const SIMULATION_ITEMS: SimulationItem[] = [
  {
    q: {
      id: 'sim-1',
      type: 'mcq',
      points: 1,
      body: 'Bacalah paragraf berikut!\n\nSiswa yang terbiasa mengatur waktu belajar akan lebih siap menghadapi ujian. Mereka membuat jadwal, membagi materi, dan menyisihkan waktu untuk mengulang catatan. Kebiasaan ini membantu mengurangi rasa cemas saat hari ujian tiba.\n\nIde pokok paragraf tersebut adalah ...',
      options: [
        { id: 'a', text: 'Rasa cemas selalu muncul saat ujian sekolah.' },
        { id: 'b', text: 'Mengatur waktu belajar membuat siswa lebih siap menghadapi ujian.' },
        { id: 'c', text: 'Siswa harus menghafal seluruh catatan sebelum ujian.' },
        { id: 'd', text: 'Jadwal belajar hanya diperlukan saat menjelang ujian.' },
      ],
    },
    answerKey: 'b',
    explanation: 'Paragraf menjelaskan bahwa kebiasaan mengatur waktu belajar membuat siswa lebih siap dan mengurangi rasa cemas saat ujian.',
  },
  {
    q: {
      id: 'sim-2',
      type: 'mcq',
      points: 1,
      body: 'Harga 3 buku tulis adalah Rp45.000. Berapa harga 5 buku tulis yang sama?',
      options: [
        { id: 'a', text: 'Rp60.000' },
        { id: 'b', text: 'Rp70.000' },
        { id: 'c', text: 'Rp75.000' },
        { id: 'd', text: 'Rp80.000' },
      ],
    },
    answerKey: 'c',
    explanation: 'Harga satu buku = Rp45.000 ÷ 3 = Rp15.000. Maka 5 buku = 5 × Rp15.000 = Rp75.000.',
  },
  {
    q: {
      id: 'sim-3',
      type: 'mcq',
      points: 1,
      body: 'Semua siswa peserta ujian wajib membawa kartu peserta. Andi adalah siswa peserta ujian. Kesimpulan yang tepat adalah ...',
      options: [
        { id: 'a', text: 'Andi wajib membawa kartu peserta.' },
        { id: 'b', text: 'Andi tidak wajib membawa kartu peserta.' },
        { id: 'c', text: 'Semua siswa membawa kartu peserta.' },
        { id: 'd', text: 'Hanya Andi yang membawa kartu peserta.' },
      ],
    },
    answerKey: 'a',
    explanation: 'Karena semua siswa peserta ujian wajib membawa kartu peserta dan Andi termasuk di dalamnya, Andi wajib membawa kartu peserta.',
  },
  {
    q: {
      id: 'sim-4',
      type: 'mcq_complex',
      points: 2,
      body: 'Pilih DUA pernyataan yang benar tentang tata tertib ujian berbasis komputer.',
      options: [
        { id: 'a', text: 'Jawaban sebaiknya diperiksa kembali sebelum menekan tombol selesai.' },
        { id: 'b', text: 'Membuka aplikasi lain saat ujian berlangsung diperbolehkan.' },
        { id: 'c', text: 'Waktu pengerjaan perlu dipantau agar semua soal sempat dikerjakan.' },
        { id: 'd', text: 'Koneksi internet tidak perlu diperhatikan sama sekali.' },
      ],
    },
    answerKey: ['a', 'c'],
    explanation: 'Memeriksa jawaban sebelum selesai dan memantau waktu adalah kebiasaan baik. Membuka aplikasi lain dan mengabaikan koneksi justru berisiko.',
  },
  {
    q: {
      id: 'sim-5',
      type: 'short_answer',
      points: 1,
      body: 'Isilah titik-titik berikut.\n\nHasil dari 12 × 8 adalah ...',
    },
    answerKey: '96',
    explanation: '12 × 8 = 96.',
  },
  {
    q: {
      id: 'sim-6',
      type: 'mcq',
      points: 1,
      body: 'Kalimat berikut yang menggunakan ejaan baku adalah ...',
      options: [
        { id: 'a', text: 'Para siswa-siswa mengikuti ujian dengan tertib.' },
        { id: 'b', text: 'Para siswa mengikuti ujian dengan tertib.' },
        { id: 'c', text: 'Para siswa mengikuti ujian dengan tertib sekali banget.' },
        { id: 'd', text: 'Para siswa ikut ujian dengan tertib.' },
      ],
    },
    answerKey: 'b',
    explanation: 'Kata “para” sudah bermakna jamak sehingga tidak perlu diulang dengan “siswa-siswa”, dan “tertib” adalah bentuk baku.',
  },
]

function normalizeArray(v: unknown): string[] {
  if (!Array.isArray(v)) return []
  return v.map(x => String(x).trim().toLowerCase()).filter(Boolean).sort()
}

export function isAnsweredValue(value: AnswerValue | undefined): boolean {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim() !== ''
  if (Array.isArray(value)) return value.length > 0
  return Object.values(value).some(v => String(v ?? '').trim() !== '')
}

export function isSimulationCorrect(item: SimulationItem, value: AnswerValue | undefined): boolean {
  if (value === null || value === undefined) return false
  if (item.q.type === 'mcq_complex') {
    const expected = normalizeArray(item.answerKey)
    const given = normalizeArray(value)
    return expected.length === given.length && expected.every((v, i) => v === given[i])
  }
  if (Array.isArray(item.answerKey)) return false
  if (item.q.type === 'short_answer') {
    return String(value).trim().toLowerCase() === item.answerKey.trim().toLowerCase()
  }
  return String(value).trim().toLowerCase() === item.answerKey.trim().toLowerCase()
}

export interface SimulationResult {
  correct: number
  total: number
  percent: number
  items: Array<{
    item: SimulationItem
    value: AnswerValue | undefined
    correct: boolean
    answered: boolean
  }>
}

export function scoreSimulation(answers: Record<string, AnswerValue>): SimulationResult {
  const items = SIMULATION_ITEMS.map(item => {
    const value = answers[item.q.id]
    return {
      item,
      value,
      correct: isSimulationCorrect(item, value),
      answered: isAnsweredValue(value),
    }
  })
  const correct = items.filter(x => x.correct).length
  const total = items.length
  return {
    correct,
    total,
    percent: total ? Math.round((correct / total) * 100) : 0,
    items,
  }
}

export function formatSimClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function answerDisplay(item: SimulationItem, value: AnswerValue | undefined): string {
  if (value === null || value === undefined || !isAnsweredValue(value)) return 'Belum dijawab'
  const opts = item.q.options ?? []
  const labelOf = (id: string) => {
    const idx = opts.findIndex(o => o.id === id)
    return idx >= 0 ? `${String.fromCharCode(65 + idx)}. ${opts[idx].text}` : id
  }
  if (typeof value === 'string') return item.q.type === 'short_answer' ? value : labelOf(value)
  if (Array.isArray(value)) return value.map(v => labelOf(String(v))).join('; ')
  return Object.values(value).join('; ')
}
