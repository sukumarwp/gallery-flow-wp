
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Album, Category } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface AlbumGridProps {
  albums: Album[];
  categories: Category[];
}

const AlbumGrid: React.FC<AlbumGridProps> = ({ albums, categories }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const filteredAlbums = selectedCategory === 'all' 
    ? albums 
    : albums.filter(album => album.categoryIds.includes(selectedCategory));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Albums</h2>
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
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlbums.length > 0 ? (
          filteredAlbums.map((album) => (
            <Link key={album.id} to={`/album/${album.id}`} className="no-underline">
              <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={album.coverImage} 
                    alt={album.title} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{album.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{album.description}</p>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2">
                  {album.categoryIds.map(catId => {
                    const category = categories.find(c => c.id === catId);
                    return category ? (
                      <span 
                        key={category.id}
                        className="text-xs bg-gallery-secondary/20 text-gallery-secondary px-2 py-1 rounded-full"
                      >
                        {category.name}
                      </span>
                    ) : null;
                  })}
                </CardFooter>
              </Card>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-10">
            <p className="text-muted-foreground">No albums found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlbumGrid;
