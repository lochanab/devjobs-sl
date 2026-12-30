import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { fetchJobById } from '../lib/api'
import { useSavedJobs } from '../hooks/useSavedJobs'
import type { Job } from '../types'

export default function JobDetailPage() {
  const { id } = useParams()
  const [job, setJob] = useState<Job | null>(null)
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [error, setError] = useState<string | null>(null)

  const { isSaved, toggle } = useSavedJobs()

  useEffect(() => {
    if (!id) return
    const controller = new AbortController()
    setStatus('loading')
    setError(null)

    fetchJobById(id, controller.signal)
      .then((res) => {
        setJob(res)
        setStatus('success')
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Something went wrong')
        setStatus('error')
      })

    return () => controller.abort()
  }, [id])

  if (status === 'loading') {
    return (
      <div className="mx-auto max-w-3xl animate-pulse space-y-4">
        <div className="h-4 w-24 rounded bg-white/10" />
        <div className="h-8 w-2/3 rounded bg-white/10" />
        <div className="h-4 w-1/3 rounded bg-white/5" />
        <div className="h-24 w-full rounded bg-white/5" />
      </div>
    )
  }

  if (status === 'error' || !job) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-zinc-900/40 p-10 text-center">
        <p className="font-medium text-zinc-200">{error ?? 'Job not found'}</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-lg border border-white/15 px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/5"
        >
          Back to jobs
        </Link>
      </div>
    )
  }

  const saved = isSaved(job.id)

  return (
    <article className="mx-auto max-w-3xl">
      <Link to="/" className="text-sm text-zinc-400 transition hover:text-zinc-100">
        ← Back to jobs
      </Link>

      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{job.title}</h1>
          <p className="mt-1 text-zinc-400">
            {job.company} · {job.location} · {job.type}
          </p>
        </div>
        <button
          type="button"
          onClick={() => toggle(job.id)}
          aria-pressed={saved}
          className={`shrink-0 rounded-lg border px-3 py-2 text-sm transition ${
            saved
              ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
              : 'border-white/10 text-zinc-300 hover:border-white/25 hover:text-zinc-100'
          }`}
        >
          {saved ? 'Saved' : 'Save job'}
        </button>
      </div>

      <p className="mt-4 font-mono text-sm text-emerald-400">{job.salary}</p>

      <p className="mt-6 leading-relaxed text-zinc-300">{job.description}</p>

      <h2 className="mt-8 text-lg font-semibold text-zinc-100">Requirements</h2>
      <ul className="mt-3 space-y-2 text-sm text-zinc-300">
        {job.requirements.map((req) => (
          <li key={req} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            {req}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-2">
        {job.stack.map((s) => (
          <span key={s} className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-zinc-400">
            {s}
          </span>
        ))}
      </div>
    </article>
  )
}