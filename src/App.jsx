import React, { useState, useEffect } from "react";
import "./assets/App.css";               // CSS stays in assets
import SearchBar from "./components/SearchBar.jsx";
import MovieContainer from "./components/MovieContainer.jsx";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState(searchTerm);

  // Debounce searchTerm
  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedTerm(searchTerm), 300);
    return () => clearTimeout(timerId);
  }, [searchTerm]);

  // Fetch movies
  useEffect(() => {
    if (!debouncedTerm) return;

    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=thewdb&s=${debouncedTerm}`
        );
        const data = await res.json();

        if (data.Response === "True") {
          const detailedMovies = await Promise.all(
            data.Search.map(async (movie) => {
              const resDetails = await fetch(
                `https://www.omdbapi.com/?apikey=thewdb&i=${movie.imdbID}`
              );
              return await resDetails.json();
            })
          );
          setMovies(detailedMovies);
        } else {
          setMovies([]);
        }
      } catch (error) {
        console.error("Failed to fetch movies:", error);
        setMovies([]);
      }
    };

    fetchMovies();
  }, [debouncedTerm]);

  return (
    <div className="app">
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <MovieContainer movies={movies} />
    </div>
  );
}

export default App;
