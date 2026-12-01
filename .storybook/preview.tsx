import type { Preview } from '@storybook/react-vite'

const preview: Preview = {
  // initialGlobals: {
  //   backgrounds: { value: 'dark' },
  // },
  parameters: {
    // backgrounds: {
    //   options: {
    //     // Имя ключа (dark) совпадает со встроенным и перезаписывает его
    //     dark: { name: 'Dark', value: '#FF0000' },
    //     light: { name: 'Light', value: '#FFFFFF' },
    //   },
    // },

    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;