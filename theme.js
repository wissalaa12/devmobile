import { DefaultTheme } from 'react-native-paper';

export const greenTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2E7D32',      // Green 800
    accent: '#4CAF50',       // Green 500
    background: '#F1F8E9',   // Green 50
    surface: '#FFFFFF',
    text: '#1B5E20',         // Green 900
    onSurface: '#1B5E20',    // Green 900
    disabled: '#9E9E9E',
    placeholder: '#757575',
    backdrop: 'rgba(0, 0, 0, 0.5)',
    notification: '#FF5722',
  },
  fonts: {
    ...DefaultTheme.fonts,
  },
};

export const greenStyles = {
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9',
  },
  card: {
    backgroundColor: '#FFFFFF',
    margin: 10,
    elevation: 4,
    borderRadius: 8,
  },
  title: {
    color: '#2E7D32',
    fontWeight: 'bold',
    fontSize: 24,
  },
  subtitle: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: '600',
  },
  text: {
    color: '#1B5E20',
  },
  button: {
    backgroundColor: '#4CAF50',
  },
  input: {
    backgroundColor: '#FFFFFF',
    underlineColor: '#4CAF50',
    activeUnderlineColor: '#2E7D32',
  },
  header: {
    backgroundColor: '#2E7D32',
  },
  tabBar: {
    backgroundColor: '#2E7D32',
    activeTintColor: '#FFFFFF',
    inactiveTintColor: '#C8E6C9',
  },
};
