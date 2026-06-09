import { useParams } from "react-router-dom";
import bikesData from "../../data/bikesData";

import "./BikeDetails.css";

function BikeDetails() {
  const { bikeId } = useParams();

  const bike = bikesData.find(
    (item) => item.id === Number(bikeId)
  );

  if (!bike) {
    return (
      <div className="not-found">
        <h1>Bike Not Found</h1>
      </div>
    );
  }

  return (
    <div className="bike-details-page">

      <div className="bike-details-container">

        <div className="bike-image-section">
          <img
            src={bike.image}
            alt={bike.name}
          />
        </div>

        <div className="bike-info-section">
          <span className="bike-category">
            {bike.type}
          </span>

          <h1>{bike.name}</h1>

          <h2 className="price">
            {bike.price}
          </h2>

          <p className="description">
            Experience the perfect blend of
            heritage, performance and modern
            engineering with the {bike.name}.
          </p>

          <div className="spec-grid">

            <div className="spec-card">
              <h4>Engine</h4>
              <p>{bike.engine}</p>
            </div>

            <div className="spec-card">
              <h4>Mileage</h4>
              <p>{bike.mileage}</p>
            </div>

            <div className="spec-card">
              <h4>Top Speed</h4>
              <p>{bike.topSpeed}</p>
            </div>

            <div className="spec-card">
              <h4>Fuel Tank</h4>
              <p>{bike.fuelTank}</p>
            </div>

            <div className="spec-card">
              <h4>Power</h4>
              <p>{bike.power}</p>
            </div>

            <div className="spec-card">
              <h4>Torque</h4>
              <p>{bike.torque}</p>
            </div>

          </div>

          <button className="book-btn">
            Book Test Ride
          </button>

        </div>

      </div>

    </div>
  );
}

export default BikeDetails;