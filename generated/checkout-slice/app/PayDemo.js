'use client';

import { useState } from 'react';

const STEPS = [
  'Checkout journey: order confirmed',
  'Payments framework: payment authorised',
  'Checkout journey: receipt issued'
];

export default function PayDemo() {
  const [amount, setAmount] = useState('49.99');
  const [step, setStep] = useState(-1);
  const [receipt, setReceipt] = useState(null);
  const running = step >= 0 && step < STEPS.length;

  function pay() {
    const value = Number(amount);
    if (!(value > 0)) return;
    setReceipt(null);
    let i = 0;
    setStep(0);
    const timer = setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= STEPS.length) {
        clearInterval(timer);
        setReceipt({
          id: 'RCPT-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
          amount: value.toFixed(2),
          date: new Date().toLocaleString()
        });
      }
    }, 600);
  }

  return (
    <div>
      <label>
        Order total: <input type="number" min="0.01" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>{' '}
      <button onClick={pay} disabled={running}>{running ? 'Processing…' : 'Pay'}</button>
      {step >= 0 && (
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s} className={i < step ? 'done' : ''}>{i < step ? '✓ ' : ''}{s}</li>
          ))}
        </ol>
      )}
      {receipt && (
        <div className="receipt">
          Receipt {receipt.id}<br />
          Amount: ${receipt.amount}<br />
          Date: {receipt.date}
        </div>
      )}
    </div>
  );
}
