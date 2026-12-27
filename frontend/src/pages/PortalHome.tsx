// Halaman awal publik — pemilihan portal siswa vs guru/admin, terinspirasi
// halaman awal UO-UT namun memakai brand dan token desain Nilayku.
import { Link } from 'react-router-dom'
import {
  IconBook, IconCheck, IconClipboard, IconExam, IconInfo, IconKey,
  IconPhone, IconPlay, IconRight, IconShield, IconStudents,
} from '@/components/icons'
import { LogoMark } from '@/components/icons'
import { ThemeToggle } from '@/components/ThemeToggle'

const QUICK_LINKS = [
  {
    to: '/simulasi',
    title: 'Simulasi Ujian',
    desc: 'Coba alur ujian tanpa dicatat',
    icon: <IconPlay size={16} />,
  },
  {
    to: '/help',
    title: 'Panduan & Tata Tertib',
    desc: 'Persiapan sebelum ujian',
    icon: <IconBook size={16} />,
  },
  {
    to: '/download/android',
    title: 'Aplikasi Android',
    desc: 'Ujian lewat ponsel',
    icon: <IconPhone size={16} />,
  },
]

export default function PortalHome() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text">
      <header className="appbar sticky top-0 z-40">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-4">
          <LogoMark size={24} />
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-bold leading-tight tracking-tight">Nilayku</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">Portal Ujian</div>
          </div>
          <Link
            to="/help"
            className="hidden h-10 items-center rounded-md px-3 text-[12px] font-semibold text-ink-muted hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            Panduan
          </Link>
          <ThemeToggle tone="inverse" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-12">
        <section className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 rounded border border-primary-line bg-primary-soft px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
            <IconExam size={12} aria-hidden /> Portal Ujian Nilayku
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Satu portal, dua jalur masuk.
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            Pilih portal sesuai peran Anda. Siswa masuk memakai Kode Username dan Password dari
            kartu peserta; guru dan admin mengelola ujian dari portal sekolah.
          </p>
        </section>

        <section className="mt-7 grid gap-4 lg:grid-cols-2" aria-label="Pilihan portal">
          <article className="flex flex-col rounded-lg border border-primary-line bg-surface p-5 shadow-xs">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-md border border-primary-line bg-primary-soft text-primary">
                <IconStudents size={22} aria-hidden />
              </span>
              <span className="badge border border-primary-line bg-primary-soft text-primary">Peserta Ujian</span>
            </div>
            <h2 className="mt-3 text-xl font-bold leading-tight">Portal Siswa</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">
              Masuk untuk melihat jadwal ujian, memeriksa data peserta, lalu mengerjakan ujian
              sesuai jadwal dan Kode Pengawas.
            </p>
            <ol className="mt-4 space-y-2 text-[12.5px] text-text">
              {[
                ['Masuk dengan Kode Username + Password', <IconKey size={13} key="k" />],
                ['Data diri tampil otomatis untuk dikonfirmasi', <IconClipboard size={13} key="c" />],
                ['Pilih ujian, masukkan Kode Pengawas, lalu mulai', <IconCheck size={13} key="v" />],
              ].map(([label, icon], i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mono mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-border bg-canvas text-[10px] font-bold text-muted">
                    {i + 1}
                  </span>
                  <span className="flex items-center gap-1.5">{icon}{label}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex flex-1 flex-col justify-end gap-2">
              <Link to="/s/login" className="btn btn-primary btn-block btn-lg">
                <IconStudents size={17} /> Masuk Ujian Siswa
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link to="/simulasi" className="btn-ghost btn-sm justify-center">
                  <IconPlay size={14} /> Simulasi Ujian
                </Link>
                <Link to="/help" className="btn-ghost btn-sm justify-center">
                  <IconBook size={14} /> Panduan
                </Link>
              </div>
            </div>
          </article>

          <article className="flex flex-col rounded-lg border border-border bg-surface p-5 shadow-xs">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-canvas text-muted">
                <IconShield size={22} aria-hidden />
              </span>
              <span className="badge border border-border bg-canvas text-muted">Guru &amp; Admin</span>
            </div>
            <h2 className="mt-3 text-xl font-bold leading-tight">Portal Guru &amp; Admin</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">
              Kelola kelas, siswa, bank soal, jadwal ujian, kartu peserta, penilaian, dan laporan
              hasil ujian sekolah.
            </p>
            <ul className="mt-4 space-y-2 text-[12.5px] text-muted">
              <li className="flex items-start gap-2"><IconCheck size={14} className="mt-0.5 shrink-0 text-success" aria-hidden /> Kelola data siswa, kelas, dan kartu peserta TKA</li>
              <li className="flex items-start gap-2"><IconCheck size={14} className="mt-0.5 shrink-0 text-success" aria-hidden /> Susun bank soal, ujian, dan aturan anti-curang</li>
              <li className="flex items-start gap-2"><IconCheck size={14} className="mt-0.5 shrink-0 text-success" aria-hidden /> Pantau ujian live, koreksi uraian, dan rilis nilai</li>
            </ul>
            <div className="mt-5 flex flex-1 flex-col justify-end gap-2">
              <Link to="/login" className="btn-ghost btn-block btn-lg">
                <IconShield size={17} /> Masuk Guru/Admin <IconRight size={15} />
              </Link>
              <Link to="/register" className="btn-quiet btn-sm justify-center">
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
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3.5 shadow-xs transition-colors hover:border-primary-line hover:bg-primary-soft/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-canvas text-primary">
                {item.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold text-text">{item.title}</span>
                <span className="block text-[11px] text-muted">{item.desc}</span>
              </span>
            </Link>
          ))}
        </section>

        <p className="mt-5 flex items-start gap-2 rounded-md border border-border bg-surface px-3 py-2.5 text-[12px] leading-relaxed text-muted">
          <IconInfo size={14} className="mt-0.5 shrink-0" aria-hidden />
          <span>
            Siswa tidak perlu membuat akun sendiri. Gunakan <b className="text-text">Kode Username</b> dan{' '}
            <b className="text-text">Password</b> yang tertera pada kartu peserta ujian.
          </span>
        </p>
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>Nilayku — Ujian tenang, nilai jelas.</span>
          <span>Portal Ujian Siswa &amp; Sekolah</span>
        </div>
      </footer>
    </div>
  )
}
