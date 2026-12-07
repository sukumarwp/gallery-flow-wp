# Gallery Flow WP

A modern gallery and album manager interface, built as the front end for a WordPress gallery plugin. Organise images into albums and categories, customise colours, and embed galleries anywhere with a shortcode-style component.

> **Status:** early prototype (UI only). Data is stored in memory; WordPress/PHP integration is planned.

## ✨ Features

- **Albums & categories** — create albums and group images by category
- **Image uploader** — add images to the gallery from the admin panel
- **Gallery & album grids** — responsive grid layouts for browsing
- **Colour settings** — adjust the gallery colours to match a site's theme
- **Admin panel** — one place to manage albums, images and settings
- **Shortcode component** — render an album list or a filtered gallery, mirroring how a WordPress shortcode (`[gallery_flow type="gallery" category="..."]`) would work

## 🧱 Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui

## 🚀 Getting started

Requires Node.js 18+.

```bash
git clone https://github.com/sukumarwp/gallery-flow-wp.git
cd gallery-flow-wp
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:8080 or http://localhost:5173).

## 📁 Project structure

```
src/
├── components/     # AlbumCreator, AlbumGrid, GalleryGrid, ImageUploader, ColorSettings, Shortcode
├── contexts/       # GalleryContext — shared gallery state
├── lib/            # types, sample data, helpers
└── pages/          # Index, AdminPanel, AlbumView
```

## 🗺️ Roadmap

- [ ] Package as a WordPress plugin (PHP bootstrap, admin menu page, real shortcode)
- [ ] Save albums and images to the WordPress media library and database
- [ ] Lightbox view and more layouts (masonry, carousel)
- [ ] Gutenberg block and Elementor widget

## 🤝 Contributing

Issues and pull requests are welcome. Please open an issue first to discuss larger changes.

## 👤 Author

**Sukumar Mahato** — WordPress & Elementor Pro developer, [Mahatosoft](https://mahatosoft.com)
