export type VenueType = 'bar' | 'cafe' | 'restaurant' | 'lounge';
export type FilterType = 'all' | VenueType;

export interface Video {
  id: string;
  url: string;
  uploadedAt: string;
  thumbnail?: string;
}

export interface Venue {
  id: string;
  name: string;
  type: VenueType;
  address: string;
  coordinates: [number, number];
  video?: Video;
  description?: string;
}

export interface UserPost {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
  coordinates: [number, number];
  location: string;
  caption?: string;
  video: Video;
  postedAt: string;
}

export type MapItem = Venue | UserPost;

export function isUserPost(item: MapItem): item is UserPost {
  return 'user' in item;
}
