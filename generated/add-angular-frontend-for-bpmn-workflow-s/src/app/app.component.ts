import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Status = 'Manager review' | 'Paid' | 'Rejected';

interface Expense {
  id: number;
  employee: string;
  description: string;
  amount: number;
  hasReceipt: boolean;
  status: Status;
  history: string[];
}

const STORAGE_KEY = 'expense-records';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <main>
    <h1>BPMN Workflow Starter &mdash; Expenses</h1>

    <section>
      <h3>Process</h3>
      <div class="flow">
        <span *ngFor="let n of nodes" class="node {{n.type}}">{{ n.name }}</span>
      </div>
    </section>

    <section>
      <h3>Expense submitted</h3>
      <label>Employee</label>
      <input type="text" [(ngModel)]="form.employee">
      <label>Description</label>
      <input type="text" [(ngModel)]="form.description">
      <label>Amount</label>
      <input type="number" min="0" [(ngModel)]="form.amount">
      <label><input type="checkbox" [(ngModel)]="form.hasReceipt"> Receipt attached</label>
      <label>Policy limit (auto-approve up to)</label>
      <input type="number" min="0" [(ngModel)]="policyLimit">
      <button class="primary" (click)="submit()" [disabled]="!form.employee || form.amount <= 0">Submit expense</button>
    </section>

    <section>
      <h3>Expense records</h3>
      <p *ngIf="!records.length">No expenses yet.</p>
      <table *ngIf="records.length">
        <tr><th>#</th><th>Employee</th><th>Description</th><th>Amount</th><th>Status</th><th>History</th><th></th></tr>
        <tr *ngFor="let e of records">
          <td>{{ e.id }}</td>
          <td>{{ e.employee }}</td>
          <td>{{ e.description }}</td>
          <td>{{ e.amount | number:'1.2-2' }}</td>
          <td [class]="statusClass(e)">{{ e.status }}</td>
          <td><ol><li *ngFor="let h of e.history">{{ h }}</li></ol></td>
          <td>
            <ng-container *ngIf="e.status === 'Manager review'">
              <button (click)="decide(e, true)">Approve</button>
              <button (click)="decide(e, false)">Reject</button>
            </ng-container>
          </td>
        </tr>
      </table>
      <button *ngIf="records.length" (click)="clear()">Clear records</button>
    </section>
  </main>
  `
})
export class AppComponent {
  nodes = [
    { name: 'Expense submitted', type: 'start' },
    { name: 'Check receipt', type: 'task' },
    { name: 'Within policy?', type: 'gateway' },
    { name: 'Approve automatically', type: 'task' },
    { name: 'Manager review', type: 'task' },
    { name: 'Approved?', type: 'gateway' },
    { name: 'Schedule payment', type: 'task' },
    { name: 'Paid', type: 'end' },
    { name: 'Rejected', type: 'terminate' },
    { name: 'Expense records', type: 'datastore' }
  ];

  policyLimit = 100;
  form = { employee: '', description: '', amount: 0, hasReceipt: true };
  records: Expense[] = this.load();

  submit(): void {
    const e: Expense = {
      id: this.records.reduce((m, r) => Math.max(m, r.id), 0) + 1,
      employee: this.form.employee.trim(),
      description: this.form.description.trim(),
      amount: Number(this.form.amount),
      hasReceipt: this.form.hasReceipt,
      status: 'Manager review',
      history: ['Expense submitted']
    };
    if (!e.hasReceipt) {
      e.history.push('Check receipt: missing');
      this.reject(e);
    } else {
      e.history.push('Check receipt: OK');
      if (e.amount <= this.policyLimit) {
        e.history.push('Within policy? yes');
        e.history.push('Approve automatically');
        this.pay(e);
      } else {
        e.history.push('Within policy? no');
        e.history.push('Manager review');
        e.status = 'Manager review';
      }
    }
    this.records = [e, ...this.records];
    this.save();
    this.form = { employee: '', description: '', amount: 0, hasReceipt: true };
  }

  decide(e: Expense, approved: boolean): void {
    e.history.push('Approved? ' + (approved ? 'yes' : 'no'));
    if (approved) { this.pay(e); } else { this.reject(e); }
    this.save();
  }

  clear(): void {
    this.records = [];
    this.save();
  }

  statusClass(e: Expense): string {
    return e.status === 'Paid' ? 'status-paid' : e.status === 'Rejected' ? 'status-rejected' : 'status-review';
  }

  private pay(e: Expense): void {
    e.history.push('Schedule payment');
    e.history.push('Paid');
    e.status = 'Paid';
  }

  private reject(e: Expense): void {
    e.history.push('Rejected');
    e.status = 'Rejected';
  }

  private load(): Expense[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.records));
  }
}
