import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/\S+@\S+\.\S+/.test(formData.email)
    ) {
      newErrors.email = "Invalid Email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors =
      validate();

    if (
      Object.keys(validationErrors)
        .length > 0
    ) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSuccess(
      "Message sent successfully!"
    );

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Contact Us</h1>

        <p>
          We'd love to hear from you.
          Reach out for enquiries,
          support, or feedback.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Get In Touch</h2>

          <div className="info-card">
            <h4>Address</h4>
            <p>
              Chennai, Tamil Nadu,
              India
            </p>
          </div>

          <div className="info-card">
            <h4>Email</h4>
            <p>
              support@theonlyre.com
            </p>
          </div>

          <div className="info-card">
            <h4>Phone</h4>
            <p>
              +91 9876543210
            </p>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />

          {errors.name && (
            <p className="error">
              {errors.name}
            </p>
          )}

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && (
            <p className="error">
              {errors.email}
            </p>
          )}

          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
          />

          {errors.message && (
            <p className="error">
              {errors.message}
            </p>
          )}

          <button type="submit">
            Send Message
          </button>

          {success && (
            <p className="success">
              {success}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Contact;