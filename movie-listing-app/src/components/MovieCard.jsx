import { useNavigate } from "react-router-dom";

function MovieCard({ id, title, year, genre, rating, poster }) {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const currentUserRole = user?.role;

  const addFavourite = async () => {
    try {
      const response = await fetch(
        `https://movie-backend-hczm.onrender.com/users/63acfb5794c61c713056f128/favourites/${id}`,
        {
          method: "POST",
        }
      );

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.error(error);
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
        `https://movie-backend-hczm.onrender.com/movies/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      alert(data.message);
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div
      className="movie-card"
      style={{
        background: "#1f2937",
        borderRadius: "18px",
        overflow: "hidden",
        transition: "0.3s",
        boxShadow: "0 8px 25px rgba(0,0,0,.35)",
      }}
    >
      <img
        src={poster}
        alt={title}
        style={{
          width: "100%",
          height: "330px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "18px" }}>
        <h2
          style={{
            color: "white",
            marginBottom: "12px",
            fontSize: "24px",
          }}
        >
          {title}
        </h2>

        <p style={{ color: "#cbd5e1" }}>
          📅 <strong>Year:</strong> {year}
        </p>

        <p style={{ color: "#cbd5e1" }}>
          🎭 <strong>Genre:</strong> {genre}
        </p>

        <p
          style={{
            color: "#facc15",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          ⭐ {rating}/10
        </p>

        <button
          className="watch-btn"
          onClick={() => navigate(`/movie/${id}`)}
          style={{
            width: "100%",
            marginTop: "15px",
          }}
        >
          🎬 View Details
        </button>

        {currentUserRole === "user" && (
          <button
            onClick={addFavourite}
            style={{
              width: "100%",
              marginTop: "12px",
              background: "#ec4899",
              color: "white",
              padding: "12px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            ❤️ Add to Favourite
          </button>
        )}

        {currentUserRole === "admin" && (
          <button
            onClick={deleteMovie}
            style={{
              width: "100%",
              marginTop: "12px",
              background: "#ef4444",
              color: "white",
              padding: "12px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            🗑️ Delete Movie
          </button>
        )}
      </div>
    </div>
  );
}

export default MovieCard;