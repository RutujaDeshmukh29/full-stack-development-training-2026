import { useState } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="page">
      <Header />

      <main>
        <h1>My First React Page</h1>
        <p>This page is created with simple React code.</p>

        <div className="counter-box">
          <p>You clicked the button {count} times.</p>
          <button onClick={() => setCount(count + 1)}>
            Click Me
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;