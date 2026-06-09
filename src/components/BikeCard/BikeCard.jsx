import { Link } from "react-router-dom";
import { useContext } from "react";
import { WishlistContext } from "../../context/WishlistContext";

import "./BikeCard.css";

function BikeCard({ bike }) {
  const { dispatch } = useContext(WishlistContext);

  return (
    <div className="bike-card">
      <div className="bike-image-container">
        <img
          src={bike.image}
          alt={bike.name}
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/600x400";
          }}
        />
      </div>

      <div className="bike-card-content">
        <h3>{bike.name}</h3>

        <div className="bike-specs">
          <div className="spec-box">
            <h5>Engine</h5>
            <p>{bike.engine}</p>
          </div>

          <div className="spec-box">
            <h5>Mileage</h5>
            <p>{bike.mileage}</p>
          </div>
        </div>

        <h2 className="price">
          {bike.price}
        </h2>

        <div className="card-buttons">
          <button
            className="wishlist-btn"
            onClick={() =>
              dispatch({
                type: "ADD_BIKE",
                payload: bike,
              })
            }
          >
            Wishlist
          </button>

          <Link to={`/bikes/${bike.id}`}>
            <button className="details-btn">
              Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BikeCard;