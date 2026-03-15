import { useMemo, useState } from "react";
import MainContainer from "./MainContainer";
import { Heart } from "lucide-react";
import { useFetchPhotos } from "./hooks/useFetchPhotos";

const Images = ({ searchTerm, favorites, toggleFavorite }) => {
  const [showFavorites, setShowFavorites] = useState(false);

  // Custom Hook for fetching images
  const { images, error, loading } = useFetchPhotos();

  const filteredImages = useMemo(() => {
    return (showFavorites ? favorites : images).filter((image) =>
      image.author.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [showFavorites, favorites, images, searchTerm]);

  return (
    <MainContainer isLoading={loading} error={error}>
      {/* Toggle */}
      <div className="flex gap-1 p-1 bg-gray-50 shadow-md dark:bg-gray-800 rounded-full w-fit mb-6">
        <button
          onClick={() => setShowFavorites(false)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            !showFavorites
              ? "bg-white dark:bg-gray-600 text-black dark:text-white shadow"
              : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setShowFavorites(true)}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            showFavorites
              ? "bg-white dark:bg-gray-600 text-black dark:text-white shadow"
              : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
          }`}
        >
          <Heart
            className={`w-3.5 h-3.5 ${showFavorites ? "fill-red-500 text-red-500" : ""}`}
          />
          Favourites
          {favorites.length > 0 && (
            <span className="bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 leading-none">
              {favorites.length}
            </span>
          )}
        </button>
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredImages.length > 0 ? (
          filteredImages.map((image) => (
            <div
              key={image.id}
              className="w-full overflow-hidden rounded-lg shadow-lg bg-white dark:bg-gray-800 transition-colors duration-300"
            >
              <img
                src={`https://picsum.photos/id/${image.id}/500/300`}
                alt={image.author}
                className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-300"
              />
              <div className="flex px-3 py-2 items-center justify-between w-full">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {image.author}
                </p>
                <Heart
                  onClick={() => toggleFavorite(image)}
                  className={`w-5 cursor-pointer hover:scale-110 transition-transform ${
                    favorites.some((fav) => fav.id === image.id)
                      ? "text-red-500 fill-red-500"
                      : "text-gray-400"
                  }`}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-300 col-span-full">
            {showFavorites
              ? "No favourites added yet."
              : `No images found for "${searchTerm}"`}
          </p>
        )}
      </div>
    </MainContainer>
  );
};

export default Images;
