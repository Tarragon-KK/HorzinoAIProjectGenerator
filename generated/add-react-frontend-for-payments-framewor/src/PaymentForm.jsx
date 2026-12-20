import { useState } from 'react';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY'];
const empty = { payer: '', payee: '', amount: '', currency: 'USD', reference: '' };

export default function PaymentForm({ onSubmit }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.payer.trim() || !form.payee.trim()) return setError('Payer and payee are required.');
    if (!Number.isFinite(amount) || amount <= 0) return setError('Amount must be a positive number.');
    setError('');
    onSubmit({ ...form, payer: form.payer.trim(), payee: form.payee.trim(), amount });
    setForm(empty);
  };

  return (
    <form className="form" onSubmit={submit}>
      <input placeholder="Payer" value={form.payer} onChange={update('payer')} />
      <input placeholder="Payee" value={form.payee} onChange={update('payee')} />
      <input placeholder="Amount" type="number" step="0.01" min="0" value={form.amount} onChange={update('amount')} />
      <select value={form.currency} onChange={update('currency')}>
        {CURRENCIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <input placeholder="Reference (optional)" value={form.reference} onChange={update('reference')} />
      <button type="submit">Create</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
