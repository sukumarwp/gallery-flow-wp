
import React from 'react';
import AlbumGrid from './AlbumGrid';
import GalleryGrid from './GalleryGrid';
import { GalleryProvider, useGallery } from '@/contexts/GalleryContext';

interface ShortcodeProps {
  type: 'album' | 'gallery';
  categoryId?: string;
}

const ShortcodeContent = ({ type, categoryId }: ShortcodeProps) => {
  const { albums, categories, images, getImagesByCategoryId } = useGallery();
  
  const filteredImages = categoryId 
    ? getImagesByCategoryId(categoryId)
    : images;

  return (
    <div className="gallery-shortcode">
      {type === 'album' ? (
        <AlbumGrid albums={albums} categories={categories} />
      ) : (
        <GalleryGrid 
          images={filteredImages} 
          categories={categories} 
          layout="grid"
        />
      )}
    </div>
  );
};

const Shortcode = (props: ShortcodeProps) => {
  return (
    <GalleryProvider>
      <ShortcodeContent {...props} />
    </GalleryProvider>
  );
};

export default Shortcode;
