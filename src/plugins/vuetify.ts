/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify, type ThemeDefinition } from 'vuetify'
// Styles
import '@mdi/font/css/materialdesignicons.css'
// @ts-ignore
import 'vuetify/styles'

const pitchLight: ThemeDefinition = {
  dark: false,
  colors: {
    'background': '#f4f7f4',
    'surface': '#ffffff',
    'surface-bright': '#ffffff',
    'surface-light': '#eef3ee',
    'surface-variant': '#e2eae3',
    'on-surface-variant': '#2d3b30',
    'primary': '#166534',
    'on-primary': '#ffffff',
    'secondary': '#0f766e',
    'on-secondary': '#ffffff',
    'on-background': '#111a14',
    'on-surface': '#111a14',
  },
}

const pitchDark: ThemeDefinition = {
  dark: true,
  colors: {
    'background': '#0d1410',
    'surface': '#151e18',
    'surface-bright': '#1f2c23',
    'surface-light': '#1b261f',
    'surface-variant': '#223027',
    'on-surface-variant': '#c4d4c8',
    'primary': '#4ade80',
    'on-primary': '#052e16',
    'secondary': '#2dd4bf',
    'on-secondary': '#042f2e',
    'on-background': '#edf5ef',
    'on-surface': '#edf5ef',
  },
}

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'system',
    themes: {
      light: pitchLight,
      dark: pitchDark,
    },
  },
})
