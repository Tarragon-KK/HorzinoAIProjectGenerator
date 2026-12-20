import { slice } from '../lib/slice';
import PayDemo from './PayDemo';

export default function Page() {
  return (
    <main>
      <h1>{slice.name}</h1>
      <p className="muted">{slice.description || 'Slice id: ' + slice.id}</p>

      <div className="stats">
        <div className="stat"><b>{slice.nodes.length}</b>Components</div>
        <div className="stat"><b>{slice.connections.length}</b>Connections</div>
        <div className="stat"><b>{slice.story.length}</b>Story steps</div>
      </div>

      <section>
        <h2>Components</h2>
        <div className="grid">
          {slice.nodes.map((n) => (
            <div className="card" key={n.title}>
              <strong>{n.title}</strong>
              <div style={{ margin: '6px 0' }}>
                <span className="tag">{n.type}</span>
                <span className="tag status">{n.status}</span>
              </div>
              <p className="muted">{n.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Connections</h2>
        <ul>
          {slice.connections.map((c, i) => (
            <li key={i} className="arrow">
              {c.from} --{c.type}--&gt; {c.to}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Story</h2>
        {slice.story.map((s) => (
          <div className="card" key={s.title}>
            <strong>{s.title}</strong>
            <p>{s.text}</p>
            <div>{s.nodes.map((n) => <span className="tag" key={n}>{n}</span>)}</div>
          </div>
        ))}
      </section>

      <section>
        <h2>Try the "Pay" story</h2>
        <PayDemo />
      </section>
    </main>
  );
}
