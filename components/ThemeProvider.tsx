'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ThemeCtx {
  isDark: boolean;
  toggle: () => void;
}

const Ctx = createContext<ThemeCtx>({ isDark: false, toggle: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('vibemap_theme');
    const dark = saved === 'dark';
    setIsDark(dark);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, []);

  const toggle = () => {
    setIsDark((prev) => {
      const next = !prev;
      const val = next ? 'dark' : 'light';
      localStorage.setItem('vibemap_theme', val);
      document.documentElement.dataset.theme = val;
      return next;
    });
  };

  return <Ctx.Provider value={{ isDark, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);

// ── Shared style helpers ─────────────────────────────────────────

export function pageBg(isDark: boolean): string {
  return isDark
    ? 'linear-gradient(135deg, #1e0b3a 0%, #2d0f22 35%, #0b1e3a 70%, #071a0e 100%)'
    : 'linear-gradient(135deg, #f3e8ff 0%, #fce7f3 35%, #dbeafe 70%, #ecfdf5 100%)';
}

export function glassCard(isDark: boolean): React.CSSProperties {
  return {
    background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.55)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: isDark
      ? '1px solid rgba(255,255,255,0.12)'
      : '1px solid rgba(255,255,255,0.75)',
    boxShadow: isDark
      ? '0 4px 32px rgba(0,0,0,0.35)'
      : '0 4px 32px rgba(0,0,0,0.07)',
    borderRadius: 20,
  };
}

export function mapGlass(isDark: boolean): React.CSSProperties {
  return {
    background: isDark ? 'rgba(12,12,12,0.72)' : 'rgba(255,255,255,0.82)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: isDark
      ? '1px solid rgba(255,255,255,0.14)'
      : '1px solid rgba(255,255,255,0.85)',
    boxShadow: isDark
      ? '0 4px 20px rgba(0,0,0,0.5)'
      : '0 4px 20px rgba(0,0,0,0.1)',
  };
}

export function liquidGlass(isDark: boolean): React.CSSProperties {
  return {
    background: isDark
      ? 'linear-gradient(160deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.05) 100%)'
      : 'linear-gradient(160deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.28) 100%)',
    backdropFilter: 'blur(24px) saturate(160%)',
    WebkitBackdropFilter: 'blur(24px) saturate(160%)',
    border: isDark
      ? '1px solid rgba(255,255,255,0.18)'
      : '1px solid rgba(255,255,255,0.78)',
    boxShadow: isDark
      ? 'inset 0 1.5px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.4)'
      : 'inset 0 1.5px 0 rgba(255,255,255,0.92), inset 0 -1px 0 rgba(255,255,255,0.4), 0 8px 32px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)',
  };
}

export function tc(isDark: boolean): string {
  return isDark ? '#ffffff' : '#0d0d0d';
}
export function tcMuted(isDark: boolean): string {
  return isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.45)';
}
