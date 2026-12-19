import { TODAY, clients } from './data/data';

const day = iso => Math.round(new Date(iso) - new Date(TODAY)) / 86400000;

export const daysLate = due => Math.max(0, -day(due));
export const isLate = due => day(due) < 0;
export const clientName = id => clients.find(c => c.id === id)?.name ?? id;
export const money = n => '₹' + n.toLocaleString('en-IN');

export function dueText(due) {
  const d = day(due);
  if (d < 0) return `${-d} ${-d === 1 ? 'day' : 'days'} late`;
  if (d === 0) return 'Due today';
  return `Due in ${d} ${d === 1 ? 'day' : 'days'}`;
}
