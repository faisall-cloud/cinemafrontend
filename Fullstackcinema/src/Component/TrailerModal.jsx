import React, { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

const MovieCard = ({ title, trailerLink }) => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedTrailer, setSelectedTrailer] = useState(null);

const openModal = React.useCallback(() => {
  setSelectedTrailer(trailerLink);
  setModalIsOpen(true);
}, [trailerLink]);


  const closeModal = () => {
    setModalIsOpen(false);
    // setSelectedTrailer(null);
  };

  return (
    <div>
      <h3>{title}</h3>
      <button
        style={{ marginTop: "130px" }}
        onClick={openModal}
      >
        Watch Trailer
      </button>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        contentLabel="Trailer Modal"
        style={{
          overlay: {
            zIndex: 9999,
            backgroundColor: "rgba(0,0,0,0.7)",
          },
          content: {
            top: "50%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            transform: "translate(-50%, -50%)",
            width: "70%",
            height: "70%",
            borderRadius: "10px",
            padding: "20px",
            backgroundColor: "white",
          },
        }}
      >
        <button
          onClick={closeModal}
          style={{ float: "right", color: "red" }}
        >
          ✕
        </button>
        <h2>{title} - Trailer</h2>
        {selectedTrailer && (
          <iframe
            width="100%"
            height="400"
            src={selectedTrailer}
            title="YouTube trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        )}
      </Modal>
    </div>
  );
};

export default MovieCard;
