import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Tokyo Night palette: deep indigo with blue, magenta, green and amber accents.
// Light mode follows its sibling, Tokyo Night Day.
const { theme, problems } = makeColors({
  label: 'Tokyo Night',
  codeTheme: { dark: 'tokyo-night' },
  roles: { accent: '#7aa2f7', danger: '#f7768e', success: '#9ece6a', warning: '#e0af68', pro: '#bb9af7' },
  light: {
    roles: { accent: '#2e7de9', danger: '#f52a65', success: '#587539', warning: '#8c6c3e', pro: '#9854f1' },
    gray: {
      anchors: {
        'surface-0': '#d6d8e1',
        'surface-1': '#e1e2e7',
        'surface-2': '#e9e9ed',
        'text-primary': '#343b58',
        'text-secondary': '#464d6d',
        'text-muted': '#555c7e',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#16161e',
        'surface-1': '#16161e',
        'surface-2': '#1a1b26',
        'surface-3': '#1f2335',
        'text-primary': '#e2e7fc',
        'text-secondary': '#c8cee9',
        'text-muted': '#a8afd3',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
