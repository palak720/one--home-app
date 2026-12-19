// One source of truth for all five apps. Dates are YYYY-MM-DD.
// waitingOn: 'client' = we need something from them, 'us' = they need something from us.
export const TODAY = '2026-12-19';

export const people = [
  { id: 'RM', name: 'Riya Menon', role: 'Producer' },
  { id: 'PS', name: 'Pranav Shah', role: 'Editor' },
  { id: 'MK', name: 'Mihir Kapoor', role: 'Copywriter' },
  { id: 'AK', name: 'Aman Khan', role: 'Finance' }
];

export const clients = [
  { id: 'kestrel', name: 'Kestrel Motors', contact: 'Dev Arora', phone: '+91 98100 00001', owner: 'RM' },
  { id: 'bloom', name: 'Bloom Skincare', contact: 'Tara Bose', phone: '+91 98100 00002', owner: 'PS' },
  { id: 'halo', name: 'Halo Jewellers', contact: 'Isha Mehta', phone: '+91 98100 00003', owner: 'MK' }
];

// Latest message first. "from" is 'client' or 'us'.
export const messages = [
  { id: 'm1', clientId: 'kestrel', from: 'client', at: '2026-12-19 09:12', text: 'The 30s cut looks good, but can we swap the opening shot? Also, please resend the invoice, we could not find it.' },
  { id: 'm2', clientId: 'kestrel', from: 'us', at: '2026-12-18 17:40', text: 'Sharing cut v2 now. Script approval is still pending from your side.' },
  { id: 'm3', clientId: 'bloom', from: 'us', at: '2026-12-17 12:05', text: 'Colour grade is ready for review.' },
  { id: 'm4', clientId: 'halo', from: 'client', at: '2026-12-18 15:30', text: 'We will confirm the shoot location by Monday.' }
];

export const projects = [
  { id: 'p1', clientId: 'kestrel', title: 'Kestrel EV 30s film: script approval', status: 'blocked', due: '2026-12-17', waitingOn: 'client', owner: 'RM' },
  { id: 'p2', clientId: 'kestrel', title: 'Kestrel EV 30s film: opening shot swap', status: 'in_progress', due: '2026-12-21', waitingOn: 'us', owner: 'PS' },
  { id: 'p3', clientId: 'kestrel', title: 'Instagram captions for Kestrel EV reels', status: 'in_progress', due: '2026-12-26', waitingOn: 'us', owner: 'MK' },
  { id: 'p4', clientId: 'bloom', title: 'Colour grade for Bloom Glow hero film', status: 'client_review', due: '2026-12-16', waitingOn: 'client', owner: 'PS' },
  { id: 'p5', clientId: 'halo', title: 'Location list for Halo Bridal shoot', status: 'blocked', due: '2026-12-22', waitingOn: 'client', owner: 'MK' }
];

export const invoices = [
  { id: 'i1', clientId: 'kestrel', number: 'INV-2041', amount: 240000, due: '2026-12-10', status: 'overdue', waitingOn: 'client' },
  { id: 'i2', clientId: 'bloom', number: 'INV-2044', amount: 180000, due: '2027-01-05', status: 'sent', waitingOn: 'client' },
  { id: 'i3', clientId: 'halo', number: 'INV-2046', amount: 95000, due: '2026-12-20', status: 'draft', waitingOn: 'us' }
];

export const roles = [
  { id: 'h1', clientId: 'kestrel', title: 'Freelance motion designer for the EV campaign', stage: 'interview', due: '2026-12-22', waitingOn: 'us', owner: 'RM' },
  { id: 'h2', clientId: 'bloom', title: 'Junior colourist (trial week)', stage: 'offer sent', due: '2026-12-23', waitingOn: 'client', owner: 'PS' }
];

export const deals = [
  { id: 'd1', clientId: 'kestrel', title: 'Kestrel annual retainer renewal', value: 1200000, stage: 'proposal', due: '2027-01-15', waitingOn: 'client', owner: 'RM' },
  { id: 'd2', clientId: 'halo', title: 'Halo festive campaign', value: 450000, stage: 'negotiation', due: '2026-12-24', waitingOn: 'us', owner: 'MK' }
];

export const apps = [
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'clients', label: 'Clients', path: '/clients' },
  { id: 'finance', label: 'Finance', path: '/finance' },
  { id: 'hiring', label: 'Hiring', path: '/hiring' },
  { id: 'sales', label: 'Sales', path: '/sales' }
];

export const roleAccess = {
  admin: ['projects', 'clients', 'finance', 'hiring', 'sales'],
  editor: ['projects', 'clients']
};

// Turns every app's items into one flat list: { app, title, due, waitingOn, clientId, ... }
export function allItems() {
  const tag = (app, list) => list.map(x => ({ ...x, app }));
  return [
    ...tag('projects', projects),
    ...tag('finance', invoices.map(i => ({ ...i, title: `${i.number}: ${i.status}` }))),
    ...tag('hiring', roles),
    ...tag('sales', deals)
  ];
}