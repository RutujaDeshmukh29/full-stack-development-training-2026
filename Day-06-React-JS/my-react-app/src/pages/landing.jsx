import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import Card from '../component/card';
import '../css/pages.css';

const TARGET_DROP_MS = new Date('2026-12-23T18:00:00+05:30').getTime();

function getCountdownParts() {
  const diff = Math.max(0, TARGET_DROP_MS - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

const COLLECTION_TILES = [
  { name: 'Dresses', code: '01', count: '2 PIECES', image: PRODUCTS[0].image },
  { name: 'Tops', code: '02', count: '2 PIECES', image: PRODUCTS[3].image },
  { name: 'Outerwear', code: '03', count: '2 PIECES', image: PRODUCTS[4].image },
  { name: 'Trousers', code: '04', count: '2 PIECES', image: PRODUCTS[5].image },
];

function Landing({ onAddToBag, wishlistIds = [], onToggleWishlist, onOpenLookbook }) {
  const [countdown, setCountdown] = useState(getCountdownParts);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdownParts());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleWaitlistSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !consent) return;
    setJoined(true);
    setEmail('');
    setConsent(false);
  };

  const featuredPieces = PRODUCTS.slice(0, 6);

  return (
    <main className="landing-page">
      {/* HERO COLLAGE CANVAS */}
      <section className="nocturn-hero">
        <div className="hero-collage-frame hero-frame-tl" aria-hidden="true">
          <img src={PRODUCTS[0].image} alt="" />
          <span>AFTERHOURS / 001</span>
        </div>

        <div className="hero-collage-frame hero-frame-bl" aria-hidden="true">
          <img src={PRODUCTS[2].image} alt="" />
          <span>DROP 010</span>
        </div>

        <div className="hero-collage-frame hero-frame-tc" aria-hidden="true">
          <img src={PRODUCTS[7].image} alt="" />
        </div>

        <div className="hero-collage-frame hero-frame-tr" aria-hidden="true">
          <img src={PRODUCTS[6].image} alt="" />
          <span>MUMBAI, AFTER DARK</span>
        </div>

        <div className="hero-collage-frame hero-frame-br" aria-hidden="true">
          <img src={PRODUCTS[4].image} alt="" />
        </div>

        <div className="no-curfew-stamp" aria-hidden="true">
          NO
          <br />
          CURFEW.
        </div>

        <div className="nocturn-hero-center">
          <span className="hero-eyebrow">
            <span className="red-dot-sq" aria-hidden="true" />
            CLOSH — EST. AFTER DARK
          </span>

          <h1 className="nocturn-hero-title">
            <span className="hero-line-white">NOT FOR</span>
            <span className="hero-line-red">EVERYONE.</span>
          </h1>

          <p className="nocturn-hero-sub">
            LIMITED PIECES. UNLIMITED NIGHTS.
            <br />
            APPAREL CUT FOR THE ONES OUTSIDE THE LINES.
          </p>

          <div className="hero-cta-row">
            <Link to="/shop" className="hero-cta-btn">
              SHOP THE DROP ↗
            </Link>
            <a href="#waitlist" className="hero-ghost-link">
              JOIN THE NEXT DROP ↗
            </a>
          </div>
        </div>

        <div className="hero-bottom-rail">
          <span>MONTHLY DROPS. NO SECOND CHANCES.</span>
          <a href="#current-chapter" className="hero-scroll-cue">
            SCROLL TO EXPLORE &darr;
          </a>
          <span>[ 19&deg;04&prime; N &middot; 72&deg;52&prime; E ]</span>
        </div>
      </section>

      {/* COUNTDOWN BAND */}
      <section className="countdown-band" aria-label="Next drop countdown">
        <div className="countdown-inner">
          <div className="countdown-left">
            <span className="eyebrow-label red-eyebrow">
              <span className="red-dot-sq" aria-hidden="true" /> NEXT TRANSMISSION
            </span>
            <h2 className="countdown-title">THE NIGHT IS COMING.</h2>
            <p className="countdown-date">23 DECEMBER 2026 — 18:00 IST</p>
          </div>

          <div className="countdown-digits" aria-label="Drop timer">
            <div className="digit-unit">
              <strong>{countdown.days}</strong>
              <span>DAYS</span>
            </div>
            <span className="digit-sep">:</span>
            <div className="digit-unit">
              <strong>{countdown.hours}</strong>
              <span>HRS</span>
            </div>
            <span className="digit-sep">:</span>
            <div className="digit-unit">
              <strong>{countdown.mins}</strong>
              <span>MIN</span>
            </div>
            <span className="digit-sep">:</span>
            <div className="digit-unit">
              <strong>{countdown.secs}</strong>
              <span>SEC</span>
            </div>
          </div>

          <a href="#waitlist" className="countdown-cta">
            DON&apos;T MISS IT ↗
          </a>
        </div>
      </section>

      {/* 01 / THE CURRENT CHAPTER */}
      <section className="nocturn-section" id="current-chapter">
        <div className="section-container">
          <div className="nocturn-section-head">
            <div>
              <span className="eyebrow-label red-eyebrow">01 / THE CURRENT CHAPTER</span>
              <h2 className="nocturn-section-title">
                AFTERHOURS<span className="red-period">.</span>
              </h2>
              <p className="nocturn-section-sub">
                Heavyweight essentials. Made for life after the last train.
              </p>
            </div>
            <Link to="/shop" className="section-mono-link">
              EXPLORE ALL PIECES ↗
            </Link>
          </div>

          <div className="nocturn-drop-grid">
            {featuredPieces.map((item) => (
              <Card
                key={item.id}
                product={item}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>

          {/* CATEGORY JUMP STRIP */}
          <div className="category-jump-strip">
            {COLLECTION_TILES.map((col) => (
              <Link
                key={col.name}
                to={`/shop?category=${encodeURIComponent(col.name)}`}
                className="category-jump-tile"
              >
                <div className="category-jump-thumb">
                  <img src={col.image} alt={col.name} />
                </div>
                <div className="category-jump-meta">
                  <span className="cat-code">{col.code}</span>
                  <strong>{col.name.toUpperCase()}</strong>
                  <span className="cat-count">{col.count} ↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TICKER / MARQUEE STRIP */}
      <div className="ticker-band" aria-hidden="true">
        <div className="ticker-track">
          <span>SMALL BATCHES. BIG INTENT.</span>
          <span className="red-dot-sq" />
          <span>WHEN IT&apos;S GONE, IT&apos;S GONE.</span>
          <span className="red-dot-sq" />
          <span>EXPRESS SHIPPING ACROSS INDIA OVER &#8377;5,999</span>
          <span className="red-dot-sq" />
          <span>DROP 010 / AFTERHOURS</span>
          <span className="red-dot-sq" />
          <span>SMALL BATCHES. BIG INTENT.</span>
          <span className="red-dot-sq" />
          <span>WHEN IT&apos;S GONE, IT&apos;S GONE.</span>
        </div>
      </div>

      {/* 02 / THE CAMPAIGN */}
      <section className="nocturn-section" id="campaign">
        <div className="section-container">
          <div className="nocturn-section-head">
            <div>
              <span className="eyebrow-label red-eyebrow">02 / THE CAMPAIGN</span>
              <h2 className="nocturn-section-title">
                NO CURFEW<span className="red-period">.</span>
              </h2>
              <p className="nocturn-section-sub">The city&apos;s quieter. We&apos;re not.</p>
            </div>
            <span className="campaign-tag">AFTERHOURS / CAMPAIGN 010 / MUMBAI</span>
          </div>

          <div className="campaign-asymmetric">
            <button
              type="button"
              className="campaign-frame-large"
              onClick={() => onOpenLookbook?.(0)}
            >
              <img src={PRODUCTS[4].image} alt="Classic Camel Trench editorial" />
              <span className="campaign-frame-label">THE NIGHT BELONGS TO US. ↗</span>
            </button>

            <div className="campaign-side-col">
              <button
                type="button"
                className="campaign-frame-small"
                onClick={() => onOpenLookbook?.(3)}
              >
                <img src={PRODUCTS[6].image} alt="Terracotta Satin Slip editorial" />
                <span className="campaign-frame-label">03 / OUTSIDE THE LINES ↗</span>
              </button>
              <p className="campaign-caption">
                UNFILTERED. UNPOSED. OUT HERE UNTIL THE LIGHTS COME ON.
              </p>
            </div>
          </div>

          <div className="campaign-footer-bar">
            <span>CLOSH / AFTERHOURS — A CAMPAIGN IN FIVE FRAMES</span>
            <button
              type="button"
              className="section-mono-btn"
              onClick={() => onOpenLookbook?.(0)}
            >
              OPEN THE LOOKBOOK ↗
            </button>
          </div>
        </div>
      </section>

      {/* 03 / THE INNER CIRCLE (WAITLIST - FULL RED BAND) */}
      <section className="waitlist-red-band" id="waitlist">
        <div className="section-container waitlist-grid">
          <div className="waitlist-left">
            <span className="waitlist-eyebrow">03 / THE INNER CIRCLE</span>
            <h2 className="waitlist-title">
              <span className="waitlist-dark">DON&apos;T SLEEP</span>
              <span className="waitlist-dark">ON THE</span>
              <span className="waitlist-light">DROP.</span>
            </h2>
            <p className="waitlist-copy">
              Early access hits the list 2 hours before public release. Limited quantities in INR
              batches — when sizes move, the vault locks.
            </p>
          </div>

          <div className="waitlist-right">
            <span className="waitlist-form-label">YOUR EMAIL. YOUR EARLY WARNING.</span>

            {joined ? (
              <div className="waitlist-success" role="status">
                <strong>&#10003; YOU&apos;RE ON THE LIST.</strong>
                <p>Watch your inbox before 18:00 IST on the 23rd.</p>
                <button
                  type="button"
                  className="waitlist-reset-btn"
                  onClick={() => setJoined(false)}
                >
                  ADD ANOTHER EMAIL
                </button>
              </div>
            ) : (
              <form className="waitlist-form" onSubmit={handleWaitlistSubmit}>
                <div className="waitlist-input-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@afterdark.in"
                    aria-label="Email address for drop waitlist"
                  />
                  <button
                    type="submit"
                    className="waitlist-submit-btn"
                    disabled={!email.trim() || !consent}
                    aria-label="Join waitlist"
                  >
                    ↗
                  </button>
                </div>

                <label className="waitlist-consent">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>
                    I agree to receive CLOSH drop updates.{' '}
                    <Link to="/help">Privacy &amp; shipping details.</Link>
                  </span>
                </label>

                <span className="waitlist-footnote">NO SPAM. JUST THE NEXT CHAPTER.</span>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 04 / THE MINDSET */}
      <section className="nocturn-section mindset-section" id="mindset">
        <div className="section-container mindset-grid">
          <div className="mindset-left">
            <span className="eyebrow-label red-eyebrow">04 / THE MINDSET</span>
            <h2 className="mindset-display">
              <span>MADE FOR</span>
              <span>THE</span>
              <span className="mindset-outline">OUTSIDE.</span>
            </h2>
            <div className="mindset-plus" aria-hidden="true">
              +
            </div>
          </div>

          <div className="mindset-right">
            <p className="mindset-manifesto">
              CLOSH was built for the long nights, studio workdays, and restless movement in
              between. Architectural dresses, heavyweight ribs, Belgian linen, and structured
              outerwear — dropped in limited Indian editions without noise.
            </p>

            <div className="mindset-pillars">
              <article className="mindset-pillar">
                <span className="pillar-index">01</span>
                <div>
                  <h3>NOT MASS. NOT MAINSTREAM.</h3>
                  <p>
                    Tightly curated runs cut in breathable organic cotton, Tencel, and wool blends
                    so quality stays sharp from stitch to drape.
                  </p>
                </div>
              </article>

              <article className="mindset-pillar">
                <span className="pillar-index">02</span>
                <div>
                  <h3>A NEW CHAPTER. EVERY MONTH.</h3>
                  <p>
                    Eight modular pieces designed around obsidian, camel, sage, and ivory so every
                    garment layers cleanly.
                  </p>
                </div>
              </article>

              <article className="mindset-pillar">
                <span className="pillar-index">03</span>
                <div>
                  <h3>TRANSPARENT INR STUDIO PRICING.</h3>
                  <p>
                    Direct-to-wardrobe pieces priced fairly from &#8377;1,999 to &#8377;7,499 with
                    free express dispatch over &#8377;5,999.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Landing;
