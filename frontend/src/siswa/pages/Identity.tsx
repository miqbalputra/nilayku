// Konfirmasi data peserta setelah login akun — gaya TKA/ANBK: identitas
// ditampilkan otomatis dari respons login dan disegarkan dari endpoint profil.
import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { getMyProfile } from '../lib/student-api'
import { getProfile, saveLocalProfile } from '../lib/util'
import { SiswaLayout } from '../components/SiswaLayout'
import { ParticipantIdentityCard } from '../components/ParticipantIdentityCard'
import { IconCheck, IconInfo, IconShield, IconUser } from '@/components/icons'

type ProfileState = 'loading' | 'fresh' | 'cached'

export default function Identity() {
  const nav = useNavigate()
  const [profile, setProfile] = useState(() => getProfile())
  const [profileState, setProfileState] = useState<ProfileState>('loading')

  useEffect(() => {
    let alive = true
    getMyProfile()
      .then(data => {
        if (!alive) return
        if (!data || typeof data.id !== 'string' || !data.id) {
          setProfileState('cached')
          return
        }
        saveLocalProfile({ ...data, isGuest: false })
        setProfile(getProfile())
        setProfileState('fresh')
      })
      .catch(() => {
        if (alive) setProfileState('cached')
      })
    return () => { alive = false }
  }, [])

  if (!profile.id) return <Navigate to="/s/login" replace />

  return (
    <SiswaLayout
      title="Konfirmasi Data Peserta"
      subtitle="Periksa data diri Anda sebelum masuk ke daftar ujian"
      titleIcon={<IconUser size={17} />}
    >
      <div className="mx-auto w-full max-w-2xl space-y-4">
        <ParticipantIdentityCard
          profile={profile}
          title="Data Diri Peserta"
          note={
            profileState === 'loading'
              ? 'Memeriksa data terbaru dari server…'
              : profileState === 'cached'
                ? 'Data ditampilkan dari sesi login di perangkat ini.'
                : undefined
          }
        />

        <div className="rounded-2xl border border-primary-line bg-primary-soft p-3.5 text-[13px] leading-relaxed shadow-xs">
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
