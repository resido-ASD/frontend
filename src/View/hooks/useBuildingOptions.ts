import { useState, useEffect } from 'react'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'

export interface BuildingUnit {
  id: number
  unit_number: string
  floor_number: number
  occupancy_status: string
}

export interface BuildingOption {
  id: number
  name: string
  address: string
  postal_code: string
  units: BuildingUnit[]
}

let cached: BuildingOption[] | null = null

export const useBuildingOptions = () => {
  const [buildings, setBuildings] = useState<BuildingOption[]>(cached ?? [])
  const [loading, setLoading] = useState(!cached)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (cached) {
      setBuildings(cached)
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)

    httpClient
      .get<BuildingOption[]>('/buildings/registration-options/')
      .then((res) => {
        if (cancelled) return
        cached = res.data
        setBuildings(res.data)
      })
      .catch(() => {
        if (cancelled) return
        setError('Could not load buildings.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [])

  return { buildings, loading, error }
}

export const useBuildingNames = () => {
  const { buildings } = useBuildingOptions()

  const buildingName = (id: number) =>
    buildings.find(b => b.id === id)?.name ?? `#${id}`

  const unitNumber = (id: number | null | undefined) => {
    if (id == null) return null
    for (const b of buildings) {
      const unit = b.units.find(u => u.id === id)
      if (unit) return unit.unit_number
    }
    return `#${id}`
  }

  return { buildingName, unitNumber }
}
