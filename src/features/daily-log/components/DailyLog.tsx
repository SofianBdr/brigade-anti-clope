import { useState } from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import { groupCigarettes } from '../grouping'
import { useDailyLog } from '../useDailyLog'
import { AddButtons } from './AddButtons'
import { CommentModal } from './CommentModal'
import { DayClock } from './DayClock'
import { PinDetails } from './PinDetails'

/** Compteur du jour : horloge avec une pastille par cigarette + boutons d’ajout. */
export function DailyLog() {
  const { loaded, today, addCigarette } = useDailyLog()
  const [commentOpen, setCommentOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string>()
  const groups = groupCigarettes(today)
  const selected = groups.find((g) => g.id === selectedId)

  if (!loaded) return null

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <DayClock
        groups={groups}
        count={today.length}
        selectedId={selected?.id}
        onSelect={(id) => setSelectedId((current) => (current === id ? undefined : id))}
      />
      {selected ? <PinDetails group={selected} onClose={() => setSelectedId(undefined)} /> : null}
      <AddButtons onAdd={() => addCigarette()} onAddWithComment={() => setCommentOpen(true)} />
      <CommentModal
        visible={commentOpen}
        onCancel={() => setCommentOpen(false)}
        onConfirm={(comment) => {
          addCigarette(comment)
          setCommentOpen(false)
        }}
      />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 16, paddingBottom: 24 },
})
