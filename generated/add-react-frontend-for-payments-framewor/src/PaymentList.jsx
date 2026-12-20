export default function PaymentList({ payments, onStatus, onRemove }) {
  if (payments.length === 0) return <p className="muted">No payments.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Payer</th>
          <th>Payee</th>
          <th>Amount</th>
          <th>Reference</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {payments.map((p) => (
          <tr key={p.id}>
            <td>{new Date(p.createdAt).toLocaleString()}</td>
            <td>{p.payer}</td>
            <td>{p.payee}</td>
            <td>
              {Number(p.amount).toFixed(2)} {p.currency}
            </td>
            <td>{p.reference || '-'}</td>
            <td>
              <span className={`badge ${p.status}`}>{p.status}</span>
            </td>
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
  );
}
