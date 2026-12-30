export type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship'

export interface Job {
  id: string
  title: string
  company: string
  location: string
  type: JobType
  stack: string[]
  salary: string
  postedAt: string
  summary: string
  description: string
  requirements: string[]
}