import { Link } from 'react-router-dom';
import product1 from '../asset/product1.jpg';
import product2 from '../asset/product2.jpg';
import product3 from '../asset/product3.jpg';
import '../css/pages.css';

function About() {
  return (
    <main className="page-shell">
      <div className="cart-header-row">
        <div>
          <span className="eyebrow-label red-eyebrow">04 / THE MINDSET</span>
          <h1 className="nocturn-page-title">
            ABOUT CLOSH<span className="red-period">.</span>
          </h1>
        </div>
        <Link to="/shop" className="section-mono-link">
          SHOP THE DROP ↗
        </Link>
      </div>

      <section className="about-hero">
        <div className="about-copy">
          <span className="eyebrow-label red-eyebrow">STUDIO MANIFESTO</span>
          <h2>TAILORED FOR AFTER DARK MOVEMENT.</h2>
          <p>
            CLOSH started with one rule: cut fewer pieces, make every silhouette count. Each
            garment pairs structured outerwear tailoring with breathable natural fibers built for
            everyday shifts from studio to street.
          </p>
          <p>
            Small monthly editions in obsidian, warm ivory, sage linen, espresso, and camel — built
            to layer endlessly without chasing seasonal clutter.
          </p>
          <Link to="/shop" className="hero-cta-btn">
            EXPLORE DROP 010 ↗
          </Link>
        </div>

        <div className="about-triptych">
          <img src={product1} alt="Tailored belted black dress" />
          <img src={product2} alt="Long sleeve ribbed knit top" />
          <img src={product3} alt="Structured studio blazer coat" />
        </div>
      </section>

      <section className="pillars-grid" aria-label="Studio Craft Pillars">
        <article className="pillar-card">
          <span className="pillar-num">01</span>
          <h3>NATURAL FIBERS FIRST</h3>
          <p>
            Belgian linen, combed organic cotton, and matte eco-satin chosen for durability and
            all-day skin comfort.
          </p>
        </article>
        <article className="pillar-card">
          <span className="pillar-num">02</span>
          <h3>ARCHITECTURAL CUTS</h3>
          <p>
            Sharp dropped shoulders, structured lapels, and double front pleats that transition
            effortlessly past midnight.
          </p>
        </article>
        <article className="pillar-card">
          <span className="pillar-num">03</span>
          <h3>ZERO-NOISE DROPS</h3>
          <p>
            Small-batch INR releases starting at &#8377;1,999 with complimentary express delivery
            above &#8377;5,999.
          </p>
        </article>
      </section>
    </main>
  );
}

export default About;
