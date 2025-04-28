
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Images, Settings } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-gallery-primary flex items-center gap-2 no-underline">
          <Images className="h-6 w-6" />
          <span>Gallery Flow WP</span>
        </Link>
        
        <nav className="flex items-center gap-4">
          <Link to="/" className="text-sm font-medium hover:text-gallery-primary transition-colors">
            Gallery
          </Link>
          <Link to="/admin" className="text-sm font-medium hover:text-gallery-primary transition-colors">
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Admin Panel
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
