import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import StreamList from "./StreamList";
import Movies from "./Movies";
import About from "./About";
import Cart from "./Cart";

import "./App.css";

function App() {
  const [movies, setMovies] = useState(() => {
    try {
      const savedMovies = localStorage.getItem("movies");
      return savedMovies ? JSON.parse(savedMovies) : [];
    } catch (error) {
      console.error("Error loading movies:", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("movies", JSON.stringify(movies));
    } catch (error) {
      console.error("Error saving movies:", error);
    }
  }, [movies]);

  const addMovie = (title) => {
    if (!title.trim()) return;

    setMovies((prevMovies) => [
      ...prevMovies,
      {
        id: Date.now(),
        title: title.trim(),
        completed: false,
      },
    ]);
  };

  const deleteMovie = (id) => {
    setMovies((prevMovies) =>
      prevMovies.filter((movie) => movie.id !== id)
    );
  };

  const toggleMovie = (id) => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id
          ? { ...movie, completed: !movie.completed }
          : movie
      )
    );
  };

  const editMovie = (id, newTitle) => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id
          ? { ...movie, title: newTitle }
          : movie
      )
    );
  };

  return (
    <Router>
      <div className="App">
        <h1>Movie Streaming App</h1>

        <nav className="main-nav">
          <Link to="/" aria-label="Home Page">
            Home
          </Link>

          <Link to="/movies" aria-label="Movies Page">
            Movies
          </Link>

          <Link to="/cart" aria-label="Cart Page">
            Cart
          </Link>

          <Link to="/about" aria-label="About Page">
            About
          </Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <StreamList
                movies={movies}
                addMovie={addMovie}
                deleteMovie={deleteMovie}
                toggleMovie={toggleMovie}
                editMovie={editMovie}
              />
            }
          />

          <Route path="/movies" element={<Movies />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;