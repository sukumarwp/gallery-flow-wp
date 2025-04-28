
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  categoryId: string;
  albumId: string;
  featured?: boolean;
  width?: number;
  height?: number;
  createdAt: string;
}

export interface Album {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  createdAt: string;
  categoryIds: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface ColorSettings {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export type GalleryLayout = 'grid' | 'masonry' | 'carousel';
