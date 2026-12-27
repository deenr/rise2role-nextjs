import { Badge } from '@/components/ui/badge';
import { jobApplication, jobCategory } from '@/types/models';
import { KanbanCard } from './kanban-card';

export function KanbanColumn({ category, jobApplications }: { category: jobCategory; jobApplications: jobApplication[] }) {
  return (
    <div className="flex w-full min-w-[320px] flex-1 flex-col gap-4">
      <header className="relative flex min-h-10 flex-row items-center rounded-lg border bg-card px-3">
        <span className="text-card-foreground">{category.name}</span>
        <Badge className="ml-2 px-1.5" style={{ backgroundColor: category.hexColor }}>
          {jobApplications.length}
        </Badge>
      </header>
      <section className="flex flex-1 flex-col gap-2 rounded-lg border bg-muted p-2">
        {jobApplications.map((jobApplication) => (
          <KanbanCard key={jobApplication.id} color={category.hexColor} {...jobApplication} />
        ))}
      </section>
    </div>
  );
}
