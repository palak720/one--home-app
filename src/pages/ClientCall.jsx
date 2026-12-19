import { Link, useParams } from 'react-router-dom';
import { allItems, clients, invoices, messages, roleAccess } from '../data/data';
import { Alert, Card, EmptyState, TableRow, Tag, WaitingTag } from '../design-system';
import { daysLate, dueText, isLate, money } from '../lib';

const labels = { projects: 'Projects', finance: 'Finance', hiring: 'Hiring', sales: 'Sales' };

function List({ items }) {
  if (!items.length) return <EmptyState title="Nothing here">All clear for this client.</EmptyState>;
  return items.map(i => (
    <TableRow
      key={i.app + i.id}
      title={i.title}
      meta={`${labels[i.app]} | ${dueText(i.due)}`}
      tags={isLate(i.due) ? <Tag tone="late">{daysLate(i.due)}d late</Tag> : null}
    />
  ));
}

export default function ClientCall({ role }) {
  const { id } = useParams();
  const client = clients.find(c => c.id === id);
  if (!client) return <EmptyState title="Client not found"><Link to="/clients">Back to clients</Link></EmptyState>;

  const thread = messages.filter(m => m.clientId === id).sort((a, b) => b.at.localeCompare(a.at));
  const lastClient = thread.find(m => m.from === 'client');
  const lastUs = thread.find(m => m.from === 'us');
  const allowed = roleAccess[role];

  const items = allItems()
    .filter(i => i.clientId === id && allowed.includes(i.app))
    .sort((a, b) => a.due.localeCompare(b.due));
  const us = items.filter(i => i.waitingOn === 'us');
  const theirs = items.filter(i => i.waitingOn === 'client');
  const late = items.filter(i => isLate(i.due));
  const overdueInvoices = allowed.includes('finance')
    ? invoices.filter(i => i.clientId === id && i.status === 'overdue')
    : [];

  return (
    <div>
      <p><Link to="/clients">Clients</Link> / {client.name}</p>
      <h1>Before the call: {client.name}</h1>
      <p className="meta">{client.contact} | {client.phone}</p>

      <Card title="Last thing the client said">
        {lastClient ? (
          <>
            <p className="quote">{lastClient.text}</p>
            <div className="meta">{client.contact} | {lastClient.at}</div>
          </>
        ) : <EmptyState title="No messages yet">The client has not written to us.</EmptyState>}
        {lastUs && lastUs.at > (lastClient?.at ?? '') && (
          <div className="meta" style={{ marginTop: 8 }}>We replied after: {lastUs.text}</div>
        )}
      </Card>

      <div className="stats">
        <Tag tone="us">{us.length} waiting on us</Tag>
        <Tag tone="client">{theirs.length} waiting on client</Tag>
        {late.length > 0 && <Tag tone="late">{late.length} late</Tag>}
      </div>

      {overdueInvoices.map(i => (
        <Alert key={i.id} tone="late">
          Invoice {i.number} ({money(i.amount)}) is {daysLate(i.due)} days overdue. Ask about it on the call.
        </Alert>
      ))}

      <div className="cols">
        <div>
          <h2>Waiting on us <WaitingTag waitingOn="us" /></h2>
          <Card><List items={us} /></Card>
        </div>
        <div>
          <h2>Waiting on client <WaitingTag waitingOn="client" /></h2>
          <Card><List items={theirs} /></Card>
        </div>
      </div>

      <h2>From every app</h2>
      <div className="grid">
        {allowed.includes('projects') && (
          <Card title="Projects">{items.filter(i => i.app === 'projects').length} open jobs</Card>
        )}
        {allowed.includes('finance') && (
          <Card title="Finance">{money(invoices.filter(i => i.clientId === id).reduce((s, i) => s + i.amount, 0))} invoiced</Card>
        )}
        {allowed.includes('hiring') && (
          <Card title="Hiring">{items.filter(i => i.app === 'hiring').length} open roles</Card>
        )}
        {allowed.includes('sales') && (
          <Card title="Sales">{items.filter(i => i.app === 'sales').length} deals in progress</Card>
        )}
      </div>
    </div>
  );
}
