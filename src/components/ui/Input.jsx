import React from "react";

const Input = ({ value, onChange, placeholder, type = "text" }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required
      className="w-full border-b border-gray-300 py-3 outline-none focus:border-black"
    />
  );
};

export default Input;
