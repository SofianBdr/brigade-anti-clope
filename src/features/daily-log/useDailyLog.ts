import { useEffect, useState } from 'react'
import { AppState } from 'react-native'
import { buildDemoDay, DEMO_DATA_ENABLED } from './demo'
import { loadCigarettes, saveCigarettes } from './storage'
import { isSameDay } from './time'
import type { Cigarette } from './types'

export function useDailyLog() {
  const [cigarettes, setCigarettes] = useState<Cigarette[]>([])
  // Instant de référence pour « aujourd’hui », rafraîchi au retour dans l’appli.
  const [referenceTime, setReferenceTime] = useState<number | null>(null)

  useEffect(() => {
    loadCigarettes()
      .then(setCigarettes)
      .finally(() => setReferenceTime(Date.now()))
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setReferenceTime(Date.now())
    })
    return () => subscription.remove()
  }, [])

  function addCigarette(comment?: string) {
    const now = Date.now()
    const trimmed = comment?.trim()
    const cigarette: Cigarette = {
      id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: now,
      ...(trimmed ? { comment: trimmed } : {}),
    }
    setReferenceTime(now)
    setCigarettes((previous) => {
      const next = [...previous, cigarette]
      void saveCigarettes(next)
      return next
    })
  }

  const loaded = referenceTime !== null
  const shown = loaded && DEMO_DATA_ENABLED ? [...buildDemoDay(referenceTime), ...cigarettes] : cigarettes
  const today = loaded ? shown.filter((c) => isSameDay(c.timestamp, referenceTime)) : []

  return { loaded, today, addCigarette }
}
