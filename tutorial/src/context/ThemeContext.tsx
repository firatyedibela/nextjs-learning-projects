'use client';

import { createContext, useState, useEffect } from 'react';

type Mode = 'light' | 'dark';

type ThemeContextType = {
  mode: Mode;
  toggleTheme: () => void;
};

const defaultThemeContext: ThemeContextType = {
  mode: 'light',
  toggleTheme: () => {},
};

export const ThemeContext =
  createContext<ThemeContextType>(defaultThemeContext);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<Mode>('light');
  const toggleTheme = () => {
    setMode((prev) => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  };

  // Read theme from localStorage
  useEffect(() => {
    const theme = localStorage.getItem('theme') as Mode | null;
    if (theme) {
      setMode(theme);
    }
  }, []);

  return (
    <ThemeContext value={{ mode, toggleTheme }}>
      <div className={`theme ${mode}`}>{children}</div>
    </ThemeContext>
  );
};
