import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { translations } from '../translations';

const t = translations.nav;

const LINKS = [
  { id: 'home', label: t.home },
  { id: 'about', label: t.about },
  { id: 'journey', label: t.journey },
  { id: 'projects', label: t.projects },
  { id: 'skills', label: t.skills },
  { id: 'contact', label: t.contact },
];

const SECTION_IDS = LINKS.map((link) => link.id);

export default function Navbar() {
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
          <div className="hidden md:flex space-x-8">
            {LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`nav-link text-slate-300 hover:text-blue-400 ${active === id ? 'active' : ''}`}
              >
                {label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="md:hidden text-slate-300 flex-shrink-0 p-2"
            aria-label={isOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isOpen}
            aria-controls="mobileMenu"
            onClick={() => setIsOpen((open) => !open)}
          >
            <MenuIcon className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div id="mobileMenu" className={`${isOpen ? '' : 'hidden'} md:hidden mt-4 pb-4 overflow-hidden`}>
          <div className="flex flex-col space-y-3">
            {LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`${active === id ? 'text-blue-400' : 'text-slate-300'} hover:text-blue-400 py-2 px-3 rounded transition-colors`}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
