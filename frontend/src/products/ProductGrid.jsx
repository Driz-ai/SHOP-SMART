
import ProductCard from "./ProductCard";
function ProductGrid({ products = [], onAddToCart, loading = false }) {


  if (loading) {
    return (
      <div className="product-grid-loading">
        <p>Loading products...</p>
      </div>
    );
  }

  if (!Array.isArray(products) || products.length === 0) {
    return (
      <div className="product-grid-empty">
        <h3>No Products Found</h3>
        <p>We couldn't find any products to display.</p>
      </div>
    );
  }

  return (
    <section className="product-grid-container">
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart}/>
        ))}
      </div>
    </section>
  );
}

export default ProductGrid;
