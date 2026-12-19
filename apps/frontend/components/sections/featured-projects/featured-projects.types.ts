export type ProjectStatus = string;

export type ProjectCategory = string;

export interface Project {
  slug: string;
  name: string;
  isFlagship: boolean;
  category: ProjectCategory;
  status: ProjectStatus;
  role: string;
  description: string;
  techStack: string[];
  coverImage: string;
}