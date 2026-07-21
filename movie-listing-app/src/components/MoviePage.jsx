import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MoviePage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://movie-backend-hczm.onrender.com/movies/${id}`)
      .then((response) => response.json())
      .then((data) => setMovie(data))
      .catch((error) => console.log(error));
  }, [id]);

  if (!movie) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="movie-container">
      <h1>{movie.title}</h1>

      <img
        src={movie.posterUrl}
        alt={movie.title}
        style={{ width: "300px", borderRadius: "10px" }}
      />

      <h3>Genre: {movie.genre}</h3>
      <h3>Release Year: {movie.releaseYear}</h3>
      <h3>Rating: {movie.rating}</h3>
    </div>
  );
}

export default MoviePage;