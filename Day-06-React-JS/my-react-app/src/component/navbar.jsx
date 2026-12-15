import { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import '../css/navbar.css';

function Navbar({
  bagCount = 0,
  wishlistCount = 0,
  searchQuery = '',
  onSearchChange,
  onOpenBag,
  onOpenLookbook,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchInput = (value) => {
    onSearchChange?.(value);
    if (value.trim() && location.pathname !== '/shop') {
      navigate('/shop');
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (location.pathname !== '/shop') {
      navigate('/shop');
    }
  };

  const closeMenus = () => {
    setMenuOpen(false);
  };

  const formattedBagCount = String(bagCount).padStart(2, '0');

  return (
    <header className="navbar">
      <div className="announcement-bar">
        <div className="announcement-inner">
          <span className="announcement-copy">
            <span className="red-dot-sq" aria-hidden="true" />
            INDEPENDENT APPAREL. LIMITED BY DESIGN.
          </span>
          <Link to="/#waitlist" className="announcement-link" onClick={closeMenus}>
            NEXT DROP: THE 23RD ↗
          </Link>
        </div>
      </div>

      <div className="navbar-container">
        <div className="navbar-left">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <Link to="/" className="navbar-logo" onClick={closeMenus}>
            CLOSH<sup>&reg;</sup>
          </Link>
        </div>

        <nav aria-label="Primary Navigation" className={`navbar-nav ${menuOpen ? 'is-open' : ''}`}>
          <ul className="navbar-links">
            <li>
              <NavLink to="/shop" onClick={closeMenus}>
                SHOP THE DROP
              </NavLink>
            </li>
            <li>
              <button
                type="button"
                className="nav-text-btn"
                onClick={() => {
                  closeMenus();
                  onOpenLookbook?.();
                }}
              >
                LOOKBOOK
              </button>
            </li>
            <li>
              <NavLink to="/about" onClick={closeMenus}>
                THE MINDSET
              </NavLink>
            </li>
            <li>
              <NavLink to="/help" onClick={closeMenus}>
                HELP &amp; FIT
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="navbar-actions">
          <Link to="/#waitlist" className="nav-list-cta" onClick={closeMenus}>
            GET ON THE LIST ↗
          </Link>

          <button
            type="button"
            className={`icon-btn ${searchOpen ? 'is-active' : ''}`}
            aria-label="Toggle product search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </button>

          <Link
            to="/shop?wishlist=1"
            className="icon-btn"
            aria-label="Saved wishlist items"
            onClick={closeMenus}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 20.5s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" />
            </svg>
            {wishlistCount > 0 && <span className="bag-badge wish-badge">{wishlistCount}</span>}
          </Link>

          <button type="button" className="bag-counter-btn" aria-label="Open shopping bag" onClick={onOpenBag}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            <span className="bag-count-mono">{formattedBagCount}</span>
          </button>
        </div>
      </div>

      {searchOpen && (
        <form className="navbar-search-bar" onSubmit={handleSearchSubmit}>
          <div className="navbar-search-inner">
            <input
              type="search"
              className="navbar-search-input"
              placeholder="SEARCH PIECES — DRESS, LINEN, BLAZER, TRENCH, TROUSERS..."
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              aria-label="Search clothes catalog"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => onSearchChange?.('')}
              >
                CLEAR
              </button>
            )}
            <button type="submit" className="search-go-btn">
              SEARCH ↗
            </button>
          </div>
        </form>
      )}
    </header>
  );
}

export default Navbar;
