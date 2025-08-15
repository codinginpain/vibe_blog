'use client';

import { useThemeContext } from '../contexts/ThemeContext';
import { lightTheme, darkTheme } from '../styles/theme';

export default function ThemeWrapper({ children }) {
  const { theme, mounted } = useThemeContext();

  if (!mounted) {
    return <div style={{ visibility: 'hidden' }}>{children}</div>;
  }

  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const themeStyles = {
    '--background': currentTheme.background,
    '--surface': currentTheme.surface,
    '--card': currentTheme.card,
    '--text-primary': currentTheme.text.primary,
    '--text-secondary': currentTheme.text.secondary,
    '--text-muted': currentTheme.text.muted,
    '--text-link': currentTheme.text.link,
    '--border-light': currentTheme.border.light,
    '--border-medium': currentTheme.border.medium,
    '--border-dark': currentTheme.border.dark,
    '--button-primary': currentTheme.button.primary,
    '--button-secondary': currentTheme.button.secondary,
    '--button-danger': currentTheme.button.danger,
    '--button-success': currentTheme.button.success,
    '--status-success': currentTheme.status.success,
    '--status-error': currentTheme.status.error,
    '--status-warning': currentTheme.status.warning,
    '--status-info': currentTheme.status.info,
  };

  return (
    <div style={themeStyles}>
      {children}
    </div>
  );
} 