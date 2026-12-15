function Toolbar({ count, sortBy, onSortChange }) {
  return (
    <div className="catalog-toolbar">
      <span>
        Showing {count} {count === 1 ? 'item' : 'items'}
      </span>

      <div className="sort-controls">
        <label htmlFor="sort-select">Sort by:</label>
        <select
          id="sort-select"
          className="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}

export default Toolbar;
