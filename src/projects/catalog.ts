import { photoProjects } from "./photo-projects";
import {canonicalExperiment} from "../experiments/routes";
import type { Lang } from "../i18n";
export type ProjectCategory = "robotics" | "digital" | "energy" | "applied";
export type ProjectStatus = "idea" | "available" | "prototype";
export interface ProjectTranslation {
 photoAlt?: string;
 title: string; intro: string; problem: string; goal: string; steps: string[];
 connection: string; tools: string[]; phases: string[]; verification: string;
 expected: string; limits: string; safety?: string; tags: string[];
}
export interface Project {
 photo?: {src:string;thumbnail:string;width:number;height:number;source:string};
 action?: "experiments";
 id: string; category: ProjectCategory; status: ProjectStatus;
 difficulty: "beginner" | "intermediate"; relatedExperiments: number[];
 translations: Record<Lang, ProjectTranslation>;
}
export const projects: Project[] = [...photoProjects];
export const projectCategories: ProjectCategory[] = [...new Set(projects.map(p => p.category))];
export function searchProjects(category: string, search: string): Project[] {
 const query = search.trim().normalize("NFKC").toLocaleLowerCase();
 return projects.filter(p => (category === "all" || p.category === category) &&
  Object.values(p.translations).some(v => [v.title, v.intro, ...v.tags].join(" ").normalize("NFKC").toLocaleLowerCase().includes(query)));
}

for(const project of projects)project.relatedExperiments=[...new Set(project.relatedExperiments.map(canonicalExperiment))];
