import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  PRODUCTS,
  FREE_SHIPPING_THRESHOLD,
  formatINR,
  getColorName,
} from '../data/products';
import Card from '../component/card';
import '../css/pages.css';

function ProductDetailContent({
  product,
  onAddToBag,
  wishlistIds,
  onToggleWishlist,
  onOpenBag,
}) {
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('M') ? 'M' : product.sizes[0] || 'M',
  );
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '#1f1f1f');
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    onAddToBag?.(product, {
      size: selectedSize,
      color: selectedColor,
      qty,
    });
    setAddedFeedback(true);
  };

  return (
    <main className="page-shell">
      <div className="detail-top-bar">
        <Link to="/shop" className="back-drop-link">
          &larr; BACK TO THE DROP
        </Link>
        <div className="detail-breadcrumb">
          <Link to="/">HOME</Link>
          <span>/</span>
          <Link to="/shop">DROP 010</Link>
          <span>/</span>
          <span>{product.title.toUpperCase()}</span>
        </div>
      </div>

      <section className="detail-grid">
        <div className="detail-media">
          <img src={product.image} alt={product.title} />
          <span className="card-corner-badge badge-tl">{product.dropTag || 'DROP / 010'}</span>
        </div>

        <div className="detail-info">
          <div className="detail-badge-row">
            <span className="detail-red-tag">DROP 010 / AFTERHOURS</span>
            <span className="detail-chapter-muted">
              THE CURRENT CHAPTER / {product.category.toUpperCase()}
            </span>
          </div>

          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-price">{formatINR(product.price)}</p>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-block">
            <span className="detail-label">
              TONE: <strong>{getColorName(selectedColor).toUpperCase()}</strong>
            </span>
            <div className="detail-swatches">
              {product.colors.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  aria-label={`Select color ${getColorName(hex)}`}
                  className={`color-swatch detail-swatch ${selectedColor === hex ? 'active' : ''}`}
                  style={{ backgroundColor: hex }}
                  onClick={() => setSelectedColor(hex)}
                />
              ))}
            </div>
          </div>

          <div className="detail-block">
            <div className="detail-size-top">
              <span className="detail-label">
                SIZE: <strong>{selectedSize}</strong>
              </span>
              <Link to="/help#size-guide" className="size-guide-link">
                SIZE GUIDE ↗
              </Link>
            </div>
            <div className="size-grid">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="detail-actions">
            <div className="qty-stepper detail-qty">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                aria-label="Decrease quantity"
              >
                &minus;
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((prev) => Math.min(10, prev + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className={`hero-cta-btn detail-bag-btn ${addedFeedback ? 'is-added-red' : ''}`}
              onClick={handleAdd}
            >
              {addedFeedback ? '✓ ADD ANOTHER' : 'ADD TO BAG ↗'}
            </button>

            <button
              type="button"
              className={`detail-wish-btn ${isWishlisted ? 'is-wishlisted' : ''}`}
              onClick={() => onToggleWishlist?.(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              {isWishlisted ? '♥' : '♡'}
            </button>
          </div>

          {addedFeedback && (
            <div className="detail-added-bar" role="status">
              <span>&#10003; IN YOUR BAG. GOOD CHOICE.</span>
              <button type="button" onClick={onOpenBag}>
                VIEW BAG ↗
              </button>
            </div>
          )}

          <div className="detail-micro-strip">
            <span>LIMITED BY DESIGN.</span>
            <span>INDEPENDENT BY CHOICE.</span>
          </div>

          <div className="faq-stack detail-accordions">
            <details open className="faq-item">
              <summary>THE DROP &amp; FIT</summary>
              <p>{product.fabric}. Architectural silhouette cut for structured studio drape.</p>
            </details>
            <details className="faq-item">
              <summary>SHIPPING &amp; RETURNS</summary>
              <p>
                Complimentary express shipping across India above {formatINR(FREE_SHIPPING_THRESHOLD)}.
                Easy 30-day unworn returns.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="nocturn-related-section">
        <div className="nocturn-section-head">
          <div>
            <span className="eyebrow-label red-eyebrow">MORE FROM DROP 010</span>
            <h2 className="nocturn-section-title">
              KEEP EXPLORING<span className="red-period">.</span>
            </h2>
          </div>
          <Link to="/shop" className="section-mono-link">
            VIEW ALL PIECES ↗
          </Link>
        </div>

        <div className="featured-grid">
          {related.map((item) => (
            <Card
              key={item.id}
              product={item}
              isWishlisted={wishlistIds.includes(item.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

function ProductDetail({ onAddToBag, wishlistIds = [], onToggleWishlist, onOpenBag }) {
  const { id } = useParams();
  const product = PRODUCTS.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <main className="page-shell">
        <div className="empty-products">
          <h1>PIECE NOT FOUND.</h1>
          <p>The garment you are looking for is not available in Drop 010.</p>
          <Link to="/shop" className="hero-cta-btn">
            BACK TO THE DROP ↗
          </Link>
        </div>
      </main>
    );
  }

  return (
    <ProductDetailContent
      key={product.id}
      product={product}
      onAddToBag={onAddToBag}
      wishlistIds={wishlistIds}
      onToggleWishlist={onToggleWishlist}
      onOpenBag={onOpenBag}
    />
  );
}

export default ProductDetail;
