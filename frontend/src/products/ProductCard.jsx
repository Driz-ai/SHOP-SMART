
import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Star } from "lucide-react";
import "../styles/responsive.css"
function ProductCard({ product, onAddToCart }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <article className="product-card">

      <div className="product-image-wrapper">
        <img className="product-image" src={product.image} alt={product.name}/>
        <button className={`wishlist-button ${ isWishlisted ? "active" : ""}`} aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isWishlisted}
          onClick={() => setIsWishlisted(prev => !prev)}
        >
          <Heart size={19}  fill={isWishlisted ? "currentColor" : "none"}/>
        </button>
      </div>


      <div className="product-details">
        <span className="product-category">
          {product.category}
        </span>
        <h3 className="product-name">
          {product.name}
        </h3>

        <div className="product-rating">
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={15} fill={ star <= (product.rating || 0) ? "currentColor" : "none" } />))}
          </div>
          <span className="rating-value"> {product.rating || 0}.0 </span>
        </div>

        <div className="product-pricing">
          <span className="current-price">
            KSh {Number(product.price).toLocaleString("en-KE")}
          </span>
          {product.oldPrice && (
            <span className="old-price"> KSh {Number(product.oldPrice).toLocaleString("en-KE")} </span>)}
        </div>

        <button className="add-to-cart-button"  onClick={() => onAddToCart(product)}
        >
          <ShoppingCart size={18} />
          <span>Add to Cart</span>
        </button>

        <Link to={`/products/${product.id}`} className="view-details-button">
          View Details
        </Link>

      </div>
    </article>
  );
}

export default ProductCard;
