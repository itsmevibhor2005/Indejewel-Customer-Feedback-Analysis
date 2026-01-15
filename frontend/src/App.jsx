import { useState } from 'react';
import './App.css';
import FeedbackForm from './components/FeedbackForm';
import Dashboard from './components/Dashboard';
import Insights from './components/Insights';

const PRODUCTS = [
  { id: 'ring', name: 'Ring' },
  { id: 'earring', name: 'Earring' },
  { id: 'necklace', name: 'Necklace' },
  { id: 'bracelet', name: 'Bracelet' },
  { id: 'bangle', name: 'Bangle' },
  { id: 'pendant', name: 'Pendant' },
  { id: 'anklet', name: 'Anklet' },
  { id: 'chain', name: 'Chain' },
  { id: 'brooch', name: 'Brooch' },
];

function App() {
  const [productId, setProductId] = useState(PRODUCTS[0].id);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSubmitted = () => {
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="container">
      <header>
        <h1>Feedback Hub</h1>
        <p>Collect reviews, analyze simple sentiment, and show insights.</p>
      </header>

      <section className="controls">
        <label>
          Product:
          <select value={productId} onChange={(e) => setProductId(e.target.value)}>
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </label>
      </section>

      <div className="grid">
        <div className="left">
          <FeedbackForm productId={productId} onSubmitted={handleSubmitted} />
          <Insights productId={productId} />
        </div>
        <div className="right">
          <Dashboard productId={productId} refreshKey={refreshKey} />
        </div>
      </div>
    </div>
  );
}

export default App;
