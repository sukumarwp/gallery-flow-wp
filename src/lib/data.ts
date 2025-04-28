
import { Album, Category, GalleryImage, ColorSettings } from './types';

export const defaultColorSettings: ColorSettings = {
  primary: '261 51% 51%', // Purple
  secondary: '230 44% 64%', // Blue
  accent: '329 86% 70%', // Pink
  background: '240 5% 96%', // Light gray
  text: '240 6% 10%', // Near black
};

export const categories: Category[] = [
  { id: '1', name: 'Nature', slug: 'nature' },
  { id: '2', name: 'Architecture', slug: 'architecture' },
  { id: '3', name: 'People', slug: 'people' },
  { id: '4', name: 'Technology', slug: 'technology' },
  { id: '5', name: 'Travel', slug: 'travel' },
];

export const albums: Album[] = [
  {
    id: '1',
    title: 'Summer Vacation',
    description: 'Photos from our summer trip to the beach',
    coverImage: 'https://source.unsplash.com/random/800x600/?beach',
    createdAt: '2023-07-15',
    categoryIds: ['1', '5'],
  },
  {
    id: '2',
    title: 'Urban Exploration',
    description: 'City architecture and street photography',
    coverImage: 'https://source.unsplash.com/random/800x600/?city',
    createdAt: '2023-08-22',
    categoryIds: ['2', '5'],
  },
  {
    id: '3',
    title: 'Tech Conference',
    description: 'Images from the annual tech meetup',
    coverImage: 'https://source.unsplash.com/random/800x600/?technology',
    createdAt: '2023-09-10',
    categoryIds: ['3', '4'],
  },
  {
    id: '4',
    title: 'National Parks',
    description: 'Wildlife and landscapes from national parks',
    coverImage: 'https://source.unsplash.com/random/800x600/?park',
    createdAt: '2023-10-05',
    categoryIds: ['1'],
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: '101',
    src: 'https://source.unsplash.com/random/800x800/?beach,sunset',
    alt: 'Beach sunset',
    title: 'Golden Hour at the Beach',
    categoryId: '1',
    albumId: '1',
    featured: true,
    createdAt: '2023-07-15',
  },
  {
    id: '102',
    src: 'https://source.unsplash.com/random/900x600/?beach,waves',
    alt: 'Ocean waves',
    title: 'Ocean Waves',
    categoryId: '1',
    albumId: '1',
    createdAt: '2023-07-16',
  },
  {
    id: '103',
    src: 'https://source.unsplash.com/random/600x900/?beach,palm',
    alt: 'Palm trees',
    title: 'Palm Trees',
    categoryId: '1',
    albumId: '1',
    createdAt: '2023-07-17',
  },
  {
    id: '201',
    src: 'https://source.unsplash.com/random/800x1000/?city,building',
    alt: 'Skyscraper',
    title: 'Downtown Skyscraper',
    categoryId: '2',
    albumId: '2',
    featured: true,
    createdAt: '2023-08-22',
  },
  {
    id: '202',
    src: 'https://source.unsplash.com/random/900x700/?city,street',
    alt: 'Street photography',
    title: 'Urban Street',
    categoryId: '2',
    albumId: '2',
    createdAt: '2023-08-23',
  },
  {
    id: '203',
    src: 'https://source.unsplash.com/random/700x900/?city,bridge',
    alt: 'City bridge',
    title: 'Bridge at Night',
    categoryId: '2',
    albumId: '2',
    createdAt: '2023-08-24',
  },
  {
    id: '301',
    src: 'https://source.unsplash.com/random/800x800/?conference',
    alt: 'Conference hall',
    title: 'Main Conference Hall',
    categoryId: '4',
    albumId: '3',
    featured: true,
    createdAt: '2023-09-10',
  },
  {
    id: '302',
    src: 'https://source.unsplash.com/random/900x600/?laptop,coding',
    alt: 'Coding on laptop',
    title: 'Coding Session',
    categoryId: '4',
    albumId: '3',
    createdAt: '2023-09-11',
  },
  {
    id: '303',
    src: 'https://source.unsplash.com/random/800x700/?people,group',
    alt: 'Group discussion',
    title: 'Team Discussion',
    categoryId: '3',
    albumId: '3',
    createdAt: '2023-09-12',
  },
  {
    id: '401',
    src: 'https://source.unsplash.com/random/900x700/?mountain,forest',
    alt: 'Mountain landscape',
    title: 'Mountain Vista',
    categoryId: '1',
    albumId: '4',
    featured: true,
    createdAt: '2023-10-05',
  },
  {
    id: '402',
    src: 'https://source.unsplash.com/random/800x900/?wildlife,deer',
    alt: 'Deer in forest',
    title: 'Forest Wildlife',
    categoryId: '1',
    albumId: '4',
    createdAt: '2023-10-06',
  },
  {
    id: '403',
    src: 'https://source.unsplash.com/random/700x800/?waterfall',
    alt: 'Waterfall',
    title: 'Hidden Waterfall',
    categoryId: '1',
    albumId: '4',
    createdAt: '2023-10-07',
  },
];

// Helper function to get images by album ID
export const getImagesByAlbumId = (albumId: string): GalleryImage[] => {
  return galleryImages.filter(image => image.albumId === albumId);
};

// Helper function to get images by category ID
export const getImagesByCategoryId = (categoryId: string): GalleryImage[] => {
  return galleryImages.filter(image => image.categoryId === categoryId);
};

// Helper function to get album by ID
export const getAlbumById = (albumId: string): Album | undefined => {
  return albums.find(album => album.id === albumId);
};

// Helper function to get category by ID
export const getCategoryById = (categoryId: string): Category | undefined => {
  return categories.find(category => category.id === categoryId);
};
