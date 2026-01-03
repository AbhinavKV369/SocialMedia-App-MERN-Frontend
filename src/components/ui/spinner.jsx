import React from "react";

const Spinner = ({ size = 24 }) => {
  return (
    <div className="flex justify-center items-center">
      <div
        className="animate-spin rounded-full border-4 border-gray-300 border-t-black"
        style={{ width: size, height: size }}
      />
    </div>
  );
};

export default Spinner;
