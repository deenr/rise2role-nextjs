import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { jobApplication, jobCategory } from '@/types/models';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { NewJobApplicationDialog } from './new-job-application-dialog';
import { SortableKanbanCard } from './sortable-kanban-card';

export function KanbanColumn({ category, categories, jobApplications }: { category: jobCategory; categories: jobCategory[]; jobApplications: jobApplication[] }) {
  const { setNodeRef, over } = useDroppable({ id: category.id });
  const isOver = !!over && (over.id === category.id || jobApplications.some(({ id }) => id === over.id));

  return (
    <div ref={setNodeRef} className="flex w-full min-w-[320px] flex-1 flex-col gap-4">
      <header className="relative flex min-h-10 flex-row items-center rounded-lg border bg-card px-3">
        <span className="text-card-foreground">{category.name}</span>
        <Badge className="ml-2 px-1.5" style={{ backgroundColor: category.hexColor }}>
          {jobApplications.length}
        </Badge>
        <NewJobApplicationDialog categories={categories} />
      </header>
      <section className={cn('flex min-h-24 flex-1 flex-col gap-2 rounded-lg border bg-muted p-2', isOver && 'border-primary')}>
        <SortableContext items={jobApplications} strategy={verticalListSortingStrategy}>
          {jobApplications.map((jobApplication) => (
            <SortableKanbanCard key={jobApplication.id} color={category.hexColor} jobApplication={jobApplication} categories={categories} />
          ))}
        </SortableContext>
      </section>
    </div>
  );
}
