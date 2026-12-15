import { Image, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '@/theme/colors'

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Image source={require('@/assets/images/icon.png')} style={styles.logo} />
        <Text style={styles.title}>Brigade anti-clope</Text>
      </View>
      <Text style={styles.intro}>
        Ton suivi de consommation arrive bientôt : un bouton « +1 », le compteur du jour et
        l’historique de la semaine.
      </Text>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20, paddingTop: 24, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 48, height: 48, borderRadius: 12 },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  intro: { marginTop: 16, fontSize: 16, lineHeight: 24, color: colors.muted },
})
