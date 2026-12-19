import { allItems, roleAccess } from '../data/data';
import { Alert, Card, EmptyState, TableRow, Tag, WaitingTag } from '../design-system';
import { clientName, daysLate, dueText, isLate } from '../lib';

const labels = { projects: 'Projects', finance: 'Finance', hiring: 'Hiring', sales: 'Sales' };

function List({ items }) {
  if (!items.length) return <EmptyState title="All clear">Nothing waiting here.</EmptyState>;
  return items.map(i => (
    <TableRow
      key={i.app + i.id}
      title={i.title}
      meta={`${labels[i.app]} | ${clientName(i.clientId)} | ${dueText(i.due)}`}
      tags={isLate(i.due) ? <Tag tone="late">{daysLate(i.due)}d late</Tag> : null}
    />
  ));
}

export default function Home({ role }) {
  const items = allItems()
    .filter(i => roleAccess[role].includes(i.app))
    .sort((a, b) => a.due.localeCompare(b.due));
  const late = items.filter(i => isLate(i.due));
  const us = items.filter(i => i.waitingOn === 'us');
  const client = items.filter(i => i.waitingOn === 'client');

  return (
    <div>
      <h1>Needs your attention today</h1>
      {late.length > 0 && <Alert tone="late">{late.length} items are late. Oldest first in each list.</Alert>}
      <div className="cols">
        <div>
          <h2>Waiting on us <WaitingTag waitingOn="us" /></h2>
          <Card><List items={us} /></Card>
        </div>
        <div>
          <h2>Waiting on client <WaitingTag waitingOn="client" /></h2>
          <Card><List items={client} /></Card>
        </div>
      </div>
    </div>
  );
}
