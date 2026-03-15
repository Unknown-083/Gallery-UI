import { useEffect, useReducer, useState } from "react";
import Header from "../Header";
import Images from "../Images";

const reducer = (state, action) => {
  switch (action.type) {
    case "LOAD":
      return action.payload;

    case "ADD":
      return [...state, action.payload];

    case "REMOVE":
      return state.filter((img) => img.id !== action.payload.id);

    default:
      return state;
  }
};

const Home = ({ darkMode, setDarkMode }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [loaded, setLoaded] = useState(false);

  const [favorites, dispatch] = useReducer(reducer, []);

  // load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      dispatch({ type: "LOAD", payload: JSON.parse(stored) });
    }
    setLoaded(true);    
  }, []);

  // save to localStorage
  useEffect(() => {
    if(!loaded) return 

    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (image) => {
    console.log("clicked", image);
    const exists = favorites.some((fav) => fav.id === image.id);

    dispatch({
      type: exists ? "REMOVE" : "ADD",
      payload: image,
    });
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        <Images
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          searchTerm={searchTerm}
        />
      </div>
    </div>
  );
};

export default Home;
