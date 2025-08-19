import React, { useEffect, useRef, useState } from 'react';

const AutoScrollMovies = ({ movies }) => {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(intervalRef.current);
  }, [movies]);

  const currentMovie = movies[current];

  return (
    <div
      className="relative w-full h-screen bg-black text-white transition-all duration-1000 ease-in-out"
      style={{
        backgroundImage: `url(${currentMovie.movieImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
        <div className="max-w-4xl text-center p-8">
          <img
            src={currentMovie.moviePoster}
            alt="Poster"
            className="mx-auto mb-4 w-48 h-72 object-cover rounded shadow-lg"
          />
          <h2 className="text-4xl font-bold mb-2">{currentMovie.title}</h2>
          <p className="text-lg mb-4">{currentMovie.description}</p>
          <p className="text-sm opacity-80">
            Duration: {currentMovie.duration} mins | Price: ₦{currentMovie.price}
          </p>
        </div>
      </div>

      {/* Dots for navigation */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-2">
        {movies.map((_, idx) => (
          <span
            key={idx}
            className={`w-3 h-3 rounded-full ${idx === current ? 'bg-white' : 'bg-gray-500'} transition-all`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default AutoScrollMovies;
