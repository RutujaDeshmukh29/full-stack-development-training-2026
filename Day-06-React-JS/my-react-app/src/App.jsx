import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './component/navbar';
import BagDrawer from './component/bagDrawer';
import LookbookModal from './component/lookbookModal';
import Footer from './component/footer';
import Landing from './pages/landing';
import Home from './pages/home';
import ProductDetail from './pages/productDetail';
import About from './pages/about';
import Help from './pages/help';
import Cart from './pages/cart';
import { buildInvoiceNumber } from './utils/generateInvoicePdf';
import './App.css';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function readStoredJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [bagItems, setBagItems] = useState(() => readStoredJson('closh_bag_items', []));
  const [bagOpen, setBagOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [wishlistIds, setWishlistIds] = useState(() => readStoredJson('closh_wishlist_ids', []));
  const [searchQuery, setSearchQuery] = useState('');
  const [lookbookState, setLookbookState] = useState({ open: false, index: 0 });

  useEffect(() => {
    try {
      window.localStorage.setItem('closh_bag_items', JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem('closh_wishlist_ids', JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToBag = (product, options = {}) => {
    if (!product) return;
    const size = options.size || (product.sizes?.includes('M') ? 'M' : product.sizes?.[0] || 'M');
    const color = options.color || product.colors?.[0] || '#1f1f1f';
    const qtyToAdd = Number(options.qty) > 0 ? Number(options.qty) : 1;
    const itemKey = `${product.id}-${size}-${color}`;

    setOrderPlaced(false);
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey ? { ...item, qty: item.qty + qtyToAdd } : item,
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          size,
          color,
          qty: qtyToAdd,
        },
      ];
    });
  };

  const handleUpdateQty = (itemKey, nextQty) => {
    if (nextQty <= 0) {
      setBagItems((prev) => prev.filter((item) => item.key !== itemKey));
      return;
    }
    setBagItems((prev) =>
      prev.map((item) => (item.key === itemKey ? { ...item, qty: nextQty } : item)),
    );
  };

  const handleRemoveBagItem = (itemKey) => {
    setBagItems((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const handleClearBag = () => {
    setBagItems([]);
    setOrderPlaced(false);
  };

  const handlePlaceOrder = (customerMeta = {}) => {
    if (bagItems.length > 0) {
      setLastOrder({
        invoiceNumber: buildInvoiceNumber(),
        items: [...bagItems],
        customerName: customerMeta.customerName || 'Studio Guest',
        customerCity: customerMeta.customerCity || 'Mumbai, IN',
      });
    }
    setBagItems([]);
    setOrderPlaced(true);
  };

  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const openLookbook = (index = 0) => {
    setLookbookState({ open: true, index });
  };

  return (
    <BrowserRouter>
      <ScrollHandler />
      <div className="app-wrapper">
        <Navbar
          bagCount={totalBagCount}
          wishlistCount={wishlistIds.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenLookbook={() => openLookbook(0)}
          onOpenBag={() => {
            setOrderPlaced(false);
            setBagOpen(true);
          }}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Landing
                onAddToBag={handleAddToBag}
                wishlistIds={wishlistIds}
                onToggleWishlist={handleToggleWishlist}
                onOpenLookbook={openLookbook}
              />
            }
          />
          <Route
            path="/shop"
            element={
              <Home
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onAddToBag={handleAddToBag}
                wishlistIds={wishlistIds}
                onToggleWishlist={handleToggleWishlist}
              />
            }
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetail
                onAddToBag={handleAddToBag}
                wishlistIds={wishlistIds}
                onToggleWishlist={handleToggleWishlist}
                onOpenBag={() => {
                  setOrderPlaced(false);
                  setBagOpen(true);
                }}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                items={bagItems}
                onUpdateQty={handleUpdateQty}
                onRemoveItem={handleRemoveBagItem}
                onClearBag={handleClearBag}
                orderPlaced={orderPlaced}
                lastOrder={lastOrder}
                onPlaceOrder={handlePlaceOrder}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <BagDrawer
          isOpen={bagOpen}
          onClose={() => setBagOpen(false)}
          items={bagItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveBagItem}
          onClearBag={handleClearBag}
          orderPlaced={orderPlaced}
          lastOrder={lastOrder}
          onPlaceOrder={handlePlaceOrder}
        />

        <LookbookModal
          isOpen={lookbookState.open}
          initialIndex={lookbookState.index}
          onClose={() => setLookbookState((prev) => ({ ...prev, open: false }))}
        />

        <Footer onOpenLookbook={() => openLookbook(0)} />
      </div>
    </BrowserRouter>
  );
}

export default App;
