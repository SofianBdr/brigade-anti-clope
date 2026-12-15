import { minutesOfDay } from './time'
import type { Cigarette } from './types'

/** Écart en dessous duquel deux cigarettes sont regroupées en une pastille. */
const OVERLAP_MINUTES = 10

export type PinGroup = {
  /** Identifiant de la première cigarette du groupe. */
  id: string
  /** Position sur le cadran (minutes depuis minuit, moyenne du groupe). */
  minutes: number
  cigarettes: Cigarette[]
}

/** Regroupe les cigarettes trop proches pour être distinguées sur l'horloge. */
export function groupCigarettes(cigarettes: Cigarette[]): PinGroup[] {
  const sorted = [...cigarettes].sort((a, b) => a.timestamp - b.timestamp)
  const groups: Cigarette[][] = []
  for (const cigarette of sorted) {
    const current = groups.at(-1)
    const last = current?.at(-1)
    if (current && last && minutesOfDay(cigarette.timestamp) - minutesOfDay(last.timestamp) < OVERLAP_MINUTES) {
      current.push(cigarette)
    } else {
      groups.push([cigarette])
    }
  }
  return groups.map((group) => ({
    id: group[0].id,
    minutes: group.reduce((sum, c) => sum + minutesOfDay(c.timestamp), 0) / group.length,
    cigarettes: group,
  }))
}
