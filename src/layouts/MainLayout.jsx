import { Outlet } from "react-router-dom";
import { useContext } from "react";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

import { ThemeContext } from "../context/ThemeContext";

function MainLayout() {
  const { darkMode } =
    useContext(ThemeContext);

  return (
    <div
      className={
        darkMode
          ? "dark-theme"
          : "light-theme"
      }
    >
      <Navbar />

      <main className="container">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;