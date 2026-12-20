const fmt = (amount, currency) =>
  new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(amount);

export default function PaymentList({ payments, onStatus, onRemove }) {
  if (payments.length === 0) {
    return <div className="card empty">No payments yet.</div>;
  }
  return (
    <div className="card">
      <h2>Payments</h2>
      <table>
        <thead>
          <tr>
            <th>Payee</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Created</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>
                {p.payee}
                {p.note && <div className="note">{p.note}</div>}
              </td>
              <td>{fmt(p.amount, p.currency)}</td>
              <td>
                <span className={`badge ${p.status}`}>{p.status}</span>
              </td>
              <td>{new Date(p.createdAt).toLocaleString()}</td>
              <td className="actions">
                {p.status === 'pending' && (
                  <>
                    <button onClick={() => onStatus(p.id, 'completed')}>Complete</button>
                    <button onClick={() => onStatus(p.id, 'failed')}>Fail</button>
                  </>
                )}
                <button className="ghost" onClick={() => onRemove(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
