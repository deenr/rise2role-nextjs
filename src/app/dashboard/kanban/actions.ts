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

export function setJobApplications(applications: jobApplication[]) {
  updateDemoState({ applications });
}

export async function deleteJobApplication(formData: FormData): Promise<ActionResult> {
  const id = formData.get('id');
  updateDemoState({ applications: getDemoState().applications.filter((application) => application.id !== id) });
  return { success: true };
}
