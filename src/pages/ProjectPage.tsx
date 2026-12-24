import { ArrowLeft } from 'lucide-react';
import CaseStudyContent from '../components/CaseStudyContent';
import PageLayout from '../components/PageLayout';
import type { Project } from '../data/projects';
import { translations } from '../translations';

const t = translations.projectPage;

/** Página própria do projeto, para quem chega direto pelo link. */
export default function ProjectPage({ project }: { project: Project }) {
  return (
    <PageLayout>
      <a href="/#projects" className="inline-flex items-center text-blue-400 hover:text-blue-300 font-semibold mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" /> {t.backToProjects}
      </a>
      <article className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <CaseStudyContent project={project} titleTag="h1" />
      </article>
      <div className="text-center mt-10">
        <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
          {t.contact}
        </a>
      </div>
    </PageLayout>
  );
}
