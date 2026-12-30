import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import JobCard from '../components/JobCard'
import { fetchJobs, STACK_OPTIONS, type JobsResult } from '../lib/api'
import { useSavedJobs } from '../hooks/useSavedJobs'

const TYPE_OPTIONS = ['Full-time', 'Part-time', 'Contract', 'Internship']

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const q = searchParams.get('q') ?? ''
  const stack = searchParams.get('stack') ?? ''
  const type = searchParams.get('type') ?? ''
  const page = Math.max(1, Number(searchParams.get('page') ?? '1') || 1)

  const [input, setInput] = useState(q)
  const [data, setData] = useState<JobsResult | null>(null)
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [error, setError] = useState<string | null>(null)
  const [retryKey, setRetryKey] = useState(0)

  const { toggle, isSaved } = useSavedJobs()

  // Debounced search input → URL
  useEffect(() => {
    const timer = setTimeout(() => {
      if (input.trim() === q) return
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (input.trim()) next.set('q', input.trim())
          else next.delete('q')
          next.delete('page')
          return next
        },
        { replace: true },
      )
    }, 300)
    return () => clearTimeout(timer)
  }, [input, q, setSearchParams])

  // Fetch whenever URL params change
  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    setError(null)

    fetchJobs({ q, stack, type, page, signal: controller.signal })
      .then((res) => {
        setData(res)
        setStatus('success')
        if (res.page !== page) {
          setSearchParams(
            (prev) => {
              const next = new URLSearchParams(prev)
              next.set('page', String(res.page))
              return next
            },
            { replace: true },
          )
        }
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Something went wrong')
        setStatus('error')
      })

    return () => controller.abort()
  }, [q, stack, type, page, retryKey, setSearchParams])

  const setParam = (key: string, value: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, value)
      else next.delete(key)
      next.delete('page')
      return next
    })
  }

  const goToPage = (p: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('page', String(p))
      return next
    })
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Find your next dev role in Sri Lanka
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          {status === 'success' && data
            ? `${data.total} open role${data.total === 1 ? '' : 's'}`
            : 'Loading roles…'}
        </p>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search title, company, or stack…"
          className="w-full rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-400/50 focus:outline-none"
        />
        <select
          value={stack}
          onChange={(e) => setParam('stack', e.target.value)}
          className="rounded-xl border border-white/10 bg-zinc-900/60 px-3 py-2.5 text-sm text-zinc-200 focus:border-emerald-400/50 focus:outline-none"
        >
          <option value="">All stacks</option>
          {STACK_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setParam('type', e.target.value)}
          className="rounded-xl border border-white/10 bg-zinc-900/60 px-3 py-2.5 text-sm text-zinc-200 focus:border-emerald-400/50 focus:outline-none"
        >
          <option value="">All types</option>
          {TYPE_OPTIONS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {status === 'loading' && (
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {status === 'error' && (
        <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-10 text-center">
          <p className="text-sm text-red-300">{error}</p>
          <button
            type="button"
            onClick={() => setRetryKey((k) => k + 1)}
            className="mt-4 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-white"
          >
            Retry
          </button>
        </div>
      )}

      {status === 'success' && data && data.items.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-10 text-center">
          <p className="font-medium text-zinc-200">No jobs match your filters</p>
          <p className="mt-1 text-sm text-zinc-500">Try a different search term or clear the filters.</p>
          <button
            type="button"
            onClick={() => {
              setInput('')
              setSearchParams({})
            }}
            className="mt-5 rounded-lg border border-white/15 px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/5"
          >
            Clear filters
          </button>
        </div>
      )}

      {status === 'success' && data && data.items.length > 0 && (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            {data.items.map((job) => (
              <JobCard key={job.id} job={job} saved={isSaved(job.id)} onToggleSave={toggle} />
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={data.page <= 1}
              onClick={() => goToPage(data.page - 1)}
              className="rounded-lg border border-white/10 px-3 py-1.5 text-sm text-zinc-300 transition enabled:hover:bg-white/5 disabled:opacity-40"
            >
              Prev
            </button>
            {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => goToPage(p)}
                className={`rounded-lg px-3 py-1.5 text-sm transition ${
                  p === data.page
                    ? 'bg-emerald-400 font-semibold text-zinc-950'
                    : 'border border-white/10 text-zinc-300 hover:bg-white/5'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              disabled={data.page >= data.totalPages}
              onClick={() => goToPage(data.page + 1)}
              className="rounded-lg border border-white/10 px-3 py-1.5 text-sm text-zinc-300 transition enabled:hover:bg-white/5 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-white/10 bg-zinc-900/50 p-5">
      <div className="h-4 w-2/3 rounded bg-white/10" />
      <div className="mt-2 h-3 w-1/2 rounded bg-white/5" />
      <div className="mt-4 h-3 w-full rounded bg-white/5" />
      <div className="mt-2 h-3 w-4/5 rounded bg-white/5" />
      <div className="mt-5 flex gap-2">
        <div className="h-6 w-16 rounded-full bg-white/5" />
        <div className="h-6 w-16 rounded-full bg-white/5" />
      </div>
    </div>
  )
}