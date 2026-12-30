import { useCallback, useState } from 'react'

const KEY = 'devjobs-sl-saved'

function readSaved(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function useSavedJobs() {
  const [saved, setSaved] = useState<string[]>(readSaved)

  const toggle = useCallback((id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const isSaved = useCallback((id: string) => saved.includes(id), [saved])

  return { saved, toggle, isSaved }
}