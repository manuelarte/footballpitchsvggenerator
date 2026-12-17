export interface PitchPreset {
  id: string
  name: string
  length: number
  width: number
  logo?: string
  icon?: string
}

export const DEFAULT_PITCH = {
  length: 105,
  width: 68,
  percentageShown: 0.8,
} as const

export const PITCH_PRESETS: readonly PitchPreset[] = [
  {
    id: 'fifa-standard',
    name: 'FIFA Standard',
    length: 105,
    width: 68,
    icon: 'mdi-soccer-field',
  },
  {
    id: 'martinez-valero',
    name: 'Estadio Martinez Valero',
    length: 108,
    width: 70,
    logo: 'Elche CF.png',
  },
  {
    id: 'molineux',
    name: 'Molineux Stadium',
    length: 100,
    width: 64,
    logo: 'Wolverhampton Wanderers.png',
  },
  {
    id: 'old-trafford',
    name: 'Old Trafford',
    length: 105,
    width: 68,
    logo: 'Manchester United.png',
  },
  {
    id: 'santiago-bernabeu',
    name: 'Santiago Bernabeu',
    length: 105,
    width: 68,
    logo: 'Real Madrid.png',
  },
]
