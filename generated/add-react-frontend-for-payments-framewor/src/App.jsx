import { useEffect, useMemo, useState } from 'react';
import PaymentForm from './PaymentForm.jsx';
import PaymentList from './PaymentList.jsx';

const STORAGE_KEY = 'payments-framework:payments';

function loadPayments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [payments, setPayments] = useState(loadPayments);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payments));
  }, [payments]);

  const addPayment = (p) => {
    setPayments((prev) => [
      { ...p, id: crypto.randomUUID(), status: 'pending', createdAt: new Date().toISOString() },
      ...prev
    ]);
  };

  const setStatus = (id, status) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  };

  const remove = (id) => setPayments((prev) => prev.filter((p) => p.id !== id));

  const totals = useMemo(() => {
    const t = {};
    for (const p of payments) {
      if (p.status !== 'completed') continue;
      t[p.currency] = (t[p.currency] || 0) + Number(p.amount);
    }
    return t;
  }, [payments]);

  const visible = filter === 'all' ? payments : payments.filter((p) => p.status === filter);

  return (
    <div className="app">
      <header>
        <h1>Payments Framework</h1>
        <p className="muted">Create, track and settle payments.</p>
      </header>

      <section className="card">
        <h2>New payment</h2>
        <PaymentForm onSubmit={addPayment} />
      </section>

      <section className="card">
        <h2>Settled totals</h2>
        {Object.keys(totals).length === 0 ? (
          <p className="muted">No completed payments yet.</p>
        ) : (
          <ul className="totals">
            {Object.entries(totals).map(([cur, amt]) => (
              <li key={cur}>
                <strong>{amt.toFixed(2)}</strong> {cur}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card">
        <div className="row">
          <h2>Payments</h2>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>
        <PaymentList payments={visible} onStatus={setStatus} onRemove={remove} />
      </section>
    </div>
  );
}
