
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AlbumGrid from '@/components/AlbumGrid';
import { GalleryProvider, useGallery } from '@/contexts/GalleryContext';

const GalleryContent = () => {
  const { albums, categories } = useGallery();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 text-gallery-primary">Gallery Flow WP</h1>
          <p className="text-lg text-muted-foreground">
            Browse our beautiful photo albums and collections
          </p>
        </div>

        <AlbumGrid albums={albums} categories={categories} />
      </div>
    </div>
  );
};

const Index = () => {
  return (
    <GalleryProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <GalleryContent />
        </main>
        <Footer />
      </div>
    </GalleryProvider>
  );
};

export default Index;
