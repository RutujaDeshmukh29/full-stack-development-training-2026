import { useState } from 'react';
import Navbar from './component/navbar';
import Home from './pages/home';
import Footer from './component/footer';
import './App.css';

function App() {
  const [bagCount, setBagCount] = useState(0);

  const handleAddToBag = () => {
    setBagCount((prev) => prev + 1);
  };

  return (
    <div className="app-wrapper">
      <Navbar bagCount={bagCount} />
      <Home onAddToBag={handleAddToBag} />
      <Footer />
    </div>
  );
}

export default App;
