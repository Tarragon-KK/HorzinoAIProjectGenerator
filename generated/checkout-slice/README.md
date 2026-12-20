# Checkout slice dashboard (Next.js)

A small Next.js dashboard for the **Checkout slice**. It shows:

- Summary counts of components, connections and story steps
- The components (**Checkout journey**, **Payments framework**) with type and status
- The connection `Checkout journey --depends--> Payments framework`
- The **Pay** story, plus an interactive simulation: enter an order total, press **Pay**, watch each component's step complete, and get a mock receipt

No backend or external services are called; all data lives in `lib/slice.js`.

## Run

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## Editing data

Update `lib/slice.js` to change the components, connections or story shown on the dashboard.

## Source

Generated from the Spectrum slice **Checkout slice** (id `qa-slice`).

- Type: frontend
- Frontend: nextjs
- Goal: Build a dashboard for this slice

Nodes used: Checkout journey, Payments framework

Story steps used: Pay
