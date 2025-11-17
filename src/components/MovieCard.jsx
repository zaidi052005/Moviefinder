import React from "react";  

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      {movie.Poster !== "N/A" && <img src={movie.Poster} alt={movie.Title} />}
      <p>
        <strong>{movie.Title}</strong> ({movie.Year})
      </p>
      <p>
        Rating: {movie.imdbRating && movie.imdbRating !== "N/A"
          ? movie.imdbRating
          : "Not rated"}
      </p>
    </div>
  );
}

export default MovieCard;
