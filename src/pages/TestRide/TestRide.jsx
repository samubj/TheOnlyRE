import { useState } from "react";
import "./TestRide.css";

function TestRide() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bike: "",
    city: "",
    date: "",
  });

  const [bookings, setBookings] = useState([]);

  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.bike ||
      !formData.city ||
      !formData.date
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setBookings(
        bookings.map((booking) =>
          booking.id === editId
            ? {
                ...formData,
                id: editId,
              }
            : booking
        )
      );

      setEditId(null);
    } else {
      setBookings([
        ...bookings,
        {
          ...formData,
          id: Date.now(),
        },
      ]);
    }

    setFormData({
      name: "",
      email: "",
      phone: "",
      bike: "",
      city: "",
      date: "",
    });
  };

  const handleDelete = (id) => {
    setBookings(
      bookings.filter(
        (booking) => booking.id !== id
      )
    );
  };

  const handleEdit = (booking) => {
    setFormData(booking);
    setEditId(booking.id);
  };

  return (
    <div className="test-ride-page">
      <div className="test-ride-header">
        <h1>Book a Test Ride</h1>

        <p>
          Experience your favourite Royal
          Enfield before making your decision.
        </p>
      </div>

      <form
        className="booking-form"
        onSubmit={handleSubmit}
      >
        <h2 className="booking-title">
          Test Ride Details
        </h2>

        <div className="form-grid">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <select
            name="bike"
            value={formData.bike}
            onChange={handleChange}
          >
            <option value="">
              Select Bike
            </option>

            <option>Classic 350</option>
            <option>Bullet 350</option>
            <option>Hunter 350</option>
            <option>Meteor 350</option>
            <option>Himalayan 450</option>
            <option>Guerrilla 450</option>
            <option>Interceptor 650</option>
            <option>Continental GT 650</option>
            <option>Super Meteor 650</option>
            <option>Shotgun 650</option>
          </select>

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        <div className="btn-container">
  <button
    className="submit-btn"
    type="submit"
  >
    {editId
      ? "Update Booking"
      : "Book Test Ride"}
  </button>
</div>
      </form>

      <h2 className="booking-heading">
        Test Ride Bookings
      </h2>

      {bookings.length === 0 ? (
        <p className="empty-booking">
          No bookings available.
        </p>
      ) : (
        <div className="bookings-grid">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="booking-card"
            >
              <h3>{booking.name}</h3>

              <p>
                <strong>Bike:</strong>{" "}
                {booking.bike}
              </p>

              <p>
                <strong>City:</strong>{" "}
                {booking.city}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {booking.date}
              </p>

              <div className="booking-actions">
                <button
                  className="edit-btn"
                  onClick={() =>
                    handleEdit(
                      booking
                    )
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    handleDelete(
                      booking.id
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TestRide;