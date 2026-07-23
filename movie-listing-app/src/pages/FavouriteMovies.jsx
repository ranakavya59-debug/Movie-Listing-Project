import { useEffect, useState } from "react";

function FavouriteMovies() {
  const [movies, setMovies] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(
      `https://movie-backend-hczm.onrender.com/users/${user._id}/favourites`
    )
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

              <button
                onClick={async () => {
                  try {
                    const response = await fetch(
                      `https://movie-backend-hczm.onrender.com/users/${user._id}/favourites/${movie._id}`,
                      {
                        method: "DELETE",
                      }
                    );

                    const data = await response.json();
                    alert(data.message);

                    setMovies(movies.filter((m) => m._id !== movie._id));
                  } catch (error) {
                    alert("Something went wrong");
                  }
                }}
                style={{
                  width: "100%",
                  marginTop: "10px",
                  background: "#ef4444",
                  color: "white",
                  padding: "10px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                ❌ Remove Favourite
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavouriteMovies;