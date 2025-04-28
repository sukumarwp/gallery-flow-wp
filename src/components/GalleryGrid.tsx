
import React, { useState } from 'react';
import { GalleryImage, Category, GalleryLayout } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Grid, LayoutGrid, Rows, Images } from 'lucide-react';

interface GalleryGridProps {
  images: GalleryImage[];
  categories: Category[];
  layout?: GalleryLayout;
  onLayoutChange?: (layout: GalleryLayout) => void;
}

const GalleryGrid: React.FC<GalleryGridProps> = ({ 
  images, 
  categories, 
  layout = 'grid',
  onLayoutChange 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(image => image.categoryId === selectedCategory);

  const getLayoutClass = () => {
    switch (layout) {
      case 'masonry':
        return "columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4";
      case 'carousel':
        return "flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4";
      case 'grid':
      default:
        return "gallery-grid";
    }
  };

  const getItemClass = () => {
    switch (layout) {
      case 'carousel':
        return "gallery-item snap-center min-w-[250px] md:min-w-[300px] flex-shrink-0";
      default:
        return "gallery-item";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <h2 className="text-2xl font-bold">Gallery</h2>
        <div className="flex items-center gap-4">
          {onLayoutChange && (
            <div className="flex items-center rounded-md border">
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn(layout === 'grid' && "bg-muted")}
                onClick={() => onLayoutChange('grid')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn(layout === 'masonry' && "bg-muted")}
                onClick={() => onLayoutChange('masonry')}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn(layout === 'carousel' && "bg-muted")}
                onClick={() => onLayoutChange('carousel')}
              >
                <Rows className="h-4 w-4" />
              </Button>
            </div>
          )}
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {filteredImages.length > 0 ? (
        <div className={getLayoutClass()}>
          {filteredImages.map((image) => (
            <div key={image.id} className={getItemClass()}>
              <img 
                src={image.src} 
                alt={image.alt} 
                className="h-auto w-full object-cover rounded-md"
              />
              <div className="gallery-item-overlay text-white">
                <h3 className="text-lg font-medium">{image.title}</h3>
                <p className="text-sm opacity-90">
                  {categories.find(c => c.id === image.categoryId)?.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <Images className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <p className="mt-4 text-muted-foreground">No images found for this category.</p>
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;
