import React from 'react'
import MovieList from '../Component/Movielist'
import './Landingpage.css'
import Slideshow from '../Component/Slideshow'
import { MovieProvider } from '../Context/Moviecontext'

const Landingpage = () => {
  return (
    <div className='landingpage'>
        {/* <MovieList/> */}
        <Slideshow/>

    </div>
  )
}

export default Landingpage