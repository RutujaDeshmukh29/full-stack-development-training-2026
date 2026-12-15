import { CATEGORIES, SIZES, FILTER_COLORS, PRICE_RANGES } from '../data/products';

function Filters({
  selectedCategory,
  onSelectCategory,
  selectedSize,
  onSelectSize,
  selectedColor,
  onSelectColor,
  priceRange,
  onChangePrice,
  wishlistOnly,
  onToggleWishlistOnly,
  onClear,
  mobileOpen,
  onToggleMobileFilters,
}) {
  const hasActiveFilter = Boolean(
    selectedCategory !== 'All' ||
      selectedSize ||
      selectedColor ||
      priceRange !== 'all' ||
      wishlistOnly,
  );

  return (
    <aside className="filters-sidebar" aria-label="Filters">
      <div className="filters-top">
        <h2 className="filters-heading">FILTERS</h2>
        <div className="filters-top-actions">
          {hasActiveFilter && (
            <button type="button" className="clear-btn" onClick={onClear}>
              CLEAR ALL
            </button>
          )}
          <button
            type="button"
            className="mobile-filter-toggle"
            onClick={onToggleMobileFilters}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? 'HIDE' : 'SHOW'}
          </button>
        </div>
      </div>

      <div className={`filters-body ${mobileOpen ? 'is-open' : ''}`}>
        <div className="filter-group">
          <p className="filter-label">CATEGORY</p>
          <div className="category-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`cat-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => onSelectCategory(cat)}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <p className="filter-label">SIZE</p>
          <div className="size-grid">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                onClick={() => onSelectSize(selectedSize === size ? '' : size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <p className="filter-label">COLORS</p>
          <div className="color-grid">
            {FILTER_COLORS.map((color) => (
              <button
                key={color.hex}
                type="button"
                title={color.name}
                aria-label={`Filter color ${color.name}`}
                className={`color-swatch ${selectedColor === color.hex ? 'active' : ''}`}
                style={{ backgroundColor: color.hex }}
                onClick={() => onSelectColor(selectedColor === color.hex ? '' : color.hex)}
              />
            ))}
          </div>
        </div>

        <div className="filter-group">
          <p className="filter-label">PRICE (INR)</p>
          <div className="price-list">
            {PRICE_RANGES.map((range) => (
              <label key={range.id} className="price-option">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === range.id}
                  onChange={() => onChangePrice(range.id)}
                />
                <span>{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label className="price-option">
            <input
              type="checkbox"
              checked={wishlistOnly}
              onChange={(e) => onToggleWishlistOnly(e.target.checked)}
            />
            <span>SAVED WISHLIST ONLY</span>
          </label>
        </div>
      </div>
    </aside>
  );
}

export default Filters;
