'use client';

import { jobApplication, jobCategory } from '@/types/models';
import { closestCorners, CollisionDetection, DndContext, DragEndEvent, DragOverlay, KeyboardSensor, MouseSensor, pointerWithin, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useState } from 'react';
import { moveJobApplication } from './actions';
import { KanbanCard } from './kanban-card';
import { KanbanColumn } from './kanban-column';

// Follow the pointer; the keyboard has none, so it falls back to the nearest corners.
const collisionDetection: CollisionDetection = (args) => (args.pointerCoordinates ? pointerWithin(args) : closestCorners(args));

export function KanbanBoard({ categories, jobApplications }: { categories: jobCategory[]; jobApplications: jobApplication[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeApplication = jobApplications.find(({ id }) => id === activeId);

  // A short drag distance (mouse) or a long press (touch) keeps clicking and scrolling intact.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function onDragEnd({ active, over }: DragEndEvent) {
    setActiveId(null);
    if (over && active.id !== over.id) moveJobApplication(active.id.toString(), over.id.toString());
  }

  return (
    <DndContext
      id="kanban"
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={({ active }) => setActiveId(active.id.toString())}
      onDragEnd={onDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      {categories.map((category) => (
        <KanbanColumn key={category.id} category={category} categories={categories} jobApplications={jobApplications.filter(({ categoryId }) => categoryId === category.id)} />
      ))}
      <DragOverlay>
        {activeApplication && <KanbanCard color={categories.find(({ id }) => id === activeApplication.categoryId)!.hexColor} jobApplication={activeApplication} categories={categories} />}
      </DragOverlay>
    </DndContext>
  );
}
