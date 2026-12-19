import { useState } from 'react';
import { allItems, apps } from '../data/data';
import { EmptyState, TableRow, Tabs, Tag, WaitingTag } from '../design-system';
import { clientName, daysLate, dueText, isLate } from '../lib';

export default function AppPage({ appId }) {
  const [tab, setTab] = useState('all');
  const label = apps.find(a => a.id === appId).label;
  const all = allItems().filter(i => i.app === appId).sort((a, b) => a.due.localeCompare(b.due));
  const items = tab === 'all' ? all : all.filter(i => i.waitingOn === tab);

  return (
    <div>
      <h1>{label}</h1>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'all', label: `All (${all.length})` },
          { id: 'us', label: 'Waiting on us' },
          { id: 'client', label: 'Waiting on client' }
        ]}
      />
      {items.length === 0
        ? <EmptyState title="Nothing here">No {label.toLowerCase()} items match this tab.</EmptyState>
        : items.map(i => (
          <TableRow
            key={i.id}
            title={i.title}
            meta={`${clientName(i.clientId)} | ${dueText(i.due)}`}
            tags={<>
              {isLate(i.due) && <Tag tone="late">{daysLate(i.due)}d late</Tag>}
              <WaitingTag waitingOn={i.waitingOn} />
            </>}
          />
        ))}
    </div>
  );
}
