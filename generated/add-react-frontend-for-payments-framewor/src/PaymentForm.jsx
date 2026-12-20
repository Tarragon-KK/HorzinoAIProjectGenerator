import { useState } from 'react';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY'];

export default function PaymentForm({ onSubmit }) {
  const [payee, setPayee] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const value = Number(amount);
    if (!payee.trim()) return setError('Payee is required.');
    if (!Number.isFinite(value) || value <= 0) return setError('Amount must be greater than 0.');
    setError('');
    onSubmit({ payee: payee.trim(), amount: Math.round(value * 100) / 100, currency, note: note.trim() });
    setPayee('');
    setAmount('');
    setNote('');
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>New payment</h2>
      <label>
        Payee
        <input value={payee} onChange={(e) => setPayee(e.target.value)} placeholder="Acme Corp" />
      </label>
      <div className="row">
        <label>
          Amount
          <input type="number" step="0.01" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label>
          Currency
          <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
            {CURRENCIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Note
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional" />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit">Create payment</button>
    </form>
  );
}
