import { getDemoState, updateDemoState } from '@/demo/store';
import { ActionResult } from '@/types/action-result';

export async function updateProfileAction(formData: FormData): Promise<ActionResult> {
  const firstName = formData.get('firstName')?.toString();
  const lastName = formData.get('lastName')?.toString();
  const role = formData.get('role')?.toString();

  if (!firstName || !lastName || !role) {
    return { success: false, error: 'First name, last name, and role are required' };
  }

  updateDemoState({ profile: { ...getDemoState().profile, firstName, lastName, role } });
  return { success: true };
}

export async function updateSharedBoardAction(formData: FormData): Promise<ActionResult> {
  const enabled = formData.get('sharingEnabled') === 'true';
  const linkToken = formData.get('urlToken')?.toString() ?? '';

  if (!linkToken && enabled) {
    return { success: false, error: 'URL is required when sharing is enabled' };
  }

  updateDemoState({ sharedBoard: { enabled, linkToken } });
  return { success: true };
}
