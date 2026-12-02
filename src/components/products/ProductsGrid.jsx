import ProductCard from "./ProductCard";
import "../../styles/ProductsGrid.css";

import bilonaImage from "../../assets/images/bilona-ghee.png";
import cowImage from "../../assets/images/cow-ghee.png";
import buffaloImage from "../../assets/images/buffalo-ghee.png";

const products = [
  {
    id: 1,
    name: "Bilona Ghee",
    description:
      "Traditional bilona-method ghee crafted for rich aroma, authentic taste and pure goodness.",
    image: bilonaImage,
    weights: [
      { label: "250 g", price: 350 },
      { label: "500 g", price: 650 },
      { label: "1 kg", price: 1200 },
    ],
  },
  {
    id: 2,
    name: "Cow Ghee",
    description:
      "Pure cow ghee bringing the goodness of tradition and natural richness to your kitchen.",
    image: cowImage,
    weights: [
      { label: "250 g", price: 300 },
      { label: "500 g", price: 550 },
      { label: "1 kg", price: 1000 },
    ],
  },
  {
    id: 3,
    name: "Buffalo Ghee",
    description:
      "Rich, creamy and flavourful ghee made to complement everyday meals and special occasions.",
    image: buffaloImage,
    weights: [
      { label: "250 g", price: 320 },
      { label: "500 g", price: 600 },
      { label: "1 kg", price: 1100 },
    ],
  },
];

function ProductsGrid() {
  return (
    <section className="products-grid-section">
      <div className="products-grid-container">
        <div className="products-section-heading">
          <p className="products-section-label">OUR COLLECTION</p>
          <h2>Pure Goodness for Every Home</h2>
          <p className="products-section-description">
            Explore our collection of pure and traditional ghee,
            crafted to bring authentic flavour to your everyday life.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductsGrid;