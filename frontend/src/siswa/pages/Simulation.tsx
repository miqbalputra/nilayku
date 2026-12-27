// Simulasi ujian publik — latihan alur CBT tanpa login, tanpa backend, dan
// tanpa menyimpan data apa pun ke IndexedDB/server.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Modal } from '@/components/modal'
import { ThemeToggle } from '@/components/ThemeToggle'
import {
  IconAlertCircle, IconBook, IconCheck, IconClock, IconExam, IconFlag,
  IconGrid, IconInfo, IconLeft, IconPlay, IconRefresh, IconRight,
  IconShield, IconStudents, IconTrophy, LogoMark,
} from '@/components/icons'
import { QuestionView, StudentRichContent, type AnswerValue } from '../components/QuestionView'
import { QuestionTypeGuideModal, QuestionTypeLabel } from '../components/QuestionTypeGuide'
import {
  SIMULATION_ITEMS, SIM_DURATION_SECONDS, SIMULATION_RULES,
  answerDisplay, formatSimClock, isAnsweredValue, scoreSimulation,
  type SimulationResult,
} from '../lib/simulationData'

type Stage = 'intro' | 'exam' | 'result'

function initials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase() || 'S'
}

function SimShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text">
      <header className="appbar sticky top-0 z-40">
        <div className={`mx-auto flex h-14 w-full ${wide ? 'max-w-6xl' : 'max-w-4xl'} items-center gap-3 px-4`}>
          <LogoMark size={22} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-bold leading-tight tracking-tight">Nilayku</span>
              <span className="rounded border border-ink-line px-1.5 py-px text-[9px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                Simulasi
              </span>
            </div>
            <div className="truncate text-[10px] uppercase tracking-wider text-ink-muted">Latihan ujian — tidak dicatat</div>
          </div>
          <Link
            to="/"
            className="hidden h-10 items-center rounded-xl px-3 text-[12px] font-semibold text-ink-muted hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            Portal
          </Link>
          <ThemeToggle tone="inverse" />
        </div>
      </header>
      <main className={`mx-auto w-full ${wide ? 'max-w-6xl' : 'max-w-4xl'} flex-1 px-4 py-5 sm:py-7`}>{children}</main>
      <footer className="border-t border-border bg-surface px-4 py-3 text-center text-[11px] text-muted">
        Simulasi Nilayku — tidak terhubung ke ujian sekolah.
      </footer>
    </div>
  )
}

export default function Simulation() {
  const [stage, setStage] = useState<Stage>('intro')
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({})
  const [flags, setFlags] = useState<Record<string, boolean>>({})
  const [sheet, setSheet] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [remaining, setRemaining] = useState(SIM_DURATION_SECONDS)
  const [result, setResult] = useState<SimulationResult | null>(null)
  const finishedRef = useRef(false)

  const total = SIMULATION_ITEMS.length
  const current = SIMULATION_ITEMS[idx]
  const answeredCount = useMemo(
    () => SIMULATION_ITEMS.filter(item => isAnsweredValue(answers[item.q.id])).length,
    [answers],
  )
  const flagCount = useMemo(
    () => SIMULATION_ITEMS.filter(item => flags[item.q.id]).length,
    [flags],
  )

  function startSimulation() {
    finishedRef.current = false
    setAnswers({})
    setFlags({})
    setIdx(0)
    setResult(null)
    setSheet(false)
    setConfirm(false)
    setRemaining(SIM_DURATION_SECONDS)
    setStage('exam')
  }

  function finishSimulation() {
    if (finishedRef.current) return
    finishedRef.current = true
    setResult(scoreSimulation(answers))
    setSheet(false)
    setConfirm(false)
    setStage('result')
  }

  useEffect(() => {
    if (stage !== 'exam') return
    const id = window.setInterval(() => {
      setRemaining(r => Math.max(0, r - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [stage])

  useEffect(() => {
    if (stage === 'exam' && remaining <= 0) finishSimulation()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, stage])

  function setAnswer(value: AnswerValue) {
    setAnswers(prev => ({ ...prev, [current.q.id]: value }))
  }

  function toggleFlag() {
    setFlags(prev => ({ ...prev, [current.q.id]: !prev[current.q.id] }))
  }

  function goPrev() {
    setIdx(i => Math.max(0, i - 1))
  }

  function goNext() {
    setIdx(i => Math.min(total - 1, i + 1))
  }

  if (stage === 'intro') {
    return (
      <SimShell>
        <div className="mx-auto max-w-2xl space-y-4">
          <section className="rounded-2xl border border-primary-line bg-surface p-5 shadow-sm sm:p-7">
            <span className="inline-flex items-center gap-1.5 rounded border border-primary-line bg-primary-soft px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
              <IconExam size={12} aria-hidden /> Simulasi Ujian
            </span>
            <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
              Coba dulu, pahami alurnya.
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
              Latihan singkat mengenal tampilan ujian Nilayku: timer, navigasi nomor soal,
              Riwayat Jawaban, konfirmasi selesai, dan halaman hasil.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ['Jumlah soal', `${total} butir`],
                ['Durasi', `${SIM_DURATION_SECONDS / 60} menit`],
                ['Kode Pengawas', 'Tidak perlu'],
                ['Pencatatan', 'Tidak dicatat'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-border bg-canvas p-2.5">
                  <div className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-muted">{label}</div>
                  <div className="mt-1 text-[12px] font-semibold text-text">{value}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn btn-primary btn-lg flex-1 justify-center" onClick={startSimulation}>
                <IconPlay size={17} /> Mulai Simulasi
              </button>
              <Link to="/" className="btn-ghost btn-lg justify-center">
                Kembali ke Portal
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
            <h2 className="flex items-center gap-2 text-[13px] font-bold">
              <IconInfo size={15} className="text-primary" aria-hidden /> Ketentuan simulasi
            </h2>
            <ul className="mt-2.5 space-y-2">
              {SIMULATION_RULES.map((rule, i) => (
                <li key={i} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-muted">
                  <span className="mono mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-primary-soft text-[10px] font-bold text-primary" aria-hidden>
                    {i + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-muted">
            <Link to="/s/login" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              <IconStudents size={13} /> Masuk Ujian Siswa
            </Link>
            <Link to="/help" className="inline-flex items-center gap-1 hover:underline">
              <IconBook size={13} /> Panduan Ujian
            </Link>
          </div>
        </div>
      </SimShell>
    )
  }

  if (stage === 'exam') {
    const urgent = remaining <= 60
    const isLast = idx === total - 1
    return (
      <SimShell wide>
        <div className="space-y-3">
          <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2.5">
              <span aria-hidden className="mono flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                {initials('Peserta Simulasi')}
              </span>
              <div className="min-w-0">
                <div className="truncate text-[13px] font-bold leading-tight">Peserta Simulasi</div>
                <div className="text-[10.5px] text-muted">Latihan lokal · tidak dicatat</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span
                role="timer"
                aria-live="off"
                aria-label={`Sisa waktu ${formatSimClock(remaining)}`}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 ${
                  urgent ? 'border-danger-line bg-danger-soft text-danger' : 'border-primary-line bg-primary-soft text-primary'
                }`}
              >
                <IconClock size={14} aria-hidden />
                <span className="timer text-[15px] leading-none">{formatSimClock(remaining)}</span>
              </span>
              <button
                type="button"
                onClick={() => setSheet(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded border border-border px-2.5 text-xs font-semibold text-text hover:bg-canvas lg:hidden"
                aria-label="Buka riwayat jawaban"
              >
                <IconGrid size={14} /> <span className="mono">{answeredCount}/{total}</span>
              </button>
            </div>
          </div>

          <div className="exam-grid overflow-hidden rounded-2xl border border-border bg-surface shadow-sm" style={{ minHeight: '60vh' }}>
            <section className="min-w-0" aria-label={`Soal ${idx + 1} dari ${total}`}>
              <div className="exam-content">
                <div className="mx-auto max-w-[780px]">
                  <div className="mb-3 flex flex-wrap items-center gap-2 border-b border-border pb-2.5">
                    <span className="mono inline-flex items-baseline gap-1 rounded border border-border-strong bg-surface px-2 py-0.5 text-[13px] font-bold">
                      Soal {idx + 1}
                      <span className="text-[11px] font-medium text-muted">/ {total}</span>
                    </span>
                    <QuestionTypeLabel type={current.q.type} onOpen={() => setGuideOpen(true)} />
                    {flags[current.q.id] && (
                      <span className="inline-flex items-center gap-1 rounded border border-warn-line bg-warn-soft px-1.5 py-0.5 text-[11px] font-semibold text-warn">
                        <IconFlag size={11} /> Ragu-ragu
                      </span>
                    )}
                  </div>

                  <StudentRichContent
                    text={current.q.body}
                    className="question-body rich-text break-words"
                  />
                  <div className="mt-5">
                    <div className="section-label mb-2">Pilih jawaban</div>
                    <QuestionView q={current.q} value={answers[current.q.id] ?? null} onChange={setAnswer} />
                  </div>
                </div>
              </div>
            </section>

            <aside className="hidden border-l border-border bg-surface lg:block" aria-label="Riwayat Jawaban">
              <div className="p-4">
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="text-[13px] font-bold">Riwayat Jawaban</h2>
                  <span className="mono rounded border border-border bg-canvas px-1.5 py-0.5 text-xs font-semibold">
                    {answeredCount}/{total}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Nomor soal">
                  {SIMULATION_ITEMS.map((item, i) => {
                    const filled = isAnsweredValue(answers[item.q.id])
                    const cls = `q-nav ${filled ? 'q-nav-answered' : flags[item.q.id] ? 'q-nav-flag' : 'q-nav-clear'} ${i === idx ? 'q-nav-active' : ''}`
                    return (
                      <button
                        key={item.q.id}
                        type="button"
                        className={cls}
                        onClick={() => setIdx(i)}
                        aria-label={`Soal ${i + 1} — ${filled ? 'sudah dijawab' : flags[item.q.id] ? 'ragu-ragu' : 'belum dijawab'}`}
                        aria-current={i === idx ? 'true' : undefined}
                      >
                        {i + 1}
                      </button>
                    )
                  })}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-1.5 text-[11px] text-muted">
                  <span>Sudah dijawab <b className="mono text-text">{answeredCount}</b></span>
                  <span>Ragu-ragu <b className="mono text-warn">{flagCount}</b></span>
                </div>
                <button
                  type="button"
                  className="btn btn-dark btn-block mt-4"
                  onClick={() => setConfirm(true)}
                >
                  <IconCheck size={15} /> Selesai Simulasi
                </button>
              </div>
            </aside>
          </div>

          <div className="safe-bottom sticky bottom-0 z-30 mx-auto w-full max-w-xl px-0 pb-5 pt-2 sm:pb-6">
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 rounded-2xl border border-border bg-surface p-2 shadow-md sm:gap-3">
              <button
                type="button"
                className="btn-ghost h-11 w-full justify-center !rounded-full px-2 sm:px-3"
                disabled={idx <= 0}
                onClick={goPrev}
                aria-label="Soal sebelumnya"
              >
                <IconLeft size={16} aria-hidden /> <span className="hidden sm:inline">Sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={toggleFlag}
                aria-pressed={Boolean(flags[current.q.id])}
                aria-label={flags[current.q.id] ? 'Hapus tanda ragu-ragu' : 'Tandai ragu-ragu'}
                className={`inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full border px-2 text-[13px] font-semibold transition-colors active:scale-[0.99] sm:px-3 sm:text-sm ${
                  flags[current.q.id]
                    ? 'border-warn-line bg-warn-soft text-warn'
                    : 'border-border-strong bg-surface text-muted hover:border-warn-line hover:bg-warn-soft/40 hover:text-warn'
                }`}
              >
                <IconFlag size={15} aria-hidden /> <span className="hidden sm:inline">Ragu-ragu</span>
              </button>
              <div className="flex min-w-12 flex-col items-center justify-center gap-0.5" aria-label={`Soal ${idx + 1} dari ${total}, ${answeredCount} terjawab`}>
                <span className="mono rounded-full border border-border bg-canvas px-2.5 py-1 text-xs font-bold">{idx + 1}/{total}</span>
                <span className="hidden text-[10px] leading-none text-muted lg:block">{answeredCount} terjawab</span>
              </div>
              {isLast ? (
                <button type="button" className="btn btn-primary h-11 w-full justify-center !rounded-full px-2 sm:px-3" onClick={() => setConfirm(true)}>
                  <IconCheck size={16} aria-hidden /> <span className="hidden sm:inline">Selesaikan</span>
                  <span className="sr-only sm:hidden">Selesaikan simulasi</span>
                </button>
              ) : (
                <button type="button" className="btn btn-primary h-11 w-full justify-center !rounded-full px-2 sm:px-3" onClick={goNext} aria-label="Soal berikutnya">
                  <span className="hidden sm:inline">Selanjutnya</span> <IconRight size={16} aria-hidden />
                </button>
              )}
            </div>
          </div>
        </div>

        <QuestionTypeGuideModal type={current.q.type} open={guideOpen} onClose={() => setGuideOpen(false)} />

        <Modal open={sheet} onClose={() => setSheet(false)} title="Riwayat Jawaban">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-success-line bg-success-soft p-2.5">
              <div className="text-[11px] font-semibold text-success">Sudah Dijawab</div>
              <div className="mono mt-1 text-2xl font-bold leading-none text-success">{answeredCount}</div>
            </div>
            <div className="rounded-xl border border-warn-line bg-warn-soft p-2.5">
              <div className="text-[11px] font-semibold text-warn">Belum Dijawab</div>
              <div className="mono mt-1 text-2xl font-bold leading-none text-warn">{Math.max(0, total - answeredCount)}</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-muted">
            <span>Total <b className="mono text-text">{total}</b> soal</span>
            <span>Ragu-ragu <b className="mono text-warn">{flagCount}</b></span>
          </div>
          <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Daftar nomor soal">
            {SIMULATION_ITEMS.map((item, i) => {
              const filled = isAnsweredValue(answers[item.q.id])
              const cls = `q-nav ${filled ? 'q-nav-answered' : flags[item.q.id] ? 'q-nav-flag' : 'q-nav-clear'} ${i === idx ? 'q-nav-active' : ''}`
              return (
                <button
                  key={item.q.id}
                  type="button"
                  className={cls}
                  onClick={() => { setIdx(i); setSheet(false) }}
                  aria-label={`Soal ${i + 1} — ${filled ? 'sudah dijawab' : flags[item.q.id] ? 'ragu-ragu' : 'belum dijawab'}`}
                >
                  {i + 1}
                </button>
              )
            })}
          </div>
          <button type="button" className="btn btn-ghost btn-block" onClick={() => setSheet(false)}>
            <IconLeft size={16} /> Kembali ke Soal
          </button>
          <button type="button" className="btn btn-dark btn-block" onClick={() => { setSheet(false); setConfirm(true) }}>
            <IconCheck size={16} /> Selesai Simulasi
          </button>
        </Modal>

        <Modal open={confirm} onClose={() => setConfirm(false)} title="Selesai Simulasi">
          <p className="text-sm text-muted">
            Apakah Anda ingin menyatakan sudah selesai? Hasil simulasi akan langsung ditampilkan.
          </p>
          <div className="my-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-border bg-canvas p-2">
              <div className="mono text-lg font-bold text-primary">{answeredCount}</div>
              <div className="text-[10.5px] text-muted">Sudah Dijawab</div>
            </div>
            <div className="rounded-xl border border-border bg-canvas p-2">
              <div className="mono text-lg font-bold text-warn">{flagCount}</div>
              <div className="text-[10.5px] text-muted">Ragu-ragu</div>
            </div>
            <div className="rounded-xl border border-border bg-canvas p-2">
              <div className="mono text-lg font-bold text-danger">{Math.max(0, total - answeredCount)}</div>
              <div className="text-[10.5px] text-muted">Belum Dijawab</div>
            </div>
          </div>
          <div className="space-y-2">
            <button type="button" className="btn btn-primary btn-block btn-lg" onClick={finishSimulation}>
              <IconCheck size={17} /> Ya, Selesai &amp; Lihat Hasil
            </button>
            <button type="button" className="btn-ghost btn-block" onClick={() => setConfirm(false)}>
              Kembali mengerjakan
            </button>
          </div>
        </Modal>
      </SimShell>
    )
  }

  const res = result ?? scoreSimulation(answers)
  return (
    <SimShell>
      <div className="space-y-4">
        <section className="rounded-2xl border border-primary-line bg-surface p-5 text-center shadow-sm sm:p-7">
          <div className="section-label text-primary">Informasi Perolehan Jumlah Jawaban Benar</div>
          <div className="mono mt-2 text-4xl font-bold leading-none text-primary sm:text-5xl">
            {res.correct}{' '}
            <span className="text-lg font-semibold sm:text-xl">DARI</span>{' '}
            {res.total}{' '}
            <span className="text-lg font-semibold sm:text-xl">SOAL</span>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas px-3 py-1 text-[12px] font-semibold text-text">
            <IconTrophy size={14} className="text-primary" aria-hidden /> Skor simulasi {res.percent}%
          </div>
          <p className="mt-2 text-[12px] text-muted">
            Simulasi tidak dicatat pada akun, riwayat, atau laporan sekolah.
          </p>
        </section>

        <section className="space-y-2" aria-label="Pembahasan simulasi">
          {res.items.map((entry, i) => (
            <details
              key={entry.item.q.id}
              className="rounded-2xl border border-border bg-surface p-3.5 shadow-sm"
              open={!entry.correct}
            >
              <summary className="flex cursor-pointer list-none items-start gap-2 text-[13px] font-semibold">
                <span className={`mono inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border text-[11px] font-bold ${
                  entry.correct
                    ? 'border-success-line bg-success-soft text-success'
                    : 'border-danger-line bg-danger-soft text-danger'
                }`}>
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  Soal {i + 1} — {entry.correct ? 'Benar' : entry.answered ? 'Belum tepat' : 'Belum dijawab'}
                </span>
                <IconRight size={14} className="mt-1 shrink-0 text-muted" aria-hidden />
              </summary>
              <div className="mt-2 space-y-2 border-t border-border pt-2 text-[12.5px] leading-relaxed">
                <StudentRichContent text={entry.item.q.body} className="rich-text break-words text-text" />
                <div className="rounded border border-border bg-canvas p-2">
                  <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-muted">Jawaban Anda</div>
                  <div className="mt-0.5">{answerDisplay(entry.item, entry.value)}</div>
                </div>
                <p className="text-muted"><b className="text-text">Pembahasan:</b> {entry.item.explanation}</p>
              </div>
            </details>
          ))}
        </section>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button type="button" className="btn btn-primary btn-block justify-center" onClick={startSimulation}>
            <IconRefresh size={16} /> Ulangi Simulasi
          </button>
          <Link to="/" className="btn-ghost btn-block justify-center">
            <IconShield size={16} /> Kembali ke Portal
          </Link>
        </div>
        <Link to="/s/login" className="btn-primary btn-block justify-center">
          <IconStudents size={16} /> Masuk Ujian Siswa
        </Link>
        <p className="flex items-start gap-1.5 text-center text-[11px] leading-relaxed text-muted">
          <IconAlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden />
          Data pada simulasi bukan data ujian Anda. Data peserta sebenarnya tampil setelah login.
        </p>
      </div>
    </SimShell>
  )
}
