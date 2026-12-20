import PaymentForm from './PaymentForm.jsx';
import PaymentList from './PaymentList.jsx';
import { usePayments } from './usePayments.js';

export default function App() {
  const { payments, addPayment, setStatus, removePayment } = usePayments();
  const counts = payments.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <main>
      <header>
        <h1>Payments Framework</h1>
        <div className="stats">
          <span>Pending: {counts.pending || 0}</span>
          <span>Completed: {counts.completed || 0}</span>
          <span>Failed: {counts.failed || 0}</span>
        </div>
      </header>
      <div className="layout">
        <PaymentForm onSubmit={addPayment} />
        <PaymentList payments={payments} onStatus={setStatus} onRemove={removePayment} />
      </div>
    </main>
  );
}
