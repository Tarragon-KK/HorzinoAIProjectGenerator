import { useRef, useState } from 'react';
import {
  Customer,
  Product,
  Order,
  MockCardProvider,
  MockInvoiceProvider
} from './model.js';

const money = (n) => `$${n.toFixed(2)}`;

function initStore() {
  const customers = [new Customer('Ada Lovelace', 'ada@example.com')];
  const products = [new Product('Notebook', 4.5), new Product('Pen', 1.2), new Product('Laptop', 1200)];
  return {
    customers,
    products,
    orders: [],
    payments: [],
    providers: [new MockCardProvider(), new MockInvoiceProvider()]
  };
}

export default function App() {
  const store = useRef(null);
  if (!store.current) store.current = initStore();
  const s = store.current;
  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);
  const [error, setError] = useState('');

  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [pName, setPName] = useState('');
  const [pPrice, setPPrice] = useState('');
  const [orderCustomer, setOrderCustomer] = useState(s.customers[0]?.id || '');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [lineProduct, setLineProduct] = useState(s.products[0]?.id || '');
  const [lineQty, setLineQty] = useState(1);
  const [providerIdx, setProviderIdx] = useState(0);

  const run = (fn) => {
    try {
      setError('');
      fn();
    } catch (e) {
      setError(e.message);
    }
    refresh();
  };

  const addCustomer = (e) => {
    e.preventDefault();
    if (!cName.trim()) return;
    const c = new Customer(cName.trim(), cEmail.trim());
    s.customers.push(c);
    if (!orderCustomer) setOrderCustomer(c.id);
    setCName('');
    setCEmail('');
    refresh();
  };

  const addProduct = (e) => {
    e.preventDefault();
    const price = parseFloat(pPrice);
    if (!pName.trim() || isNaN(price) || price < 0) return;
    const p = new Product(pName.trim(), price);
    s.products.push(p);
    if (!lineProduct) setLineProduct(p.id);
    setPName('');
    setPPrice('');
    refresh();
  };

  const createOrder = () => {
    const c = s.customers.find((x) => x.id === orderCustomer);
    if (!c) return setError('Select a customer');
    const o = new Order(c);
    s.orders.push(o);
    setSelectedOrder(o.id);
    refresh();
  };

  const order = s.orders.find((o) => o.id === selectedOrder);

  const addLine = () =>
    run(() => {
      const p = s.products.find((x) => x.id === lineProduct);
      const q = parseInt(lineQty, 10);
      if (!p) throw new Error('Select a product');
      if (!(q > 0)) throw new Error('Quantity must be positive');
      order.addLine(p, q);
    });

  const pay = () =>
    run(() => {
      const payment = order.pay(s.providers[providerIdx]);
      s.payments.push(payment);
      if (payment.status === 'FAILED') throw new Error(`Payment ${payment.id} failed via ${payment.provider.name}`);
    });

  return (
    <div className="app">
      <h1>UML System Blueprint</h1>
      {error && <div className="error">{error}</div>}
      <div className="grid">
        <section>
          <h2>Customers</h2>
          <ul>
            {s.customers.map((c) => (
              <li key={c.id}>
                <b>{c.name}</b> <small>{c.email}</small>
              </li>
            ))}
          </ul>
          <form onSubmit={addCustomer}>
            <input placeholder="Name" value={cName} onChange={(e) => setCName(e.target.value)} />
            <input placeholder="Email" value={cEmail} onChange={(e) => setCEmail(e.target.value)} />
            <button>Add customer</button>
          </form>
        </section>

        <section>
          <h2>Products</h2>
          <ul>
            {s.products.map((p) => (
              <li key={p.id}>
                {p.name} — {money(p.price)}
              </li>
            ))}
          </ul>
          <form onSubmit={addProduct}>
            <input placeholder="Name" value={pName} onChange={(e) => setPName(e.target.value)} />
            <input placeholder="Price" type="number" step="0.01" value={pPrice} onChange={(e) => setPPrice(e.target.value)} />
            <button>Add product</button>
          </form>
        </section>

        <section>
          <h2>Orders</h2>
          <div className="row">
            <select value={orderCustomer} onChange={(e) => setOrderCustomer(e.target.value)}>
              {s.customers.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <button onClick={createOrder}>New order</button>
          </div>
          <ul>
            {s.orders.map((o) => (
              <li
                key={o.id}
                className={o.id === selectedOrder ? 'selected clickable' : 'clickable'}
                onClick={() => setSelectedOrder(o.id)}
              >
                {o.id} · {o.customer.name} · {money(o.total)} · <span className={`status ${o.status}`}>{o.status}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {order && (
        <section className="detail">
          <h2>Order {order.id} for {order.customer.name}</h2>
          <table>
            <thead>
              <tr><th>Product</th><th>Qty</th><th>Price</th><th>Subtotal</th><th></th></tr>
            </thead>
            <tbody>
              {order.lines.map((l) => (
                <tr key={l.product.id}>
                  <td>{l.product.name}</td>
                  <td>{l.quantity}</td>
                  <td>{money(l.product.price)}</td>
                  <td>{money(l.subtotal)}</td>
                  <td>
                    {order.status === 'OPEN' && (
                      <button onClick={() => run(() => order.removeLine(l.product.id))}>✕</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr><td colSpan="3"><b>Total</b></td><td><b>{money(order.total)}</b></td><td></td></tr>
            </tfoot>
          </table>
          {order.status === 'OPEN' ? (
            <>
              <div className="row">
                <select value={lineProduct} onChange={(e) => setLineProduct(e.target.value)}>
                  {s.products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <input type="number" min="1" value={lineQty} onChange={(e) => setLineQty(e.target.value)} style={{ width: 70 }} />
                <button onClick={addLine}>Add line</button>
              </div>
              <div className="row">
                <select value={providerIdx} onChange={(e) => setProviderIdx(Number(e.target.value))}>
                  {s.providers.map((p, i) => (
                    <option key={p.name} value={i}>{p.name}</option>
                  ))}
                </select>
                <button onClick={pay}>Pay {money(order.total)}</button>
              </div>
            </>
          ) : (
            <p>Paid via {order.payment.provider.name} (ref {order.payment.reference}).</p>
          )}
        </section>
      )}

      <section className="detail">
        <h2>Payments</h2>
        {s.payments.length === 0 ? (
          <p>No payments yet.</p>
        ) : (
          <ul>
            {s.payments.map((p) => (
              <li key={p.id}>
                {p.id} · order {p.order.id} · {money(p.amount)} · {p.provider.name} ·{' '}
                <span className={`status ${p.status}`}>{p.status}</span> {p.reference && `· ${p.reference}`}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
