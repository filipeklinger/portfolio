import type { Locale } from '../i18n';
import { projectsPt, type Project } from './projects';
import { projectsEn } from './projects.en';

export type { Accent, Project } from './projects';

const PROJECTS: Record<Locale, Project[]> = {
  pt: projectsPt,
  en: projectsPt.map((project) => {
    const text = projectsEn[project.id];
    if (!text) throw new Error(`Projeto sem tradução em projects.en.ts: ${project.id}`);
    // Descarta os textos em português, para não misturar idiomas se faltar algum
    const { id, icon, accent, technologies, image, techCategories } = project;
    return { id, icon, accent, technologies, image, techCategories, ...text };
  }),
};

export const getProjects = (locale: Locale) => PROJECTS[locale];
