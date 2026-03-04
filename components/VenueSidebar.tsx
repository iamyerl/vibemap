'use client';

import { useEffect } from 'react';
import VideoPlayer from './VideoPlayer';
import { MapItem, isUserPost } from '@/types/venue';
import { useTheme, liquidGlass, tc, tcMuted } from '@/components/ThemeProvider';
import { isActiveVenue, VENUE_TYPE_COLORS, VENUE_TYPE_LABELS } from '@/lib/mockData';

interface VenueSidebarProps {
  item: MapItem;
  onClose: () => void;
}

const TYPE_ICONS: Record<string, string> = {
  bar: '🍸', cafe: '☕', restaurant: '🍽', lounge: '🌙',
};

export default function VenueSidebar({ item, onClose }: VenueSidebarProps) {
  const { isDark } = useTheme();
  const text = tc(isDark);
  const muted = tcMuted(isDark);
  const glass = liquidGlass(isDark);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const btnStyle: React.CSSProperties = {
    ...liquidGlass(isDark),
    color: text,
    borderRadius: 14,
  };

  const isPost = isUserPost(item);

  const content = (
    <>
      {/* Handle (mobile) */}
      <div className="flex justify-center pt-3 pb-1 md:hidden">
        <div className="w-10 h-1 rounded-full" style={{ background: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)' }} />
      </div>

      {/* Header */}
      <div className="flex items-start justify-between px-5 pt-4 pb-3 md:pt-5">
        <div className="flex-1 min-w-0">
          {isPost ? (
            <div className="flex items-center gap-3 mb-2">
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                border: '2px solid rgba(255,255,255,0.6)',
                overflow: 'hidden', flexShrink: 0,
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.user.avatar} alt={item.user.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-bold truncate" style={{ color: text }}>{item.user.name}</h2>
                <p className="text-xs truncate" style={{ color: muted }}>{item.location}</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `${VENUE_TYPE_COLORS[item.type] ?? '#888'}22`, color: VENUE_TYPE_COLORS[item.type] ?? '#888' }}>
                  {TYPE_ICONS[item.type]} {VENUE_TYPE_LABELS[item.type]}
                </span>
                {isActiveVenue(item) && (
                  <span className="flex items-center gap-1 text-xs text-emerald-500 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Активно
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold truncate" style={{ color: text }}>{item.name}</h2>
              <p className="text-sm mt-0.5 truncate" style={{ color: muted }}>{item.address}</p>
            </>
          )}
        </div>
        <button onClick={onClose}
          className="ml-3 flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-colors"
          style={{ background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.07)', color: muted }}>
          ✕
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-4">
        {isPost ? (
          <>
            {item.caption && (
              <p className="text-sm leading-relaxed" style={{ color: text }}>{item.caption}</p>
            )}
            <VideoPlayer video={item.video} />
            <p className="text-xs" style={{ color: muted }}>
              {new Date(item.postedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })} · {item.location}
            </p>
          </>
        ) : (
          <>
            {item.video ? (
              <VideoPlayer video={item.video} />
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl gap-2 py-12"
                style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)', color: muted }}>
                <span className="text-4xl">📹</span>
                <span className="text-sm">Видео ещё не загружено</span>
              </div>
            )}
            {item.description && (
              <p className="text-sm leading-relaxed" style={{ color: muted }}>{item.description}</p>
            )}
            <div className="h-px" style={{ background: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)' }} />
            <div className="flex gap-2">
              <a href={`https://maps.google.com/?q=${encodeURIComponent(item.name + ' ' + item.address)}`}
                target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={btnStyle}>
                📍 Маршрут
              </a>
              <button
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={btnStyle}
                onClick={() => navigator.share?.({ title: item.name, text: item.address })}>
                🔗 Поделиться
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Mobile backdrop */}
      <div className="absolute inset-0 z-10 md:hidden bg-black/40" onClick={onClose} />

      {/* Mobile: bottom sheet */}
      <aside className="sidebar-enter absolute inset-x-0 bottom-0 z-20 flex flex-col rounded-t-2xl overflow-hidden md:hidden"
        style={{ ...glass, maxHeight: '80vh' }}>
        {content}
      </aside>

      {/* Desktop: right panel */}
      <aside className="sidebar-enter absolute top-16 right-4 bottom-4 z-20 w-80 flex flex-col rounded-2xl overflow-hidden hidden md:flex"
        style={glass}>
        {content}
      </aside>
    </>
  );
}
