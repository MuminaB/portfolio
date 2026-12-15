// The three project / course states used across the site.
// Change an item's status in its data file and every badge and progress bar updates itself.
export type Status = 'completed' | 'in-progress' | 'planned';

export const statusLabels: Record<Status, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  planned: 'Planned',
};
