import { useState } from 'react';
import { Button, Input, Tag, WaitingTag, Card, Tabs, TableRow, Alert, EmptyState } from '../design-system';

const colors = ['bg', 'surface', 'line', 'text', 'text-soft', 'brand', 'late', 'client', 'us', 'ok'];
const sizes = [['text-xl', 'Heading 28'], ['text-lg', 'Section 20'], ['text-md', 'Body 16'], ['text-sm', 'Small 14'], ['text-xs', 'Caption 12']];
const spaces = ['space-1', 'space-2', 'space-3', 'space-4', 'space-5'];

export default function DesignSystem() {
  const [tab, setTab] = useState('a');
  return (
    <div>
      <h1>Design system</h1>

      <h2>Colours</h2>
      <div className="swatches">
        {colors.map(c => (
          <div className="swatch" key={c}><i style={{ background: `var(--${c})` }} />{c}</div>
        ))}
      </div>

      <h2>Type scale</h2>
      {sizes.map(([v, label]) => <div key={v} style={{ fontSize: `var(--${v})` }}>{label}</div>)}

      <h2>Spacing</h2>
      {spaces.map(s => (
        <div key={s} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 4 }}>
          <code style={{ width: 70 }}>{s}</code>
          <div className="space-bar" style={{ width: `var(--${s})` }} />
        </div>
      ))}

      <h2>Button</h2>
      <div className="stack">
        <Button variant="primary">Primary</Button>
        <Button>Default</Button>
        <Button disabled>Disabled</Button>
      </div>

      <h2>Input</h2>
      <Input id="demo" label="Search clients" placeholder="Type a name" />

      <h2>Status tag</h2>
      <div className="stack">
        <Tag tone="late">3 days late</Tag>
        <WaitingTag waitingOn="client" />
        <WaitingTag waitingOn="us" />
        <Tag tone="ok">Done</Tag>
        <Tag>Draft</Tag>
      </div>

      <h2>Card</h2>
      <Card title="Kestrel Motors">Retainer renewal is waiting on the client.</Card>

      <h2>Tabs</h2>
      <Tabs tabs={[{ id: 'a', label: 'Waiting on us' }, { id: 'b', label: 'Waiting on client' }]} value={tab} onChange={setTab} />

      <h2>Table row</h2>
      <TableRow title="Script approval" meta="Projects | Kestrel Motors | due Dec 17" tags={<><Tag tone="late">2 days late</Tag><WaitingTag waitingOn="client" /></>} />

      <h2>Alert</h2>
      <Alert tone="late">Invoice INV-2041 is 9 days overdue.</Alert>

      <h2>Empty state</h2>
      <EmptyState title="Nothing waiting on us">New items will show up here.</EmptyState>
    </div>
  );
}
