# TV Dashboard (Vue 3)

A responsive TV show dashboard using the TVMaze API:
- Groups shows by genre (horizontal scrolling rows).
- Sorts each genre by rating (descending).
- Search by show name.
- Detail page per show.

## Requirements

- Node.js: 20.19+ because this is uses modern Vite requires.  
- npm: any recent npm that ships with your Node version is fine.

## Architecture (simple + fast)

- Lazy loading of images
- Computed properties for efficient reactive updates
- Debounced search to reduce API calls
- Minimal re-renders with proper key usage
- Production build with tree-shaking and minification

### Data Flow

1. **API Integration**: tvmazeApi.js
2. **State Management**: showsStore.js
3. **Router Navigation**: router/index.js

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Run locally

1) npm install
2) npm run dev

## Run tests
1) npm test