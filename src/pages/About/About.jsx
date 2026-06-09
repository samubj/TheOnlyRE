import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About TheOnlyRE</h1>

        <p>
          Your complete destination for exploring
          Royal Enfield motorcycles, comparing models,
          booking test rides, and connecting with riders.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Story</h2>

        <p>
          TheOnlyRE was created for Royal Enfield
          enthusiasts who want a single platform to
          discover bikes, compare specifications,
          book test rides, and share experiences with
          the riding community.
        </p>
      </section>

      <section className="about-grid">

        <div className="about-card">
          <h3>Mission</h3>

          <p>
            To provide riders with a seamless platform
            to explore and experience Royal Enfield
            motorcycles.
          </p>
        </div>

        <div className="about-card">
          <h3>Vision</h3>

          <p>
            To become the preferred digital destination
            for every Royal Enfield enthusiast.
          </p>
        </div>

        <div className="about-card">
          <h3>Community</h3>

          <p>
            Bringing together riders, adventurers,
            and motorcycle lovers from around the world.
          </p>
        </div>

      </section>

      <section className="popular-models">
        <h2>Popular Royal Enfield Models</h2>

        <div className="models-grid">

          <div className="model-card">
            <h3>Classic 350</h3>
            <p>Timeless design and heritage.</p>
          </div>

          <div className="model-card">
            <h3>Hunter 350</h3>
            <p>Urban roadster built for cities.</p>
          </div>

          <div className="model-card">
            <h3>Meteor 350</h3>
            <p>Comfortable cruiser for long rides.</p>
          </div>

          <div className="model-card">
            <h3>Himalayan 450</h3>
            <p>Adventure touring motorcycle.</p>
          </div>

          <div className="model-card">
            <h3>Interceptor 650</h3>
            <p>Powerful twin-cylinder roadster.</p>
          </div>

          <div className="model-card">
            <h3>Continental GT 650</h3>
            <p>Modern café racer experience.</p>
          </div>

        </div>
      </section>

      <section className="stats-section">

        <div className="stat-card">
          <h2>12+</h2>
          <p>Royal Enfield Models</p>
        </div>

        <div className="stat-card">
          <h2>100+</h2>
          <p>Years of Heritage</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Countries Presence</p>
        </div>

      </section>

    </div>
  );
}

export default About;