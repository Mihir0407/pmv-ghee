import "../styles/AboutSection.css";
import aboutImage from "../assets/images/about-pmv.jpeg";

function AboutSection() {
  return (
    <section className="about-preview" id="about-pmv">
      <div className="about-preview-container">

        {/* IMAGE SIDE */}
        <div className="about-image-side">
          <div className="about-image-wrapper">
            <img
              src={aboutImage}
              alt="PMV Ghee heritage"
              className="about-image"
            />

            <div className="about-year-badge">
              <span>EST.</span>
              <strong>1916</strong>
            </div>
          </div>
        </div>

        {/* CONTENT SIDE */}
        <div className="about-content">
          <span className="about-eyebrow">
            OUR HERITAGE
          </span>

          <h2>
            A Legacy of
            <span> Goodness & Tradition.</span>
          </h2>

          <div className="about-divider"></div>

          <p>
            Since 1916, Patel Mohanlal Virchand has been
            rooted in a tradition of bringing the goodness
            of ghee to families. A heritage built over
            generations, inspired by the timeless connection
            between food, tradition and home.
          </p>

          <p>
            We believe that the richness of tradition lies
            in the simple moments shared around every meal.
            Our journey continues with a commitment to
            carrying forward the legacy of our name.
          </p>

          <a href="/about" className="about-button">
            Discover Our Story
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default AboutSection;
