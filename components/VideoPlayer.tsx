'use client';

import { useEffect, useRef } from 'react';
import { Video } from '@/types/venue';

interface VideoPlayerProps {
  video: Video;
}

function timeAgo(isoDate: string): string {
  const diff = Date.now() - new Date(isoDate).getTime();
  const h = Math.floor(diff / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  if (h > 0) return `${h} ч назад`;
  if (m > 0) return `${m} мин назад`;
  return 'только что';
}

export default function VideoPlayer({ video }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [video.url]);

  return (
    <div className="space-y-2">
      <div className="relative rounded-xl overflow-hidden bg-[#1a1a1a]" style={{ aspectRatio: '9/16', maxHeight: 320 }}>
        <video
          ref={videoRef}
          src={video.url}
          loop
          muted
          playsInline
          controls
          className="w-full h-full object-cover"
          style={{ borderRadius: 12 }}
        />
        {/* Live badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-2.5 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-white text-xs font-semibold">LIVE</span>
        </div>
      </div>
      <p className="text-xs text-white/40 text-right">{timeAgo(video.uploadedAt)}</p>
    </div>
  );
}
