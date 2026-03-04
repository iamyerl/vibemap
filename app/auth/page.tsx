'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useTheme, pageBg, glassCard, tc, tcMuted } from '@/components/ThemeProvider';
import { VenueType } from '@/types/venue';

const GT: React.CSSProperties = {
  background: 'linear-gradient(135deg,#7c3aed,#dc2626,#ec4899)',
  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
};

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get('from') || '/map';
  const { isDark, toggle } = useTheme();

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const card = glassCard(isDark);
  const text = tc(isDark);
  const muted = tcMuted(isDark);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) { setError('Заполни все поля'); return; }
    if (tab === 'register' && !form.name) { setError('Введи своё имя'); return; }
    setLoading(true);
    setTimeout(() => {
      const user = { name: form.name || form.email.split('@')[0], email: form.email };
      localStorage.setItem('vibemap_user', JSON.stringify(user));
      router.push(from);
    }, 900);
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.6)',
    border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(255,255,255,0.8)',
    borderRadius: 14,
    padding: '14px 16px',
    color: text,
    fontSize: 14,
    outline: 'none',
    backdropFilter: 'blur(8px)',
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: pageBg(isDark), color: text }}>

      {/* Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full blur-3xl opacity-35"
          style={{ background: 'radial-gradient(circle,#a855f7,#7c3aed)' }} />
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-25"
          style={{ background: 'radial-gradient(circle,#ef4444,#ec4899)' }} />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle,#6366f1,#a855f7)' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5">
        <Link href="/" className="text-lg font-bold tracking-tight" style={{ color: text }}>
          vibe<span style={GT}>map</span>
        </Link>
        <div className="flex items-center gap-3">
          <button onClick={toggle}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-base"
            style={{ background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.5)', backdropFilter: 'blur(8px)' }}>
            {isDark ? '☀️' : '🌙'}
          </button>
          <Link href="/map"
            className="text-sm font-medium px-4 py-2 rounded-xl transition-colors"
            style={{ color: muted, background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.5)', backdropFilter: 'blur(8px)' }}>
            ← На карту
          </Link>
        </div>
      </nav>

      {/* Form */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-sm rounded-3xl p-8" style={card}>

          <div className="text-center mb-7">
            <div className="text-4xl mb-3">{tab === 'login' ? '👋' : '🚀'}</div>
            <h1 className="text-2xl font-bold mb-1" style={{ color: text }}>
              {tab === 'login' ? 'Добро пожаловать' : 'Присоединяйся'}
            </h1>
            <p className="text-sm" style={{ color: muted }}>
              {tab === 'login' ? 'Войди чтобы снимать видео и делиться' : 'Создай аккаунт и начни снимать'}
            </p>
          </div>

          {/* Tab toggle */}
          <div className="flex p-1 rounded-2xl mb-6"
            style={{ background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)' }}>
            {(['login', 'register'] as const).map((t) => (
              <button key={t} onClick={() => { setTab(t); setError(''); }}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: tab === t ? (isDark ? 'rgba(255,255,255,0.15)' : 'white') : 'transparent',
                  color: tab === t ? text : muted,
                  boxShadow: tab === t ? (isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.08)') : 'none',
                }}>
                {t === 'login' ? 'Войти' : 'Регистрация'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {tab === 'register' && (
              <input type="text" placeholder="Твоё имя"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={inputStyle} />
            )}
            <input type="email" placeholder="Email"
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={inputStyle} />
            <input type="password" placeholder="Пароль"
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={inputStyle} />

            {error && <p className="text-red-400 text-xs px-1">{error}</p>}

            <button type="submit" disabled={loading}
              className="w-full py-4 rounded-2xl text-white font-bold text-base mt-1 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#dc2626)', boxShadow: '0 8px 24px rgba(124,58,237,0.35)' }}>
              {loading
                ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                : tab === 'login' ? 'Войти →' : 'Создать аккаунт →'}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }} />
            <span className="text-xs" style={{ color: muted }}>или</span>
            <div className="flex-1 h-px" style={{ background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }} />
          </div>

          <Link href={from}
            className="block w-full text-center py-3.5 rounded-2xl text-sm font-medium transition-all"
            style={{
              color: muted,
              background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
              border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.07)',
            }}>
            Продолжить без входа
          </Link>

          <p className="text-center text-xs mt-3" style={{ color: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.25)' }}>
            Без аккаунта можно смотреть, но не снимать
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return <Suspense><AuthForm /></Suspense>;
}
