import { Link } from 'react-router-dom';
import { clients, allItems } from '../data/data';
import { Card, Tag } from '../design-system';
import { isLate } from '../lib';

export default function Clients() {
  const items = allItems();
  return (
    <div>
      <h1>Clients</h1>
      <div className="grid">
        {clients.map(c => {
          const mine = items.filter(i => i.clientId === c.id);
          const late = mine.filter(i => isLate(i.due)).length;
          return (
            <Link key={c.id} to={`/clients/${c.id}`} className="link-card">
              <Card title={c.name}>
                <div>Contact: {c.contact}</div>
                <div style={{ marginTop: 8, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                  <Tag tone="us">{mine.filter(i => i.waitingOn === 'us').length} on us</Tag>
                  <Tag tone="client">{mine.filter(i => i.waitingOn === 'client').length} on client</Tag>
                  {late > 0 && <Tag tone="late">{late} late</Tag>}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
