import { Pressable, StyleSheet, Text, View } from 'react-native'
import { colors } from '@/theme/colors'

type Props = {
  onAdd: () => void
  onAddWithComment: () => void
}

export function AddButtons({ onAdd, onAddWithComment }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onAdd}
        style={({ pressed }) => [styles.button, styles.primary, pressed && styles.pressed]}
      >
        <Text style={[styles.label, styles.primaryLabel]}>+1 cigarette</Text>
      </Pressable>
      <Pressable
        onPress={onAddWithComment}
        style={({ pressed }) => [styles.button, styles.secondary, pressed && styles.pressed]}
      >
        <Text style={styles.label}>+1 avec commentaire</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  row: { gap: 12, alignSelf: 'stretch' },
  button: { paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  pressed: { opacity: 0.7 },
  label: { fontSize: 17, fontWeight: '600', color: colors.text },
  primaryLabel: { color: colors.onPrimary },
})
