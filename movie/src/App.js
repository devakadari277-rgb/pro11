import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";

// Movie Data
const movies = [
  { id: 1, name: "RRR", desc: "Action movie" },
  { id: 2, name: "Bahubali", desc: "Epic movie" },
  { id: 3, name: "KGF", desc: "Mass movie" },
];

// Home Page
function Home() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>🎬 Movie List</h1>

      {movies.map((movie) => (
        <div key={movie.id}>
          <Link to={`/movie/${movie.id}`}>
            <h3>{movie.name}</h3>
          </Link>
        </div>
      ))}
    </div>
  );
}

// Movie Details Page
function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <h2>Movie Not Found</h2>;

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Movie Details</h2>
      <p><b>ID:</b> {movie.id}</p>
      <p><b>Name:</b> {movie.name}</p>
      <p><b>Description:</b> {movie.desc}</p>

      <Link to="/">⬅ Back</Link>
    </div>
  );
}

// Main App
function App() {
  return (
    <Router>
      <nav style={{ textAlign: "center", marginBottom: "20px" }}>
        <Link to="/">Home</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
}

export default App;