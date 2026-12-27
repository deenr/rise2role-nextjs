'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { jobCategory } from '@/types/models';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { DeleteCategoryButton } from './delete-category-button';
import { EditCategoryDialog } from './edit-category-dialog';

export function CategoryCard({ id, name, hexColor }: jobCategory) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    attributes: {
      role: 'listitem'
    }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  };

  return (
    <Card ref={setNodeRef} style={style} className="relative flex flex-row items-center gap-4 overflow-hidden p-4">
      <Button variant="ghost" size="icon" {...attributes} {...listeners} aria-label={`Drag ${name} to reorder`}>
        <GripVertical className="!size-5 text-muted-foreground" />
      </Button>

      <div className="size-4 rounded-full" style={{ backgroundColor: hexColor }} role="presentation" />

      <p className="flex-1 font-medium text-foreground">{name}</p>

      <div className="flex items-center gap-1">
        <EditCategoryDialog id={id} name={name} color={hexColor} />
        <DeleteCategoryButton id={id} name={name} />
      </div>
    </Card>
  );
}
