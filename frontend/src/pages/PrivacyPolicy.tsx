// Halaman publik Kebijakan Privasi — ringkasan pemrosesan data Nilayku
// mengacu pada prinsip UU Pelindungan Data Pribadi (UU PDP).
import { Link } from 'react-router-dom'
import { LogoMark } from '@/components/icons'
import { ThemeToggle } from '@/components/ThemeToggle'

const SECTIONS: Array<{ title: string; body: string[] }> = [
  {
    title: '1. Ruang lingkup',
    body: [
      'Kebijakan ini menjelaskan bagaimana Nilayku memproses data pribadi pada layanan ujian sekolah. Sekolah atau lembaga pendidikan yang menggunakan Nilayku bertindak sebagai pengendali data peserta dan staf; Nilayku memproses data atas instruksi sekolah untuk menyelenggarakan ujian.',
    ],
  },
  {
    title: '2. Data yang dikumpulkan',
    body: [
      'Data akun staf: nama lengkap, email, nomor HP, peran, dan data sekolah/lembaga.',
      'Data peserta: nama, NIS, kode siswa, username, jenis kelamin, kelas, tempat/tanggal lahir, serta foto peserta bila diunggah sekolah.',
      'Data ujian: jawaban, nilai, waktu mulai/selesai, status pengerjaan, catatan pelanggaran tata tertib, dan snapshot kamera berkala bila fitur kamera diaktifkan pada ujian.',
      'Data teknis: log akses, alamat IP, jenis peramban/perangkat, dan telemetri kinerja yang tidak memuat data pribadi langsung. Telemetri dapat dinonaktifkan melalui pengaturan perangkat.',
    ],
  },
  {
    title: '3. Tujuan pemrosesan',
    body: [
      'Menyelenggarakan ujian, memverifikasi identitas peserta, menyimpan jawaban, menilai hasil, menyusun laporan, serta menjaga integritas dan keamanan ujian.',
      'Memberikan dukungan teknis kepada sekolah dan menanggapi permintaan dukungan.',
      'Memenuhi kewajiban hukum dan audit keamanan.',
    ],
  },
  {
    title: '4. Dasar pemrosesan dan persetujuan',
    body: [
      'Pemrosesan dilakukan berdasarkan pelaksanaan layanan ujian sekolah, kewajiban hukum, dan/atau persetujuan yang diberikan melalui sekolah/pengawas. Peserta dan orang tua/wali dapat menghubungi sekolah untuk informasi lebih lanjut mengenai dasar pemrosesan.',
    ],
  },
  {
    title: '5. Penyimpanan dan retensi',
    body: [
      'Data disimpan selama masa aktif layanan sekolah dan sesuai jadwal retensi yang ditetapkan sekolah. Setelah hak akses sekolah berakhir, data dapat memasuki masa baca-saja terbatas sebelum dihapus secara permanen sesuai kebijakan retensi.',
      'Snapshot kamera pengawasan yang diaktifkan pada ujian dihapus otomatis setelah masa retensi singkat.',
      'Backup operasional disimpan terbatas untuk pemulihan bencana dan dilindungi dari akses tidak sah.',
    ],
  },
  {
    title: '6. Berbagi data',
    body: [
      'Nilayku tidak menjual data pribadi. Data hanya dibagikan kepada pihak yang diperlukan untuk operasional layanan (mis. penyedia infrastruktur, pembayaran, atau pengiriman pesan bila diaktifkan sekolah), atau bila diwajibkan hukum.',
      'Setiap akses guru/admin dibatasi pada sekolah (tenant) masing-masing melalui kontrol isolasi data.',
    ],
  },
  {
    title: '7. Keamanan',
    body: [
      'Komunikasi dilindungi TLS/HTTPS, kata sandi disimpan dengan Argon2id, akses dibatasi berbasis peran dan tenant, serta tersedia kontrol sesi, rate limit, audit log, dan header keamanan aplikasi.',
      'Tidak ada sistem yang 100% bebas risiko. Sekolah dianjurkan mengaktifkan verifikasi dua langkah untuk admin dan melaporkan potensi insiden kepada pengelola layanan.',
    ],
  },
  {
    title: '8. Hak subjek data',
    body: [
      'Anda atau sekolah dapat meminta akses, koreksi, pembaruan, pembatasan, atau penghapusan data pribadi sesuai ketentuan yang berlaku. Permintaan dapat diajukan melalui admin/guru sekolah terlebih dahulu agar diverifikasi.',
      'Sekolah sebagai pengendali data dapat menghubungi pengelola Nilayku untuk membantu pemenuhan hak tersebut.',
    ],
  },
  {
    title: '9. Perubahan kebijakan',
    body: [
      'Kebijakan ini dapat diperbarui mengikuti perkembangan fitur, keamanan, atau regulasi. Perubahan material akan diinfomulasikan melalui halaman ini dan/atau kanal resmi sekolah.',
    ],
  },
]

export default function PrivacyPolicy() {
  return (
    <div className="min-h-dvh bg-bg text-text">
      <header className="topbar-glass sticky top-0 z-30 border-b border-border shadow-xs">
        <div className="mx-auto flex h-14 max-w-4xl items-center gap-2 px-4">
          <LogoMark size={24} />
          <div className="min-w-0">
            <div className="text-[13px] font-bold leading-tight tracking-tight">Nilayku</div>
            <div className="text-[10px] text-muted">Kebijakan Privasi</div>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <Link to="/" className="btn-ghost btn-sm">Portal</Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="page-enter mx-auto w-full max-w-4xl px-4 py-8 outline-none">
        <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-8">
          <p className="section-label text-primary">Dokumen hukum</p>
          <h1 className="font-display mt-1.5 text-4xl font-normal tracking-[-0.02em] sm:text-5xl">Kebijakan Privasi</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Berlaku untuk layanan ujian Nilayku di web, PWA, dan aplikasi Android. Terakhir diperbarui: 28 Desember 2026.
          </p>

          <div className="mt-7 space-y-6">
            {SECTIONS.map(section => (
              <section key={section.title}>
                <h2 className="text-base font-bold tracking-tight">{section.title}</h2>
                <div className="mt-2 space-y-2">
                  {section.body.map((paragraph, i) => (
                    <p key={i} className="text-[13.5px] leading-relaxed text-muted">{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-primary-line bg-primary-soft p-4 text-[13px] leading-relaxed">
            <b className="text-text">Pertanyaan atau permintaan data?</b>{' '}
            <span className="text-muted">
              Hubungi admin/guru sekolah Anda terlebih dahulu. Sekolah dapat meneruskan permintaan resmi kepada pengelola layanan Nilayku melalui kanal dukungan yang tersedia.
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
            <Link to="/" className="btn-ghost btn-sm">Kembali ke Portal</Link>
            <Link to="/help" className="btn-quiet btn-sm">Pusat Bantuan</Link>
          </div>
        </div>
      </main>
    </div>
  )
}
