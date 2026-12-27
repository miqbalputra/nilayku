// Kartu identitas peserta bersama — foto (fallback inisial), data diri lengkap,
// dan versi ringkas untuk dashboard/riwayat/review.
import { useEffect, useState, type ReactNode } from 'react'
import { authenticatedBlob } from '@/lib/authenticatedBlob'
import { IconCheck, IconStudents } from '@/components/icons'
import { birthLabel, initialsOf, safePhotoPath } from '../lib/identity'
import { genderLabel } from '../lib/util'
import type { StudentProfile } from '../types'
import { MetaRow, Panel } from './SiswaLayout'

/** Foto peserta dimuat sebagai blob terautentikasi; URL eksternal ditolak. */
export function StudentPhoto({
  profile,
  size = 'md',
}: {
  profile: StudentProfile
  size?: 'sm' | 'md'
}) {
  const [objectUrl, setObjectUrl] = useState<string | null>(null)
  const path = safePhotoPath(profile.photo_url)

  useEffect(() => {
    let alive = true
    let created: string | null = null
    setObjectUrl(null)
    if (!path || profile.isGuest) return
    void authenticatedBlob(path, 'student', { headers: { Accept: 'image/*' } })
      .then(blob => {
        if (!alive) return
        created = URL.createObjectURL(blob)
        setObjectUrl(created)
      })
      .catch(() => { /* pakai inisial */ })
    return () => {
      alive = false
      if (created) URL.revokeObjectURL(created)
    }
  }, [path, profile.isGuest])

  if (size === 'sm') {
    return (
      <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-primary-soft text-xs font-bold text-primary">
        {objectUrl ? (
          <img src={objectUrl} alt={`Foto ${profile.name}`} className="h-full w-full object-cover" />
        ) : (
          <span aria-hidden className="mono">{initialsOf(profile.name)}</span>
        )}
      </span>
    )
  }

  return (
    <span className="flex h-[104px] w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-primary-soft text-lg font-bold text-primary">
      {objectUrl ? (
        <img src={objectUrl} alt={`Foto ${profile.name}`} className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden className="mono">{initialsOf(profile.name)}</span>
      )}
    </span>
  )
}

export function ParticipantIdentityCard({
  profile,
  title = 'Identitas Peserta',
  badge,
  footer,
  note,
}: {
  profile: StudentProfile
  title?: string
  badge?: string
  footer?: ReactNode
  note?: string
}) {
  return (
    <Panel title={title} icon={<IconStudents size={15} />} footer={footer}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <StudentPhoto profile={profile} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h2 className="min-w-0 break-words text-lg font-bold leading-snug">{profile.name}</h2>
            {badge && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
                <IconCheck size={13} aria-hidden /> {badge}
              </span>
            )}
          </div>
          <dl className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
            <MetaRow label="Nama Lengkap" value={profile.name} />
            <MetaRow label="Kode Username" value={profile.username || profile.sid || '—'} mono />
            <MetaRow label="NIS" value={profile.nis || '—'} mono />
            <MetaRow label="Kode Siswa" value={profile.student_code || '—'} mono />
            <MetaRow label="Jenis Kelamin" value={genderLabel(profile.gender)} />
            <MetaRow label="Tempat/Tanggal Lahir" value={birthLabel(profile.birth_place, profile.birth_date)} />
            <MetaRow label="Kelas" value={profile.class_name || '—'} />
            <MetaRow label="Asal Sekolah" value={profile.school_name || '—'} />
          </dl>
          {note && <p className="mt-2 text-[11px] leading-relaxed text-muted">{note}</p>}
        </div>
      </div>
    </Panel>
  )
}

export function ParticipantIdentityStrip({
  profile,
  action,
  note,
}: {
  profile: StudentProfile
  action?: ReactNode
  note?: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3.5 shadow-sm">
      <StudentPhoto profile={profile} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-bold leading-tight">{profile.name}</div>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted">
          {profile.isGuest ? (
            <span>Peserta tamu</span>
          ) : (
            <>
              {profile.username && <span>Username <b className="mono text-text">{profile.username}</b></span>}
              {profile.nis && profile.nis !== profile.username && (
                <span>NIS <b className="mono text-text">{profile.nis}</b></span>
              )}
              {profile.class_name && <span>Kelas <b className="text-text">{profile.class_name}</b></span>}
              {!profile.username && !profile.nis && !profile.class_name && (
                <span>{profile.sid || 'Peserta'}</span>
              )}
            </>
          )}
        </div>
        {note && <div className="mt-0.5 text-[10.5px] text-muted">{note}</div>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
