import { Link } from 'react-router-dom';

function Footer({ onOpenLookbook }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-top-grid">
        <div>
          <Link to="/" className="footer-brand">
            CLOSH<sup>&reg;</sup>
          </Link>
          <p className="footer-tagline">
            Independent wardrobe studio. Small-batch architectural tailoring crafted after hours.
          </p>
        </div>

        <div className="footer-columns">
          <div>
            <h3 className="footer-col-title">EXPLORE</h3>
            <ul className="footer-col-list">
              <li>
                <Link to="/shop">SHOP THE DROP</Link>
              </li>
              <li>
                <button type="button" onClick={onOpenLookbook}>
                  LOOKBOOK
                </button>
              </li>
              <li>
                <Link to="/about">THE MINDSET</Link>
              </li>
              <li>
                <Link to="/cart">YOUR BAG</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">CATEGORIES</h3>
            <ul className="footer-col-list">
              <li>
                <Link to="/shop?category=Dresses">DRESSES</Link>
              </li>
              <li>
                <Link to="/shop?category=Tops">TOPS</Link>
              </li>
              <li>
                <Link to="/shop?category=Outerwear">OUTERWEAR</Link>
              </li>
              <li>
                <Link to="/shop?category=Trousers">TROUSERS</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">THE SMALL PRINT</h3>
            <ul className="footer-col-list">
              <li>
                <Link to="/help">SHIPPING &amp; RETURNS</Link>
              </li>
              <li>
                <Link to="/help#size-guide">SIZE GUIDE</Link>
              </li>
              <li>
                <Link to="/#waitlist">JOIN DROP LIST</Link>
              </li>
              <li>
                <Link to="/help#contact">CONTACT STUDIO</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-watermark-wrap" aria-hidden="true">
        <span className="footer-watermark">CLOSH</span>
      </div>

      <div className="footer-bottom-bar">
        <div className="footer-bottom-inner">
          <span>&copy; 2026 CLOSH. ALL RIGHTS RESERVED.</span>
          <span>DAYLIGHT IS OPTIONAL.</span>
          <button type="button" className="footer-back-top" onClick={scrollToTop}>
            BACK TO TOP &uarr;
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
