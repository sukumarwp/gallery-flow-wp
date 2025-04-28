
import React, { useState, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderPlus, Upload, X } from 'lucide-react';
import { Album, Category } from '@/lib/types';

interface AlbumCreatorProps {
  categories: Category[];
  onCreateAlbum: (albumData: Omit<Album, 'id' | 'createdAt'>) => void;
}

const AlbumCreator: React.FC<AlbumCreatorProps> = ({ categories, onCreateAlbum }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      
      // Create a preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImagePreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!coverImagePreview || !title || selectedCategories.length === 0) {
      return; // Don't submit if required fields are missing
    }

    // In a real WordPress plugin, we'd upload the file to the server here
    // For demo purposes, we'll use the preview URL
    const newAlbum: Omit<Album, 'id' | 'createdAt'> = {
      title,
      description,
      coverImage: coverImagePreview,
      categoryIds: selectedCategories,
    };

    onCreateAlbum(newAlbum);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCoverImagePreview(null);
    setSelectedCategories([]);
  };

  // Managing multiple selected categories
  const handleCategoryChange = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FolderPlus className="h-5 w-5" />
          Create New Album
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Cover Image Upload & Preview */}
          <div className="space-y-2">
            <Label htmlFor="cover-image">Cover Image</Label>
            {coverImagePreview ? (
              <div className="relative">
                <img
                  src={coverImagePreview}
                  alt="Album Cover Preview"
                  className="w-full h-48 object-cover rounded-md"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6"
                  onClick={() => setCoverImagePreview(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="border-2 border-dashed rounded-md p-4 text-center hover:bg-muted/50 cursor-pointer transition-colors">
                <Input
                  id="cover-image"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <Label htmlFor="cover-image" className="cursor-pointer block text-center">
                  <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                  <span className="text-sm text-muted-foreground block">
                    Click to upload a cover image
                  </span>
                  <span className="text-xs text-muted-foreground/70 block">
                    SVG, PNG, JPG or GIF (max. 2MB)
                  </span>
                </Label>
              </div>
            )}
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="album-title">Album Title</Label>
            <Input
              id="album-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter album title"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="album-description">Description</Label>
            <Textarea
              id="album-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter album description"
              rows={3}
            />
          </div>

          {/* Categories Selection */}
          <div className="space-y-2">
            <Label>Categories</Label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`category-${category.id}`}
                    checked={selectedCategories.includes(category.id)}
                    onChange={() => handleCategoryChange(category.id)}
                    className="rounded border-gray-300 text-gallery-primary focus:ring-gallery-primary/20"
                  />
                  <Label htmlFor={`category-${category.id}`} className="cursor-pointer">
                    {category.name}
                  </Label>
                </div>
              ))}
            </div>
            {selectedCategories.length === 0 && (
              <p className="text-xs text-muted-foreground mt-1">
                Please select at least one category
              </p>
            )}
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={resetForm}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!coverImagePreview || !title || selectedCategories.length === 0}
            >
              Create Album
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default AlbumCreator;
