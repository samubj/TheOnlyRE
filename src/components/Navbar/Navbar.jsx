import { NavLink } from "react-router-dom";
import { useContext } from "react";

import { WishlistContext } from "../../context/WishlistContext";

import "./Navbar.css";

function Navbar() {
  const { wishlist } =
    useContext(WishlistContext);

  return (
    <nav className="navbar">
      <div className="logo">
        THEONLYRE
      </div>

      <div className="nav-links">
        <NavLink to="/">
          Home
        </NavLink>

        <NavLink to="/bikes">
          Bikes
        </NavLink>

        <NavLink to="/compare">
          Compare
        </NavLink>

        <NavLink to="/community">
          Community
        </NavLink>

        <NavLink to="/testride">
          Test Ride
        </NavLink>

        <NavLink to="/wishlist">
          Garage 
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>

        <NavLink to="/contact">
          Contact
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;