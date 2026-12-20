import { create } from 'storybook/theming/create'

/** Storybook chrome in CodeX colors. Values mirror src/tokens.css. */
export default create({
  base: 'light',
  brandTitle: 'CodeX Design System',
  brandUrl: '/',
  brandImage: './brand/codex-lockup.svg',
  brandTarget: '_self',
  colorPrimary: '#c8401a',
  colorSecondary: '#2d4b7a',
  appBg: '#f8fafc',
  appContentBg: '#ffffff',
  appBorderColor: '#e2e8f0',
  appBorderRadius: 8,
  fontBase: '"Public Sans Variable", ui-sans-serif, system-ui, sans-serif',
  fontCode: '"IBM Plex Mono", ui-monospace, monospace',
  textColor: '#0f172a',
  textMutedColor: '#475569',
  barTextColor: '#475569',
  barSelectedColor: '#c8401a',
  barBg: '#ffffff',
})
