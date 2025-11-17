import React from "react";
import MovieCard from "./MovieCard.jsx";

function MovieContainer({ movies }) {
  return (
    <div className="movie-container">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}

export default MovieContainer;
