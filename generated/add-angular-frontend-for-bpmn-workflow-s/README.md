# Expense Workflow (Angular)

A small Angular frontend for the **BPMN Workflow Starter** process:

Expense submitted → Check receipt → Within policy? → (Approve automatically | Manager review → Approved?) → Schedule payment → Paid, or → Rejected. All expenses are kept in **Expense records** (browser localStorage).

## Run

Requires Node.js 18+.

```bash
npm install
npm start
```

Open http://localhost:4200.

## Use

1. Fill in employee, description and amount, and tick whether a receipt is attached.
2. Optionally change the policy limit (default 100).
3. Submit:
   - No receipt → **Rejected**.
   - Amount within the limit → approved automatically, payment scheduled → **Paid**.
   - Above the limit → waits in **Manager review**; use Approve/Reject in the table.
4. Each record shows the path it took through the process.

Build for production with `npm run build` (output in `dist/expense-workflow`).

## Source

Generated from the framework **BPMN Workflow Starter** (id `a5db4800-6b13-4771-b042-11d9e9c31a06`).

- Type: frontend
- Frontend: angular

Nodes used: Expense submitted, Check receipt, Within policy?, Approve automatically, Manager review, Approved?, Schedule payment, Paid, Rejected, Expense records
