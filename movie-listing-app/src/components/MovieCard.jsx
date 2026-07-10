import { useNavigate } from "react-router-dom";

function MovieCard({ id, title, year, genre, rating, poster }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
const currentUserRole = user?.role;

  const addFavourite = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/users/63acfb5794c61c713056f128/favourites/${id}`,
        {
          method: "POST",
        }
      );

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const deleteMovie = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/movies/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      alert(data.message);

      // Refresh the page after deleting
      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="movie-card">
      <img src={poster} alt={title} />

      <h2>{title}</h2>

      <p>Year: {year}</p>
      <p>Genre: {genre}</p>
      <p>Rating: {rating}</p>

      <button
        className="watch-btn"
        onClick={() => navigate(`/movie/${id}`)}
      >
        🎬 View Details
      </button>

      <br />
      <br />

     {currentUserRole === "user" && (
  <>
    <button onClick={addFavourite}>
      ❤️ Add to Favourite
    </button>

    <br />
    <br />
  </>
)}
      <br />

      {currentUserRole === "admin" && (
  <button
    style={{
      background: "red",
      color: "white",
      padding: "8px 15px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    }}
    onClick={deleteMovie}
  >
    🗑️ Delete Movie
  </button>
)}
    </div>
  );
}

export default MovieCard;