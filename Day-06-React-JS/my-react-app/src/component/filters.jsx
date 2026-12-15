const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

const FILTER_COLORS = [
  '#1f1f1f',
  '#5c5248',
  '#a68f78',
  '#d8cec2',
  '#4e5d52',
  '#2f3e52',
  '#8c5347',
  '#d29c91',
  '#7d8b99',
  '#c7b8a1',
  '#b56357',
  '#6c5b7b',
];

function Filters({
  selectedSize,
  onSelectSize,
  selectedColor,
  onSelectColor,
  priceRange,
  onChangePrice,
  onClear,
}) {
  const hasActiveFilter = Boolean(selectedSize || selectedColor || priceRange !== 'all');

  return (
    <aside className="filters-sidebar" aria-label="Filters">
      <div className="filters-top">
        <h2 className="filters-heading">FILTERS</h2>
        {hasActiveFilter && (
          <button type="button" className="clear-btn" onClick={onClear}>
            Clear
          </button>
        )}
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
          {FILTER_COLORS.map((hex) => (
            <button
              key={hex}
              type="button"
              aria-label={`Filter color ${hex}`}
              className={`color-swatch ${selectedColor === hex ? 'active' : ''}`}
              style={{ backgroundColor: hex }}
              onClick={() => onSelectColor(selectedColor === hex ? '' : hex)}
            />
          ))}
        </div>
      </div>

      <div className="filter-group">
        <p className="filter-label">PRICE</p>
        <div className="price-list">
          <label className="price-option">
            <input
              type="radio"
              name="price"
              checked={priceRange === 'all'}
              onChange={() => onChangePrice('all')}
            />
            <span>All Prices</span>
          </label>
          <label className="price-option">
            <input
              type="radio"
              name="price"
              checked={priceRange === 'under50'}
              onChange={() => onChangePrice('under50')}
            />
            <span>Under $50</span>
          </label>
          <label className="price-option">
            <input
              type="radio"
              name="price"
              checked={priceRange === '50to100'}
              onChange={() => onChangePrice('50to100')}
            />
            <span>$50 – $100</span>
          </label>
          <label className="price-option">
            <input
              type="radio"
              name="price"
              checked={priceRange === 'over100'}
              onChange={() => onChangePrice('over100')}
            />
            <span>$100+</span>
          </label>
        </div>
      </div>
    </aside>
  );
}

export default Filters;
