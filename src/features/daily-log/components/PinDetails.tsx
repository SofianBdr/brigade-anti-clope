import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors } from '@/theme/colors'
import type { PinGroup } from '../grouping'
import { formatTime } from '../time'

type Props = {
  group: PinGroup
  onClose: () => void
}

/**
 * Détail d'une pastille, affiché sous l'horloge sans bloquer l'écran :
 * pas de fenêtre par-dessus, les boutons restent utilisables.
 */
export function PinDetails({ group, onClose }: Props) {
  const count = group.cigarettes.length
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {count > 1 ? `${count} cigarettes rapprochées` : 'Cigarette'}
        </Text>
        <Pressable onPress={onClose} hitSlop={12} accessibilityLabel="Fermer le détail">
          <Text style={styles.close}>×</Text>
        </Pressable>
      </View>
      {group.cigarettes.map((cigarette) => (
        <View key={cigarette.id} style={styles.row}>
          <Text style={styles.time}>{formatTime(cigarette.timestamp)}</Text>
          <Text style={cigarette.comment ? styles.comment : styles.noComment}>
            {cigarette.comment ?? 'Sans commentaire'}
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 15, fontWeight: '700', color: colors.text },
  close: { fontSize: 22, lineHeight: 22, color: colors.muted },
  row: { flexDirection: 'row', gap: 12 },
  time: { width: 44, fontSize: 15, fontWeight: '600', color: colors.text },
  comment: { flex: 1, fontSize: 15, color: colors.text },
  noComment: { flex: 1, fontSize: 15, color: colors.muted, fontStyle: 'italic' },
})
