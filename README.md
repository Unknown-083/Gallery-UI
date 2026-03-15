# Image Gallery

A responsive image gallery built with React and Vite. Browse photos from the Picsum API, search by author, save favourites, and toggle between light and dark mode.

---

## Features

- Browse 30 random photos fetched from the [Picsum Photos API](https://picsum.photos)
- Search images by author name
- Add / remove favourites with a heart button
- Favourites persist across sessions via `localStorage`
- Toggle between All Images and Favourites view
- Light / dark mode toggle
- Fully responsive — mobile search bar hidden behind an icon

---

## Tech Stack

- [React 18](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide React](https://lucide.dev) — icons

---

## Project Structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
└── components/
    ├── Header.jsx          # Search bar, dark mode toggle
    ├── Images.jsx          # Image grid with favourites toggle
    ├── MainContainer.jsx   # Loading / error wrapper
    ├── Loader.jsx          # Loading spinner
    ├── hooks/
    │   └── useFetchPhotos.js   # Custom hook for API fetch
    └── pages/
        └── Home.jsx        # Root page — state and layout
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/your-username/image-gallery.git
cd image-gallery
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

---

## How It Works

**Favourites** are managed with `useReducer` in `Home.jsx` and synced to `localStorage`. A `loaded` flag prevents the save effect from overwriting stored data on the initial render.

**Filtering** is memoized with `useMemo` — the filtered image list only recomputes when `searchTerm`, `images`, `favorites`, or `showFavorites` changes.

**Data fetching** is handled by the `useFetchPhotos` custom hook, which returns `{ images, loading, error }`.

---

## License

MIT