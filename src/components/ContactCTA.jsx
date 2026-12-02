import "../styles/ContactCTA.css";

function ContactCTA() {
  return (
    <section className="contact-cta-section">
      <div className="contact-cta-container">
        <div className="contact-cta-decoration contact-cta-decoration-left">
          ✦
        </div>

        <div className="contact-cta-content">
          <span className="contact-cta-eyebrow">
            A LEGACY OF GOODNESS SINCE 1916
          </span>

          <h2>
            Bring Home
            <span>the Taste of Tradition.</span>
          </h2>

          <p>
            Every spoonful tells a story of tradition, quality and
            goodness. Make PMV Ghee a part of your everyday moments.
          </p>

          <div className="contact-cta-buttons">
            <a href="/products" className="contact-cta-primary">
              Shop Our Ghee
            </a>

            <a href="/contact" className="contact-cta-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        <div className="contact-cta-decoration contact-cta-decoration-right">
          ✦
        </div>
      </div>
    </section>
  );
}

export default ContactCTA;