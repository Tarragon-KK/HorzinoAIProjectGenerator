# Untitled slice – Angular dashboard

A small Angular 17 (standalone components, signals) dashboard for the slice containing the frameworks **ArchiMate Quickstart** and **BPMN Workflow Starter** and the `connects` relation between them.

## Features
- Summary cards: node count, connection count, existing nodes, counts per type
- SVG diagram of the nodes and their connections (click a box to select it)
- Filterable node list
- Detail panel with status, lifecycle, and incoming/outgoing connections

## Run
Requires Node.js 18.13+.

```bash
npm install
npm start
```

Then open http://localhost:4200.

Production build:

```bash
npm run build
```

Output is written to `dist/slice-dashboard`.

## Data
The slice data lives in `src/app/slice-data.ts`; edit it to add nodes or connections.

## Source

Generated from the Spectrum slice **Untitled slice** (id `59039ef6-883e-4077-a51f-c9c85ce3c97e`).

Nodes used: ArchiMate Quickstart, BPMN Workflow Starter

Story steps used: none
