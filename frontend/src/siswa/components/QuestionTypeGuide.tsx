// Label jenis soal yang dapat diklik + modal panduan cara menjawab.
import { IconBook, IconInfo } from '@/components/icons'
import { Modal } from '@/components/modal'
import { questionGuideFor } from '../lib/questionGuide'

export function QuestionTypeLabel({ type, onOpen }: { type?: string; onOpen: () => void }) {
  const guide = questionGuideFor(type)
  return (
    <button
      type="button"
      onClick={onOpen}
      className="chip !min-h-8 !min-w-0 cursor-pointer gap-1 border-border bg-canvas transition-colors hover:border-primary-line hover:bg-primary-soft hover:text-primary"
      aria-haspopup="dialog"
      title="Klik untuk melihat panduan menjawab jenis soal ini"
    >
      <IconBook size={12} aria-hidden />
      <span>{guide.label}</span>
      <span className="font-semibold text-primary">· Panduan</span>
    </button>
  )
}

export function QuestionTypeGuideModal({
  type,
  open,
  onClose,
}: {
  type?: string
  open: boolean
  onClose: () => void
}) {
  const guide = questionGuideFor(type)
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Panduan Menjawab — ${guide.label}`}
      footer={
        <button type="button" className="btn-primary" onClick={onClose}>
          Mengerti
        </button>
      }
    >
      <div className="flex items-start gap-3 rounded-2xl border border-primary-line bg-primary-soft p-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary-line bg-surface text-primary">
          <IconBook size={17} aria-hidden />
        </span>
        <div className="min-w-0">
          <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-primary">Jenis soal</div>
          <div className="mt-0.5 text-sm font-semibold text-text">{guide.label}</div>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{guide.summary}</p>
        </div>
      </div>
      <ol className="space-y-2.5">
        {guide.steps.map((step, i) => (
          <li key={i} className="flex items-start gap-2.5 text-[13px] leading-relaxed">
            <span aria-hidden className="mono mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-canvas text-[10px] font-bold text-muted">
              {i + 1}
            </span>
            <span className="min-w-0 text-text">{step}</span>
          </li>
        ))}
      </ol>
      <div className="flex items-start gap-2 rounded-xl border border-border bg-canvas p-3 text-[12px] leading-relaxed text-muted">
        <IconInfo size={14} className="mt-0.5 shrink-0 text-primary" aria-hidden />
        <span><b className="text-text">Tips:</b> {guide.tip}</span>
      </div>
    </Modal>
  )
}
