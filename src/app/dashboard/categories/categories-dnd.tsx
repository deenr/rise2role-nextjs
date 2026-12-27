'use client';

import { jobCategory } from '@/types/models';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useState } from 'react';
import { toast } from 'sonner';
import { reorderCategories } from './actions';
import { CategoryCard } from './category-card';

export function CategoriesDnd({ categories }: { categories: jobCategory[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeCategory = categories.find(({ id }) => id === activeId);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      keyboardCodes: { start: ['Space', 'Enter'], cancel: ['Escape'], end: ['Space', 'Enter'] }
    })
  );

  const onDragStart = ({ active }: DragStartEvent) => setActiveId(active.id.toString());

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null);
    if (!over || active.id === over.id) return;

    const ids = categories.map(({ id }) => id);
    reorderCategories(arrayMove(ids, ids.indexOf(active.id.toString()), ids.indexOf(over.id.toString())));
    toast.success('Categories order updated');
  };

  return (
    <DndContext sensors={sensors} onDragStart={onDragStart} onDragEnd={onDragEnd} onDragCancel={() => setActiveId(null)}>
      <div className="space-y-6">
        <SortableContext items={categories}>
          {categories.map((category) => (
            <CategoryCard key={category.id} {...category} />
          ))}
        </SortableContext>
      </div>
      <DragOverlay>{activeCategory && <CategoryCard {...activeCategory} />}</DragOverlay>
    </DndContext>
  );
}
