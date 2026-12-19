import './tokens.css';
import './components.css';

export function Button({ variant = 'default', ...props }) {
  return <button className={`btn ${variant === 'primary' ? 'primary' : ''}`} {...props} />;
}

export function Input({ label, id, ...props }) {
  return (
    <label className="field" htmlFor={id}>
      {label}
      <input id={id} className="input" {...props} />
    </label>
  );
}

// tone: late | client | us | ok | (none)
export function Tag({ tone = '', children }) {
  return <span className={`tag ${tone}`}>{children}</span>;
}

export function WaitingTag({ waitingOn }) {
  return waitingOn === 'client'
    ? <Tag tone="client">Waiting on client</Tag>
    : <Tag tone="us">Waiting on us</Tag>;
}

export function Card({ title, children }) {
  return (
    <section className="card">
      {title && <h3>{title}</h3>}
      {children}
    </section>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map(t => (
        <button key={t.id} role="tab" className="tab" aria-selected={t.id === value} onClick={() => onChange(t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function TableRow({ title, meta, tags, onClick }) {
  return (
    <div className="row" onClick={onClick}>
      <div>
        <div>{title}</div>
        {meta && <div className="meta">{meta}</div>}
      </div>
      <div className="tags">{tags}</div>
    </div>
  );
}

export function Alert({ tone = '', children }) {
  return <div className={`alert ${tone}`} role="alert">{children}</div>;
}

export function EmptyState({ title, children }) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      {children}
    </div>
  );
}
