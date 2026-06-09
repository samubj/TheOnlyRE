import { useState } from "react";
import bikesData from "../../data/bikesData";
import "./Compare.css";

function Compare() {
  const [bike1, setBike1] = useState("");
  const [bike2, setBike2] = useState("");

  const selectedBike1 = bikesData.find(
    (bike) => bike.id === Number(bike1)
  );

  const selectedBike2 = bikesData.find(
    (bike) => bike.id === Number(bike2)
  );

  return (
    <div className="compare-page">
      <h1>Compare Royal Enfield Bikes</h1>

      <div className="selectors">
        <select
          value={bike1}
          onChange={(e) =>
            setBike1(e.target.value)
          }
        >
          <option value="">
            Select First Bike
          </option>

          {bikesData.map((bike) => (
            <option
              key={bike.id}
              value={bike.id}
            >
              {bike.name}
            </option>
          ))}
        </select>

        <select
          value={bike2}
          onChange={(e) =>
            setBike2(e.target.value)
          }
        >
          <option value="">
            Select Second Bike
          </option>

          {bikesData.map((bike) => (
            <option
              key={bike.id}
              value={bike.id}
            >
              {bike.name}
            </option>
          ))}
        </select>
      </div>

      {selectedBike1 &&
        selectedBike2 && (
          <>
            <div className="compare-header">
              <div className="compare-bike">
                <img
                  src={selectedBike1.image}
                  alt={selectedBike1.name}
                />

                <h3>
                  {selectedBike1.name}
                </h3>

                <h4>
                  {selectedBike1.price}
                </h4>
              </div>

              <div className="vs">
                VS
              </div>

              <div className="compare-bike">
                <img
                  src={selectedBike2.image}
                  alt={selectedBike2.name}
                />

                <h3>
                  {selectedBike2.name}
                </h3>

                <h4>
                  {selectedBike2.price}
                </h4>
              </div>
            </div>

            <table className="compare-table">
              <thead>
                <tr>
                  <th>Feature</th>

                  <th>
                    {selectedBike1.name}
                  </th>

                  <th>
                    {selectedBike2.name}
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Price</td>
                  <td>
                    {selectedBike1.price}
                  </td>
                  <td>
                    {selectedBike2.price}
                  </td>
                </tr>

                <tr>
                  <td>Engine</td>
                  <td>
                    {selectedBike1.engine}
                  </td>
                  <td>
                    {selectedBike2.engine}
                  </td>
                </tr>

                <tr>
                  <td>Mileage</td>
                  <td>
                    {selectedBike1.mileage}
                  </td>
                  <td>
                    {selectedBike2.mileage}
                  </td>
                </tr>

                <tr>
                  <td>Top Speed</td>
                  <td>
                    {selectedBike1.topSpeed}
                  </td>
                  <td>
                    {selectedBike2.topSpeed}
                  </td>
                </tr>

                <tr>
                  <td>Fuel Tank</td>
                  <td>
                    {selectedBike1.fuelTank}
                  </td>
                  <td>
                    {selectedBike2.fuelTank}
                  </td>
                </tr>

                <tr>
                  <td>Power</td>
                  <td>
                    {selectedBike1.power}
                  </td>
                  <td>
                    {selectedBike2.power}
                  </td>
                </tr>

                <tr>
                  <td>Torque</td>
                  <td>
                    {selectedBike1.torque}
                  </td>
                  <td>
                    {selectedBike2.torque}
                  </td>
                </tr>

                <tr>
                  <td>Weight</td>
                  <td>
                    {selectedBike1.weight}
                  </td>
                  <td>
                    {selectedBike2.weight}
                  </td>
                </tr>

                <tr>
                  <td>Type</td>
                  <td>
                    {selectedBike1.type}
                  </td>
                  <td>
                    {selectedBike2.type}
                  </td>
                </tr>
              </tbody>
            </table>
          </>
        )}
    </div>
  );
}

export default Compare;