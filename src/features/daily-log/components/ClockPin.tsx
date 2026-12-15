import { Pressable, StyleSheet, Text } from 'react-native'
import { colors } from '@/theme/colors'
import type { PinGroup } from '../grouping'

const PIN_SIZE = 14
const CLUSTER_SIZE = 24

type Props = {
  group: PinGroup
  x: number
  y: number
  selected: boolean
  onPress: () => void
}

/** Pastille d'une cigarette, ou pastille numérotée quand plusieurs se chevauchent. */
export function ClockPin({ group, x, y, selected, onPress }: Props) {
  const count = group.cigarettes.length
  const size = count > 1 ? CLUSTER_SIZE : PIN_SIZE
  const hasComment = group.cigarettes.some((c) => c.comment)
  return (
    <Pressable
      hitSlop={8}
      onPress={onPress}
      style={[
        styles.pin,
        { width: size, height: size, borderRadius: size / 2, left: x - size / 2, top: y - size / 2 },
        hasComment ? styles.withComment : null,
        selected ? styles.selected : null,
      ]}
    >
      {count > 1 ? <Text style={styles.count}>{count}</Text> : null}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  pin: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  withComment: { backgroundColor: colors.accent },
  selected: { transform: [{ scale: 1.4 }] },
  count: { fontSize: 11, fontWeight: '700', color: colors.onPrimary },
})
