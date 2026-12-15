import { useState } from 'react'
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { colors } from '@/theme/colors'

type Props = {
  visible: boolean
  onCancel: () => void
  onConfirm: (comment: string) => void
}

export function CommentModal({ visible, onCancel, onConfirm }: Props) {
  const [comment, setComment] = useState('')

  function close(action: () => void) {
    action()
    setComment('')
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={() => close(onCancel)}>
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Ajouter une cigarette</Text>
          <TextInput
            value={comment}
            onChangeText={setComment}
            placeholder="Ton commentaire (stress, pause café…)"
            placeholderTextColor={colors.muted}
            style={styles.input}
            multiline
            autoFocus
          />
          <View style={styles.actions}>
            <Pressable onPress={() => close(onCancel)} style={styles.action}>
              <Text style={styles.cancel}>Annuler</Text>
            </Pressable>
            <Pressable onPress={() => close(() => onConfirm(comment))} style={styles.action}>
              <Text style={styles.confirm}>Ajouter</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
  },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: 20, gap: 16 },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  input: {
    minHeight: 80,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: colors.text,
    textAlignVertical: 'top',
  },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  action: { paddingVertical: 8, paddingHorizontal: 12 },
  cancel: { fontSize: 16, color: colors.muted },
  confirm: { fontSize: 16, fontWeight: '700', color: colors.primary },
})
