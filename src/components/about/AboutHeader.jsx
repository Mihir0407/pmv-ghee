function AboutHeader() {
  return (
    <section className="about-header">
      <div className="about-header-content">
        <p className="about-eyebrow">PATEL MOHANLAL VIRCHAND</p>

        <h1>
          A Legacy of Taste.
          <span>A Commitment to Quality.</span>
        </h1>

        <p className="about-header-description">
          Discover the story behind Patel Mohanlal Virchand and our
          passion for bringing quality ghee to Indian households.
        </p>

        <a href="#our-story" className="about-header-btn">
          Discover Our Story
        </a>
      </div>

      <div className="about-header-image">
        <div className="about-image-placeholder">
          <span>YOUR BRAND IMAGE</span>
          <p>Add your heritage or product photograph here</p>
        </div>
      </div>
    </section>
  );
}

export default AboutHeader;