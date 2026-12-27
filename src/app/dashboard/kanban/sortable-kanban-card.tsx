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
      className={cn('cursor-grab touch-manipulation rounded-md', isDragging && 'opacity-40')}
      {...attributes}
      // The card's menu and dialogs are rendered outside it, but their events still bubble here.
      onMouseDown={(event) => event.currentTarget.contains(event.target as Node) && listeners?.onMouseDown(event)}
      onTouchStart={(event) => event.currentTarget.contains(event.target as Node) && listeners?.onTouchStart(event)}
      onKeyDown={(event) => event.target === event.currentTarget && listeners?.onKeyDown(event)}
    >
      <KanbanCard color={color} jobApplication={jobApplication} categories={categories} />
    </div>
  );
}
