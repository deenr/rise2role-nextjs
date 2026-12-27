import { KeyboardCode, KeyboardCoordinateGetter } from '@dnd-kit/core';

/** Left and right jump to the neighbouring column, up and down to the neighbouring card. */
export const kanbanKeyboardCoordinates =
  (columnIds: string[]): KeyboardCoordinateGetter =>
  (event, { context: { collisionRect, droppableRects, droppableContainers, active } }) => {
    const arrows: string[] = [KeyboardCode.Left, KeyboardCode.Right, KeyboardCode.Up, KeyboardCode.Down];
    if (!arrows.includes(event.code) || !collisionRect) return;
    event.preventDefault();

    const columns = columnIds.map((id) => droppableRects.get(id)).filter((rect) => !!rect);
    const centerX = collisionRect.left + collisionRect.width / 2;
    const current = columns.findIndex((rect) => centerX >= rect.left && centerX <= rect.right);
    if (current === -1) return;

    if (event.code === KeyboardCode.Left || event.code === KeyboardCode.Right) {
      const target = columns[current + (event.code === KeyboardCode.Right ? 1 : -1)];
      return target && { x: target.left + (target.width - collisionRect.width) / 2, y: collisionRect.top };
    }

    const down = event.code === KeyboardCode.Down;
    const column = columns[current];
    const cards = droppableContainers
      .getEnabled()
      .filter(({ id }) => id !== active?.id && !columnIds.includes(id.toString()))
      .map(({ id }) => droppableRects.get(id))
      .filter((rect) => !!rect && rect.left >= column.left && rect.right <= column.right)
      .map((rect) => rect!)
      .filter((rect) => (down ? rect.top > collisionRect.top + 1 : rect.top < collisionRect.top - 1))
      .sort((a, b) => (down ? a.top - b.top : b.top - a.top));

    return cards[0] && { x: cards[0].left, y: cards[0].top };
  };
