import React from "react";
import { assets } from "../assets/assets";
import "./menubar/Menubar.css";
import { Link } from "react-router-dom";
 import { CalendarClock } from "lucide-react";

const Menubar = () => {
  return (
    <nav className="navbar navbar-expand-lg menubar" data-bs-theme="dark">
      <div className="container">
        <a className="navbar-brand" href="#">
          <img src={assets.logo} className="logo" alt="FitBite" />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
                            <Link className="nav-link" to="/home">Home</Link>

            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/explore">Explore</Link>
            </li>
            <li className="nav-item">
               <Link className="nav-link" to="/contact">Contact us</Link>
            </li>
            <li className="nav-item">

<Link className="nav-link" to="/mealscheduler">
    <CalendarClock size={18} />
    Meal Scheduler
</Link>
            </li>
 
           
          </ul>

           <div className="menubar-right" id="cartlogo">
            <div className="cart-wrapper">
                <img src={assets.cart} alt="" height={35} width={48}   className="cart-image"/>
  <span className="cart-badge">
            3
        </span>

            </div>
            <button className="btn-login">Login</button>
    <button className="btn-signup">Sign up</button>

           </div>
        </div>
      </div>
    </nav>
  );
};

export default Menubar;