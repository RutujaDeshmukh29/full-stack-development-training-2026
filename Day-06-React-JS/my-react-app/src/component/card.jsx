import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatINR, getColorName } from '../data/products';

function Card({ product, isWishlisted = false, onToggleWishlist, onAddToBag }) {
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '#1f1f1f');
  const [added, setAdded] = useState(false);

  const handleBagClick = () => {
    onAddToBag?.(product, { color: selectedColor });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <div className="product-img-box">
        <Link to={`/product/${product.id}`} className="product-img-link">
          <img src={product.image} alt={product.title} />
        </Link>

        <span className="card-corner-badge badge-tl">{product.dropTag || 'DROP / 010'}</span>

        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? 'is-active' : ''}`}
          aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
          onClick={() => onToggleWishlist?.(product.id)}
        >
          {isWishlisted ? '♥' : '♡'}
        </button>

        <Link
          to={`/product/${product.id}`}
          className="quick-arrow-sq"
          aria-label={`View ${product.title}`}
        >
          ↗
        </Link>
      </div>

      <div className="card-meta-head">
        <div className="card-title-group">
          <span className="card-code">{product.code || String(product.id).padStart(2, '0')}</span>
          <Link to={`/product/${product.id}`} className="product-title-link">
            <h3 className="product-title">{product.title}</h3>
          </Link>
        </div>
        <span className="product-price">{formatINR(product.price)}</span>
      </div>

      <div className="card-sub-row">
        <Link to={`/product/${product.id}`} className="card-view-link">
          VIEW PIECE ↗
        </Link>
        <span className="product-cat-text">{product.category.toUpperCase()}</span>
      </div>

      <div className="card-bottom">
        <div className="card-dots">
          {(product.colors || []).map((hex) => (
            <button
              key={hex}
              type="button"
              title={getColorName(hex)}
              aria-label={`Choose color ${getColorName(hex)}`}
              className={`card-dot-btn ${selectedColor === hex ? 'active' : ''}`}
              style={{ backgroundColor: hex }}
              onClick={() => setSelectedColor(hex)}
            />
          ))}
        </div>

        <button
          type="button"
          className={`add-bag-btn ${added ? 'is-added' : ''}`}
          onClick={handleBagClick}
        >
          {added ? '✓ ADDED' : '+ BAG ↗'}
        </button>
      </div>
    </article>
  );
}

export default Card;
