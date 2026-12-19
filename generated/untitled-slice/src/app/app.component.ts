import { Component, computed, signal } from '@angular/core';
import { SLICE, SliceConnection, SliceNode } from './slice-data';

const BOX_W = 200;
const BOX_H = 60;
const GAP = 260;

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <header>
      <h1>{{ slice.name }}</h1>
      <p>{{ slice.description || 'Dashboard for this slice' }}</p>
    </header>
    <main>
      <section class="stats">
        <div class="card stat"><div class="value">{{ slice.nodes.length }}</div><div class="label">Nodes</div></div>
        <div class="card stat"><div class="value">{{ slice.connections.length }}</div><div class="label">Connections</div></div>
        <div class="card stat"><div class="value">{{ existingCount() }}</div><div class="label">Existing</div></div>
        @for (t of typeCounts(); track t.type) {
          <div class="card stat"><div class="value">{{ t.count }}</div><div class="label">{{ t.type }}</div></div>
        }
      </section>

      <section class="card">
        <h2>Diagram</h2>
        <svg [attr.viewBox]="'0 0 ' + diagramWidth() + ' 140'">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#486581"></path>
            </marker>
          </defs>
          @for (e of edges(); track $index) {
            <line [attr.x1]="e.x1" [attr.y1]="e.y1" [attr.x2]="e.x2" [attr.y2]="e.y2" stroke="#486581" stroke-width="2" marker-end="url(#arrow)"></line>
            <text [attr.x]="(e.x1 + e.x2) / 2" [attr.y]="e.y1 - 8" text-anchor="middle" font-size="12" fill="#486581">{{ e.c.type }}</text>
          }
          @for (l of layout(); track l.node.title) {
            <g (click)="select(l.node.title)" style="cursor:pointer">
              <rect [attr.x]="l.x" [attr.y]="l.y" [attr.width]="boxW" [attr.height]="boxH" rx="8"
                    [attr.fill]="l.node.title === selectedTitle() ? '#e6f1fb' : '#fff'"
                    [attr.stroke]="l.node.title === selectedTitle() ? '#2680c2' : '#9fb3c8'" stroke-width="2"></rect>
              <text [attr.x]="l.x + boxW / 2" [attr.y]="l.y + 26" text-anchor="middle" font-size="13" font-weight="600">{{ l.node.title }}</text>
              <text [attr.x]="l.x + boxW / 2" [attr.y]="l.y + 44" text-anchor="middle" font-size="11" fill="#627d98">{{ l.node.type }}</text>
            </g>
          }
        </svg>
      </section>

      <section class="columns">
        <div class="card">
          <h2>Nodes</h2>
          <input placeholder="Filter by title or type" [value]="query()" (input)="query.set($any($event.target).value)" />
          <ul>
            @for (n of filtered(); track n.title) {
              <li class="node" [class.active]="n.title === selectedTitle()" (click)="select(n.title)">
                <span>{{ n.title }}</span>
                <span>
                  <span class="badge">{{ n.type }}</span>
                  <span class="badge" [class.existing]="n.status === 'existing'">{{ n.status }}</span>
                </span>
              </li>
            } @empty {
              <li class="muted">No nodes match.</li>
            }
          </ul>
        </div>

        <div class="card">
          <h2>Details</h2>
          @if (selected(); as n) {
            <h3>{{ n.title }}</h3>
            <p><span class="badge">{{ n.type }}</span><span class="badge" [class.existing]="n.status === 'existing'">{{ n.status }}</span></p>
            <p>{{ n.description || 'No description.' }}</p>
            <p class="muted">Lifecycle: {{ n.lifecycle.length ? n.lifecycle.join(', ') : 'none' }}</p>
            <h4>Outgoing</h4>
            <ul>
              @for (c of outgoing(n); track $index) {
                <li class="node" (click)="select(c.to)"><span>{{ c.type }} &rarr; {{ c.to }}</span></li>
              } @empty { <li class="muted">None</li> }
            </ul>
            <h4>Incoming</h4>
            <ul>
              @for (c of incoming(n); track $index) {
                <li class="node" (click)="select(c.from)"><span>{{ c.from }} &rarr; {{ c.type }}</span></li>
              } @empty { <li class="muted">None</li> }
            </ul>
          } @else {
            <p class="muted">Select a node to see details.</p>
          }
        </div>
      </section>
    </main>
  `
})
export class AppComponent {
  readonly slice = SLICE;
  readonly boxW = BOX_W;
  readonly boxH = BOX_H;

  readonly query = signal('');
  readonly selectedTitle = signal<string | null>(SLICE.nodes[0]?.title ?? null);

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.slice.nodes.filter(
      (n) => !q || n.title.toLowerCase().includes(q) || n.type.toLowerCase().includes(q)
    );
  });

  readonly selected = computed(
    () => this.slice.nodes.find((n) => n.title === this.selectedTitle()) ?? null
  );

  readonly existingCount = computed(
    () => this.slice.nodes.filter((n) => n.status === 'existing').length
  );

  readonly typeCounts = computed(() => {
    const m = new Map<string, number>();
    for (const n of this.slice.nodes) m.set(n.type, (m.get(n.type) ?? 0) + 1);
    return [...m.entries()].map(([type, count]) => ({ type, count }));
  });

  readonly layout = computed(() =>
    this.slice.nodes.map((node, i) => ({ node, x: 20 + i * GAP, y: 50 }))
  );

  readonly diagramWidth = computed(() => Math.max(300, 40 + this.slice.nodes.length * GAP - (GAP - BOX_W)));

  readonly edges = computed(() => {
    const pos = new Map(this.layout().map((l) => [l.node.title, l] as const));
    const result: { c: SliceConnection; x1: number; y1: number; x2: number; y2: number }[] = [];
    for (const c of this.slice.connections) {
      const a = pos.get(c.from);
      const b = pos.get(c.to);
      if (!a || !b) continue;
      const forward = a.x <= b.x;
      result.push({
        c,
        x1: forward ? a.x + BOX_W : a.x,
        y1: a.y + BOX_H / 2,
        x2: forward ? b.x : b.x + BOX_W,
        y2: b.y + BOX_H / 2
      });
    }
    return result;
  });

  select(title: string): void {
    this.selectedTitle.set(title);
  }

  outgoing(n: SliceNode): SliceConnection[] {
    return this.slice.connections.filter((c) => c.from === n.title);
  }

  incoming(n: SliceNode): SliceConnection[] {
    return this.slice.connections.filter((c) => c.to === n.title);
  }
}
