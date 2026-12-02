import { Link } from "react-router-dom";

function ContactCTA() {
  return (
    <section className="contact-bottom-cta">
      <p>THE GOODNESS OF TRADITION</p>

      <h2>
        Bringing Quality Ghee
        <span>Closer to Every Home.</span>
      </h2>

      <Link to="/products" className="contact-cta-btn">
        Explore Our Products
      </Link>
    </section>
  );
}

export default ContactCTA;