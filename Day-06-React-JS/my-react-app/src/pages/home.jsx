import { useState } from 'react';
import Breadcrumbs from '../component/breadcrumbs';
import Filters from '../component/filters';
import Toolbar from '../component/toolbar';
import Card from '../component/card';
import product1 from '../asset/product1.jpg';
import product2 from '../asset/product2.jpg';
import product3 from '../asset/product3.jpg';
import '../css/home.css';

const PRODUCTS = [
  {
    id: 1,
    title: 'Belted Black Dress',
    price: 79.0,
    image: product1,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#1f1f1f', '#5c5248', '#a68f78'],
  },
  {
    id: 2,
    title: 'Long Sleeve Ribbed Top',
    price: 49.0,
    image: product2,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#1f1f1f', '#d8cec2', '#4e5d52'],
  },
  {
    id: 3,
    title: 'Tailored Blazer Coat',
    price: 119.0,
    image: product3,
    sizes: ['XS', 'S', 'M', 'XL'],
    colors: ['#1f1f1f', '#2f3e52', '#a68f78'],
  },
];

function Home({ onAddToBag }) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const handleResetFilters = () => {
    setSelectedSize('');
    setSelectedColor('');
    setPriceRange('all');
    setSortBy('featured');
  };

  const filteredProducts = PRODUCTS.filter((item) => {
    if (selectedSize && !item.sizes.includes(selectedSize)) {
      return false;
    }
    if (selectedColor && !item.colors.includes(selectedColor)) {
      return false;
    }
    if (priceRange === 'under50' && item.price >= 50) {
      return false;
    }
    if (priceRange === '50to100' && (item.price < 50 || item.price > 100)) {
      return false;
    }
    if (priceRange === 'over100' && item.price <= 100) {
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
      <Breadcrumbs />

      <div className="shop-layout">
        <Filters
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          priceRange={priceRange}
          onChangePrice={setPriceRange}
          onClear={handleResetFilters}
        />

        <section aria-label="Product Listing">
          <Toolbar
            count={filteredProducts.length}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {filteredProducts.length === 0 ? (
            <div className="empty-products">
              <p>No items match the selected filters.</p>
              <button type="button" className="clear-btn" onClick={handleResetFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((item) => (
                <Card
                  key={item.id}
                  image={item.image}
                  title={item.title}
                  price={item.price}
                  colors={item.colors}
                  onAddToBag={onAddToBag}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Home;
