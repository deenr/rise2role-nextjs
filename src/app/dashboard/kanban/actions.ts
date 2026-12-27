import { getDemoState, updateDemoState } from '@/demo/store';
import { ActionResult } from '@/types/action-result';
import { jobApplicationSchema } from '@/types/job-application';
import { jobApplication } from '@/types/models';

export async function createJobApplication(formData: FormData): Promise<ActionResult> {
  const parsedData = jobApplicationSchema.safeParse({
    companySize: null,
    companyIndustry: null,
    location: null,
    workModel: null,
    ...Object.fromEntries(formData),
    skills: formData.get('skills')?.toString().split(',').filter(Boolean)
  });
  if (!parsedData.success) {
    return { success: false, error: parsedData.error.issues[0].message };
  }

  updateDemoState({ applications: [...getDemoState().applications, { id: crypto.randomUUID(), ...parsedData.data }] });
  return { success: true };
}

export async function updateJobApplication(data: jobApplication): Promise<ActionResult> {
  const parsedData = jobApplicationSchema.safeParse(data);
  if (!parsedData.success) {
    return { success: false, error: parsedData.error.issues[0].message };
  }

  const { applications } = getDemoState();
  updateDemoState({ applications: applications.map((application) => (application.id === data.id ? { id: data.id, ...parsedData.data } : application)) });
  return { success: true };
}

/** Drops an application onto a column (to the end of it) or onto another application (into its place). */
export function moveJobApplication(id: string, overId: string) {
  const { applications } = getDemoState();
  const from = applications.findIndex((application) => application.id === id);
  if (from === -1) return;

  const next = [...applications];
  const [moved] = next.splice(from, 1);
  const to = applications.findIndex((application) => application.id === overId);

  if (to === -1) {
    next.push({ ...moved, categoryId: overId });
  } else {
    next.splice(to, 0, { ...moved, categoryId: applications[to].categoryId });
  }
  updateDemoState({ applications: next });
}

export async function deleteJobApplication(formData: FormData): Promise<ActionResult> {
  const id = formData.get('id');
  updateDemoState({ applications: getDemoState().applications.filter((application) => application.id !== id) });
  return { success: true };
}
