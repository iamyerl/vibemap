import { Venue, UserPost } from '@/types/venue';

const now = new Date();
const hoursAgo = (h: number) =>
  new Date(now.getTime() - h * 60 * 60 * 1000).toISOString();

export const venues: Venue[] = [
  {
    id: '1',
    name: 'Bar Noir',
    type: 'bar',
    address: 'ул. Абая 10, Алматы',
    coordinates: [76.9285, 43.2565],
    description: 'Стильный коктейльный бар в центре города. Живая музыка по пятницам.',
    video: {
      id: 'v1',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      uploadedAt: hoursAgo(1),
    },
  },
  {
    id: '2',
    name: 'Кофе Республика',
    type: 'cafe',
    address: 'пр. Достык 55, Алматы',
    coordinates: [76.9456, 43.2612],
    description: 'Уютное кафе со specialty-кофе и авторской выпечкой.',
    video: {
      id: 'v2',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      uploadedAt: hoursAgo(3),
    },
  },
  {
    id: '3',
    name: 'Панорама',
    type: 'restaurant',
    address: 'пр. Аль-Фараби 77, Алматы',
    coordinates: [76.8912, 43.2234],
    description: 'Ресторан с видом на горы. Европейская и азиатская кухня.',
    video: {
      id: 'v3',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      uploadedAt: hoursAgo(5),
    },
  },
  {
    id: '4',
    name: 'The Lounge',
    type: 'lounge',
    address: 'ул. Карасай батыра 23, Алматы',
    coordinates: [76.9123, 43.2678],
    description: 'Премиальный лаунж-бар. Кальяны, коктейли, диджей.',
    video: {
      id: 'v4',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      uploadedAt: hoursAgo(8),
    },
  },
  {
    id: '5',
    name: 'Backstage Bar',
    type: 'bar',
    address: 'ул. Фурманова 44, Алматы',
    coordinates: [76.9345, 43.2534],
    description: 'Андеграундный бар с живой музыкой каждый вечер.',
    video: {
      id: 'v5',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
      uploadedAt: hoursAgo(12),
    },
  },
  {
    id: '6',
    name: 'Starbucks Esentai',
    type: 'cafe',
    address: 'Esentai Mall, пр. Аль-Фараби 77A',
    coordinates: [76.8876, 43.2198],
    description: 'Starbucks с панорамным видом в торговом центре Esentai.',
  },
  {
    id: '7',
    name: 'Momo House',
    type: 'restaurant',
    address: 'ул. Богенбай батыра 134',
    coordinates: [76.9021, 43.2589],
    description: 'Аутентичные непальские момо и азиатская кухня.',
  },
  {
    id: '8',
    name: 'Sky Bar',
    type: 'bar',
    address: 'Kazzhol Hotel, ул. Гоголя 127',
    coordinates: [76.9198, 43.2645],
    description: 'Бар на крыше с панорамным видом на ночной Алматы.',
  },
];

export const userPosts: UserPost[] = [
  {
    id: 'p1',
    user: { id: 'u1', name: 'Айгерим', avatar: 'https://i.pravatar.cc/100?img=1' },
    coordinates: [76.9156, 43.2701],
    location: 'Медеу, Алматы',
    caption: 'Снег на Медеу сегодня 🏔',
    video: {
      id: 'pv1',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      uploadedAt: hoursAgo(0.5),
    },
    postedAt: hoursAgo(0.5),
  },
  {
    id: 'p2',
    user: { id: 'u2', name: 'Данияр', avatar: 'https://i.pravatar.cc/100?img=3' },
    coordinates: [76.9398, 43.2621],
    location: 'Арбат, Алматы',
    caption: 'Живая музыка на Арбате 🎸',
    video: {
      id: 'pv2',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      uploadedAt: hoursAgo(1),
    },
    postedAt: hoursAgo(1),
  },
  {
    id: 'p3',
    user: { id: 'u3', name: 'Сабина', avatar: 'https://i.pravatar.cc/100?img=5' },
    coordinates: [76.9512, 43.2489],
    location: 'Парк Горького, Алматы',
    caption: 'Сакура цветёт 🌸',
    video: {
      id: 'pv3',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      uploadedAt: hoursAgo(2),
    },
    postedAt: hoursAgo(2),
  },
  {
    id: 'p4',
    user: { id: 'u4', name: 'Арман', avatar: 'https://i.pravatar.cc/100?img=8' },
    coordinates: [76.9234, 43.2712],
    location: 'Зелёный базар',
    caption: 'Утренний базар 🍎',
    video: {
      id: 'pv4',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      uploadedAt: hoursAgo(1.5),
    },
    postedAt: hoursAgo(1.5),
  },
  {
    id: 'p5',
    user: { id: 'u5', name: 'Мадина', avatar: 'https://i.pravatar.cc/100?img=10' },
    coordinates: [76.9512, 43.2234],
    location: 'Коктобе, Алматы',
    caption: 'Вид на ночной Алматы ✨',
    video: {
      id: 'pv5',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      uploadedAt: hoursAgo(3),
    },
    postedAt: hoursAgo(3),
  },
  {
    id: 'p6',
    user: { id: 'u6', name: 'Тимур', avatar: 'https://i.pravatar.cc/100?img=12' },
    coordinates: [76.8934, 43.2145],
    location: 'Алтай Plaza',
    caption: 'Закат над Алматы 🌅',
    video: {
      id: 'pv6',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      uploadedAt: hoursAgo(4),
    },
    postedAt: hoursAgo(4),
  },
  {
    id: 'p7',
    user: { id: 'u7', name: 'Жанна', avatar: 'https://i.pravatar.cc/100?img=16' },
    coordinates: [76.9645, 43.2398],
    location: 'EXPO, Алматы',
    video: {
      id: 'pv7',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
      uploadedAt: hoursAgo(0.8),
    },
    postedAt: hoursAgo(0.8),
  },
  {
    id: 'p8',
    user: { id: 'u8', name: 'Нурлан', avatar: 'https://i.pravatar.cc/100?img=20' },
    coordinates: [76.8712, 43.2678],
    location: 'Барахолка, Алматы',
    caption: 'Найти всё что угодно 😄',
    video: {
      id: 'pv8',
      url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      uploadedAt: hoursAgo(5),
    },
    postedAt: hoursAgo(5),
  },
];

export function isActiveVenue(venue: Venue): boolean {
  if (!venue.video) return false;
  const uploadedAt = new Date(venue.video.uploadedAt);
  const diff = Date.now() - uploadedAt.getTime();
  return diff < 24 * 60 * 60 * 1000; // less than 24 hours
}

export const VENUE_TYPE_LABELS: Record<string, string> = {
  all: 'Все',
  bar: 'Бары',
  cafe: 'Кафе',
  restaurant: 'Рестораны',
  lounge: 'Лаунж',
};

export const VENUE_TYPE_COLORS: Record<string, string> = {
  bar: '#f97316',
  cafe: '#eab308',
  restaurant: '#22c55e',
  lounge: '#a855f7',
};
