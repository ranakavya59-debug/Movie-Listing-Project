import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import "../App.css";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const user = JSON.parse(localStorage.getItem("user"));
  const currentUserRole = user?.role;

  const [title, setTitle] = useState("");
  const [newGenre, setNewGenre] = useState("");
  const [newRating, setNewRating] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [posterUrl, setPosterUrl] = useState("");

  const fetchMovies = () => {
    fetch(
      `http://localhost:5000/movies?search=${search}&genre=${genre}&rating=${rating}&sort=${sort}&page=${page}`
    )
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.movies);
        setTotalPages(data.totalPages);
      })
      .catch((err) => console.log(err));
  };

  const addMovie = async () => {
    try {
      const response = await fetch("http://localhost:5000/movies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          genre: newGenre,
          rating: Number(newRating),
          releaseYear: Number(releaseYear),
          posterUrl,
        }),
      });

      const data = await response.json();

      alert(data.message);

      setTitle("");
      setNewGenre("");
      setNewRating("");
      setReleaseYear("");
      setPosterUrl("");

      fetchMovies();
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [search, genre, rating, sort, page]);

  return (
    <div className="movie-container">
      <h1>🎬 Movie Listing App</h1>

      <h3 style={{ color: "white", marginBottom: "20px" }}>
        Welcome, {user ? user.name : "Guest"} 👋
      </h3>

      {currentUserRole === "admin" && (
        <div
          style={{
            background: "#1f2937",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "20px",
          }}
        >
          <h2>Add Movie</h2>

          <input
            placeholder="Movie Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Genre"
            value={newGenre}
            onChange={(e) => setNewGenre(e.target.value)}
          />

          <input
            placeholder="Rating"
            value={newRating}
            onChange={(e) => setNewRating(e.target.value)}
          />

          <input
            placeholder="Release Year"
            value={releaseYear}
            onChange={(e) => setReleaseYear(e.target.value)}
          />

          <input
            placeholder="Poster URL"
            value={posterUrl}
            onChange={(e) => setPosterUrl(e.target.value)}
          />

          <br />
          <br />

          <button onClick={addMovie}>➕ Add Movie</button>
        </div>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        <input
          type="text"
          placeholder="Search Movie..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          value={genre}
          onChange={(e) => {
            setGenre(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Genres</option>
          <option value="Action">Action</option>
          <option value="Crime">Crime</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Drama">Drama</option>
        </select>

        <select
          value={rating}
          onChange={(e) => {
            setRating(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Ratings</option>
          <option value="7">7+</option>
          <option value="8">8+</option>
          <option value="9">9+</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="titleAsc">Movie A-Z</option>
          <option value="titleDesc">Movie Z-A</option>
          <option value="ratingHigh">Rating High-Low</option>
          <option value="ratingLow">Rating Low-High</option>
          <option value="yearNew">Newest</option>
          <option value="yearOld">Oldest</option>
        </select>
      </div>

      <div className="movies-grid">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <MovieCard
              key={movie._id}
              id={movie._id}
              title={movie.title}
              genre={movie.genre}
              rating={movie.rating}
              year={movie.releaseYear}
              poster={movie.posterUrl}
            />
          ))
        ) : (
          <h2>No movies found.</h2>
        )}
      </div>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
          gap: "15px",
        }}
      >
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <h3>
          {page} / {totalPages}
        </h3>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Movies;