# Checkout slice dashboard

A plain HTML/CSS/JS dashboard for the **Checkout slice**.

## What it shows
- Summary cards (nodes, existing/undefined counts, connections, personas)
- Node cards (Checkout journey, Payments framework, Refund idea) with a status filter
- Connections (Checkout journey depends on Payments framework)
- The story step **Pay**, plus a small simulated payment form that produces a receipt for Priya Raman

All text is rendered with `textContent`, so node titles containing markup (e.g. `<script>`) are shown literally and never executed.

## Run
No build or install needed.

- Open `index.html` directly in a browser, or
- Serve the folder locally, e.g. `python3 -m http.server 8000` and visit http://localhost:8000

## Files
- `index.html` – page layout
- `styles.css` – styling
- `data.js` – static slice data
- `app.js` – rendering and the simulated Pay flow


## Source

Generated from the Spectrum slice **Checkout slice** (id `qa-slice`).

Nodes used: Checkout journey, Payments framework, Refund idea \<script\> @​someone

Story steps used: Pay
