
import React, { useState, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, X } from 'lucide-react';
import { Album, Category, GalleryImage } from '@/lib/types';

interface ImageUploaderProps {
  albums: Album[];
  categories: Category[];
  onUpload: (imageData: Omit<GalleryImage, 'id' | 'createdAt'>) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ albums, categories, onUpload }) => {
  const [title, setTitle] = useState('');
  const [alt, setAlt] = useState('');
  const [albumId, setAlbumId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      // Create a preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!imagePreview || !title || !albumId || !categoryId) {
      return; // Don't submit if required fields are missing
    }

    // In a real WordPress plugin, we'd upload the file to the server here
    // For demo purposes, we'll use the preview URL
    const newImage: Omit<GalleryImage, 'id' | 'createdAt'> = {
      src: imagePreview,
      alt: alt || title,
      title,
      albumId,
      categoryId,
    };

    onUpload(newImage);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setAlt('');
    setAlbumId('');
    setCategoryId('');
    setImagePreview(null);
    setFile(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Images
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image Upload & Preview */}
          <div className="space-y-2">
            <Label htmlFor="image">Image</Label>
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-md"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6"
                  onClick={() => {
                    setImagePreview(null);
                    setFile(null);
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="border-2 border-dashed rounded-md p-4 text-center hover:bg-muted/50 cursor-pointer transition-colors">
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <Label htmlFor="image" className="cursor-pointer block text-center">
                  <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                  <span className="text-sm text-muted-foreground block">
                    Click to upload or drag and drop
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
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Image title"
              required
            />
          </div>

          {/* Alt Text */}
          <div className="space-y-2">
            <Label htmlFor="alt">Alt Text</Label>
            <Input
              id="alt"
              value={alt}
              onChange={(e) => setAlt(e.target.value)}
              placeholder="Image alt text (for accessibility)"
            />
          </div>

          {/* Album Selection */}
          <div className="space-y-2">
            <Label htmlFor="album">Album</Label>
            <Select value={albumId} onValueChange={setAlbumId} required>
              <SelectTrigger>
                <SelectValue placeholder="Select an album" />
              </SelectTrigger>
              <SelectContent>
                {albums.map((album) => (
                  <SelectItem key={album.id} value={album.id}>
                    {album.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Category Selection */}
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={categoryId} onValueChange={setCategoryId} required>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={resetForm}>
              Cancel
            </Button>
            <Button type="submit" disabled={!imagePreview || !title || !albumId || !categoryId}>
              Upload Image
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ImageUploader;
