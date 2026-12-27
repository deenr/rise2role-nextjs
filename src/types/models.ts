export interface jobCategory {
  id: string;
  name: string;
  order: number;
  hexColor: string;
}

export interface jobApplication {
  id: string;
  categoryId: string;
  jobTitle: string;
  companyName: string;
  companySize: string | null;
  companyIndustry: string | null;
  location: string | null;
  workModel: string | null;
  skills: string[];
  jobUrl: string;
}

export interface userProfile {
  email: string;
  firstName: string | null;
  lastName: string | null;
  role: string | null;
}

export interface sharedBoardLink {
  linkToken: string;
  enabled: boolean;
}
