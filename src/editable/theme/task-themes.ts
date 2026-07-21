import type { CSSProperties } from 'react'
import type { TaskKey } from '@/lib/site-config'

export type TaskTheme = {
  kicker: string
  note: string
  dark: boolean
  fontDisplay: string
  fontBody: string
  bg: string
  surface: string
  raised: string
  text: string
  muted: string
  line: string
  accent: string
  accentSoft: string
  onAccent: string
  glow: string
  radius: string
}

const DISPLAY_FONT = "'Almendra', Georgia, serif"
const BODY_FONT = "'IM Fell DW Pica SC', Georgia, serif"

const base = {
  dark: false,
  fontDisplay: DISPLAY_FONT,
  fontBody: BODY_FONT,
  bg: '#ffffff',
  surface: '#ffffff',
  raised: '#ebeef3',
  text: '#171a20',
  muted: '#7d868c',
  line: 'rgba(23,26,32,0.12)',
  accent: '#0077ff',
  accentSoft: '#f4fcd6',
  onAccent: '#171a20',
  glow: 'rgba(244,252,214,0.72)',
  radius: '1rem',
} satisfies Omit<TaskTheme, 'kicker' | 'note'>

export const taskThemes: Record<TaskKey, TaskTheme> = {
  article: { ...base, kicker: 'Articles', note: 'Long-form reads preserved for existing routes.' },
  listing: { ...base, kicker: 'Directory', note: 'Directory records preserved for existing routes.' },
  classified: { ...base, kicker: 'Board', note: 'Classified records preserved for existing routes.' },
  image: { ...base, kicker: 'Gallery', note: 'Visual records preserved for existing routes.' },
  sbm: { ...base, kicker: 'Resources', note: 'Curated resources and links worth saving.' },
  pdf: { ...base, kicker: 'Documents', note: 'Document records preserved for existing routes.' },
  profile: { ...base, kicker: 'Identity', note: 'Direct identity records remain available by URL.' },
}

export function getTaskTheme(task: TaskKey): TaskTheme {
  return taskThemes[task] || taskThemes.sbm
}

export function taskThemeStyle(task: TaskKey): CSSProperties {
  const t = getTaskTheme(task)
  return {
    '--tk-bg': t.bg,
    '--tk-surface': t.surface,
    '--tk-raised': t.raised,
    '--tk-text': t.text,
    '--tk-muted': t.muted,
    '--tk-line': t.line,
    '--tk-accent': t.accent,
    '--tk-accent-soft': t.accentSoft,
    '--tk-on-accent': t.onAccent,
    '--tk-glow': t.glow,
    '--tk-radius': t.radius,
    '--slot4-accent': t.accent,
    '--slot4-accent-fill': t.accentSoft,
    '--slot4-on-accent': t.onAccent,
    '--editable-font-display': t.fontDisplay,
    '--editable-font-body': t.fontBody,
    fontFamily: t.fontBody,
  } as CSSProperties
}
