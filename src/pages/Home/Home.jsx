import { Link } from "react-router-dom";

import BikeCard from "../../components/BikeCard/BikeCard";
import bikesData from "../../data/bikesData";

import "./Home.css";

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>THEONLYRE</h1>

          <p>
            Explore the complete Royal Enfield lineup.
            Ride with heritage. Ride with power.
          </p>

          <Link to="/bikes">
            <button>
              Explore Bikes
            </button>
          </Link>
        </div>
      </section>

      <section className="featured">
        <h2>Featured Bikes</h2>

        <div className="bike-grid">
          {bikesData.slice(0, 4).map((bike) => (
            <BikeCard
              key={bike.id}
              bike={bike}
            />
          ))}
        </div>
      </section>

      <section className="about-re">
        <h2>Royal Enfield Legacy</h2>

        <p>
          Since 1901, Royal Enfield has been
          creating motorcycles that inspire
          adventure and freedom.
        </p>
      </section>

      <section className="latest">
        <h2>Latest Launches</h2>

        <div className="launch-cards">
          <div className="launch-card">
            Himalayan 450
          </div>

          <div className="launch-card">
            Guerrilla 450
          </div>

          <div className="launch-card">
            Shotgun 650
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;