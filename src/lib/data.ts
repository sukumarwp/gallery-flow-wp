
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
    title: 'Summer Landscapes',
    description: 'Beautiful summer nature photography',
    coverImage: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=600&fit=crop',
    createdAt: '2023-07-15',
    categoryIds: ['1', '5'],
  },
  {
    id: '2',
    title: 'Urban Architecture',
    description: 'Modern city architecture and designs',
    coverImage: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&h=600&fit=crop',
    createdAt: '2023-08-22',
    categoryIds: ['2', '5'],
  },
  {
    id: '3',
    title: 'Tech & Innovation',
    description: 'Technology and innovation showcase',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
    createdAt: '2023-09-10',
    categoryIds: ['3', '4'],
  },
  {
    id: '4',
    title: 'Wildlife Photography',
    description: 'Nature and wildlife captured in their habitat',
    coverImage: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800&h=600&fit=crop',
    createdAt: '2023-10-05',
    categoryIds: ['1'],
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: '101',
    src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=800&fit=crop',
    alt: 'Summer mountain landscape',
    title: 'Mountain Vista',
    categoryId: '1',
    albumId: '1',
    featured: true,
    createdAt: '2023-07-15',
  },
  {
    id: '102',
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop',
    alt: 'Sunset over lake',
    title: 'Golden Hour Lake',
    categoryId: '1',
    albumId: '1',
    createdAt: '2023-07-16',
  },
  {
    id: '103',
    src: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&h=600&fit=crop',
    alt: 'Forest pathway',
    title: 'Nature Trail',
    categoryId: '1',
    albumId: '1',
    createdAt: '2023-07-17',
  },
  {
    id: '201',
    src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&h=1000&fit=crop',
    alt: 'Modern architecture',
    title: 'Urban Geometry',
    categoryId: '2',
    albumId: '2',
    featured: true,
    createdAt: '2023-08-22',
  },
  {
    id: '202',
    src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=600&fit=crop',
    alt: 'City skyline',
    title: 'Downtown Vista',
    categoryId: '2',
    albumId: '2',
    createdAt: '2023-08-23',
  },
  {
    id: '203',
    src: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&h=600&fit=crop',
    alt: 'Historic building',
    title: 'Classical Architecture',
    categoryId: '2',
    albumId: '2',
    createdAt: '2023-08-24',
  },
  {
    id: '301',
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=800&fit=crop',
    alt: 'Circuit board macro',
    title: 'Tech Patterns',
    categoryId: '4',
    albumId: '3',
    featured: true,
    createdAt: '2023-09-10',
  },
  {
    id: '302',
    src: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=600&fit=crop',
    alt: 'Computer code',
    title: 'Code View',
    categoryId: '4',
    albumId: '3',
    createdAt: '2023-09-11',
  },
  {
    id: '303',
    src: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
    alt: 'Developer workspace',
    title: 'Modern Workspace',
    categoryId: '4',
    albumId: '3',
    createdAt: '2023-09-12',
  },
  {
    id: '401',
    src: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800&h=600&fit=crop',
    alt: 'Wildlife in nature',
    title: 'Wild Nature',
    categoryId: '1',
    albumId: '4',
    featured: true,
    createdAt: '2023-10-05',
  },
  {
    id: '402',
    src: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800&h=600&fit=crop',
    alt: 'Forest wildlife',
    title: 'Forest Life',
    categoryId: '1',
    albumId: '4',
    createdAt: '2023-10-06',
  },
  {
    id: '403',
    src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=600&fit=crop',
    alt: 'Mountain landscape',
    title: 'Mountain Majesty',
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
