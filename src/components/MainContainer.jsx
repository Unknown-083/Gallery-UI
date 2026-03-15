import React from "react";
import Loader from "./Loader";

const MainContainer = ({ isLoading, children, error }) => {
  return (
    <div className="px-4 md:px-8 py-4 min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      {isLoading ? (
        <Loader />
      ) : error ? (
        <p className="text-center text-red-500 dark:text-red-400">
          Error fetching images: {error.message}
        </p>
      ) : (
        children
      )}
    </div>
  );
};

export default MainContainer;
