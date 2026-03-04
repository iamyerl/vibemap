'use client';

import Link from 'next/link';
import { FilterType } from '@/types/venue';
import { VENUE_TYPE_LABELS } from '@/lib/mockData';

const FILTERS: FilterType[] = ['all', 'bar', 'cafe', 'restaurant', 'lounge'];

interface FilterBarProps {
  activeFilter: FilterType;
  onFilterChange: (f: FilterType) => void;
  isDark: boolean;
}

export default function FilterBar({ activeFilter, onFilterChange, isDark }: FilterBarProps) {
  const glass = isDark
    ? 'bg-[#111]/80 border-white/10 text-white'
    : 'bg-white/80 border-black/10 text-black';

  const inactiveBtn = isDark
    ? 'text-white/60 hover:text-white hover:bg-white/10 active:bg-white/20'
    : 'text-black/50 hover:text-black hover:bg-black/8 active:bg-black/15';

  const activeBtn = isDark ? 'bg-white text-black' : 'bg-black text-white';

  return (
    <header className="absolute top-0 left-0 right-0 z-10 flex flex-col gap-2 px-3 pt-3 pb-2 pointer-events-none">

      {/* Row 1: Logo + Back to landing */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className={`pointer-events-auto flex items-center gap-2 backdrop-blur-md border rounded-xl px-4 py-2 ${glass}`}
        >
          <span className="text-base font-bold tracking-tight">
            vibe<span className="text-orange-500">map</span>
          </span>
          <span className={`text-xs font-medium ${isDark ? 'text-white/40' : 'text-black/40'}`}>
            Алматы
          </span>
        </Link>
      </div>

      {/* Row 2: Filter pills */}
      <div className="pointer-events-auto overflow-x-auto scrollbar-none">
        <nav className={`flex items-center gap-1.5 w-max backdrop-blur-md border rounded-xl p-1 ${glass}`}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => onFilterChange(f)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilter === f ? activeBtn : inactiveBtn
              }`}
            >
              {VENUE_TYPE_LABELS[f]}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
