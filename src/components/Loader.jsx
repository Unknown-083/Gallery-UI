import React from "react";

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] gap-5">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-gray-300 dark:border-gray-700"></div>

        <div className="absolute top-0 left-0 w-16 h-16 rounded-full border-4 border-transparent border-t-blue-500 dark:border-t-blue-400 animate-spin"></div>
      </div>

      <p className="text-gray-600 dark:text-gray-300 text-sm animate-pulse">
        Loading images...
      </p>
    </div>
  );
};

export default Loader;
