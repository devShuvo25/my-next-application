// components/NoItems.jsx
import React from "react";
import { IoCartOutline } from "react-icons/io5";

const NoItems = ({ message = "No items found." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500">
      <IoCartOutline size={50} className="mb-4" />
      <p className="text-lg">{message}</p>
    </div>
  );
};

export default NoItems;
