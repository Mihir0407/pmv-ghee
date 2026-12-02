import { useState } from "react";
import "../../styles/ProductCard.css";
import { useCart } from "../../context/useCart";

function ProductCard({ product }) {
  const [selectedWeight, setSelectedWeight] = useState(product.weights[0]);

  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, selectedWeight);
  };

  return (
    <div className="product-card">
      {/* Product Image */}
      <div className="product-card-image">
        <img src={product.image} alt={product.name} />
      </div>

      {/* Product Information */}
      <div className="product-card-content">
        <h3>{product.name}</h3>

        <p className="product-card-description">
          {product.description}
        </p>

        {/* Weight Selection */}
        <div className="product-weight-options">
          {product.weights.map((weight) => (
            <button
              key={weight.label}
              type="button"
              className={
                selectedWeight.label === weight.label
                  ? "weight-option active"
                  : "weight-option"
              }
              onClick={() => setSelectedWeight(weight)}
            >
              {weight.label}
            </button>
          ))}
        </div>

        {/* Price and Cart Button */}
        <div className="product-card-bottom">
          <div className="product-price">
            <span>₹{selectedWeight.price}</span>
          </div>

          <button
            type="button"
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;