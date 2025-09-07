import React from "react";
import { GoSearch } from "react-icons/go";

const SearchBar = () => {
  return (
    <button className="text-gray-700 hover:text-black">
      <GoSearch className="w-6 cursor-pointer h-6" /> 
    </button>
  );
};

export default SearchBar;
