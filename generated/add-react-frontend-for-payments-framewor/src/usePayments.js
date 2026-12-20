import { useEffect, useState } from 'react';

const KEY = 'payments-framework:payments';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function usePayments() {
  const [payments, setPayments] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(payments));
  }, [payments]);

  const addPayment = (p) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    setPayments((list) => [
      { id, status: 'pending', createdAt: new Date().toISOString(), ...p },
      ...list
    ]);
  };

  const setStatus = (id, status) =>
    setPayments((list) => list.map((p) => (p.id === id ? { ...p, status } : p)));

  const removePayment = (id) => setPayments((list) => list.filter((p) => p.id !== id));

  return { payments, addPayment, setStatus, removePayment };
}
