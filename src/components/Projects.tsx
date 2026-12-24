import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { getProjects, type Project } from '../data';
import { projectPath } from '../routes';
import { useLocale, useTranslations } from '../i18n/context';
import { ACCENTS } from './accents';
import CaseStudyModal from './CaseStudyModal';
import Reveal from './Reveal';

interface ProjectsProps {
  /** Projeto aberto no modal, se houver. */
  selected: Project | null;
  onOpen: (project: Project) => void;
  onClose: () => void;
}

export default function Projects({ selected, onOpen, onClose }: ProjectsProps) {
  const locale = useLocale();
  const t = useTranslations().projects;
  const projects = getProjects(locale);

  const handleClick = (event: MouseEvent, project: Project) => {
    // Ctrl/Cmd/Shift + clique seguem o link normalmente (nova aba ou janela)
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpen(project);
  };

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-slate-100">
            {t.title}
          </h2>
          <div className="code-lines w-24 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((project) => {
            const { id, title, summary, technologies, icon: Icon } = project;
            const accent = ACCENTS[project.accent];

            return (
              <Reveal key={id} className="project-card rounded-2xl p-6 border border-slate-700 md:last:odd:col-span-2">
                <div className={`${accent.icon} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-100">{title}</h3>
                <p className="text-slate-300 mb-4">{summary}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {technologies.map((tech) => (
                    <span key={tech} className={`${accent.pill} px-3 py-1 rounded-full text-sm`}>{tech}</span>
                  ))}
                </div>
                <a
                  href={projectPath(project, locale)}
                  onClick={(event) => handleClick(event, project)}
                  aria-label={`${t.caseStudy}: ${title}`}
                  className={`${accent.link} font-semibold inline-flex items-center`}
                >
                  {t.caseStudy} <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>

      {selected && <CaseStudyModal project={selected} onClose={onClose} />}
    </section>
  );
}
