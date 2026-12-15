import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../data/products';
import '../css/pages.css';

const SIZE_CHART = [
  { size: 'XS', bust: '31–32"', waist: '24–25"', hip: '34–35"' },
  { size: 'S', bust: '33–34"', waist: '26–27"', hip: '36–37"' },
  { size: 'M', bust: '35–36"', waist: '28–29"', hip: '38–39"' },
  { size: 'L', bust: '37–39"', waist: '30–32"', hip: '40–42"' },
  { size: 'XL', bust: '40–42"', waist: '33–35"', hip: '43–45"' },
];

function Help() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="page-shell">
      <div className="cart-header-row">
        <div>
          <span className="eyebrow-label red-eyebrow">NO FINE PRINT GAMES.</span>
          <h1 className="nocturn-page-title">
            THE DETAILS<span className="red-period">.</span>
          </h1>
        </div>
        <Link to="/shop" className="section-mono-link">
          BACK TO THE DROP ↗
        </Link>
      </div>

      <div className="help-grid">
        <section className="help-panel" id="size-guide">
          <span className="eyebrow-label red-eyebrow">01 / SIZE &amp; FIT</span>
          <h2>GARMENT SIZE GUIDE</h2>
          <p className="help-lead">
            All CLOSH&reg; silhouettes follow studio tailoring. Size up if you prefer an oversized
            streetwear drape.
          </p>

          <div className="size-table-wrap">
            <table className="size-table">
              <thead>
                <tr>
                  <th>SIZE</th>
                  <th>CHEST / BUST</th>
                  <th>WAIST</th>
                  <th>HIPS</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_CHART.map((row) => (
                  <tr key={row.size}>
                    <td>
                      <strong>{row.size}</strong>
                    </td>
                    <td>{row.bust}</td>
                    <td>{row.waist}</td>
                    <td>{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="faq-heading">02 / SHIPPING &amp; POLICY</h2>
          <div className="faq-stack">
            <details open className="faq-item">
              <summary>HOW LONG DOES SHIPPING TAKE?</summary>
              <p>
                Orders dispatch within 24–48 hours across India. Orders over{' '}
                {formatINR(FREE_SHIPPING_THRESHOLD)} qualify for complimentary express shipping.
              </p>
            </details>
            <details className="faq-item">
              <summary>WHAT IS YOUR RETURN POLICY?</summary>
              <p>
                Unworn pieces with original Drop 010 tags can be returned or exchanged within 30
                days of delivery.
              </p>
            </details>
            <details className="faq-item">
              <summary>HOW SHOULD I CARE FOR LINEN &amp; SATIN?</summary>
              <p>Cold gentle hand wash or delicate cycle and line dry away from direct heat.</p>
            </details>
          </div>
        </section>

        <section className="help-panel" id="contact">
          <span className="eyebrow-label red-eyebrow">03 / KEEP THE LINE OPEN</span>
          <h2>CONTACT STUDIO SUPPORT</h2>
          <p className="help-lead">
            Questions about sizing, styling, or Drop 010 dispatch? Send a message directly below.
          </p>

          {submitted && (
            <div className="support-success" role="status">
              &#10003; TRANSMISSION RECEIVED. OUR STUDIO TEAM WILL REPLY SHORTLY.
            </div>
          )}

          <form className="support-form" onSubmit={handleSubmit}>
            <div className="support-field">
              <label htmlFor="help-name">FULL NAME</label>
              <input
                id="help-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rutuja Deshmukh"
              />
            </div>

            <div className="support-field">
              <label htmlFor="help-email">EMAIL ADDRESS</label>
              <input
                id="help-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rutuja@afterdark.in"
              />
            </div>

            <div className="support-field">
              <label htmlFor="help-msg">MESSAGE</label>
              <textarea
                id="help-msg"
                rows="4"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask about fit, fabric composition, or delivery..."
              />
            </div>

            <button type="submit" className="hero-cta-btn">
              SEND TRANSMISSION ↗
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Help;
