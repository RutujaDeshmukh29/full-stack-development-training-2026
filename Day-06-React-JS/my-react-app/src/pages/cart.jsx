import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FREE_SHIPPING_THRESHOLD, formatINR, getColorName } from '../data/products';
import { buildInvoiceNumber, generateInvoicePdf } from '../utils/generateInvoicePdf';
import '../css/pages.css';

function Cart({
  items = [],
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  orderPlaced,
  lastOrder,
  onPlaceOrder,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadedFile, setDownloadedFile] = useState('');
  const [draftInvoiceId] = useState(() => buildInvoiceNumber());

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 199;
  const total = subtotal + shippingFee;

  const handleDownloadPdf = async (paidMode = false) => {
    const targetItems = paidMode && lastOrder?.items?.length ? lastOrder.items : items;
    if (!targetItems.length || downloading) return;
    setDownloading(true);
    try {
      const result = await generateInvoicePdf({
        items: targetItems,
        invoiceNumber: paidMode ? lastOrder?.invoiceNumber : draftInvoiceId,
        customerName: paidMode ? lastOrder?.customerName : customerName || 'Studio Guest',
        customerCity: paidMode ? lastOrder?.customerCity : customerCity || 'Mumbai, IN',
        isPaid: paidMode,
      });
      if (result?.filename) {
        setDownloadedFile(result.filename);
      }
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="cart-header-row">
        <div>
          <span className="eyebrow-label red-eyebrow">THE PIECES YOU PICKED</span>
          <h1 className="nocturn-page-title">
            YOUR BAG<span className="red-period">.</span>
          </h1>
        </div>
        <span className="cart-piece-count">
          {String(totalCount).padStart(2, '0')} {totalCount === 1 ? 'PIECE' : 'PIECES'}
        </span>
      </div>

      {orderPlaced ? (
        <div className="cart-empty-box">
          <span className="eyebrow-label red-eyebrow">
            RECEIPT #{lastOrder?.invoiceNumber || draftInvoiceId}
          </span>
          <h2>ORDER CONFIRMED (DEMO).</h2>
          <p>Your Drop 010 selection has been recorded locally. Dispatch window: 24–48 hours.</p>
          <div className="hero-cta-row">
            {lastOrder?.items?.length > 0 && (
              <button
                type="button"
                className="invoice-pdf-btn"
                disabled={downloading}
                onClick={() => handleDownloadPdf(true)}
              >
                {downloading ? 'GENERATING PDF...' : 'DOWNLOAD ORDER INVOICE PDF ↓'}
              </button>
            )}
            <Link to="/shop" className="hero-cta-btn">
              EXPLORE THE DROP ↗
            </Link>
          </div>
          {downloadedFile && (
            <p className="invoice-saved-note">✓ DOWNLOADED {downloadedFile}</p>
          )}
        </div>
      ) : items.length === 0 ? (
        <div className="cart-empty-box">
          <h2>NOTHING IN HERE. YET.</h2>
          <p>Pick your silhouettes from Drop 010 before sizes move.</p>
          <Link to="/shop" className="hero-cta-btn">
            EXPLORE THE DROP ↗
          </Link>
        </div>
      ) : (
        <div className="cart-split-grid">
          <div className="cart-items-col">
            {items.map((item) => (
              <article key={item.key} className="cart-row-card">
                <Link to={`/product/${item.id}`} className="cart-row-img-wrap">
                  <img src={item.image} alt={item.title} />
                </Link>

                <div className="cart-row-body">
                  <div className="cart-row-top">
                    <Link to={`/product/${item.id}`} className="cart-row-title">
                      {item.title}
                    </Link>
                    <button
                      type="button"
                      className="drawer-remove"
                      onClick={() => onRemoveItem(item.key)}
                    >
                      REMOVE
                    </button>
                  </div>

                  <p className="cart-row-unit">
                    UNIT: {formatINR(item.price)} &bull; SIZE {item.size} &bull;{' '}
                    {getColorName(item.color).toUpperCase()}
                  </p>

                  <div className="cart-row-controls">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.qty - 1)}
                        aria-label="Decrease quantity"
                      >
                        &minus;
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.qty + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <strong className="cart-row-total">{formatINR(item.price * item.qty)}</strong>
                  </div>
                </div>
              </article>
            ))}

            {previewOpen && (
              <section className="invoice-preview-card" aria-label="Nocturn Invoice Preview">
                <div className="invoice-preview-head">
                  <div>
                    <span className="eyebrow-label red-eyebrow">CLOSH® STUDIO INVOICE</span>
                    <h3>INVOICE #{draftInvoiceId}</h3>
                  </div>
                  <span className="no-curfew-inline-stamp">DROP 010 / INR</span>
                </div>

                <div className="invoice-preview-meta">
                  <div>
                    <span>BILLED TO</span>
                    <strong>{(customerName || 'Studio Guest').toUpperCase()}</strong>
                  </div>
                  <div>
                    <span>DESTINATION</span>
                    <strong>{(customerCity || 'Mumbai, IN').toUpperCase()}</strong>
                  </div>
                </div>

                <div className="invoice-preview-lines">
                  {items.map((item, idx) => (
                    <div key={item.key} className="invoice-preview-line">
                      <span>
                        {String(idx + 1).padStart(2, '0')} / {item.title.toUpperCase()} (SIZE{' '}
                        {item.size} &times; {item.qty})
                      </span>
                      <strong>{formatINR(item.price * item.qty)}</strong>
                    </div>
                  ))}
                </div>

                <div className="invoice-preview-total">
                  <span>TOTAL DUE (INC. SHIPPING)</span>
                  <strong>{formatINR(total)}</strong>
                </div>
              </section>
            )}

            <button type="button" className="clear-bag-text-btn" onClick={onClearBag}>
              CLEAR ALL ITEMS
            </button>
          </div>

          <aside className="cart-damage-panel">
            <span className="eyebrow-label">SUMMARY</span>
            <h2 className="damage-title">THE DAMAGE</h2>

            <div className="damage-line">
              <span>SUBTOTAL</span>
              <strong>{formatINR(subtotal)}</strong>
            </div>
            <div className="damage-line">
              <span>EXPRESS SHIPPING</span>
              <strong>{shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}</strong>
            </div>
            <p className="damage-note">
              {subtotal >= FREE_SHIPPING_THRESHOLD
                ? `Complimentary shipping unlocked above ${formatINR(FREE_SHIPPING_THRESHOLD)}.`
                : `Free shipping unlocked on orders over ${formatINR(FREE_SHIPPING_THRESHOLD)}.`}
            </p>

            <div className="damage-total-row">
              <span>ESTIMATED TOTAL</span>
              <strong>{formatINR(total)}</strong>
            </div>

            <div className="invoice-meta-fields">
              <div className="support-field">
                <label htmlFor="invoice-name">INVOICE BILLING NAME</label>
                <input
                  id="invoice-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Studio Guest"
                />
              </div>
              <div className="support-field">
                <label htmlFor="invoice-city">CITY / PIN</label>
                <input
                  id="invoice-city"
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  placeholder="Mumbai, IN"
                />
              </div>
            </div>

            <button
              type="button"
              className="hero-cta-btn full-width-btn"
              onClick={() => {
                setDownloadedFile('');
                onPlaceOrder?.({ customerName, customerCity });
              }}
            >
              GO TO CHECKOUT ↗
            </button>

            <button
              type="button"
              className="invoice-pdf-btn full-width-btn"
              disabled={downloading}
              onClick={() => handleDownloadPdf(false)}
            >
              {downloading ? 'GENERATING PDF...' : 'DOWNLOAD INVOICE (PDF) ↓'}
            </button>

            <button
              type="button"
              className="hero-secondary-btn full-width-btn"
              onClick={() => setPreviewOpen((prev) => !prev)}
            >
              {previewOpen ? 'HIDE INVOICE SLIP' : 'PREVIEW INVOICE SLIP ↗'}
            </button>

            {downloadedFile && (
              <span className="invoice-saved-note">✓ SAVED {downloadedFile}</span>
            )}

            <Link to="/shop" className="hero-secondary-btn full-width-btn">
              KEEP EXPLORING ↗
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
