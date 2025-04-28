
import React, { createContext, useState, useContext } from 'react';
import { 
  albums, categories, galleryImages, defaultColorSettings,
  getAlbumById, getImagesByAlbumId, getImagesByCategoryId
} from '../lib/data';
import { Album, Category, ColorSettings, GalleryImage, GalleryLayout } from '../lib/types';
import { toast } from '@/components/ui/use-toast';

interface GalleryContextType {
  albums: Album[];
  categories: Category[];
  images: GalleryImage[];
  colorSettings: ColorSettings;
  layout: GalleryLayout;
  updateColorSettings: (newColors: Partial<ColorSettings>) => void;
  setLayout: (layout: GalleryLayout) => void;
  addImage: (image: Omit<GalleryImage, 'id' | 'createdAt'>) => void;
  addAlbum: (album: Omit<Album, 'id' | 'createdAt'>) => void;
  deleteImage: (id: string) => void;
  deleteAlbum: (id: string) => void;
  getAlbumById: (id: string) => Album | undefined;
  getImagesByAlbumId: (albumId: string) => GalleryImage[];
  getImagesByCategoryId: (categoryId: string) => GalleryImage[];
}

const GalleryContext = createContext<GalleryContextType | undefined>(undefined);

export const GalleryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [galleryAlbums, setGalleryAlbums] = useState<Album[]>(albums);
  const [galleryCategories] = useState<Category[]>(categories);
  const [galleryImagesState, setGalleryImages] = useState<GalleryImage[]>(galleryImages);
  const [colorSettingsState, setColorSettings] = useState<ColorSettings>(defaultColorSettings);
  const [layoutState, setLayoutState] = useState<GalleryLayout>('grid');

  const updateColorSettings = (newColors: Partial<ColorSettings>) => {
    setColorSettings(prev => ({ ...prev, ...newColors }));
    
    // Update CSS variables
    if (newColors.primary) document.documentElement.style.setProperty('--gallery-primary', newColors.primary);
    if (newColors.secondary) document.documentElement.style.setProperty('--gallery-secondary', newColors.secondary);
    if (newColors.accent) document.documentElement.style.setProperty('--gallery-accent', newColors.accent);
    if (newColors.background) document.documentElement.style.setProperty('--gallery-bg', newColors.background);
    if (newColors.text) document.documentElement.style.setProperty('--gallery-text', newColors.text);
    
    toast({
      title: "Settings Updated",
      description: "Gallery colors have been updated successfully",
    });
  };

  const setLayout = (layout: GalleryLayout) => {
    setLayoutState(layout);
  };

  const addImage = (image: Omit<GalleryImage, 'id' | 'createdAt'>) => {
    const newImage: GalleryImage = {
      ...image,
      id: `img-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setGalleryImages(prev => [...prev, newImage]);
    toast({
      title: "Image Added",
      description: "Image has been added to the gallery",
    });
  };

  const addAlbum = (album: Omit<Album, 'id' | 'createdAt'>) => {
    const newAlbum: Album = {
      ...album,
      id: `album-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setGalleryAlbums(prev => [...prev, newAlbum]);
    toast({
      title: "Album Created",
      description: "New album has been created successfully",
    });
  };

  const deleteImage = (id: string) => {
    setGalleryImages(prev => prev.filter(img => img.id !== id));
    toast({
      title: "Image Deleted",
      description: "Image has been removed from the gallery",
    });
  };

  const deleteAlbum = (id: string) => {
    setGalleryAlbums(prev => prev.filter(album => album.id !== id));
    // Also remove all images in this album
    setGalleryImages(prev => prev.filter(img => img.albumId !== id));
    toast({
      title: "Album Deleted",
      description: "Album and its images have been deleted",
    });
  };

  const value = {
    albums: galleryAlbums,
    categories: galleryCategories,
    images: galleryImagesState,
    colorSettings: colorSettingsState,
    layout: layoutState,
    updateColorSettings,
    setLayout,
    addImage,
    addAlbum,
    deleteImage,
    deleteAlbum,
    getAlbumById: (id: string) => galleryAlbums.find(album => album.id === id),
    getImagesByAlbumId: (albumId: string) => galleryImagesState.filter(image => image.albumId === albumId),
    getImagesByCategoryId: (categoryId: string) => galleryImagesState.filter(image => image.categoryId === categoryId)
  };

  return <GalleryContext.Provider value={value}>{children}</GalleryContext.Provider>;
};

export const useGallery = (): GalleryContextType => {
  const context = useContext(GalleryContext);
  if (!context) {
    throw new Error('useGallery must be used within a GalleryProvider');
  }
  return context;
};
