import '../css/navbar.css';

function Navbar({ bagCount = 0 }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-logo">
          CLOSH
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="navbar-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#shop" className="active">
                Shop
              </a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#help">Help</a>
            </li>
          </ul>
        </nav>

        <div className="navbar-actions">
          <button type="button" className="icon-btn" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </button>

          <button type="button" className="icon-btn" aria-label="Account">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c1.8-4 14.2-4 16 0" />
            </svg>
          </button>

          <button type="button" className="icon-btn" aria-label="Shopping bag">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {bagCount > 0 && <span className="bag-badge">{bagCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
