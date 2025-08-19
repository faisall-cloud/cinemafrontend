import React, { useState } from 'react';
import axios from 'axios';

// 🔹 Helper to normalize YouTube URLs
const toEmbedUrl = (url) => {
  try {
    const ytUrl = new URL(url);

    if (ytUrl.hostname.includes("youtube.com") && ytUrl.searchParams.get("v")) {
      return `https://www.youtube.com/embed/${ytUrl.searchParams.get("v")}`;
    }

    if (ytUrl.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed${ytUrl.pathname}`;
    }

    return url; // fallback (if it's already an embed or another video source)
  } catch {
    return url; // invalid URL, return as is
  }
};

const Admin = () => {
  const [movie, setMovie] = useState({
    title: '',
    description: '',
    category: '',
    duration: '',
    showTimes: '',
    price: '',
    videoUrl: ''
  });

  const [posterFile, setPosterFile] = useState(null);
  const [backdropFile, setBackdropFile] = useState(null);

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e, type) => {
    if (type === "poster") {
      setPosterFile(e.target.files[0]);
    } else {
      setBackdropFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔹 Convert to embed before sending
    const embedUrl = toEmbedUrl(movie.videoUrl);

    const formData = new FormData();
    formData.append('title', movie.title);
    formData.append('description', movie.description);
    formData.append('category', movie.category);
    formData.append('duration', movie.duration);
    formData.append('showTimes', movie.showTimes);
    formData.append('price', movie.price);
    formData.append('videoUrl', embedUrl);

    if (posterFile) formData.append('moviePoster', posterFile);
    if (backdropFile) formData.append('movieImage', backdropFile);

    try {
      await axios.post('http://localhost:5007/movie/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      alert('Movie added successfully!');
      setMovie({
        title: '',
        description: '',
        category: '',
        duration: '',
        showTimes: '',
        price: '',
        videoUrl: ''
      });
      setPosterFile(null);
      setBackdropFile(null);
    } catch (err) {
      console.error(err);
      alert('Error adding movie');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Add Movie</h2>

      <input type="file" onChange={(e) => handleFileChange(e, "backdrop")} className="mb-2" />
      <input type="file" onChange={(e) => handleFileChange(e, "poster")} className="mb-2" />

      <input name="title" placeholder="Title" onChange={handleChange} value={movie.title} className="w-full p-2 mb-2 border" />
      <textarea name="description" placeholder="Description" onChange={handleChange} value={movie.description} className="w-full p-2 mb-2 border" />
      <input name="category" placeholder="Category (comma-separated)" onChange={handleChange} value={movie.category} className="w-full p-2 mb-2 border" />
      <input name="duration" placeholder="Duration (minutes)" onChange={handleChange} value={movie.duration} className="w-full p-2 mb-2 border" />
      <input name="showTimes" placeholder="ShowTimes (e.g. 14:00,18:30)" onChange={handleChange} value={movie.showTimes} className="w-full p-2 mb-2 border" />
      <input name="price" placeholder="Price" onChange={handleChange} value={movie.price} className="w-full p-2 mb-2 border" />
      <input name="videoUrl" placeholder="YouTube Link" onChange={handleChange} value={movie.videoUrl} className="w-full p-2 mb-2 border" />

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Movie</button>
    </form>
  );
};

export default Admin;
