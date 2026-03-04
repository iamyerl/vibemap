'use client';

import Link from 'next/link';
import { useTheme, pageBg, liquidGlass, tc, tcMuted } from '@/components/ThemeProvider';

const STEPS = [
  { num: '01', icon: '📍', title: 'Открой карту', desc: 'Смотри что происходит рядом — горы, кафе, улицы, события' },
  { num: '02', icon: '📹', title: 'Сними 15 секунд', desc: 'Нажми одну кнопку. Без монтажа. Без фильтров. Как есть.' },
  { num: '03', icon: '🌍', title: 'Мир увидит', desc: 'Видео появится на карте. Через 24 часа исчезнет само.' },
];
const WHY = [
  { icon: '⏱', title: 'Видео живёт 24 часа', desc: 'И исчезает само. Всегда актуально.' },
  { icon: '👥', title: 'Снимает каждый', desc: 'Не блогер, не бизнес. Просто ты.' },
  { icon: '📍', title: 'Реальная точка', desc: 'Видишь где именно. Не "где-то в центре".' },
  { icon: '🎯', title: 'Момент, не контент', desc: 'Без постановки. Честно и живо.' },
];
const USECASES = [
  { icon: '🏔', title: 'Медеу сейчас', desc: 'Снег или солнце?' },
  { icon: '☕', title: 'Кафе в реальности', desc: 'Живая музыка?' },
  { icon: '🎵', title: 'Уличные события', desc: 'Кто поёт сейчас?' },
  { icon: '🎪', title: 'Любой момент', desc: 'Просто что-то красивое' },
];

const GT: React.CSSProperties = {
  background: 'linear-gradient(135deg,#7c3aed,#dc2626,#ec4899)',
  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
};

export default function LandingPage() {
  const { isDark, toggle } = useTheme();
  const card = liquidGlass(isDark);
  const text = tc(isDark);
  const muted = tcMuted(isDark);

  return (
    <div style={{ minHeight: '100vh', color: text }}>
      {/* Fixed full-page gradient background with floating blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden" style={{ background: pageBg(isDark) }}>
        <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-50"
          style={{ background: 'radial-gradient(circle,#a855f7,#7c3aed)' }} />
        <div className="absolute top-10 -right-20 w-[400px] h-[400px] rounded-full blur-3xl opacity-35"
          style={{ background: 'radial-gradient(circle,#ef4444,#ec4899)' }} />
        <div className="absolute bottom-1/4 left-1/3 w-[380px] h-[380px] rounded-full blur-3xl opacity-25"
          style={{ background: 'radial-gradient(circle,#6366f1,#a855f7)' }} />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle,#ec4899,#dc2626)' }} />
      </div>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{
          background: isDark ? 'rgba(30,11,58,0.75)' : 'rgba(255,255,255,0.65)',
          backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
          borderBottom: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.07)',
        }}>
        <span className="text-lg font-bold tracking-tight" style={{ color: text }}>
          vibe<span style={GT}>map</span>
        </span>
        <div className="flex items-center gap-2">
          <button onClick={toggle}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-base transition-all"
            style={{ background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.07)' }}>
            {isDark ? '☀️' : '🌙'}
          </button>
          <Link href="/auth"
            className="text-sm font-medium px-4 py-2 rounded-xl border transition-colors"
            style={{ color: muted, borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)' }}>
            Войти
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium mb-8"
            style={{ background: isDark ? 'rgba(124,58,237,0.2)' : 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', color: '#9333ea' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            Алматы · Live прямо сейчас
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.08] mb-6">
            Живые моменты<br /><span style={GT}>прямо на карте</span>
          </h1>
          <p className="text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed" style={{ color: muted }}>
            Ты сейчас на Медеу? Сними 15 секунд. Тысячи людей увидят атмосферу — погода, люди, настроение.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/map"
              className="group flex items-center gap-2 text-white font-bold text-lg px-8 py-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#dc2626)', boxShadow: '0 8px 32px rgba(124,58,237,0.35)' }}>
              Let&apos;s see
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </Link>
            <a href="#how" className="text-sm font-medium px-4 py-4" style={{ color: muted }}>
              Как это работает ↓
            </a>
          </div>
        </div>
      </section>


      {/* HOW IT WORKS */}
      <section id="how" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-5xl font-bold mb-3">Как это работает</h2>
            <p style={{ color: muted }}>Три шага. Один момент. Вся карта видит.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {STEPS.map((step, i) => (
              <div key={step.num} className="relative p-7 rounded-2xl" style={card}>
                <div className="absolute top-0 left-5 right-5 h-0.5 rounded-full"
                  style={{ background: ['linear-gradient(90deg,#7c3aed,#a855f7)','linear-gradient(90deg,#dc2626,#ec4899)','linear-gradient(90deg,#6366f1,#7c3aed)'][i] }} />
                <span className="text-4xl block mb-5">{step.icon}</span>
                <span className="absolute top-4 right-5 text-6xl font-black select-none pointer-events-none"
                  style={{ color: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)' }}>{step.num}</span>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: muted }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-5xl font-bold mb-3">Не Instagram.<br />Не Google Maps.</h2>
            <p className="max-w-md mx-auto" style={{ color: muted }}>
              Старые фото и отзывы не дают понять что происходит прямо сейчас.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {WHY.map((item, i) => (
              <div key={item.title} className="flex gap-4 p-5 rounded-2xl" style={card}>
                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-xl text-xl"
                  style={{ background: i%2===0 ? 'linear-gradient(135deg,rgba(124,58,237,.18),rgba(168,85,247,.18))' : 'linear-gradient(135deg,rgba(220,38,38,.18),rgba(236,72,153,.18))' }}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm" style={{ color: muted }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-5xl font-bold mb-3">Где угодно</h2>
            <p style={{ color: muted }}>Горы, улицы, кафе, события — всё на одной карте</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {USECASES.map((f, i) => (
              <div key={f.title} className="p-5 rounded-2xl text-center transition-all hover:-translate-y-1 duration-200" style={card}>
                <div className="w-12 h-12 flex items-center justify-center rounded-2xl text-2xl mx-auto mb-3"
                  style={{ background: ['linear-gradient(135deg,rgba(124,58,237,.18),rgba(168,85,247,.18))','linear-gradient(135deg,rgba(220,38,38,.18),rgba(236,72,153,.18))','linear-gradient(135deg,rgba(99,102,241,.18),rgba(124,58,237,.18))','linear-gradient(135deg,rgba(244,63,94,.18),rgba(220,38,38,.18))'][i] }}>
                  {f.icon}
                </div>
                <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.35)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <div className="p-12 rounded-3xl" style={card}>
            <div className="text-6xl mb-6">🗺️</div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
              Что происходит<br /><span style={GT}>рядом сейчас?</span>
            </h2>
            <p className="mb-10 text-lg" style={{ color: muted }}>Открой карту и посмотри. Или сними свой момент.</p>
            <Link href="/map"
              className="inline-flex items-center gap-3 text-white font-bold text-xl px-10 py-5 rounded-2xl transition-all hover:scale-[1.03] active:scale-[0.97]"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#dc2626)', boxShadow: '0 12px 40px rgba(124,58,237,0.4)' }}>
              Let&apos;s see →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 flex items-center justify-between text-sm"
        style={{ borderTop: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.06)', color: muted }}>
        <span className="font-bold" style={{ color: text }}>vibe<span style={GT}>map</span></span>
        <span>© 2025</span>
      </footer>
    </div>
  );
}
