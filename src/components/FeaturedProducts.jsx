import "../styles/FeaturedProducts.css";

import bilonaGhee from "../assets/images/bilona-ghee.png";
import buffaloGhee from "../assets/images/buffalo-ghee.png";
import cowGhee from "../assets/images/cow-ghee.png";

const products = [
  {
    id: 1,
    name: "PMV Bilona Ghee",
    tagline: "Traditional Taste. Rich Aroma.",
    description:
      "Experience the richness of traditional Bilona Ghee, with its rich golden appearance, delightful aroma and smooth texture. A perfect companion for rotis, parathas, dal and traditional recipes.",
    image: bilonaGhee,
    imageAlt: "PMV Bilona Ghee",
  },
  {
    id: 2,
    name: "PMV Buffalo Ghee",
    tagline: "Richness in Every Spoonful.",
    description:
      "Discover the rich and satisfying taste of Buffalo Ghee. Its creamy appearance and distinctive richness make it a wonderful addition to traditional Indian cooking and everyday family meals.",
    image: buffaloGhee,
    imageAlt: "PMV Buffalo Ghee",
  },
  {
    id: 3,
    name: "PMV Cow Ghee",
    tagline: "The Golden Goodness of Tradition.",
    description:
      "Bring home the delightful taste of Cow Ghee. Its golden appearance and inviting aroma make it a wonderful companion for everyday cooking, traditional recipes and festive sweets.",
    image: cowGhee,
    imageAlt: "PMV Cow Ghee",
  },
];

function FeaturedProducts() {
  return (
    <section className="featured-products" id="featured-products">

      {/* SECTION HEADER */}
      <div className="featured-header">
        <span className="featured-eyebrow">
          OUR COLLECTION
        </span>

        <h2>
          The Goodness of Ghee,
          <span> Made for Every Home.</span>
        </h2>

        <p>
          Discover the richness of tradition through
          our carefully curated range of ghee.
        </p>
      </div>

      {/* PRODUCT CARDS */}
      <div className="products-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>

            {/* IMAGE */}
            <div className="product-image-container">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="product-image"
                loading="lazy"
              />

              <div className="product-image-overlay">
                <span>PMV GHEE</span>
              </div>
            </div>

            {/* DETAILS */}
            <div className="product-info">

              <span className="product-tagline">
                {product.tagline}
              </span>

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <a
                href="/products"
                className="product-button"
              >
                Explore Product
                <span>→</span>
              </a>

            </div>
          </article>
        ))}
      </div>

      {/* VIEW ALL */}
      <div className="featured-footer">
        <a
          href="/products"
          className="view-all-products"
        >
          Explore All Products
          <span>→</span>
        </a>
      </div>

    </section>
  );
}

export default FeaturedProducts;