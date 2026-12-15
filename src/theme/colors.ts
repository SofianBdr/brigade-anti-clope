export type ThemeColors = {
  background: string
  text: string
  muted: string
}

export const palette = {
  primary: '#0f766e',
  accent: '#fb923c',
  light: { background: '#f8fafc', text: '#0f172a', muted: '#475569' } satisfies ThemeColors,
  dark: { background: '#0f172a', text: '#f1f5f9', muted: '#94a3b8' } satisfies ThemeColors,
}
