import React from 'react'
import { Link } from 'react-router-dom';
import './Header.css'
const Header = () => {
  return (
   <div id="hcont">
    <div class="container-fluid py-5" id='cont'>

        <h1 className='display-5 fw-bold' id="h1text"> Order your favorite food here</h1>
        <p className='col-md-8 fs-4'id="h1text">Discover the best food and drinks</p>
       <Link to="/explore" className="explore-btn">
    Explore
</Link>
    </div>

   </div>
  )
}

export default Header
