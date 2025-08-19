// src/context/MovieContext.jsx
import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create context
export const MovieContext = createContext();

// Provider component
export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5007/movie/show")
      .then(res => {
        setMovies(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching movies", err);
        setLoading(false);
      });
  }, []);

  return (
    <MovieContext.Provider value={{ movies, loading }}>
      {children}
    </MovieContext.Provider>
  );
};
