import React from "react";
import MovieCard from "../Component/TrailerModal";

const MovieList = () => {
  const movies = [
    { id: 1, title: "Inception", trailer: "https://www.youtube.com/embed/YoHD9XEInc0" },
    { id: 2, title: "Interstellar", trailer: "https://www.youtube.com/embed/zSWdZVtXT7E" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {movies.map((m) => (
        <MovieCard key={m.id} title={m.title} trailerLink={m.trailer} />
      ))}
    </div>
  );
};

export default MovieList;
