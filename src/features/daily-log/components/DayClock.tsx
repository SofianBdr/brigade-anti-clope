import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors } from '@/theme/colors'
import { minutesOfDay } from '../time'
import type { Cigarette } from '../types'

const SIZE = 260
const CENTER = SIZE / 2
const PIN_RADIUS = CENTER - 22
const PIN_SIZE = 14
const MARK_HOURS = [0, 6, 12, 18]

type Props = {
  cigarettes: Cigarette[]
  selectedId?: string
  onSelect: (id: string) => void
}

/** Position sur le cadran : minuit en haut, tour complet en 24 h. */
function pointOnDial(minutes: number, radius: number) {
  const angle = (minutes / 1440) * 2 * Math.PI - Math.PI / 2
  return { x: CENTER + radius * Math.cos(angle), y: CENTER + radius * Math.sin(angle) }
}

export function DayClock({ cigarettes, selectedId, onSelect }: Props) {
  return (
    <View style={styles.dial}>
      {Array.from({ length: 24 }, (_, hour) => {
        const major = MARK_HOURS.includes(hour)
        const { x, y } = pointOnDial(hour * 60, CENTER - 6)
        const size = major ? 6 : 3
        return (
          <View
            key={hour}
            style={[styles.tick, { width: size, height: size, left: x - size / 2, top: y - size / 2 }]}
          />
        )
      })}
      {MARK_HOURS.map((hour) => {
        const { x, y } = pointOnDial(hour * 60, CENTER - 48)
        return (
          <Text key={hour} style={[styles.hourLabel, { left: x - 15, top: y - 9 }]}>
            {`${hour}h`}
          </Text>
        )
      })}
      <View style={styles.center} pointerEvents="none">
        <Text style={styles.count}>{cigarettes.length}</Text>
        <Text style={styles.countLabel}>aujourd’hui</Text>
      </View>
      {cigarettes.map((cigarette) => {
        const { x, y } = pointOnDial(minutesOfDay(cigarette.timestamp), PIN_RADIUS)
        const selected = cigarette.id === selectedId
        return (
          <Pressable
            key={cigarette.id}
            hitSlop={8}
            onPress={() => onSelect(cigarette.id)}
            style={[
              styles.pin,
              cigarette.comment ? styles.pinWithComment : null,
              selected ? styles.pinSelected : null,
              { left: x - PIN_SIZE / 2, top: y - PIN_SIZE / 2 },
            ]}
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  dial: {
    width: SIZE,
    height: SIZE,
    borderRadius: CENTER,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  tick: { position: 'absolute', borderRadius: 3, backgroundColor: colors.muted },
  hourLabel: { position: 'absolute', width: 30, textAlign: 'center', fontSize: 12, color: colors.muted },
  center: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  count: { fontSize: 56, fontWeight: '700', color: colors.text },
  countLabel: { fontSize: 14, color: colors.muted },
  pin: {
    position: 'absolute',
    width: PIN_SIZE,
    height: PIN_SIZE,
    borderRadius: PIN_SIZE / 2,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  pinWithComment: { backgroundColor: colors.accent },
  pinSelected: { transform: [{ scale: 1.5 }] },
})
