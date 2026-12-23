
import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/Products";
import "../styles/global.css"

const ProductDetailsPage = () => {
  const { id } = useParams();


  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>Sorry, this product does not exist.</p>
        <Link to="/home">Back to Products</Link>
      </div>
    );
  }

  const discount = product.oldPrice > product.price ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100): 0;
  const inStock = product.stock > 0;

  return (
    <div className="product-details-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/">Products</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>
      <div className="product-details-container">
        <div className="product-image-section">
          {discount > 0 && (
            <span className="discount-badge">{discount}% OFF</span>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="main-product-image"
          />
        </div>
        <div className="product-info-section">
          <p className="product-category">{product.category}</p>
          <h1 className="product-title">{product.name}</h1>
          <p className="product-brand">Brand: <strong>{product.brand}</strong></p>
          <div className="product-price-section">
            <span className="current-price">KSh {product.price.toLocaleString()}</span>
            {discount > 0 && (
              <>
                <span className="old-price">KSh {product.oldPrice.toLocaleString()}</span>
                <span className="price-discount">Save {discount}%</span>
              </>
            )}
          </div>
          <div className="product-description-section">
            <h3>Product Description</h3>
            <p>{product.description}</p>
          </div>
          <div className="product-specifications">
            <h3>Product Information</h3>
            <div className="specification-row">
              <span>Product Name</span>
              <strong>{product.name}</strong>
            </div>
            <div className="specification-row">
              <span>Category</span>
              <strong>{product.category}</strong>
            </div>
            <div className="specification-row">
              <span>Brand</span>
              <strong>{product.brand}</strong>
            </div>
            <div className="specification-row">
              <span>SKU / Product ID</span>
              <strong>{product.sku || product.id}</strong>
            </div>
            <div className="specification-row">
              <span>Availability</span>
              <strong className={inStock ? "stock-available" : "stock-unavailable"}>{inStock ? "In Stock" : "Out of Stock"}</strong>
            </div>
            {inStock && (
              <div className="specification-row">
                <span>Available Quantity</span>
                <strong>{product.stock} units</strong>
              </div>
            )}
          </div>
          <div className={`product-stock-message ${inStock ? "available" : "unavailable"}`}>
            {inStock ? "✓ This product is available for purchase."
            : "✕ Sorry, this product is currently unavailable."}
          </div>
          <Link to="/" className="back-products-button">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
