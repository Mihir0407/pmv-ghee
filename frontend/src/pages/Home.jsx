import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

import hero1 from "../assets/images/hero-1.png";
import hero2 from "../assets/images/hero-2.png";
import hero3 from "../assets/images/hero-3.png";

import FeaturedProducts from "../components/FeaturedProducts";

const slides = [
  {
    image: hero1,
    eyebrow: "PURE GOODNESS, PURE TRADITION",
    title: "The Pure Goodness of Tradition",
    description:
      "Experience the richness, aroma and authentic taste of quality ghee. Crafted for families who value tradition, quality and the goodness of every meal.",
  },
  {
    image: hero2,
    eyebrow: "ROOTED IN OUR HERITAGE",
    title: "Bringing the Goodness of Ghee to Every Home",
    description:
      "At Patel Mohanlal Virchand, we believe that good food begins with good ingredients.",
  },
  {
    image: hero3,
    eyebrow: "TRUSTED SINCE 1916",
    title: "A Legacy You Can Trust",
    description:
      "Generations of tradition, a commitment to quality, and a taste that stands the test of time.",
  },
];

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <main className="home-page">
      <section className="hero-section">
        {/* Background Image */}
        <div className="hero-image-wrapper">
          <img
            key={currentSlide}
            src={slide.image}
            alt="PMV Ghee"
            className="hero-image"
          />
        </div>

        {/* Dark Overlay */}
        <div className="hero-overlay"></div>

        {/* Hero Content */}
        <div className="hero-content" key={`content-${currentSlide}`}>
          <span className="hero-eyebrow">{slide.eyebrow}</span>

          <h1 className="hero-title">{slide.title}</h1>

          <p className="hero-description">{slide.description}</p>

          <Link to="/products" className="hero-button">
            Shop Now
          </Link>
        </div>

        {/* Slide Indicators */}
        <div className="hero-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`hero-dot ${currentSlide === index ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>
      <FeaturedProducts />
    </main>
  );
}

export default Home;
