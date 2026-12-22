# ArchiMate Quickstart – Svelte frontend

A small Svelte + Vite app that shows the components of the **ArchiMate Quickstart** framework grouped by layer (business actors, application components, data objects).

## Features
- Browse components by layer and search by name/description
- Select a component to view and edit its description
- Add or remove components; changes are saved in the browser's localStorage
- Reset back to the original workspace data

## Run

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Build for production:

```bash
npm run build
npm run preview
```


## Source

Generated from the framework **ArchiMate Quickstart** (id `8acb97a6-d58e-486b-bdd6-affc9aa41607`).

- Type: frontend
- Frontend: svelte

Nodes used: Customer, Support agent, Web shop, Order service, Payment gateway, CRM, Order, Customer record
