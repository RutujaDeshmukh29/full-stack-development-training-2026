import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../data/products';
import { generateInvoicePdf } from '../utils/generateInvoicePdf';

function BagDrawer({
  isOpen,
  onClose,
  items = [],
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  orderPlaced,
  lastOrder,
  onPlaceOrder,
}) {
  const [downloading, setDownloading] = useState(false);
  const [downloadedFile, setDownloadedFile] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalCount = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleDownloadInvoice = async (paidMode = false) => {
    const targetItems = paidMode && lastOrder?.items?.length ? lastOrder.items : items;
    if (!targetItems.length || downloading) return;
    setDownloading(true);
    try {
      const result = await generateInvoicePdf({
        items: targetItems,
        invoiceNumber: paidMode ? lastOrder?.invoiceNumber : undefined,
        customerName: paidMode ? lastOrder?.customerName : 'Studio Guest',
        customerCity: paidMode ? lastOrder?.customerCity : 'Mumbai, IN',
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
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <aside className="bag-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <h2 className="drawer-title">
              YOUR BAG<span>.</span> ({String(totalCount).padStart(2, '0')})
            </h2>
            <p className="drawer-sub">
              {remaining === 0
                ? 'COMPLIMENTARY EXPRESS SHIPPING UNLOCKED'
                : `ADD ${formatINR(remaining)} MORE FOR FREE EXPRESS SHIPPING`}
            </p>
          </div>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close bag">
            &times;
          </button>
        </div>

        <div className="shipping-bar-track" aria-hidden="true">
          <div className="shipping-bar-fill" style={{ width: `${progressPct}%` }} />
        </div>

        {orderPlaced ? (
          <div className="drawer-empty">
            <h3>ORDER CONFIRMED (DEMO)</h3>
            <p>
              {lastOrder?.invoiceNumber ? `Receipt #${lastOrder.invoiceNumber} ready. ` : ''}
              Thank you for exploring CLOSH®. Your Drop 010 selection has been logged locally.
            </p>
            {lastOrder?.items?.length > 0 && (
              <button
                type="button"
                className="drawer-invoice-btn"
                disabled={downloading}
                onClick={() => handleDownloadInvoice(true)}
              >
                {downloading ? 'GENERATING PDF...' : 'DOWNLOAD INVOICE PDF ↓'}
              </button>
            )}
            {downloadedFile && (
              <span className="invoice-saved-note">✓ SAVED {downloadedFile}</span>
            )}
            <Link to="/shop" className="drawer-cta-btn" onClick={onClose}>
              CONTINUE EXPLORING ↗
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer-empty">
            <h3>NOTHING IN HERE. YET.</h3>
            <p>Browse our tailored dresses, knit tops, outerwear, and trousers to claim pieces from Drop 010.</p>
            <Link to="/shop" className="drawer-cta-btn" onClick={onClose}>
              EXPLORE THE DROP ↗
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {items.map((item) => (
                <div key={item.key} className="drawer-item">
                  <img src={item.image} alt={item.title} className="drawer-item-img" />
                  <div className="drawer-item-info">
                    <div className="drawer-item-top">
                      <strong>{item.title}</strong>
                      <button
                        type="button"
                        className="drawer-remove"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.title}`}
                      >
                        REMOVE
                      </button>
                    </div>
                    <div className="drawer-item-meta">
                      <span>SIZE: {item.size}</span>
                      <span className="drawer-color-meta">
                        TONE:
                        <span
                          className="card-dot"
                          style={{ backgroundColor: item.color }}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                    <div className="drawer-item-bottom">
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
                      <strong className="drawer-item-price">{formatINR(item.price * item.qty)}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-foot">
              <div className="drawer-subtotal">
                <span>SUBTOTAL</span>
                <strong>{formatINR(subtotal)}</strong>
              </div>
              <button
                type="button"
                className="drawer-cta-btn"
                onClick={() => onPlaceOrder?.()}
              >
                GO TO CHECKOUT ↗
              </button>
              <button
                type="button"
                className="drawer-invoice-btn"
                disabled={downloading}
                onClick={() => handleDownloadInvoice(false)}
              >
                {downloading ? 'GENERATING PDF...' : 'DOWNLOAD INVOICE (PDF) ↓'}
              </button>
              {downloadedFile && (
                <span className="invoice-saved-note">✓ SAVED {downloadedFile}</span>
              )}
              <Link to="/cart" className="drawer-secondary-link" onClick={onClose}>
                VIEW FULL BAG PAGE ↗
              </Link>
              <button type="button" className="drawer-clear-link" onClick={onClearBag}>
                CLEAR BAG
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default BagDrawer;
