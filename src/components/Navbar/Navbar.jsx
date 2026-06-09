import { NavLink } from "react-router-dom";
import { useContext, useState } from "react";

import { WishlistContext } from "../../context/WishlistContext";

import "./Navbar.css";

function Navbar() {
  const { wishlist } =
    useContext(WishlistContext);

  const [menuOpen, setMenuOpen] =
    useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        THEONLYRE
      </div>

      <div
        className="menu-icon"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        ☰
      </div>

      <div
        className={`nav-links ${
          menuOpen ? "active" : ""
        }`}
      >
        <NavLink
          to="/"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/bikes"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Bikes
        </NavLink>

        <NavLink
          to="/compare"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Compare
        </NavLink>

        <NavLink
          to="/community"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Community
        </NavLink>

        <NavLink
          to="/testride"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Test Ride
        </NavLink>

        <NavLink
          to="/wishlist"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Garage 
        </NavLink>

        <NavLink
          to="/about"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;