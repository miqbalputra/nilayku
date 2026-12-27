// Login peserta disederhanakan seperti portal TKA: hanya Kode Username dan
// Password dari kartu peserta. Kode Pengawas diminta di halaman mulai ujian.
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { studentLogin } from '../lib/student-api'
import { errMessage, saveLocalProfile } from '../lib/util'
import { AuthPortal } from '../components/AuthPortal'
import { TextField } from '../components/SiswaLayout'
import { IconAlertCircle, IconKey, IconStudents } from '@/components/icons'

export default function Login() {
  return (
    <AuthPortal
      title="Masuk Ujian"
      subtitle="Masukkan Kode Username dan Password dari kartu peserta. Data diri Anda akan tampil otomatis setelah login."
    >
      <AkunForm />
    </AuthPortal>
  )
}

function AkunForm() {
  const nav = useNavigate()
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setErr('')
    setBusy(true)
    try {
      const r = await studentLogin(id.trim(), pw)
      if (!r.access_token) {
        setErr('Server tidak mengembalikan sesi. Coba lagi.')
        setBusy(false)
        return
      }
      saveLocalProfile({
        id: r.student?.id,
        name: r.student?.name || id.trim(),
        sid: r.student?.nis || r.student?.username,
        username: r.student?.username,
        nis: r.student?.nis,
        student_code: r.student?.student_code,
        gender: r.student?.gender,
        class_id: r.student?.class_id,
        class_name: r.student?.class_name,
        photo_url: r.student?.photo_url,
        birth_place: r.student?.birth_place,
        birth_date: r.student?.birth_date,
        school_name: r.student?.school_name,
        isGuest: false,
      })
      nav('/s/identity', { replace: true })
    } catch (er) {
      setErr(errMessage(er))
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3.5">
      <TextField
        id="id"
        label="Kode Username"
        icon={<IconStudents size={17} />}
        value={id}
        onChange={e => setId(e.target.value)}
        autoComplete="username"
        placeholder="Contoh: siswa2001 atau 2001"
        hint="Kode Username (username, NIS, atau kode siswa) ada di kartu peserta ujian."
        required
      />
      <TextField
        id="pw"
        type="password"
        label="Password"
        icon={<IconKey size={17} />}
        value={pw}
        onChange={e => setPw(e.target.value)}
        autoComplete="current-password"
        placeholder="••••••••"
        hint="Password ujian ada di kartu peserta ujian."
        required
      />
      {err && (
        <p role="alert" className="flex items-start gap-1.5 rounded border border-danger-line bg-danger-soft p-2 text-[13px] text-danger">
          <IconAlertCircle size={15} className="mt-0.5 shrink-0" />
          {err}
        </p>
      )}
      <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={busy}>
        {busy ? 'Memproses…' : 'Masuk'}
      </button>
      <div className="rounded-md border border-border bg-canvas px-3 py-2 text-[11.5px] leading-relaxed text-muted">
        <b className="font-semibold text-text">Kode Pengawas</b> diminta setelah Anda memilih ujian
        berstatus Dibuka. Kode Pengawas diberikan pengawas di lokasi ujian saat ujian akan dimulai.
      </div>
      <p className="text-center text-[11px] leading-relaxed text-muted">
        Lupa Kode Username atau Password? Hubungi guru atau pengawas untuk dibantu.
      </p>
    </form>
  )
}
