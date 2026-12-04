# claude-themes

Color themes for the Claude desktop app (Code sessions), in one plugin.

| Theme | `/themes` name | Dark mode | Light mode |
| --- | --- | --- | --- |
| Tokyo Night | `tokyo-night` | Tokyo Night | Tokyo Night Day |
| Night Owl | `night-owl` | Night Owl | Light Owl |
| Catppuccin | `catppuccin` | Mocha | Latte |
| Nord | `nord` | Nord | Nord light |
| Dracula | `dracula` | Dracula | Alucard |

## Install

In the desktop app: click **+** next to the prompt box, then **Plugins** → **Add marketplace** and enter `brueggern/claude-themes`, then **Add plugin** → `themes`.

At the prompt of a terminal session:

```
/plugin install themes --marketplace brueggern/claude-themes
```

From a shell:

```
claude plugin install themes --marketplace brueggern/claude-themes
```

Answer `y` to add the marketplace, then pick the user scope so the plugin loads in every session.

## Switching

Type `/themes` in a session to list the themes, `/themes nord` (or any name above) to switch, and `/themes off` to go back to the app's own look. The choice is remembered for new sessions. Tokyo Night is the default.

## Adding a theme

Add an entry to `PALETTES` in `themes/hooks/register.ts`: a few surface and text colors per mode plus five role colors (accent, danger, success, warning, pro). Leave `make-colors.js` as it is.
