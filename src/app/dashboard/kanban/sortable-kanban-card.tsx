'use client';

import { cn } from '@/lib/utils';
import { jobApplication, jobCategory } from '@/types/models';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { KanbanCard } from './kanban-card';

export function SortableKanbanCard({ color, jobApplication, categories }: { color: string; jobApplication: jobApplication; categories: jobCategory[] }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: jobApplication.id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn('cursor-grab touch-manipulation rounded-md', isDragging && 'border-2 border-dashed border-primary bg-primary/10')}
      {...attributes}
      // The card's menu and dialogs are rendered outside it, but their events still bubble here.
      onMouseDown={(event) => event.currentTarget.contains(event.target as Node) && listeners?.onMouseDown(event)}
      onTouchStart={(event) => event.currentTarget.contains(event.target as Node) && listeners?.onTouchStart(event)}
      onKeyDown={(event) => event.target === event.currentTarget && listeners?.onKeyDown(event)}
    >
      {/* While dragged, the card leaves a dashed slot of its own size. */}
      <div className={cn(isDragging && 'invisible')}>
        <KanbanCard color={color} jobApplication={jobApplication} categories={categories} />
      </div>
    </div>
  );
}
