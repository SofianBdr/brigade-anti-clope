import type { Cigarette } from './types'

/**
 * Jeu de données de démonstration, affiché seulement en développement.
 * Il n'est jamais enregistré sur le téléphone : passer ce drapeau à `false`
 * (ou supprimer ce fichier et son import) le fait disparaître sans rien casser.
 */
export const DEMO_DATA_ENABLED = __DEV__

const DEMO_DAY: { time: string; comment?: string }[] = [
  { time: '07:45', comment: 'Avec le café du matin' },
  { time: '10:30' },
  { time: '12:50', comment: 'Après le repas' },
  { time: '12:55' },
  { time: '13:00', comment: 'Avec le café, encore une' },
  { time: '15:15', comment: 'Stress au travail' },
  { time: '18:40' },
  { time: '21:10', comment: 'Apéro entre amis' },
]

/** Cigarettes de démonstration placées sur la journée de `referenceTime`. */
export function buildDemoDay(referenceTime: number): Cigarette[] {
  return DEMO_DAY.map(({ time, comment }) => {
    const [hours, minutes] = time.split(':').map(Number)
    const date = new Date(referenceTime)
    date.setHours(hours, minutes, 0, 0)
    return { id: `demo-${time}`, timestamp: date.getTime(), ...(comment ? { comment } : {}) }
  })
}
