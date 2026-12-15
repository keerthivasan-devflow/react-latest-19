// 1. max-height instead of height
// 2. overflow-y: auto instead of overflow-y: scroll
// 3. onFocus vs onBlur
// 4. debounce

import { useCallback, useEffect, useState } from "react";

const SearchBar = () => {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [cache, setCache] = useState({});

  const fetchRecipes = async () => {
    if (cache[input]) {
      setResults(cache[input]);
      return;
    }

    const res = await fetch("https://dummyjson.com/recipes/search?q=" + input);
    const data = await res.json();
    setResults(data.recipes);
    setCache((prev) => ({ ...prev, [input]: data?.recipes }));
  };

  useEffect(() => {
    let timer = setTimeout(fetchRecipes, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [input]);

  return (
    <div className="searchbar-container">
      <input
        type="text"
        name="searchbar"
        className="search-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onFocus={() => setShowResults(true)}
        onBlur={() => setShowResults(false)}
      />

      {showResults && (
        <div className="search-results-section">
          {results.map((r) => (
            <p key={r.id}>{r.name}</p>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
