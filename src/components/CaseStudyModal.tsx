import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Check, CircleCheck, Cloud, Database, FolderOpen, Laptop, Server, Settings, UserRound, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { translations } from '../translations';
import { ACCENTS } from './accents';

const t = translations.caseStudy;
const TITLE_ID = 'case-study-title';

interface CaseStudyModalProps {
  project: Project;
  /** Deve ser estável (useCallback): o foco é reiniciado quando ela muda. */
  onClose: () => void;
}

/** Seção com título e barra de destaque à esquerda, no estilo do site. */
function Section({ title, bar, children }: { title: string; bar: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="flex items-center gap-3 text-2xl font-bold text-slate-800 mb-5">
        <span className={`inline-block w-1.5 h-7 rounded-full ${bar}`}></span>
        {title}
      </h3>
      {children}
    </section>
  );
}

/** Seção de texto corrido; não renderiza nada quando não há conteúdo. */
function TextSection({ title, bar, text }: { title: string; bar: string; text?: string }) {
  if (!text) return null;
  return (
    <Section title={title} bar={bar}>
      <div className="text-slate-600 leading-relaxed space-y-4">
        {text.split('\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </Section>
  );
}

/** Estudo de caso de um projeto. Monte o componente para abrir o modal. */
export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [onClose]);

  // Mantém o Tab circulando dentro do modal.
  const trapFocus = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]');
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const {
    title, subtitle, technologies, role, type, status, overview, context, challenge,
    myRole = [], solution, results, features, techCategories = {}, gallery = [], image, icon: Icon,
  } = project;
  const accent = ACCENTS[project.accent];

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

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={TITLE_ID}
        onKeyDown={trapFocus}
        className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-slideUp"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={translations.buttons.close}
          className="absolute top-4 right-4 z-20 bg-white text-slate-600 hover:text-slate-900 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-xl ring-1 ring-slate-200 hover:scale-105"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Área rolável, focável para permitir rolagem pelo teclado */}
        <div className="flex-1 overflow-y-auto focus:outline-none" tabIndex={0} role="group" aria-labelledby={TITLE_ID}>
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
                <h2 id={TITLE_ID} className="text-2xl sm:text-3xl font-bold text-slate-800 leading-tight">{title}</h2>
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
            <TextSection title={t.overview} bar={accent.bar} text={overview} />
            <TextSection title={t.context} bar={accent.bar} text={context} />
            <TextSection title={t.challenge} bar={accent.bar} text={challenge} />

            {myRole.length > 0 && (
              <Section title={t.myRole} bar={accent.bar}>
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

            <TextSection title={t.solution} bar={accent.bar} text={solution} />
            <TextSection title={t.results} bar={accent.bar} text={results} />

            {features.length > 0 && (
              <Section title={t.featuresTitle} bar={accent.bar}>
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
              <Section title={t.technologies} bar={accent.bar}>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {techGroups.map(({ label, items, icon: GroupIcon, color }) => (
                    <div key={label} className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                      <h4 className="font-semibold text-lg mb-3 flex items-center gap-2 text-slate-800">
                        <GroupIcon className={`w-5 h-5 ${color}`} aria-hidden="true" /> {label}
                      </h4>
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
              <Section title={t.gallery} bar={accent.bar}>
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
        </div>
      </div>
    </div>,
    document.body,
  );
}
