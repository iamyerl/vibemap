'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTheme, liquidGlass, tc } from '@/components/ThemeProvider';
import VenueSidebar from '@/components/VenueSidebar';
import RecordModal from '@/components/RecordModal';
import { Venue, MapItem } from '@/types/venue';

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false });

function CameraIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

export default function MapPage() {
  const router = useRouter();
  const { isDark, toggle } = useTheme();
  const [selectedItem, setSelectedItem] = useState<MapItem | null>(null);
  const [showRecord, setShowRecord] = useState(false);
  const [toast, setToast] = useState(false);

  const glass = liquidGlass(isDark);
  const text = tc(isDark);

  function handleRecord() {
    const user = localStorage.getItem('vibemap_user');
    if (!user) { router.push('/auth?from=/map'); return; }
    setShowRecord(true);
  }

  function handlePublished() {
    setShowRecord(false);
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  }

  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#0d0d0d]">
      <MapView
        selectedVenueId={selectedItem && 'name' in selectedItem ? selectedItem.id : null}
        onVenueSelect={(venue: Venue) => setSelectedItem(venue)}
        onPostSelect={(item: MapItem) => setSelectedItem(item)}
      />

      {/* Home button — top left */}
      <Link
        href="/"
        className="absolute top-4 left-4 z-10 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all hover:scale-[1.03] active:scale-[0.97]"
        style={{ ...glass, color: text }}
      >
        <span className="text-base leading-none">←</span>
        <span className="font-bold">vibe<span style={{ color: '#9333ea' }}>map</span></span>
      </Link>

      {/* Theme toggle — bottom left */}
      <button
        onClick={toggle}
        className="absolute bottom-8 left-4 z-10 w-12 h-12 flex items-center justify-center rounded-2xl text-xl transition-all hover:scale-[1.08] active:scale-[0.95]"
        style={glass}
        title={isDark ? 'Светлая тема' : 'Тёмная тема'}
      >
        {isDark ? '☀️' : '🌙'}
      </button>

      {/* Camera button — bottom center, MOBILE ONLY */}
      <button
        onClick={handleRecord}
        className="flex sm:hidden absolute bottom-8 left-1/2 -translate-x-1/2 z-10 w-16 h-16 items-center justify-center rounded-3xl transition-all active:scale-[0.93]"
        style={{
          ...glass,
          color: '#dc2626',
        }}
      >
        <CameraIcon />
      </button>

      {/* Sidebar */}
      {selectedItem && (
        <VenueSidebar item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}

      {/* Record modal */}
      {showRecord && (
        <RecordModal onClose={() => setShowRecord(false)} onPublished={handlePublished} />
      )}

      {/* Toast */}
      {toast && (
        <div
          className="absolute top-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold text-white pointer-events-none"
          style={{ background: 'rgba(34,197,94,0.9)', backdropFilter: 'blur(12px)', boxShadow: '0 4px 20px rgba(34,197,94,0.3)' }}
        >
          ✅ Видео появилось на карте!
        </div>
      )}
    </main>
  );
}
