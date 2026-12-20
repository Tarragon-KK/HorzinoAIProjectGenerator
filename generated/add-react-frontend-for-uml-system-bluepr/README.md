# UML System Blueprint – React Frontend

A small React (Vite) app that brings the blueprint's model to life:

- **Customer**, **Product**: add and list them.
- **Order** / **OrderLine**: create an order for a customer, add or remove product lines, and see subtotals and the total.
- **Payment** via the **PaymentProvider** interface: pay an order with one of two mock providers. The card provider declines charges over $1000, so you can see a failed payment. The invoice provider always succeeds.

The domain classes live in `src/model.js`. All data is kept in memory, so a page reload resets it.

## Run

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the URL that Vite prints (usually http://localhost:5173).

To make a production build, run `npm run build`, then `npm run preview`.

## Source

Generated from the framework **UML System Blueprint** (id `6b7ac18c-68af-40e6-beae-3d30ed508fa5`).

- Type: frontend
- Frontend: react

Nodes used: Customer, Order, OrderLine, Product, Payment, PaymentProvider
