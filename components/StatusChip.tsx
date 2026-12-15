import { Status, statusLabels } from '../data/types';

export default function StatusChip({ status }: { status: Status }) {
  return <span className={`chip chip-${status}`}>{statusLabels[status]}</span>;
}
