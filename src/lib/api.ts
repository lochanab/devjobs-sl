import { jobs, STACK_OPTIONS } from '../data/jobs'
import type { Job } from '../types'

export { STACK_OPTIONS }

const PAGE_SIZE = 6

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function checkAbort(signal?: AbortSignal) {
  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError')
  }
}

export interface JobsQuery {
  q?: string
  stack?: string
  type?: string
  page?: number
  signal?: AbortSignal
}

export interface JobsResult {
  items: Job[]
  total: number
  page: number
  totalPages: number
  pageSize: number
}

export async function fetchJobs({
  q = '',
  stack = '',
  type = '',
  page = 1,
  signal,
}: JobsQuery): Promise<JobsResult> {
  await delay(450)
  checkAbort(signal)

  const query = q.trim().toLowerCase()

  // Test the error state by searching for "boom"
  if (query === 'boom') {
    throw new Error('Simulated API failure — try again or clear the search')
  }

  const filtered = jobs.filter((job) => {
    const matchesQ =
      !query ||
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.stack.some((s) => s.toLowerCase().includes(query))
    const matchesStack = !stack || job.stack.includes(stack)
    const matchesType = !type || job.type === type
    return matchesQ && matchesStack && matchesType
  })

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const start = (safePage - 1) * PAGE_SIZE

  return {
    items: filtered.slice(start, start + PAGE_SIZE),
    total,
    page: safePage,
    totalPages,
    pageSize: PAGE_SIZE,
  }
}

export async function fetchJobById(id: string, signal?: AbortSignal): Promise<Job> {
  await delay(350)
  checkAbort(signal)
  const job = jobs.find((j) => j.id === id)
  if (!job) {
    throw new Error('Job not found')
  }
  return job
}

export async function fetchJobsByIds(ids: string[]): Promise<Job[]> {
  await delay(300)
  return jobs.filter((j) => ids.includes(j.id))
}