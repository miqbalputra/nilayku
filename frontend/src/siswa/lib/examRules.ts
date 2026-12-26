// Aturan ujian peserta yang ditampilkan di halaman mulai dan layar ujian.
// Tidak menyebut nominal pengurangan/ambang tertentu; cukup sampaikan bahwa
// nilai akan dikurangi setiap pelanggaran dan setiap pelanggaran dilaporkan.
export type ExamRulesConfig = {
  anti_cheat_enabled?: boolean
  camera_enabled?: boolean
  require_android_app?: boolean
  auto_submit?: boolean
}

export type ExamRuleItem = { text: string; forbidden: boolean }

export function studentExamRuleItems(rules: ExamRulesConfig): ExamRuleItem[] {
  const items: ExamRuleItem[] = [
    { text: 'Kerjakan sendiri. Bertanya atau bekerja sama dengan peserta lain tidak diperbolehkan.', forbidden: true },
  ]
  if (rules.require_android_app) {
    items.push({
      text: 'Di ponsel, ujian wajib dibuka melalui aplikasi Android Nilayku dengan Status Perangkat yang siap.',
      forbidden: false,
    })
  }
  if (rules.anti_cheat_enabled !== false) {
    items.push({
      text: 'Setiap pindah tab atau keluar dari layar ujian adalah pelanggaran. Akan muncul peringatan, dan nilai akan dikurangi setiap melakukan pelanggaran.',
      forbidden: true,
    })
    items.push({
      text: 'Setiap pelanggaran akan dilaporkan kepada pengawas dan pengawas menerima notifikasi.',
      forbidden: true,
    })
  }
  if (rules.camera_enabled) {
    items.push({
      text: 'Kamera mengambil foto berkala sebagai bukti kehadiran. Tidak ada rekaman video atau audio.',
      forbidden: false,
    })
  }
  items.push({ text: 'Jawaban tersimpan otomatis di perangkat. Jangan menutup peramban atau menghapus data situs.', forbidden: false })
  items.push({ text: 'Waktu mengikuti server. Ujian berakhir otomatis saat waktu habis.', forbidden: false })
  items.push({ text: 'Hubungi pengawas bila perangkat bermasalah — jangan memulai ulang sendiri.', forbidden: false })
  return items
}
