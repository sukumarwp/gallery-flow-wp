
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GalleryGrid from '@/components/GalleryGrid';
import { GalleryProvider, useGallery } from '@/contexts/GalleryContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FolderOpen } from 'lucide-react';
import { GalleryLayout } from '@/lib/types';

const AlbumContent = () => {
  const { albumId } = useParams<{ albumId: string }>();
  const { albums, categories, getAlbumById, getImagesByAlbumId } = useGallery();
  const [layout, setLayout] = React.useState<GalleryLayout>('grid');
  
  if (!albumId) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Album not found</h2>
        <Link to="/">
          <Button>Return to Gallery</Button>
        </Link>
      </div>
    );
  }
  
  const album = getAlbumById(albumId);
  const images = getImagesByAlbumId(albumId);
  
  if (!album) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Album not found</h2>
        <Link to="/">
          <Button>Return to Gallery</Button>
        </Link>
      </div>
    );
  }

  const albumCategories = categories.filter(cat => album.categoryIds.includes(cat.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Albums
          </Button>
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-end gap-6 mb-8">
          <div className="w-full md:w-1/3">
            <div className="aspect-video rounded-lg overflow-hidden">
              <img 
                src={album.coverImage} 
                alt={album.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="w-full md:w-2/3">
            <h1 className="text-3xl font-bold flex items-center gap-2 mb-2">
              <FolderOpen className="h-6 w-6 text-gallery-primary" />
              {album.title}
            </h1>
            <p className="text-muted-foreground mb-4">{album.description}</p>
            <div className="flex flex-wrap gap-2">
              {albumCategories.map((category) => (
                <span
                  key={category.id}
                  className="bg-gallery-secondary/20 text-gallery-secondary px-3 py-1 rounded-full text-sm"
                >
                  {category.name}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <GalleryGrid 
          images={images} 
          categories={categories} 
          layout={layout}
          onLayoutChange={setLayout}
        />
      </div>
    </div>
  );
};

const AlbumView = () => {
  return (
    <GalleryProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-gray-50">
          <AlbumContent />
        </main>
        <Footer />
      </div>
    </GalleryProvider>
  );
};

export default AlbumView;
