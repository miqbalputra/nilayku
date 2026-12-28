// Halaman awal publik — editorial warm-paper ala OpenDesign: tipografi serif,
// tombol pill solid, ruang lega, ambient lembut beranimasi, tanpa gradient komponen.
import { Link } from 'react-router-dom'
import {
  IconBook, IconCheck, IconClipboard, IconExam, IconInfo, IconKey,
  IconPhone, IconPlay, IconRight, IconShield, IconStudents, LogoMark,
} from '@/components/icons'
import { ThemeToggle } from '@/components/ThemeToggle'

const QUICK_LINKS = [
  {
    to: '/simulasi',
    title: 'Simulasi Ujian',
    desc: 'Coba alur ujian tanpa dicatat',
    icon: <IconPlay size={17} />,
    tone: 'border-primary-line bg-primary-soft text-primary',
  },
  {
    to: '/help',
    title: 'Panduan & Tata Tertib',
    desc: 'Persiapan sebelum ujian',
    icon: <IconBook size={17} />,
    tone: 'border-accent-line bg-accent-soft text-accent',
  },
  {
    to: '/download/android',
    title: 'Aplikasi Android',
    desc: 'Ujian lewat ponsel',
    icon: <IconPhone size={17} />,
    tone: 'border-warn-line bg-warn-soft text-warn',
  },
]

const HERO_PILLS = [
  { label: 'Portal Siswa', to: '#portal-siswa' },
  { label: 'Portal Guru', to: '#portal-guru' },
  { label: 'Simulasi', to: '/simulasi' },
  { label: 'Panduan', to: '/help' },
]

const HERO_BADGES = ['Offline-first', 'Anti-curang', 'Kartu peserta digital', 'Multi-sekolah']

export default function PortalHome() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text">
      <div className="hero-mesh">
        <span aria-hidden className="ambient-blob ambient-blob-1 left-[-10%] top-[-140px] h-[440px] w-[440px]" />
        <span aria-hidden className="ambient-blob ambient-blob-2 right-[-8%] top-[10px] h-[400px] w-[440px]" />
        <span aria-hidden className="ambient-blob ambient-blob-3 left-[34%] top-[170px] h-[320px] w-[380px]" style={{ animationDelay: '-7s' }} />

        <header className="relative z-10">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4">
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <LogoMark size={28} />
              <div className="min-w-0">
                <div className="text-[15px] font-bold leading-tight tracking-tight text-text">Nilayku</div>
                <div className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-muted">Portal Ujian</div>
              </div>
            </div>
            <Link
              to="/simulasi"
              className="hidden h-10 items-center rounded-full px-3.5 text-[12px] font-medium text-muted transition-colors hover:bg-surface hover:text-text sm:inline-flex"
            >
              Simulasi
            </Link>
            <Link
              to="/help"
              className="hidden h-10 items-center rounded-full px-3.5 text-[12px] font-medium text-muted transition-colors hover:bg-surface hover:text-text sm:inline-flex"
            >
              Panduan
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <section className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 pb-36 pt-12 text-center sm:pb-40 sm:pt-16">
          <p className="animate-rise inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted backdrop-blur">
            <IconExam size={12} className="text-primary" aria-hidden /> Portal Ujian Nilayku
          </p>
          <h1 className="animate-rise rise-1 font-display mt-5 max-w-4xl text-balance text-[42px] font-normal leading-[1.04] tracking-[-0.025em] text-text sm:text-[72px]">
            Satu portal, <em className="italic text-primary">dua jalur</em> masuk.
          </h1>
          <p className="animate-rise rise-2 mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[16.5px]">
            Pilih portal sesuai peran Anda. Siswa masuk memakai Kode Username dan Password dari
            kartu peserta; guru dan admin mengelola ujian dari portal sekolah.
          </p>
          <nav className="animate-rise rise-3 mt-7 flex flex-wrap justify-center gap-2" aria-label="Pintasan portal">
            {HERO_PILLS.map(pill => (
              <Link
                key={pill.label}
                to={pill.to}
                className="inline-flex h-9 items-center rounded-full border border-border bg-surface/85 px-4 text-[12px] font-medium text-text shadow-xs backdrop-blur transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"
              >
                {pill.label}
              </Link>
            ))}
          </nav>
          <div className="animate-rise rise-3 mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[11px] text-muted">
            {HERO_BADGES.map(badge => (
              <span key={badge} className="inline-flex items-center gap-1.5">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
                {badge}
              </span>
            ))}
          </div>
        </section>
      </div>

      <main className="relative z-20 mx-auto -mt-24 w-full max-w-6xl flex-1 px-4 pb-10 sm:-mt-28">
        <section className="grid gap-4 lg:grid-cols-2" aria-label="Pilihan portal">
          <article id="portal-siswa" className="portal-card card-interactive flex flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary-line bg-primary-soft text-primary">
                <IconStudents size={23} aria-hidden />
              </span>
              <span className="badge border border-primary-line bg-primary-soft text-primary">Peserta Ujian</span>
            </div>
            <h2 className="font-display mt-4 text-[30px] font-normal leading-tight tracking-[-0.015em]">Portal Siswa</h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
              Masuk untuk melihat jadwal ujian, memeriksa data peserta, lalu mengerjakan ujian
              sesuai jadwal dan Kode Pengawas.
            </p>
            <ol className="mt-4 space-y-2.5 text-[12.5px] text-text">
              {[
                ['Masuk dengan Kode Username + Password', <IconKey size={14} key="k" />],
                ['Data diri tampil otomatis untuk dikonfirmasi', <IconClipboard size={14} key="c" />],
                ['Pilih ujian, masukkan Kode Pengawas, lalu mulai', <IconCheck size={14} key="v" />],
              ].map(([label, icon], i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mono mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-canvas text-[10px] font-bold text-muted">
                    {i + 1}
                  </span>
                  <span className="flex items-center gap-1.5 leading-snug">
                    <span className="text-primary" aria-hidden>{icon}</span>
                    {label}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-1 flex-col justify-end gap-2">
              <Link to="/s/login" className="btn-lift btn btn-primary btn-block btn-lg !rounded-full">
                <IconStudents size={17} /> Masuk Ujian Siswa
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link to="/simulasi" className="btn-ghost btn-sm justify-center !rounded-full">
                  <IconPlay size={14} /> Simulasi Ujian
                </Link>
                <Link to="/help" className="btn-ghost btn-sm justify-center !rounded-full">
                  <IconBook size={14} /> Panduan
                </Link>
              </div>
            </div>
          </article>

          <article id="portal-guru" className="portal-card card-interactive flex flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-canvas text-text">
                <IconShield size={23} aria-hidden />
              </span>
              <span className="badge border border-border bg-canvas text-muted">Guru &amp; Admin</span>
            </div>
            <h2 className="font-display mt-4 text-[30px] font-normal leading-tight tracking-[-0.015em]">Portal Guru &amp; Admin</h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
              Kelola kelas, siswa, bank soal, jadwal ujian, kartu peserta, penilaian, dan laporan
              hasil ujian sekolah.
            </p>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-muted">
              <li className="flex items-start gap-2"><IconCheck size={14} className="mt-0.5 shrink-0 text-success" aria-hidden /> Kelola data siswa, kelas, dan kartu peserta TKA</li>
              <li className="flex items-start gap-2"><IconCheck size={14} className="mt-0.5 shrink-0 text-success" aria-hidden /> Susun bank soal, ujian, dan aturan anti-curang</li>
              <li className="flex items-start gap-2"><IconCheck size={14} className="mt-0.5 shrink-0 text-success" aria-hidden /> Pantau ujian live, koreksi uraian, dan rilis nilai</li>
            </ul>
            <div className="mt-6 flex flex-1 flex-col justify-end gap-2">
              <Link to="/login" className="btn-lift btn btn-dark btn-block btn-lg !rounded-full">
                <IconShield size={17} /> Masuk Guru/Admin <IconRight size={15} />
              </Link>
              <Link to="/register" className="btn-quiet btn-sm justify-center !rounded-full">
                Daftar Sekolah Baru
              </Link>
            </div>
          </article>
        </section>

        <section className="mt-4 grid gap-3 sm:grid-cols-3" aria-label="Tautan cepat">
          {QUICK_LINKS.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className="card card-interactive group flex items-center gap-3 !rounded-2xl !p-3.5"
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.tone}`}>
                {item.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold text-text">{item.title}</span>
                <span className="block text-[11px] text-muted">{item.desc}</span>
              </span>
              <IconRight size={14} className="ml-auto shrink-0 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          ))}
        </section>

        <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-border bg-surface px-4 py-3 text-[12px] leading-relaxed text-muted shadow-xs">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
            <IconInfo size={13} aria-hidden />
          </span>
          <span>
            Siswa tidak perlu membuat akun sendiri. Gunakan <b className="text-text">Kode Username</b> dan{' '}
            <b className="text-text">Password</b> yang tertera pada kartu peserta ujian.
          </span>
        </p>
      </main>

      <footer className="border-t border-border bg-surface/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>Nilayku — Ujian tenang, nilai jelas.</span>
          <span className="flex items-center gap-3">
            <span>Portal Ujian Siswa &amp; Sekolah</span>
            <Link to="/privacy" className="font-medium text-muted hover:text-primary hover:underline">Kebijakan Privasi</Link>
          </span>
        </div>
      </footer>
    </div>
  )
}
