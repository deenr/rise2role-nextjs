import { jobApplication } from '@/types/models';

/**
 * Returns the list with one application moved to another one's place, or to the end of a column when overId
 * is a category. `after` puts it behind that application when it arrives from a different column.
 */
export function moveApplication(applications: jobApplication[], id: string, overId: string, after = false): jobApplication[] {
  const from = applications.findIndex((application) => application.id === id);
  if (from === -1 || id === overId) return applications;

  const next = [...applications];
  const [moved] = next.splice(from, 1);
  const over = applications.find((application) => application.id === overId);

  if (!over) {
    next.push({ ...moved, categoryId: overId });
  } else if (over.categoryId === moved.categoryId) {
    next.splice(applications.indexOf(over), 0, moved);
  } else {
    next.splice(next.indexOf(over) + (after ? 1 : 0), 0, { ...moved, categoryId: over.categoryId });
  }
  return next;
}
