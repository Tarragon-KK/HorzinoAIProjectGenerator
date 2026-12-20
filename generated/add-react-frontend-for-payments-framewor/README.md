# Payments Framework – React Frontend

A small React (Vite) frontend for the Payments Framework. The workspace framework has no components defined yet, so this app provides a minimal, self-contained payments dashboard:

- Create payments (payee, amount, currency, note)
- Mark pending payments as completed or failed
- Delete payments
- Status counters

Data is stored in the browser's `localStorage`; no backend or external services are called.

## Requirements

- Node.js 18+

## Run

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Structure

- `src/App.jsx` – layout and stats
- `src/PaymentForm.jsx` – create payment form with validation
- `src/PaymentList.jsx` – payments table with actions
- `src/usePayments.js` – state hook persisted to localStorage


## Source

Generated from the framework **Payments Framework** (id ``).

- Type: frontend
- Frontend: react

Nodes used: none
