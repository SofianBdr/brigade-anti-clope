import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Cigarette } from './types'

const STORAGE_KEY = 'daily-log:cigarettes'

export async function loadCigarettes(): Promise<Cigarette[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY)
  return raw ? (JSON.parse(raw) as Cigarette[]) : []
}

export async function saveCigarettes(cigarettes: Cigarette[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cigarettes))
}
