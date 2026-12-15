import '../css/navbar.css';

function Navbar() {
  return (
    <header className="demo-navbar">
      <div className="demo-nav-inner">
        <span className="demo-brand">ReactDemo</span>
        <nav aria-label="Main navigation">
          <ul className="demo-nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#cards">Student Card</a></li>
            <li><a href="#footer">About</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
