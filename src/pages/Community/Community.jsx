import { useState } from "react";
import "./Community.css";

function Community() {
  const [review, setReview] = useState("");

  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Arun",
      bike: "Classic 350",
      text: "Classic 350 is my dream bike. Comfortable and timeless.",
    },
    {
      id: 2,
      name: "Karthik",
      bike: "Himalayan 450",
      text: "Perfect motorcycle for touring and adventure rides.",
    },
  ]);

  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!review.trim()) return;

    if (editId) {
      setReviews(
        reviews.map((item) =>
          item.id === editId
            ? { ...item, text: review }
            : item
        )
      );

      setEditId(null);
    } else {
      setReviews([
        {
          id: Date.now(),
          name: "Guest Rider",
          bike: "Royal Enfield",
          text: review,
        },
        ...reviews,
      ]);
    }

    setReview("");
  };

  const deleteReview = (id) => {
    setReviews(
      reviews.filter(
        (item) => item.id !== id
      )
    );
  };

  const editReview = (item) => {
    setReview(item.text);
    setEditId(item.id);
  };

  return (
    <div className="community-page">
      <div className="community-header">
        <h1>Rider Community</h1>

        <p>
          Share your Royal Enfield experiences,
          touring stories and bike reviews.
        </p>
      </div>

      <form
        className="review-form"
        onSubmit={handleSubmit}
      >
        <textarea
          placeholder="Share your riding experience..."
          value={review}
          onChange={(e) =>
            setReview(e.target.value)
          }
        />

        <button type="submit">
          {editId
            ? "Update Review"
            : "Post Review"}
        </button>
      </form>

      <div className="reviews-grid">
        {reviews.map((item) => (
          <div
            key={item.id}
            className="review-card"
          >
            <div className="review-top">
              <div>
                <h3>{item.name}</h3>

                <span>{item.bike}</span>
              </div>
            </div>

            <p className="review-text">
              {item.text}
            </p>

            <div className="review-actions">
              <button
                className="edit-btn"
                onClick={() =>
                  editReview(item)
                }
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteReview(item.id)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Community;