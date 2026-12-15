import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../component/breadcrumbs';
import Filters from '../component/filters';
import Toolbar from '../component/toolbar';
import Card from '../component/card';
import { PRODUCTS, CATEGORIES } from '../data/products';
import '../css/home.css';

function Home({
  searchQuery = '',
  onSearchChange,
  onAddToBag,
  wishlistIds = [],
  onToggleWishlist,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const selectedCategory =
    paramCategory && CATEGORIES.includes(paramCategory) ? paramCategory : 'All';
  const wishlistOnly = searchParams.get('wishlist') === '1';

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [gridCols, setGridCols] = useState(3);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const handleSelectCategory = (category) => {
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next);
  };

  const handleToggleWishlistOnly = (checked) => {
    const next = new URLSearchParams(searchParams);
    if (checked) {
      next.set('wishlist', '1');
    } else {
      next.delete('wishlist');
    }
    setSearchParams(next);
  };

  const handleResetFilters = () => {
    setSelectedSize('');
    setSelectedColor('');
    setPriceRange('all');
    setSortBy('featured');
    onSearchChange?.('');
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) {
      return false;
    }
    if (selectedSize && !item.sizes.includes(selectedSize)) {
      return false;
    }
    if (selectedColor && !item.colors.includes(selectedColor)) {
      return false;
    }
    if (priceRange === 'under3000' && item.price >= 3000) {
      return false;
    }
    if (priceRange === '3000to6000' && (item.price < 3000 || item.price > 6000)) {
      return false;
    }
    if (priceRange === 'over6000' && item.price <= 6000) {
      return false;
    }
    if (wishlistOnly && !wishlistIds.includes(item.id)) {
      return false;
    }
    if (
      normalizedQuery &&
      !item.title.toLowerCase().includes(normalizedQuery) &&
      !item.category.toLowerCase().includes(normalizedQuery)
    ) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'low') return a.price - b.price;
    if (sortBy === 'high') return b.price - a.price;
    return a.id - b.id;
  });

  return (
    <main className="home-page" id="shop">
      <Breadcrumbs
        title={selectedCategory === 'All' ? 'AFTERHOURS' : selectedCategory}
        current={selectedCategory === 'All' ? 'DROP 010' : selectedCategory}
      />

      {/* NOCTURN CATEGORY TAB BAR + SEARCH */}
      <div className="shop-tab-strip">
        <div className="shop-tabs" role="tablist" aria-label="Shop Categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`shop-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => handleSelectCategory(cat)}
            >
              {cat === 'All' ? 'ALL PIECES' : cat.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="shop-inline-search">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="SEARCH PIECES..."
            aria-label="Filter pieces by keyword"
          />
        </div>
      </div>

      <div className="shop-layout">
        <Filters
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          priceRange={priceRange}
          onChangePrice={setPriceRange}
          wishlistOnly={wishlistOnly}
          onToggleWishlistOnly={handleToggleWishlistOnly}
          onClear={handleResetFilters}
          mobileOpen={mobileFiltersOpen}
          onToggleMobileFilters={() => setMobileFiltersOpen((prev) => !prev)}
        />

        <section aria-label="Product Listing">
          <Toolbar
            count={filteredProducts.length}
            selectedCategory={selectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            gridCols={gridCols}
            onGridColsChange={setGridCols}
          />

          {filteredProducts.length === 0 ? (
            <div className="empty-products">
              <h3>QUIET BEFORE THE DROP.</h3>
              <p>No pieces match your current filter selection.</p>
              <button type="button" className="hero-cta-btn" onClick={handleResetFilters}>
                RESET FILTERS ↗
              </button>
            </div>
          ) : (
            <div className={`product-grid cols-${gridCols}`}>
              {filteredProducts.map((item) => (
                <Card
                  key={item.id}
                  product={item}
                  isWishlisted={wishlistIds.includes(item.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToBag={onAddToBag}
                />
              ))}
            </div>
          )}

          <p className="archive-record-note">
            SMALL BATCHES. ALL DROP 010 GARMENTS SHIP DIRECTLY IN INR WITH NO RESTOCKS ONCE ARCHIVED.
          </p>
        </section>
      </div>
    </main>
  );
}

export default Home;
