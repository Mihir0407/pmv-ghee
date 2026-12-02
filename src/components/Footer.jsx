
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="pmv-footer">
      <div className="pmv-footer-container">

        {/* Brand */}
        <div className="pmv-footer-brand">
          <h2 className="pmv-footer-logo">
            PMV <span>GHEE</span>
          </h2>

          <span className="pmv-footer-heritage">
            A LEGACY SINCE 1916
          </span>

          <p>
            Bringing the richness of tradition and the goodness of ghee
            to your home. A heritage of quality, crafted for generations.
          </p>

          <div className="pmv-footer-socials">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Facebook">Facebook</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="pmv-footer-links">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/products">Our Products</a>
          <a href="/contact">Contact Us</a>
        </div>

        {/* Shop */}
        <div className="pmv-footer-links">
          <h3>Our Products</h3>

          <a href="/products">Bilona Ghee</a>
          <a href="/products">Cow Ghee</a>
          <a href="/products">Buffalo Ghee</a>
          <a href="/products">Shop All</a>
        </div>

        {/* Contact */}
        <div className="pmv-footer-contact">
          <h3>Get in Touch</h3>

          <p>
            <span>Phone</span>
            <a href="tel:+910000000000">+91 XXXXX XXXXX</a>
          </p>

          <p>
            <span>Email</span>
            <a href="mailto:info@pmvghee.com">info@pmvghee.com</a>
          </p>

          <p>
            <span>Location</span>
            India
          </p>
        </div>

      </div>

      {/* Bottom */}
      <div className="pmv-footer-bottom">
        <p>© {new Date().getFullYear()} PMV Ghee. All rights reserved.</p>

        <div className="pmv-footer-legal">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
