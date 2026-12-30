import { Link } from 'react-router'
import type { Job } from '../types'

interface Props {
  job: Job
  saved: boolean
  onToggleSave: (id: string) => void
}

export default function JobCard({ job, saved, onToggleSave }: Props) {
  const daysAgo = Math.max(0, Math.floor((Date.now() - new Date(job.postedAt).getTime()) / 86_400_000))

  return (
    <article className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 transition hover:border-emerald-400/30">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Link
            to={`/jobs/${job.id}`}
            className="text-base font-semibold text-zinc-100 transition hover:text-emerald-300"
          >
            {job.title}
          </Link>
          <p className="mt-0.5 text-sm text-zinc-400">
            {job.company} · {job.location}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(job.id)}
          aria-label={saved ? 'Unsave job' : 'Save job'}
          aria-pressed={saved}
          className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-xs transition ${
            saved
              ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
              : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
          }`}
        >
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-zinc-400">{job.summary}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-zinc-300">{job.type}</span>
        {job.stack.map((s) => (
          <span key={s} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-400">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-xs text-zinc-500">
        <span className="font-mono text-emerald-400">{job.salary}</span>
        <span>{daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}</span>
      </div>
    </article>
  )
}