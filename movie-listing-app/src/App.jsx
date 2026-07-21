import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { FaFilm, FaHeart, FaUserPlus, FaSignInAlt } from "react-icons/fa";

import Movies from "./pages/Movies";
import Signup from "./components/Signup";
import Login from "./components/Login";
import MoviePage from "./components/MoviePage";
import FavouriteMovies from "./pages/FavouriteMovies";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <BrowserRouter>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 40px",
          background: "#111827",
          boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <h2
          style={{
            color: "#3b82f6",
            margin: 0,
          }}
        >
          🎬 MovieHub
        </h2>

        <div
          style={{
            display: "flex",
            gap: "25px",
            alignItems: "center",
          }}
        >
          <Link
            style={{ color: "white", textDecoration: "none" }}
            to="/"
          >
            <FaFilm /> Movies
          </Link>

          <Link
            style={{ color: "white", textDecoration: "none" }}
            to="/signup"
          >
            <FaUserPlus /> Signup
          </Link>

          <Link
            style={{ color: "white", textDecoration: "none" }}
            to="/login"
          >
            <FaSignInAlt /> Login
          </Link>

          <Link
            style={{ color: "white", textDecoration: "none" }}
            to="/favourites"
          >
            <FaHeart color="red" /> Favourites
          </Link>

          {user && (
            <span
              style={{
                color: "#60a5fa",
                fontWeight: "bold",
              }}
            >
              👋 {user.name}
            </span>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Movies />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/movie/:id" element={<MoviePage />} />
        <Route path="/favourites" element={<FavouriteMovies />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;