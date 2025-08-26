import { Platform } from 'react-native';

const theme = {
  colors: {
    appBarBackground: '#1E90FF',
    textPrimary: '#ffffff',
    primary: '#0366d6',
    background: '#f6f8fa',
    textSecondary: '#586069'
  },
  fonts: {
    main: Platform.select({
      ios: 'Arial',
      android: 'Roboto',
      default: 'System',
    }),
  },
};

export default theme;