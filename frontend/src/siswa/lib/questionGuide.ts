// Panduan menjawab per jenis soal — dipakai label jenis soal yang dapat diklik
// di layar ujian & simulasi.
export interface QuestionGuide {
  label: string
  summary: string
  steps: string[]
  tip: string
}

const GUIDES: Record<string, QuestionGuide> = {
  mcq: {
    label: 'Pilihan Ganda',
    summary: 'Pilih satu jawaban yang paling tepat dari pilihan yang tersedia.',
    steps: [
      'Baca soal dan seluruh pilihan jawaban dengan teliti.',
      'Klik salah satu kartu pilihan (A–E) untuk memilihnya.',
      'Untuk mengganti jawaban, klik pilihan lain; jawaban lama otomatis terganti.',
      'Gunakan tombol Ragu-ragu bila ingin menandai soal untuk diperiksa kembali.',
    ],
    tip: 'Jawaban tersimpan otomatis. Pastikan tidak ada pilihan yang terlewat sebelum menekan Selesai.',
  },
  mcq_complex: {
    label: 'PG Kompleks',
    summary: 'Pilih semua pilihan yang benar. Jawaban bisa lebih dari satu.',
    steps: [
      'Baca seluruh pilihan dan tentukan semua pernyataan yang benar.',
      'Klik setiap pilihan yang benar untuk menandainya; klik lagi untuk membatalkan.',
      'Jawaban dinilai benar hanya jika seluruh pilihan yang benar dipilih dan tidak ada pilihan salah.',
      'Periksa kembali pilihan yang sudah ditandai sebelum melanjutkan.',
    ],
    tip: 'Jangan memilih pilihan yang ragu-ragu: satu pilihan salah dapat membuat jawaban tidak tepat.',
  },
  matching: {
    label: 'Menjodohkan',
    summary: 'Pasangkan setiap pernyataan di kolom kiri dengan pasangan yang tepat di kolom kanan.',
    steps: [
      'Ketuk satu kotak di kolom kiri terlebih dahulu — kotak akan tersorot.',
      'Ketuk pasangannya di kolom kanan; pasangan langsung terbentuk dan diberi warna.',
      'Satu pasangan di kolom kanan hanya dapat dipakai satu kali.',
      'Untuk melepas pasangan, gunakan tombol hapus pada daftar pasangan yang sudah terbentuk.',
    ],
    tip: 'Kerjakan pasangan yang paling yakin terlebih dahulu, lalu sisakan yang sulit untuk diperiksa ulang.',
  },
  short_answer: {
    label: 'Isian Singkat',
    summary: 'Tulis jawaban singkat pada kolom yang tersedia.',
    steps: [
      'Ketik jawaban di kolom isian sesuai perintah soal.',
      'Perhatikan ejaan, satuan, atau format angka yang diminta (mis. 96 atau 96 cm).',
      'Hindari menambahkan spasi atau kata yang tidak perlu bila soal meminta jawaban singkat.',
      'Periksa kembali jawaban sebelum berpindah soal.',
    ],
    tip: 'Jawaban isian singkat biasanya dicocokkan berdasarkan isi jawaban; tulis sesingkat dan sejelas mungkin.',
  },
  essay: {
    label: 'Uraian',
    summary: 'Tulis jawaban uraian secara lengkap dan terstruktur pada kotak jawaban.',
    steps: [
      'Tuliskan jawaban secara runtut: poin utama lalu penjelasan pendukung.',
      'Gunakan bahasa yang jelas dan sesuai pertanyaan.',
      'Jawaban uraian dinilai oleh guru, jadi lengkapi bagian yang diminta soal.',
      'Periksa kembali sebelum menekan Selesai.',
    ],
    tip: 'Jawaban panjang tetap tersimpan otomatis selama ujian berlangsung.',
  },
}

export function questionGuideFor(type?: string): QuestionGuide {
  if (type && GUIDES[type]) return GUIDES[type]
  return {
    label: 'Soal Ujian',
    summary: 'Ikuti petunjuk pada teks soal dan pilih atau tulis jawaban dengan cermat.',
    steps: [
      'Baca soal dengan teliti.',
      'Isi jawaban sesuai jenis soal yang ditampilkan.',
      'Gunakan tombol Ragu-ragu bila perlu ditandai untuk diperiksa kembali.',
      'Periksa semua jawaban sebelum menekan Selesai.',
    ],
    tip: 'Jawaban tersimpan otomatis dan tetap aman saat koneksi terputus.',
  }
}
