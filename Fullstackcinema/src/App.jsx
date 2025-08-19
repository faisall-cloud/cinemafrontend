import { Routes, Route, useLocation } from 'react-router-dom';
import Admin from './Component/Admin';
import MovieList from './Component/Movielist';
import Navbar from './Component/Navbar';
import Landingpage from './Pages/Landingpage';
import './App.css';
import MovieCard from './Component/Testing';

function App() {
  const location = useLocation();

  return (
    <>
      {/* Show Navbar only if NOT on /Admin */}
      {location.pathname !== '/Admin' && <Navbar />}

      <Routes>
        <Route path="/Admin" element={<Admin />} />
        <Route path="/" element={<Landingpage />} />
        <Route path="/Nav" element={<Navbar />} />
        <Route path='/test' element={<MovieCard/>}/>
      </Routes>
    </>
  );
}

export default App;
