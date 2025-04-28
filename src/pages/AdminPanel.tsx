
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { GalleryProvider, useGallery } from '@/contexts/GalleryContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ColorSettings from '@/components/ColorSettings';
import ImageUploader from '@/components/ImageUploader';
import AlbumCreator from '@/components/AlbumCreator';
import AlbumGrid from '@/components/AlbumGrid';
import GalleryGrid from '@/components/GalleryGrid';
import { GalleryLayout } from '@/lib/types';
import { Settings, ImageIcon, FolderPlus } from 'lucide-react';

const AdminContent = () => {
  const { 
    albums, 
    categories, 
    images, 
    colorSettings,
    updateColorSettings,
    addImage,
    addAlbum,
    layout,
    setLayout
  } = useGallery();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gallery-primary">Admin Panel</h1>
          <p className="text-muted-foreground">
            Manage your galleries, albums, and settings
          </p>
        </div>
        
        <Tabs defaultValue="images" className="mb-8">
          <TabsList className="grid grid-cols-3">
            <TabsTrigger value="images" className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              <span>Images</span>
            </TabsTrigger>
            <TabsTrigger value="albums" className="flex items-center gap-2">
              <FolderPlus className="h-4 w-4" />
              <span>Albums</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="images" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1">
                <ImageUploader albums={albums} categories={categories} onUpload={addImage} />
              </div>
              <div className="col-span-1 md:col-span-2">
                <GalleryGrid 
                  images={images} 
                  categories={categories}
                  layout={layout}
                  onLayoutChange={setLayout}
                />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="albums" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1">
                <AlbumCreator categories={categories} onCreateAlbum={addAlbum} />
              </div>
              <div className="col-span-1 md:col-span-2">
                <AlbumGrid albums={albums} categories={categories} />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="settings" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <ColorSettings colorSettings={colorSettings} onChange={updateColorSettings} />
              </div>
              <div>
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Color Preview</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gallery-primary text-white p-4 rounded-md">
                      Primary Color
                    </div>
                    <div className="bg-gallery-secondary text-white p-4 rounded-md">
                      Secondary Color
                    </div>
                    <div className="bg-gallery-accent text-white p-4 rounded-md">
                      Accent Color
                    </div>
                    <div className="bg-gallery-bg text-gallery-text p-4 rounded-md border">
                      Background Color
                    </div>
                  </div>
                  <div className="mt-6 p-4 rounded-md border">
                    <h4 className="text-lg font-medium text-gallery-primary mb-2">
                      Sample Text with Theme Colors
                    </h4>
                    <p className="text-gallery-text mb-2">
                      This is how your text will look with the current color settings.
                    </p>
                    <button className="bg-gallery-primary text-white px-4 py-2 rounded-md hover:bg-gallery-primary-hover transition-colors">
                      Primary Button
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const AdminPanel = () => {
  return (
    <GalleryProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-gray-50">
          <AdminContent />
        </main>
        <Footer />
      </div>
    </GalleryProvider>
  );
};

export default AdminPanel;
