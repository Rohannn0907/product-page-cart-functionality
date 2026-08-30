import React from "react";

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products by name..."
        value={value}
        onChange={onChange}
        className="search-input"
      />
    </div>
  );
}

export default SearchBar;
