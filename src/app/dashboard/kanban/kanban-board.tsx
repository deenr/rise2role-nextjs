'use client';

import { jobApplication, jobCategory } from '@/types/models';
import {
  closestCenter,
  CollisionDetection,
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  KeyboardSensor,
  MeasuringStrategy,
  MouseSensor,
  pointerWithin,
  TouchSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import { useState } from 'react';
import { setJobApplications } from './actions';
import { KanbanCard } from './kanban-card';
import { KanbanColumn } from './kanban-column';
import { kanbanKeyboardCoordinates } from './keyboard-coordinates';
import { moveApplication } from './move-application';

export function KanbanBoard({ categories, jobApplications }: { categories: jobCategory[]; jobApplications: jobApplication[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  // While dragging, the board shows this preview, so the slot is visible where the card will land.
  const [preview, setPreview] = useState<jobApplication[] | null>(null);
  const applications = preview ?? jobApplications;
  const activeApplication = applications.find(({ id }) => id === activeId);

  // Pick the column under the pointer, then the nearest card inside it.
  const collisionDetection: CollisionDetection = (args) => {
    // The keyboard has no pointer, so the middle of the dragged card stands in for it, at any height.
    const { left, width } = args.collisionRect;
    const under = args.pointerCoordinates ? pointerWithin(args) : args.droppableContainers.filter(({ rect }) => rect.current && left + width / 2 >= rect.current.left && left + width / 2 <= rect.current.right);
    const column = under.find(({ id }) => categories.some((category) => category.id === id));
    if (!column) return [];

    const cardIds = new Set<string>(applications.filter(({ categoryId }) => categoryId === column.id).map(({ id }) => id));
    const cards = args.droppableContainers.filter(({ id }) => cardIds.has(id.toString()));
    return cards.length ? closestCenter({ ...args, droppableContainers: cards }) : [column];
  };

  // A short drag distance (mouse) or a long press (touch) keeps clicking and scrolling intact.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: kanbanKeyboardCoordinates(categories.map(({ id }) => id)) })
  );

  const isBelow = ({ active, over }: DragOverEvent | DragEndEvent) => {
    const rect = active.rect.current.translated;
    return !!rect && !!over && rect.top + rect.height / 2 > over.rect.top + over.rect.height / 2;
  };

  // Moving into another column happens right away; within a column the sortable list shifts the cards itself.
  function onDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const columnOf = (id: string) => applications.find((application) => application.id === id)?.categoryId ?? id;
    if (columnOf(active.id.toString()) !== columnOf(over.id.toString())) {
      setPreview(moveApplication(applications, active.id.toString(), over.id.toString(), isBelow(event)));
    }
  }

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over) {
      // Dropping on the column itself keeps the slot that the preview already shows.
      const onColumn = categories.some((category) => category.id === over.id);
      setJobApplications(onColumn ? applications : moveApplication(applications, active.id.toString(), over.id.toString(), isBelow(event)));
    }
    reset();
  }

  function reset() {
    setActiveId(null);
    setPreview(null);
  }

  return (
    <DndContext
      id="kanban"
      sensors={sensors}
      collisionDetection={collisionDetection}
      measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
      onDragStart={({ active }) => setActiveId(active.id.toString())}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
      onDragCancel={reset}
    >
      {categories.map((category) => (
        <KanbanColumn key={category.id} category={category} categories={categories} jobApplications={applications.filter(({ categoryId }) => categoryId === category.id)} />
      ))}
      <DragOverlay>
        {activeApplication && (
          <div className="rotate-2 cursor-grabbing rounded-md shadow-xl">
            <KanbanCard color={categories.find(({ id }) => id === activeApplication.categoryId)!.hexColor} jobApplication={activeApplication} categories={categories} />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
