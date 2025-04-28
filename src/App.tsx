
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GalleryProvider } from "@/contexts/GalleryContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AdminPanel from "./pages/AdminPanel";
import AlbumView from "./pages/AlbumView";
import Shortcode from "./components/Shortcode";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <GalleryProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/album/:albumId" element={<AlbumView />} />
            <Route path="/shortcode" element={<Shortcode type="gallery" />} />
            <Route path="/shortcode/album" element={<Shortcode type="album" />} />
            <Route path="/shortcode/category/:categoryId" element={
              <Shortcode type="gallery" categoryId="[category_id]" />
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </GalleryProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
