import type { Register } from 'claude-code'

import { makeColors } from './make-colors.js'

type Definition = Parameters<typeof makeColors>[0]

type Palette = { id: string; definition: Definition }

// Each palette gives both modes: the dark half is the theme itself, the
// light half its official light sibling. In dark mode the page and cards
// share the darkest tone, as the sidebar does.
const PALETTES: readonly Palette[] = [
  {
    id: 'tokyo-night',
    definition: {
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
    },
  },
  {
    id: 'night-owl',
    definition: {
      label: 'Night Owl',
      codeTheme: { dark: 'night-owl', light: 'night-owl-light' },
      roles: { accent: '#c792ea', danger: '#ef5350', success: '#addb67', warning: '#ecc48d', pro: '#82aaff' },
      light: {
        roles: { accent: '#994cc3', danger: '#de3d3b', success: '#08916a', warning: '#e0af02', pro: '#4876d6' },
        gray: {
          anchors: {
            'surface-0': '#efeff1',
            'surface-1': '#f6f6f7',
            'surface-2': '#fbfbfb',
            'text-primary': '#403f53',
            'text-secondary': '#55546a',
            'text-muted': '#66657a',
          },
        },
      },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#011627',
            'surface-1': '#011627',
            'surface-2': '#0b2942',
            'surface-3': '#0f2e49',
            'text-primary': '#e2e8f3',
            'text-secondary': '#c3cede',
            'text-muted': '#9db0c4',
          },
        },
      },
    },
  },
  {
    id: 'catppuccin',
    definition: {
      label: 'Catppuccin',
      codeTheme: { dark: 'catppuccin-mocha', light: 'catppuccin-latte' },
      roles: { accent: '#cba6f7', danger: '#f38ba8', success: '#a6e3a1', warning: '#f9e2af', pro: '#89b4fa' },
      light: {
        roles: { accent: '#8839ef', danger: '#d20f39', success: '#40a02b', warning: '#df8e1d', pro: '#1e66f5' },
        gray: {
          anchors: {
            'surface-0': '#e6e9ef',
            'surface-1': '#eff1f5',
            'surface-2': '#f5f6f9',
            'text-primary': '#3c3f56',
            'text-secondary': '#4c4f69',
            'text-muted': '#5c5f77',
          },
        },
      },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#181825',
            'surface-1': '#181825',
            'surface-2': '#1e1e2e',
            'surface-3': '#232334',
            'text-primary': '#cdd6f4',
            'text-secondary': '#bac2de',
            'text-muted': '#9ea4c0',
          },
        },
      },
    },
  },
  {
    id: 'nord',
    definition: {
      label: 'Nord',
      codeTheme: { dark: 'nord' },
      roles: { accent: '#88c0d0', danger: '#bf616a', success: '#a3be8c', warning: '#ebcb8b', pro: '#b48ead' },
      light: {
        roles: { accent: '#5e81ac', danger: '#bf616a', success: '#a3be8c', warning: '#d08770', pro: '#b48ead' },
        gray: {
          anchors: {
            'surface-0': '#e5e9f0',
            'surface-1': '#eceff4',
            'surface-2': '#f5f7fa',
            'text-primary': '#2e3440',
            'text-secondary': '#3b4252',
            'text-muted': '#4c566a',
          },
        },
      },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#2e3440',
            'surface-1': '#2e3440',
            'surface-2': '#3b4252',
            'surface-3': '#3b4252',
            'text-primary': '#eceff4',
            'text-secondary': '#d8dee9',
            'text-muted': '#b0b9ca',
          },
        },
      },
    },
  },
  {
    id: 'dracula',
    definition: {
      label: 'Dracula',
      codeTheme: { dark: 'dracula' },
      roles: { accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#ffb86c', pro: '#ff79c6' },
      light: {
        roles: { accent: '#644ac9', danger: '#cb3a2a', success: '#14710a', warning: '#a34d14', pro: '#a3144d' },
        gray: {
          anchors: {
            'surface-0': '#f2eedb',
            'surface-1': '#f8f4e3',
            'surface-2': '#fffbeb',
            'text-primary': '#1f1f1f',
            'text-secondary': '#3a382f',
            'text-muted': '#5c5741',
          },
        },
      },
      dark: {
        gray: {
          anchors: {
            'surface-0': '#21222c',
            'surface-1': '#21222c',
            'surface-2': '#282a36',
            'surface-3': '#2d2f3d',
            'text-primary': '#f8f8f2',
            'text-secondary': '#dcdcd6',
            'text-muted': '#a3abd6',
          },
        },
      },
    },
  },
]

const DEFAULT = 'tokyo-night'
const OFF = 'off'
const KEY = 'theme'

const names = PALETTES.map(p => p.id)

// Builds a palette's colors, or says why it can't.
function build(id: string): { colors: ReturnType<typeof makeColors>['theme'] } | { error: string } {
  const palette = PALETTES.find(p => p.id === id)

  if (palette === undefined) {
    return { error: `Unknown theme "${id}". Available: ${names.join(', ')}.` }
  }
  try {
    const { theme, problems } = makeColors(palette.definition)
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    return unpainted === undefined ? { colors: theme } : { error: `${palette.definition.label}: ${unpainted}` }
  } catch (error) {
    return { error: `${palette.definition.label}: ${String(error)}` }
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'themes',
      description: 'Pick a color theme for the app',
      argumentHint: `[${names.join('|')}|off]`,
      immediate: true,
    })

    const saved = await $.store.get(KEY)
    const id = typeof saved === 'string' ? saved : DEFAULT

    if (id !== OFF) {
      const built = build(id)

      if ('error' in built) {
        $.ui.toast(built.error)
      } else {
        const set = await $.theme.set({ colors: built.colors })

        if (!set.isDrawn) {
          $.ui.status(set.reason)
        }
      }
    }

    return next(e)
  })

  on('command.run', { command: 'themes' }, async ($, e) => {
    const wanted = e.args.trim().toLowerCase()
    const saved = await $.store.get(KEY)
    const current = typeof saved === 'string' ? saved : DEFAULT

    if (wanted === '') {
      const list = names.map(id => (id === current ? `${id} (active)` : id)).join(', ')

      return {
        text: `Themes: ${list}${current === OFF ? ' (theme off)' : ''}. Switch with /themes <name>, or /themes off for the app's own look.`,
        isTextDisplayOnly: true,
      }
    }

    if (wanted === OFF) {
      await $.theme.clear()
      await $.store.set(KEY, OFF)

      return { text: "Theme off: the app's own look is back.", isTextDisplayOnly: true }
    }

    const built = build(wanted)

    if ('error' in built) {
      return { text: built.error, isTextDisplayOnly: true }
    }
    const set = await $.theme.set({ colors: built.colors })
    await $.store.set(KEY, wanted)

    return {
      text: set.isDrawn
        ? `Theme set to ${wanted}. It stays for new sessions too.`
        : `Saved ${wanted}, but this window draws no theme: ${set.reason}`,
      isTextDisplayOnly: true,
    }
  })
}
