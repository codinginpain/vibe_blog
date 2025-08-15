'use client';

import { useThemeContext } from '../contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useThemeContext();

  if (!mounted) {
    return (
      <button
        style={{
          padding: '0.5rem',
          backgroundColor: 'transparent',
          border: '1px solid var(--border-medium)',
          borderRadius: '4px',
          cursor: 'pointer',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        disabled
      >
        ...
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: '0.5rem',
        backgroundColor: 'transparent',
        border: '1px solid var(--border-medium)',
        borderRadius: '4px',
        cursor: 'pointer',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-primary)',
        fontSize: '1.2rem'
      }}
      title={`${theme === 'light' ? '다크' : '라이트'} 모드로 전환`}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
} 