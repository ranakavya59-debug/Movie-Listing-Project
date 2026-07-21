import { useEffect, useState } from "react";

function FavouriteMovies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://movie-backend-hczm.onrender.com/users/63acfb5794c61c713056f128/favourites")
      .then((response) => response.json())
      .then((data) => setMovies(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="movie-container">
      <h1>❤️ Favourite Movies</h1>

      {movies.length === 0 ? (
        <h2>No favourite movies found.</h2>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie._id} className="movie-card">
              <img src={movie.posterUrl} alt={movie.title} />

              <h2>{movie.title}</h2>

              <p>Genre: {movie.genre}</p>

              <p>Release Year: {movie.releaseYear}</p>

              <p>Rating: {movie.rating}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavouriteMovies;