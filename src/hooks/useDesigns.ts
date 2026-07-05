import { useCallback, useEffect, useState } from 'react'
import type { CarDesign } from '../types'

const STORAGE_KEY = 'car-designer.designs'

function loadDesigns(): CarDesign[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as CarDesign[]
  } catch {
    return []
  }
}

export function useDesigns() {
  const [designs, setDesigns] = useState<CarDesign[]>(() => loadDesigns())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(designs))
  }, [designs])

  const saveDesign = useCallback((design: CarDesign) => {
    setDesigns((prev) => {
      const withoutExisting = prev.filter((d) => d.id !== design.id)
      return [design, ...withoutExisting]
    })
  }, [])

  const deleteDesign = useCallback((id: string) => {
    setDesigns((prev) => prev.filter((d) => d.id !== id))
  }, [])

  return { designs, saveDesign, deleteDesign }
}
