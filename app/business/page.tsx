'use client';

import { useState } from 'react';
import Link from 'next/link';
import { VENUE_TYPE_LABELS } from '@/lib/mockData';
import { VenueType } from '@/types/venue';

const VENUE_TYPES: VenueType[] = ['bar', 'cafe', 'restaurant', 'lounge'];

interface UploadedVideo {
  id: string;
  filename: string;
  uploadedAt: string;
  views: number;
}

const MOCK_VIDEOS: UploadedVideo[] = [
  { id: '1', filename: 'friday_night.mp4', uploadedAt: '2024-01-10T20:15:00Z', views: 342 },
  { id: '2', filename: 'happy_hour.mp4', uploadedAt: '2024-01-09T18:00:00Z', views: 215 },
];

export default function BusinessPage() {
  const [step, setStep] = useState<'register' | 'dashboard'>('register');
  const [form, setForm] = useState({
    name: '',
    type: 'bar' as VenueType,
    address: '',
    phone: '',
  });
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (form.name && form.address) setStep('dashboard');
  }

  function handleVideoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files?.length) return;
    setUploading(true);
    // Simulate upload
    setTimeout(() => {
      setUploading(false);
      setUploaded(true);
      setTimeout(() => setUploaded(false), 3000);
    }, 2000);
  }

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      {/* Header */}
      <header className="border-b border-white/[0.06] px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight">
          vibe<span className="text-orange-500">map</span>
          <span className="text-white/30 text-sm font-normal ml-2">/ для бизнеса</span>
        </Link>
        <Link
          href="/"
          className="text-sm text-white/50 hover:text-white transition-colors"
        >
          ← На карту
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        {step === 'register' ? (
          <>
            {/* Hero */}
            <div className="mb-10">
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-3 py-1 text-orange-400 text-sm font-medium mb-4">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                Бесплатно на старте
              </div>
              <h1 className="text-4xl font-bold mb-3">
                Покажи своё заведение
                <br />
                <span className="text-orange-500">прямо сейчас</span>
              </h1>
              <p className="text-white/50 text-lg leading-relaxed">
                Загружай короткое видео раз в день — и тысячи людей увидят твою атмосферу,
                когда будут выбирать, куда пойти вечером.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-3 mb-10">
              {[
                { icon: '👁', label: 'Видимость', desc: 'Тебя видят, когда выбирают' },
                { icon: '⚡', label: 'Реальное время', desc: 'Видео живёт 24 часа' },
                { icon: '💸', label: 'Бесплатно', desc: 'Без скрытых комиссий' },
              ].map((b) => (
                <div
                  key={b.label}
                  className="rounded-xl p-4 text-center"
                  style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="text-2xl mb-2">{b.icon}</div>
                  <div className="text-sm font-semibold mb-0.5">{b.label}</div>
                  <div className="text-xs text-white/40">{b.desc}</div>
                </div>
              ))}
            </div>

            {/* Form */}
            <form
              onSubmit={handleRegister}
              className="rounded-2xl p-6 space-y-4"
              style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <h2 className="text-lg font-semibold mb-2">Зарегистрировать заведение</h2>

              <div>
                <label className="block text-sm text-white/50 mb-1.5">Название заведения</label>
                <input
                  required
                  type="text"
                  placeholder="Bar Noir"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-orange-500/50 transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-white/50 mb-1.5">Тип заведения</label>
                <div className="grid grid-cols-4 gap-2">
                  {VENUE_TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, type: t })}
                      className={`py-2 rounded-xl text-sm font-medium transition-all ${
                        form.type === t
                          ? 'bg-orange-500 text-white'
                          : 'bg-[#0d0d0d] text-white/50 border border-white/10 hover:border-white/20'
                      }`}
                    >
                      {VENUE_TYPE_LABELS[t]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/50 mb-1.5">Адрес</label>
                <input
                  required
                  type="text"
                  placeholder="ул. Абая 10, Алматы"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-orange-500/50 transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-white/50 mb-1.5">Телефон</label>
                <input
                  type="tel"
                  placeholder="+7 (777) 000-00-00"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-orange-500/50 transition-colors text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-400 transition-colors text-white font-semibold text-sm"
              >
                Зарегистрироваться бесплатно →
              </button>
            </form>
          </>
        ) : (
          /* Dashboard */
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-bold">{form.name}</h1>
                <p className="text-white/50 text-sm mt-0.5">{form.address}</p>
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-emerald-400 text-xs font-medium">Активно</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { label: 'Просмотров сегодня', value: '0' },
                { label: 'Всего просмотров', value: '557' },
                { label: 'Видео загружено', value: '2' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl p-4"
                  style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="text-2xl font-bold text-white">{s.value}</div>
                  <div className="text-xs text-white/40 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Upload */}
            <div
              className="rounded-2xl p-6 mb-6"
              style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <h2 className="text-base font-semibold mb-1">Загрузить видео</h2>
              <p className="text-sm text-white/40 mb-4">
                Видео будет активно 24 часа. Рекомендуем загружать раз в день.
              </p>

              <label
                className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed transition-all cursor-pointer py-10 ${
                  uploading
                    ? 'border-orange-500/50 bg-orange-500/5'
                    : uploaded
                    ? 'border-emerald-500/50 bg-emerald-500/5'
                    : 'border-white/10 hover:border-white/20 bg-[#0d0d0d]'
                }`}
              >
                {uploading ? (
                  <>
                    <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm text-orange-400">Загружаем видео...</span>
                  </>
                ) : uploaded ? (
                  <>
                    <span className="text-3xl">✅</span>
                    <span className="text-sm text-emerald-400 font-medium">Видео добавлено на карту!</span>
                  </>
                ) : (
                  <>
                    <span className="text-3xl">📹</span>
                    <div className="text-center">
                      <p className="text-sm font-medium text-white">Нажмите для загрузки</p>
                      <p className="text-xs text-white/30 mt-0.5">MP4, MOV • до 50 МБ • 15–20 секунд</p>
                    </div>
                  </>
                )}
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={handleVideoUpload}
                  disabled={uploading}
                />
              </label>
            </div>

            {/* History */}
            <div
              className="rounded-2xl p-6"
              style={{ background: '#161616', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <h2 className="text-base font-semibold mb-4">История загрузок</h2>
              <div className="space-y-3">
                {MOCK_VIDEOS.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between py-3 border-b border-white/[0.05] last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#222] flex items-center justify-center text-lg">🎬</div>
                      <div>
                        <p className="text-sm font-medium">{v.filename}</p>
                        <p className="text-xs text-white/30">
                          {new Date(v.uploadedAt).toLocaleDateString('ru-RU', {
                            day: 'numeric',
                            month: 'long',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{v.views}</p>
                      <p className="text-xs text-white/30">просмотров</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
