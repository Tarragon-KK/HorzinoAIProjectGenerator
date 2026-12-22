# Payments Framework – Plain HTML/CSS/JS Frontend

A small, dependency-free frontend for the **Payments Framework** workspace. It lets you create payments, watch them get (simulated) processed, refund completed ones, retry failed ones and filter by status. All data stays in your browser's `localStorage`; nothing is sent to any server.

## Files

- `index.html` – page layout
- `styles.css` – styling
- `app.js` – payment logic (create, simulate processing, refund, retry, delete, filter, summary)

## Run

No install step is needed.

**Option 1:** open `index.html` directly in a browser.

**Option 2:** serve the folder locally, for example:

```bash
python3 -m http.server 8080
```

Then visit http://localhost:8080.

## Notes

- Processing is simulated: about 85% of payments complete and the rest fail after ~1.5s.
- Use **Clear all** to reset the stored data.
- The workspace framework currently has no components defined, so this is a generic payments starting point that can be extended as components are added.

## Source

Generated from the framework **Payments Framework** (id `fw1`).

- Type: frontend
- Frontend: html

Nodes used: none
