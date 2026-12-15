import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { colors } from '@/theme/colors'
import { formatTime } from '../time'
import { useDailyLog } from '../useDailyLog'
import { AddButtons } from './AddButtons'
import { CommentModal } from './CommentModal'
import { DayClock } from './DayClock'

/** Compteur du jour : horloge avec une pastille par cigarette + boutons d’ajout. */
export function DailyLog() {
  const { loaded, today, addCigarette } = useDailyLog()
  const [commentOpen, setCommentOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string>()
  const selected = today.find((c) => c.id === selectedId)

  if (!loaded) return null

  return (
    <View style={styles.container}>
      <DayClock cigarettes={today} selectedId={selectedId} onSelect={setSelectedId} />
      <Text style={styles.detail}>
        {selected
          ? `${formatTime(selected.timestamp)}${selected.comment ? ` — ${selected.comment}` : ''}`
          : ' '}
      </Text>
      <AddButtons onAdd={() => addCigarette()} onAddWithComment={() => setCommentOpen(true)} />
      <CommentModal
        visible={commentOpen}
        onCancel={() => setCommentOpen(false)}
        onConfirm={(comment) => {
          addCigarette(comment)
          setCommentOpen(false)
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 16 },
  detail: { minHeight: 22, fontSize: 15, color: colors.muted, textAlign: 'center' },
})
