import { useEffect, useRef, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { Project } from '../data';
import { useTranslations } from '../i18n/context';
import CaseStudyContent from './CaseStudyContent';

const TITLE_ID = 'case-study-title';

interface CaseStudyModalProps {
  project: Project;
  /** Deve ser estável (useCallback): o foco é reiniciado quando ela muda. */
  onClose: () => void;
}

/** Estudo de caso de um projeto. Monte o componente para abrir o modal. */
export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const t = useTranslations().buttons;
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
          aria-label={t.close}
          className="absolute top-4 right-4 z-20 bg-white text-slate-600 hover:text-slate-900 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-xl ring-1 ring-slate-200 hover:scale-105"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Área rolável, focável para permitir rolagem pelo teclado */}
        <div className="flex-1 overflow-y-auto focus:outline-none" tabIndex={0} role="group" aria-labelledby={TITLE_ID}>
          <CaseStudyContent project={project} titleId={TITLE_ID} titleTag="h2" />
        </div>
      </div>
    </div>,
    document.body,
  );
}
