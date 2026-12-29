import { extendTheme } from '@chakra-ui/react';

export const theme = extendTheme({
  fonts: {
    heading: `'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif`,
    body: `'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif`,
  },
  colors: {
    brand: {
      purple: '#9413dc',
      purpleLight: '#b24bf3',
      purpleDark: '#650da3',
      orange: '#ff8c00',
      orangeLight: '#ffa726',
    },
  },
  styles: {
    global: {
      body: {
        margin: 0,
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      },
    },
  },
});
