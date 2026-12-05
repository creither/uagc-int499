import React, { useState } from "react";
import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";

function StreamList({
  movies,
  addMovie,
  deleteMovie,
  toggleMovie,
  editMovie,
}) {
  const [movieTitle, setMovieTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!movieTitle.trim()) return;

    addMovie(movieTitle);
    setMovieTitle("");
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;

    editMovie(id, editText);
    setEditingId(null);
    setEditText("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={movieTitle}
          placeholder="Add Movie"
          onChange={(e) => setMovieTitle(e.target.value)}
        />

        <button type="submit">
          Add Movie
        </button>
      </form>

      {movies.length === 0 ? (
        <p>No movies added yet.</p>
      ) : (
        <ul className="movieList">
          {movies.map((movie) => (
            <li key={movie.id}>
              {editingId === movie.id ? (
                <>
                  <input
                    value={editText}
                    onChange={(e) =>
                      setEditText(e.target.value)
                    }
                  />

                  <button
                    onClick={() => saveEdit(movie.id)}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span
                    style={{
                      textDecoration: movie.completed
                        ? "line-through"
                        : "none",
                    }}
                  >
                    {movie.title}
                  </span>

                  <button
                    aria-label="Mark as watched"
                    onClick={() =>
                      toggleMovie(movie.id)
                    }
                  >
                    <FaCheck />
                  </button>

                  <button
                    aria-label="Edit movie"
                    onClick={() => {
                      setEditingId(movie.id);
                      setEditText(movie.title);
                    }}
                  >
                    <FaEdit />
                  </button>

                  <button
                    aria-label="Delete movie"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Delete this movie?"
                        )
                      ) {
                        deleteMovie(movie.id);
                      }
                    }}
                  >
                    <FaTrash />
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StreamList;