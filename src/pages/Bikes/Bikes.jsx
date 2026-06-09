import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";

import BikeCard from "../../components/BikeCard/BikeCard";
import bikesData from "../../data/bikesData";

import "./Bikes.css";

function Bikes() {
  const [search, setSearch] = useState("");

  const searchInputRef = useRef();

  const [searchParams, setSearchParams] =
    useSearchParams();

  const engineFilter =
    searchParams.get("engine") || "all";

  useEffect(() => {
    searchInputRef.current.focus();
  }, []);

  const filteredBikes = bikesData.filter(
    (bike) => {
      const matchesSearch = bike.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesEngine =
        engineFilter === "all"
          ? true
          : bike.engine.includes(
              engineFilter
            );

      return (
        matchesSearch &&
        matchesEngine
      );
    }
  );

  return (
    <div className="bikes-page">
      <h1>Royal Enfield Bikes</h1>

      <div className="filter-container">
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search Bike..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={engineFilter}
          onChange={(e) =>
            setSearchParams({
              engine: e.target.value,
            })
          }
        >
          <option value="all">
            All Engines
          </option>

          <option value="349">
            350 Series
          </option>

          <option value="452">
            450 Series
          </option>

          <option value="648">
            650 Series
          </option>
        </select>
      </div>

      {filteredBikes.length === 0 ? (
        <h2 className="no-bikes">
          No Bikes Found
        </h2>
      ) : (
        <div className="bike-grid">
          {filteredBikes.map((bike) => (
            <BikeCard
              key={bike.id}
              bike={bike}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Bikes;