import { CASE_STUDIES } from "../../pages/projects/projects.constants";
import type { Project } from "./featured-projects.types";

const FEATURED_PROJECT_SLUGS = [
  "eimb",
  "techmindsverse-os",
  "p2p-pay",
  "pbos",
  "techmindsverse-website",
  "kenlight-mercy",
] as const;

export const FLAGSHIP_AND_CLIENT_PROJECTS: Project[] =
  FEATURED_PROJECT_SLUGS.map((slug) => {
    const project = CASE_STUDIES.find((item) => item.slug === slug);

    if (!project) {
      throw new Error(`Featured project "${slug}" was not found.`);
    }

    return {
      slug: project.slug,
      name: project.title,
      isFlagship: project.category === "featured",
      category: project.industry ?? project.category,
      status: project.status ?? "Completed",
      role: project.role.join(" · "),
      description:
        project.overview.split(/(?<=[.!?])\s/)[0] ??
        project.overview,
      techStack: project.technologies ?? [],
      coverImage:
        project.coverImage ?? "/images/projects/eimb/cover.webp",
    };
  });

export const LEARNING_ARCHIVE_PROJECTS: Project[] = [];