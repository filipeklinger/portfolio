import type { ReactNode } from 'react';
import { Check, CircleCheck, Cloud, Database, FolderOpen, Laptop, Server, Settings, UserRound } from 'lucide-react';
import type { Project } from '../data/projects';
import { translations } from '../translations';
import { ACCENTS } from './accents';

const t = translations.caseStudy;

interface CaseStudyContentProps {
  project: Project;
  titleId?: string;
  /** `h1` na página própria do projeto e `h2` no modal. */
  titleTag: 'h1' | 'h2';
}

interface SectionProps {
  title: string;
  bar: string;
  headingTag: 'h2' | 'h3';
}

/** Seção com título e barra de destaque à esquerda, no estilo do site. */
function Section({ title, bar, headingTag: HeadingTag, children }: SectionProps & { children: ReactNode }) {
  return (
    <section>
      <HeadingTag className="flex items-center gap-3 text-2xl font-bold text-slate-800 mb-5">
        <span className={`inline-block w-1.5 h-7 rounded-full ${bar}`}></span>
        {title}
      </HeadingTag>
      {children}
    </section>
  );
}

/** Seção de texto corrido; não renderiza nada quando não há conteúdo. */
function TextSection({ text, ...section }: SectionProps & { text?: string }) {
  if (!text) return null;
  return (
    <Section {...section}>
      <div className="text-slate-600 leading-relaxed space-y-4">
        {text.split('\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </Section>
  );
}

/** Conteúdo do estudo de caso, usado pelo modal e pela página do projeto. */
export default function CaseStudyContent({ project, titleId, titleTag: TitleTag }: CaseStudyContentProps) {
  const {
    title, subtitle, technologies, role, type, status, overview, context, challenge,
    myRole = [], solution, results, features, techCategories = {}, gallery = [], image, icon: Icon,
  } = project;
  const accent = ACCENTS[project.accent];
  const section = { bar: accent.bar, headingTag: TitleTag === 'h1' ? 'h2' : 'h3' } as const;
  const GroupTag = TitleTag === 'h1' ? 'h3' : 'h4';

  const badges = [
    { text: role, icon: UserRound, color: 'text-slate-400' },
    { text: type, icon: FolderOpen, color: 'text-slate-400' },
    { text: status, icon: CircleCheck, color: 'text-green-500' },
  ].filter((badge) => badge.text);

  const techGroups = [
    { items: techCategories.backend ?? [], label: 'Backend', icon: Server, color: 'text-purple-600' },
    { items: techCategories.frontend ?? [], label: 'Frontend', icon: Laptop, color: 'text-blue-600' },
    { items: techCategories.database ?? [], label: 'Banco de Dados', icon: Database, color: 'text-yellow-600' },
    { items: techCategories.cloud ?? [], label: 'Cloud', icon: Cloud, color: 'text-orange-600' },
    { items: techCategories.infrastructure ?? [], label: 'Infraestrutura', icon: Settings, color: 'text-teal-600' },
  ].filter((group) => group.items.length > 0);

  return (
    <>
      {/* Capa */}
      <div className="relative">
        {image ? (
          <img src={image} alt="" className="w-full h-56 sm:h-64 object-cover" />
        ) : (
          <div className={`w-full h-56 sm:h-64 bg-gradient-to-br ${accent.gradient} flex items-center justify-center`}>
            <Icon className="w-20 h-20 text-white opacity-90" aria-hidden="true" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
      </div>

      <div className="px-6 sm:px-8 -mt-12 relative z-10">
        <div className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-lg border border-slate-200">
          <div className={`${accent.icon} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
            <Icon className="w-6 h-6 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <TitleTag id={titleId} className="text-2xl sm:text-3xl font-bold text-slate-800 leading-tight">{title}</TitleTag>
            {subtitle && <p className="text-sm text-slate-500 mt-1 leading-snug">{subtitle}</p>}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {technologies.map((tech) => (
            <span key={tech} className={`${accent.pill} px-3 py-1 rounded-full text-sm font-medium`}>{tech}</span>
          ))}
        </div>

        {badges.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {badges.map(({ text, icon: BadgeIcon, color }) => (
              <span key={text} className="flex items-center gap-2 bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm">
                <BadgeIcon className={`w-4 h-4 ${color}`} aria-hidden="true" /> {text}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="px-6 sm:px-8 py-8 space-y-10">
        <TextSection title={t.overview} {...section} text={overview} />
        <TextSection title={t.context} {...section} text={context} />
        <TextSection title={t.challenge} {...section} text={challenge} />

        {myRole.length > 0 && (
          <Section title={t.myRole} {...section}>
            <ul className="grid sm:grid-cols-2 gap-3">
              {myRole.map((item) => (
                <li key={item} className="flex items-center bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" aria-hidden="true" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <TextSection title={t.solution} {...section} text={solution} />
        <TextSection title={t.results} {...section} text={results} />

        {features.length > 0 && (
          <Section title={t.featuresTitle} {...section}>
            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start text-slate-700">
                  <CircleCheck className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {techGroups.length > 0 && (
          <Section title={t.technologies} {...section}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {techGroups.map(({ label, items, icon: GroupIcon, color }) => (
                <div key={label} className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                  <GroupTag className="font-semibold text-lg mb-3 flex items-center gap-2 text-slate-800">
                    <GroupIcon className={`w-5 h-5 ${color}`} aria-hidden="true" /> {label}
                  </GroupTag>
                  <div className="flex flex-wrap gap-2">
                    {items.map((tech) => (
                      <span key={tech} className="bg-white px-3 py-1 rounded-full text-sm text-slate-700 border border-slate-200 shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {gallery.length > 0 && (
          <Section title={t.gallery} {...section}>
            <div className="grid sm:grid-cols-2 gap-4">
              {gallery.map((item) => (
                <figure key={item.caption} className="rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                  <img src={item.image} alt={item.caption} className="w-full h-48 object-cover" />
                  <figcaption className="p-3 bg-slate-50 text-center text-sm text-slate-600 border-t border-slate-200">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>
        )}
      </div>
    </>
  );
}
