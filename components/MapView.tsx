'use client';

import { useCallback, useRef } from 'react';
import Map, { Marker, NavigationControl } from 'react-map-gl/maplibre';
import { useTheme } from '@/components/ThemeProvider';
import { venues, userPosts, isActiveVenue, VENUE_TYPE_COLORS } from '@/lib/mockData';
import { Venue, MapItem } from '@/types/venue';

interface MapViewProps {
  selectedVenueId: string | null;
  onVenueSelect: (venue: Venue) => void;
  onPostSelect: (item: MapItem) => void;
}

const ALMATY_CENTER = { longitude: 76.9285, latitude: 43.2565, zoom: 13 };
const STYLES = {
  dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  light: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
};

export default function MapView({ selectedVenueId, onVenueSelect, onPostSelect }: MapViewProps) {
  const { isDark } = useTheme();
  const mapRef = useRef(null);

  const handleMarkerClick = useCallback(
    (venue: Venue, e: React.MouseEvent) => {
      e.stopPropagation();
      onVenueSelect(venue);
    },
    [onVenueSelect]
  );

  return (
    <Map
      ref={mapRef}
      initialViewState={ALMATY_CENTER}
      style={{ width: '100%', height: '100%' }}
      mapStyle={isDark ? STYLES.dark : STYLES.light}
      attributionControl={false}
    >
      <NavigationControl position="bottom-right" showCompass={false} />

      {venues.map((venue) => {
        const active = isActiveVenue(venue);
        const color = VENUE_TYPE_COLORS[venue.type] ?? '#888';
        const isSelected = selectedVenueId === venue.id;
        const inactiveColor = isDark ? '#555' : '#aaa';
        const inactiveBorder = isDark ? '#666' : '#ccc';

        return (
          <Marker
            key={venue.id}
            longitude={venue.coordinates[0]}
            latitude={venue.coordinates[1]}
            anchor="center"
          >
            <div
              className="venue-pin relative flex items-center justify-center"
              style={{ width: 36, height: 36 }}
              onClick={(e) => handleMarkerClick(venue, e)}
              title={venue.name}
            >
              {active && (
                <span className="pulse-ring absolute inset-0 rounded-full"
                  style={{ backgroundColor: color, opacity: 0.35 }} />
              )}
              <span className="absolute rounded-full transition-all duration-200"
                style={{ inset: isSelected ? -4 : 0, backgroundColor: color, opacity: isSelected ? 0.3 : 0, borderRadius: '50%' }} />
              <span
                className="relative rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  width: active ? 20 : 14,
                  height: active ? 20 : 14,
                  backgroundColor: active ? color : inactiveColor,
                  border: isSelected
                    ? `2.5px solid ${isDark ? 'white' : '#333'}`
                    : active ? `2px solid rgba(255,255,255,0.4)` : `1.5px solid ${inactiveBorder}`,
                  boxShadow: active ? `0 0 10px ${color}88, 0 0 20px ${color}44` : 'none',
                }}
              >
                <span style={{ fontSize: active ? 9 : 7 }}>
                  {venue.type === 'bar' ? '🍸' : venue.type === 'cafe' ? '☕' : venue.type === 'restaurant' ? '🍽' : '🌙'}
                </span>
              </span>
            </div>
          </Marker>
        );
      })}

      {userPosts.map((post) => (
        <Marker
          key={post.id}
          longitude={post.coordinates[0]}
          latitude={post.coordinates[1]}
          anchor="center"
        >
          <div
            className="venue-pin"
            style={{ position: 'relative', width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={(e) => { e.stopPropagation(); onPostSelect(post); }}
            title={post.user.name}
          >
            {/* Pulse ring */}
            <span
              className="pulse-ring absolute inset-0 rounded-full"
              style={{ backgroundColor: '#7c3aed', opacity: 0.28 }}
            />
            {/* Avatar */}
            <div style={{
              position: 'relative',
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '2.5px solid white',
              boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
              overflow: 'hidden',
              background: '#ddd',
              zIndex: 1,
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.user.avatar}
                alt={post.user.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            {/* Video indicator dot */}
            <span style={{
              position: 'absolute',
              bottom: 5,
              right: 5,
              width: 13,
              height: 13,
              borderRadius: '50%',
              background: '#ef4444',
              border: '2px solid white',
              display: 'block',
              zIndex: 2,
            }} />
          </div>
        </Marker>
      ))}
    </Map>
  );
}
