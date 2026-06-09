import {
  NavLink,
  Outlet,
} from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <NavLink to="profile">
          Profile
        </NavLink>

        <NavLink to="bookings">
          Bookings
        </NavLink>

        <NavLink to="wishlist">
          Wishlist
        </NavLink>
      </div>

      <Outlet />
    </div>
  );
}

export default Dashboard;