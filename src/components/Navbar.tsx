import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTranslations } from '../i18n/context';
import LanguageSwitch from './LanguageSwitch';

const SECTION_IDS = ['home', 'about', 'journey', 'projects', 'skills', 'contact'] as const;

export default function Navbar() {
  const t = useTranslations().nav;
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const MenuIcon = isOpen ? X : Menu;

  return (
    <nav className="fixed top-0 w-full bg-slate-800/90 backdrop-blur-md z-50 border-b border-slate-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-lg sm:text-xl font-bold text-slate-100 truncate">
            <span className="text-blue-400">&lt;</span>Filipe Klinger<span className="text-blue-400">/&gt;</span>
          </div>
          <div className="hidden lg:flex items-center space-x-8">
            {SECTION_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`nav-link text-slate-300 hover:text-blue-400 ${active === id ? 'active' : ''}`}
              >
                {t[id]}
              </a>
            ))}
            <LanguageSwitch />
          </div>
          <div className="lg:hidden flex items-center gap-3 flex-shrink-0">
            <LanguageSwitch />
            <button
              type="button"
              className="text-slate-300 p-2"
              aria-label={isOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isOpen}
              aria-controls="mobileMenu"
              onClick={() => setIsOpen((open) => !open)}
            >
              <MenuIcon className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div id="mobileMenu" className={`${isOpen ? '' : 'hidden'} lg:hidden mt-4 pb-4 overflow-hidden`}>
          <div className="flex flex-col space-y-3">
            {SECTION_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`${active === id ? 'text-blue-400' : 'text-slate-300'} hover:text-blue-400 py-2 px-3 rounded transition-colors`}
                onClick={() => setIsOpen(false)}
              >
                {t[id]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
