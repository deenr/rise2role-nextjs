'use client';

import { sortedCategories, useDemoState } from '@/demo/store';
import { useParams } from 'next/navigation';
import { KanbanColumn } from './kanban-column';
import Loading from './loading';

export default function PublicBoardPage() {
  const { id } = useParams<{ id: string }>();
  const demo = useDemoState();
  if (!demo) return <Loading />;

  const { enabled, linkToken } = demo.sharedBoard;
  if (!enabled || linkToken !== decodeURIComponent(id)) {
    return (
      <div className="flex h-full flex-1 flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Board not found</h1>
        <p className="text-balance text-sm text-muted-foreground">The board you are looking for may be private or does not exist.</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-1 flex-row gap-4 overflow-y-scroll">
      {sortedCategories(demo).map((category) => (
        <KanbanColumn key={category.id} category={category} jobApplications={demo.applications.filter(({ categoryId }) => categoryId === category.id)} />
      ))}
    </div>
  );
}
