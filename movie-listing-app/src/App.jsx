import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Movies from "./pages/Movies";
import Signup from "./components/Signup";
import Login from "./components/Login";
import MoviePage from "./components/MoviePage";
import FavouriteMovies from "./pages/FavouriteMovies";

function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          display: "flex",
          gap: "20px",
          padding: "15px",
        }}
      >
        <Link to="/">Movies</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/login">Login</Link>
        <Link to="/favourites">❤️ Favourites</Link>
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