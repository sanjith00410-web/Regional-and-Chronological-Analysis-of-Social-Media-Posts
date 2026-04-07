import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  return (
    <div className="card">
      <input
        type="text"
        placeholder="Enter keyword..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <button onClick={() => onSearch(keyword)}>Analyze</button>
    </div>
  );
}