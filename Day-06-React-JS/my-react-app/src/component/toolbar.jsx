function Toolbar({
  count,
  selectedCategory = 'All',
  sortBy,
  onSortChange,
  gridCols = 3,
  onGridColsChange,
}) {
  return (
    <div className="catalog-toolbar">
      <span className="toolbar-count">
        {String(count).padStart(2, '0')} {count === 1 ? 'PIECE' : 'PIECES'} /{' '}
        {selectedCategory === 'All' ? 'ALL PIECES' : selectedCategory.toUpperCase()}
      </span>

      <div className="toolbar-right">
        <div className="view-density" role="group" aria-label="Grid columns">
          <button
            type="button"
            className={`density-btn ${gridCols === 2 ? 'active' : ''}`}
            onClick={() => onGridColsChange?.(2)}
            aria-label="2 columns view"
          >
            2 COL
          </button>
          <button
            type="button"
            className={`density-btn ${gridCols === 3 ? 'active' : ''}`}
            onClick={() => onGridColsChange?.(3)}
            aria-label="3 columns view"
          >
            3 COL
          </button>
        </div>

        <div className="sort-controls">
          <label htmlFor="sort-select">SORT BY:</label>
          <select
            id="sort-select"
            className="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="featured">FEATURED</option>
            <option value="low">PRICE: LOW TO HIGH</option>
            <option value="high">PRICE: HIGH TO LOW</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Toolbar;
