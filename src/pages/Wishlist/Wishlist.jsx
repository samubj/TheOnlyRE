import { useContext } from "react";
import { Link } from "react-router-dom";

import { WishlistContext } from "../../context/WishlistContext";

import "./Wishlist.css";

function Wishlist() {
  const { wishlist, dispatch } =
    useContext(WishlistContext);

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <h1>
          My Garage
        </h1>

        <p>
          Your saved Royal Enfield motorcycles.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-garage">
          <h2>Your Garage is Empty</h2>

          <p>
            Add your favourite bikes to
            start building your dream garage.
          </p>
        </div>
      ) : (
        <div className="garage-container">
          {wishlist.map((bike) => (
            <div
              key={bike.id}
              className="garage-card"
            >
              <div className="garage-image">
                <img
                  src={bike.image}
                  alt={bike.name}
                />
              </div>

              <div className="garage-details">
                <h2>{bike.name}</h2>

                <h3 className="price">
                  {bike.price}
                </h3>

                <div className="specs">
                  <div>
                    <span>Engine</span>
                    <p>{bike.engine}</p>
                  </div>

                  <div>
                    <span>Mileage</span>
                    <p>{bike.mileage}</p>
                  </div>

                  <div>
                    <span>Type</span>
                    <p>{bike.type}</p>
                  </div>
                </div>

                <div className="garage-actions">
                  <Link
                    to={`/bikes/${bike.id}`}
                  >
                    <button className="view-btn">
                      View Details
                    </button>
                  </Link>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch({
                        type:
                          "REMOVE_BIKE",
                        payload:
                          bike.id,
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;