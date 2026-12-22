# Payments Framework – Plain HTML/CSS/JS Frontend

A small, dependency-free frontend for the **Payments Framework**. You can create payments, filter them by status, and move them through a simple lifecycle:

- `pending` → `completed` or `failed`
- `completed` → `refunded`
- `failed` → `pending` (retry)

Data is stored only in your browser's `localStorage`. Nothing is sent to a server.

## Files

- `index.html` – page layout
- `styles.css` – styling
- `app.js` – payment logic, rendering and persistence

## Running

There is nothing to install or build.

**Option 1:** Open `index.html` directly in a modern browser.

**Option 2:** Serve the folder locally, for example:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Resetting data

To clear all payments, open your browser dev tools and run:

```js
localStorage.removeItem('payments-framework.payments')
```

Then reload the page.

## Notes

The workspace framework has no components defined yet, so this frontend provides a generic payment-management UI. You can extend it as components are added.

## Source

Generated from the framework **Payments Framework** (id `fw1`).

- Type: frontend
- Frontend: html

Nodes used: none
