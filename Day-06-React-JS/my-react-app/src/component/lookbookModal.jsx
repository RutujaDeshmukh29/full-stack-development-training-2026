import { useEffect, useState } from 'react';
import { LOOKBOOK_FRAMES } from '../data/products';

function LookbookDialogContent({ initialIndex = 0, onClose }) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'ArrowRight') {
        setIndex((prev) => (prev + 1) % LOOKBOOK_FRAMES.length);
      }
      if (e.key === 'ArrowLeft') {
        setIndex((prev) => (prev - 1 + LOOKBOOK_FRAMES.length) % LOOKBOOK_FRAMES.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const frame = LOOKBOOK_FRAMES[index] || LOOKBOOK_FRAMES[0];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + LOOKBOOK_FRAMES.length) % LOOKBOOK_FRAMES.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % LOOKBOOK_FRAMES.length);
  };

  return (
    <div
      className="lookbook-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Campaign Lookbook"
      onClick={onClose}
    >
      <div className="lookbook-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lookbook-top">
          <div className="lookbook-meta-left">
            <span className="lookbook-counter">
              {index + 1} / {LOOKBOOK_FRAMES.length}
            </span>
            <span className="lookbook-tag">{frame.meta}</span>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close lookbook"
          >
            &times;
          </button>
        </div>

        <div className="lookbook-stage">
          <img src={frame.image} alt={frame.caption} className="lookbook-img" />
        </div>

        <div className="lookbook-bottom">
          <p className="lookbook-caption">{frame.caption}</p>
          <div className="lookbook-arrows">
            <button
              type="button"
              className="lookbook-arrow-btn"
              onClick={handlePrev}
              aria-label="Previous lookbook frame"
            >
              &larr;
            </button>
            <button
              type="button"
              className="lookbook-arrow-btn"
              onClick={handleNext}
              aria-label="Next lookbook frame"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LookbookModal({ isOpen, initialIndex = 0, onClose }) {
  if (!isOpen) return null;
  return <LookbookDialogContent key={initialIndex} initialIndex={initialIndex} onClose={onClose} />;
}

export default LookbookModal;
