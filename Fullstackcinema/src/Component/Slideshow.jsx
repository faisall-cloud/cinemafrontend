import React, { useState, useEffect, useContext } from "react";
import { MovieContext } from "../Context/Moviecontext";
import Modal from "react-modal";

Modal.setAppElement("#root");

const Slideshow = () => {
  const { movies, loading } = useContext(MovieContext);
  if (loading) return <p>Loading movies...</p>;

  const [currentMovieIndex, setCurrentMovieIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Modal state
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [activeTrailer, setActiveTrailer] = useState(null);
  const [activeTitle, setActiveTitle] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentMovieIndex((prev) =>
          prev === movies.length - 1 ? 0 : prev + 1
        );
        setIsTransitioning(false);
      }, 900);
    }, 5000);

    return () => clearInterval(interval);
  }, [movies.length]);

  const currentMovie = movies[currentMovieIndex];

  const openModal = (title, trailer) => {
    setActiveTitle(title);
    setActiveTrailer(trailer);
    console.log(trailer);
    
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setActiveTrailer(null);
  };
  console.log(currentMovie);
  
  return (
    <div className="cinema-container">
      <div className={`slideshow ${isTransitioning ? "fade" : ""}`}>
        <div
          className="slideshow-background"
          style={{
            backgroundImage: `url(${currentMovie.moviePoster})`,
          }}
        ></div>
        <div className="slideshow-overlay"></div>

        <div className="slideshow-content">
          <h1 className="movie-title">{currentMovie.title}</h1>
          <p className="movie-description">{currentMovie.description}</p>
          <div style={{"display":"flex" , "gap" :"9px"}}>
            <button className="cta-button">Buy Ticket</button>
          <button
            className="cta-button"
            onClick={() => openModal(currentMovie.title, currentMovie.videoUrl)}
          >
            Watch Trailer
          </button>
          </div>
          
        </div>
          
        {/* Movie indicators */}
        <div className="movie-indicators">
          {movies.map((_, index) => (
            <span
              key={index}
              className={`indicator ${
                index === currentMovieIndex ? "active" : ""
              }`}
              onClick={() => setCurrentMovieIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Trailer Modal */}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={{
          overlay: {
            zIndex: 9999,
            backgroundColor: "rgba(0,0,0,0.7)",
          },
          content: {
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "70%",
            height: "70%",
            borderRadius: "10px",
            padding: "20px",
            backgroundColor: "white",
          },
        }}
      >
        <button onClick={closeModal} style={{ float: "right", color: "red" }}>
          ✕
        </button>
        <h2>{activeTitle} - Trailer</h2>
        {activeTrailer && (
          <iframe
            width="100%"
            height="400"
            src={activeTrailer}
            title="YouTube trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        )}
      </Modal>

      <style jsx>{`
        .cinema-container {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
        }

        .slideshow {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
        }

        .slideshow.fade {
          opacity: 0;
          transition: opacity 0.9s ease-in-out;
        }

        .slideshow-background {
          position: absolute;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          filter: brightness(0.5);
          z-index: 1;
        }

        .slideshow-overlay {
          position: absolute;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
          z-index: 2;
        }

        .slideshow-content {
          position: relative;
          z-index: 3;
          max-width: 800px;
          padding: 2rem;
        }

        .movie-title {
          font-size: 3rem;
          margin-bottom: 1rem;
          font-weight: bold;
        }

        .movie-description {
          font-size: 1.2rem;
          margin-bottom: 2rem;
        }

        .cta-button {
          padding: 1rem 2rem;
          font-size: 1.2rem;
          background: #667eea;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          color: white;
          transition: background 0.3s ease;
        }

        .cta-button:hover {
          background: #764ba2;
        }

        .movie-indicators {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 0.5rem;
          z-index: 3;
        }

        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .indicator.active {
          background: #667eea;
          transform: scale(1.3);
        }
      `}</style>
    </div>
  );
};

export default Slideshow;
