'use client';

import { sortedCategories, useDemoState } from '@/demo/store';
import { CategoriesDnd } from './categories-dnd';
import { NewCategoryDialog } from './new-category-dialog';

export function CategoriesSection({ skeleton }: { skeleton: React.ReactNode }) {
  const demo = useDemoState();
  if (!demo) return skeleton;

  return (
    <>
      <CategoriesDnd categories={sortedCategories(demo)} />
      <NewCategoryDialog />
    </>
  );
}
