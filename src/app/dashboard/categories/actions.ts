import { getDemoState, updateDemoState } from '@/demo/store';
import { ActionResult } from '@/types/action-result';

export async function updateCategory(formData: FormData): Promise<ActionResult> {
  const id = formData.get('id')?.toString();
  const name = formData.get('name')?.toString();
  const hexColor = formData.get('color')?.toString();

  if (!id || !name || !hexColor) {
    return { success: false, error: 'Missing required fields' };
  }

  const { categories } = getDemoState();
  updateDemoState({ categories: categories.map((category) => (category.id === id ? { ...category, name, hexColor } : category)) });
  return { success: true };
}

export async function createCategory(formData: FormData): Promise<ActionResult> {
  const name = formData.get('name')?.toString();
  const hexColor = formData.get('color')?.toString();

  if (!name || !hexColor) {
    return { success: false, error: 'Missing required fields' };
  }

  const { categories } = getDemoState();
  const order = Math.max(0, ...categories.map((category) => category.order)) + 1;
  updateDemoState({ categories: [...categories, { id: crypto.randomUUID(), name, hexColor, order }] });
  return { success: true };
}

export async function deleteCategory(formData: FormData): Promise<ActionResult> {
  const id = formData.get('id')?.toString();
  const { applications, categories } = getDemoState();

  if (applications.some((application) => application.categoryId === id)) {
    return { success: false, error: 'Cannot delete category that has jobs. Please move or delete the jobs first.' };
  }

  updateDemoState({ categories: categories.filter((category) => category.id !== id) });
  return { success: true };
}

export function reorderCategories(ids: string[]) {
  const { categories } = getDemoState();
  updateDemoState({ categories: categories.map((category) => ({ ...category, order: ids.indexOf(category.id) + 1 })) });
}
