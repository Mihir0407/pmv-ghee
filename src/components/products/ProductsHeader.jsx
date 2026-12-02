import "../../styles/ProductsHeader.css";

function ProductsHeader() {
  return (
    <section className="products-header">
      <div className="products-header-content">
        <p className="products-header-tagline">PURE. TRADITIONAL. AUTHENTIC.</p>

        <h1>
          Our Pure Ghee <span>Collection</span>
        </h1>

        <p className="products-header-description">
          Discover the richness of tradition with PMV Ghee. Crafted with care,
          inspired by heritage, and made to bring pure goodness to every home.
        </p>

        <div className="products-breadcrumb">
          <span>Home</span>
          <span className="breadcrumb-divider">/</span>
          <span className="breadcrumb-current">Products</span>
        </div>
      </div>

      <div className="products-header-decoration">
        <span className="decoration-circle circle-one"></span>
        <span className="decoration-circle circle-two"></span>
        <span className="decoration-circle circle-three"></span>
      </div>
    </section>
  );
}

export default ProductsHeader;