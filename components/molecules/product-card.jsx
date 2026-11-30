import ProductBadge from "../atoms/product-badge.jsx";
import ProductImage from "../atoms/product-image.jsx";

export default function ProductCard({ product, index }) {
  return (
    <article className="product-card">
      <a
        aria-label={`Découvrir ${product.name}`}
        className="product-card-link"
        href={`mailto:bonjour@matelor.fr?subject=${encodeURIComponent(
          `À propos de ${product.name}`,
        )}`}
      >
        <div className="product-visual">
          <ProductImage alt={product.imageAlt} src={product.image} />
          {product.tag ? <ProductBadge>{product.tag}</ProductBadge> : null}
          <span aria-hidden="true" className="product-number">
            0{index + 1}
          </span>
          <span aria-hidden="true" className="product-arrow">
            ↗
          </span>
        </div>
        <div className="product-details">
          <div className="product-heading">
            <div>
              <p className="product-category">{product.category}</p>
              <h3>{product.name}</h3>
            </div>
            <span aria-hidden="true" className="product-heading-arrow">
              ↗
            </span>
          </div>
          <p className="product-description">{product.description}</p>
          <p className="product-price">{product.price}</p>
        </div>
      </a>
    </article>
  );
}
