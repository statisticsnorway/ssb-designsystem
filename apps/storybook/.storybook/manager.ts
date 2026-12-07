import { addons } from 'storybook/manager-api'
import customTheme from './docs/customTheme'
import '@statisticsnorway/design-css/theme'

addons.setConfig({
  layout: {
    initialActive: 'sidebar',
  },
  layoutCustomisations: {
    showPanel: () => false,
  },
  theme: customTheme,
  toolbar: {
    'storybook/background': { hidden: true }, // Dark mode
    'storybook/outline': { hidden: true }, // Outlines
  },
})
