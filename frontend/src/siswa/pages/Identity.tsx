// Konfirmasi data peserta setelah login akun — gaya TKA/ANBK: identitas
// ditampilkan otomatis dari respons login (username, NIS, kode siswa, kelas)
// sebelum peserta masuk ke daftar ujian.
import { Navigate, useNavigate } from 'react-router-dom'
import { getProfile } from '../lib/util'
import { MetaRow, Panel, SiswaLayout } from '../components/SiswaLayout'
import { IconCheck, IconInfo, IconShield, IconStudents, IconUser } from '@/components/icons'

function genderLabel(value?: string): string {
  const v = (value ?? '').trim()
  const key = v.toUpperCase()
  if (key === 'L' || key === 'LAKI-LAKI' || key === 'LAKI LAKI') return 'Laki-laki'
  if (key === 'P' || key === 'PEREMPUAN') return 'Perempuan'
  return v || '—'
}

export default function Identity() {
  const nav = useNavigate()
  const profile = getProfile()
  if (!profile.id) return <Navigate to="/s/login" replace />

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w.charAt(0))
    .join('')
    .toUpperCase() || 'S'

  return (
    <SiswaLayout
      title="Konfirmasi Data Peserta"
      subtitle="Periksa data diri Anda sebelum masuk ke daftar ujian"
      titleIcon={<IconUser size={17} />}
    >
      <div className="mx-auto w-full max-w-2xl space-y-4">
        <Panel title="Data Diri Peserta" icon={<IconStudents size={15} />}>
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="mono flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-soft text-lg font-bold text-primary"
            >
              {initials}
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold leading-snug">{profile.name}</h2>
              <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-success">
                <IconCheck size={13} /> Login berhasil
              </p>
            </div>
          </div>

          <dl className="mt-4">
            <MetaRow label="Nama Lengkap" value={profile.name} />
            <MetaRow label="Kode Username" value={profile.username || profile.sid || '—'} mono />
            <MetaRow label="NIS" value={profile.nis || '—'} mono />
            <MetaRow label="Kode Siswa" value={profile.student_code || '—'} mono />
            <MetaRow label="Jenis Kelamin" value={genderLabel(profile.gender)} />
            <MetaRow label="Kelas" value={profile.class_name || '—'} />
          </dl>
        </Panel>

        <div className="rounded-md border border-primary-line bg-primary-soft p-3 text-[13px] leading-relaxed">
          <div className="mb-1 flex items-center gap-1.5 font-semibold text-primary">
            <IconInfo size={15} /> Pastikan data Anda benar
          </div>
          <p className="text-text">
            Cocokkan data di atas dengan kartu peserta ujian. Jika ada yang tidak sesuai, laporkan
            kepada pengawas atau guru sebelum memulai ujian.
          </p>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            className="btn btn-primary btn-block btn-lg"
            onClick={() => nav('/s/exams', { replace: true })}
          >
            <IconCheck size={18} />
            Data Sudah Benar — Lanjut ke Daftar Ujian
          </button>
          <p className="text-center text-[11px] leading-relaxed text-muted">
            <IconShield size={12} className="mr-1 inline" aria-hidden />
            Kode Pengawas tetap diminta saat Anda memilih ujian yang berstatus Dibuka.
          </p>
        </div>
      </div>
    </SiswaLayout>
  )
}
