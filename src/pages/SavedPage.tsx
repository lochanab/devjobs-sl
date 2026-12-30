import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import JobCard from '../components/JobCard'
import { fetchJobsByIds } from '../lib/api'
import { useSavedJobs } from '../hooks/useSavedJobs'
import type { Job } from '../types'

export default function SavedPage() {
  const { saved, toggle, isSaved } = useSavedJobs()
  const [jobs, setJobs] = useState<Job[] | null>(null)

  useEffect(() => {
    let cancelled = false
    if (saved.length === 0) {
      setJobs([])
      return
    }
    fetchJobsByIds(saved).then((res) => {
      if (!cancelled) setJobs(res)
    })
    return () => {
      cancelled = true
    }
  }, [saved])

  if (jobs === null) {
    return <p className="text-sm text-zinc-500">Loading saved jobs…</p>
  }

  if (jobs.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-10 text-center">
        <p className="font-medium text-zinc-200">No saved jobs yet</p>
        <p className="mt-1 text-sm text-zinc-500">Tap “Save” on any job to keep it here.</p>
        <Link
          to="/"
          className="mt-5 inline-block rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-white"
        >
          Browse jobs
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Saved jobs</h1>
      <p className="mt-1 text-sm text-zinc-400">
        {jobs.length} saved role{jobs.length === 1 ? '' : 's'}
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} saved={isSaved(job.id)} onToggleSave={toggle} />
        ))}
      </div>
    </div>
  )
}