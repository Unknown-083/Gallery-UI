import { Search, Moon, Sun, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";

const Header = ({
  darkMode,
  setDarkMode,
  searchTerm,
  setSearchTerm,
}) => {
  const inputRef = useRef(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const openSearch = () => {
    console.log("Re created..");
    
    setSearchOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const closeSearch = () => {
    console.log("Recreated...");
    
    setSearchOpen(false);
    setSearchTerm("");
  };

  const handleSearch = useCallback((value) => {
    console.log("running...");    
    setSearchTerm(value);
  }, []);

  return (
    <div className="bg-gray-100 dark:bg-gray-900 py-4 px-4 flex flex-col gap-2">
      {/* Main row */}
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-lg sm:text-xl md:text-3xl font-bold text-black dark:text-white whitespace-nowrap">
          Image Gallery
        </h1>

        {/* Desktop search bar */}
        <div className="hidden sm:flex p-2 px-4 w-2/5 bg-white dark:bg-gray-800 rounded-full shadow-md items-center">
          <input
            type="text"
            value={searchTerm}
            ref={inputRef}
            placeholder="Search images..."
            className="focus:outline-none w-full text-sm bg-transparent text-black dark:text-white"
            onChange={(e) => handleSearch(e.target.value)}
          />
          {searchTerm.length ? (
            <X
            className="text-gray-500 dark:text-gray-300 w-4 h-4"
            onClick={closeSearch}
            />
          ) : (
            <Search className="text-gray-500 dark:text-gray-300 w-4 h-4" />
          )}
        </div>

        <div className="flex gap-2 items-center">
          {/* Mobile search icon */}
          <button
            className="sm:hidden p-2 bg-white dark:bg-gray-800 rounded-full shadow"
            onClick={openSearch}
          >
            <Search className="w-5 h-5 text-gray-500 dark:text-gray-300" />
          </button>

          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 bg-white dark:bg-gray-800 rounded-full shadow"
          >
            {darkMode ? (
              <Sun className="text-yellow-400 w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile expanded search */}
      {searchOpen && (
        <div className="flex sm:hidden items-center bg-white dark:bg-gray-800 rounded-full shadow-md px-4 py-2 gap-2">
          <Search className="text-gray-400 w-4 h-4 shrink-0" />
          <input
            type="text"
            value={searchTerm}
            ref={inputRef}
            placeholder="Search images..."
            className="focus:outline-none flex-1 text-sm bg-transparent text-black dark:text-white"
            onChange={(e) => handleSearch(e.target.value)}
          />
          <X
            className="text-gray-400 w-4 h-4 shrink-0 cursor-pointer"
            onClick={closeSearch}
          />
        </div>
      )}
    </div>
  );
};

export default Header;
