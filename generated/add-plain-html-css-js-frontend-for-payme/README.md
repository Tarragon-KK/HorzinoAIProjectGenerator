# Payments Framework – Plain HTML/CSS/JS frontend

A small, dependency-free frontend for recording and tracking payments. Data is stored in the browser's `localStorage`; no network calls are made.

The framework definition currently contains no components, so this provides a minimal payments UI as a starting point.

## Features
- Add a payment (payee, amount, currency, optional note)
- Mark payments as completed or cancelled, or delete them
- Filter by status
- Per-currency totals (cancelled payments excluded)

## Files
- `index.html` – page layout
- `styles.css` – styling
- `app.js` – application logic

## Running
No build or install step is needed.

1. Open `index.html` directly in a browser, **or**
2. Serve the folder locally, for example:
   ```sh
   python3 -m http.server 8000
   ```
   then visit http://localhost:8000.

To reset all data, clear the site's local storage in your browser's developer tools (key `payments-framework.payments`).