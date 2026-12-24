import { FileBadge, FlaskConical, Trophy, Users } from 'lucide-react';
import { useTranslations } from '../i18n/context';
import Reveal from './Reveal';

const ICONS = {
  trophy: { icon: Trophy, color: 'from-yellow-500 to-orange-600' },
  certificate: { icon: FileBadge, color: 'from-blue-500 to-blue-600' },
  students: { icon: Users, color: 'from-purple-500 to-purple-600' },
  research: { icon: FlaskConical, color: 'from-green-500 to-green-600' },
};

export default function Achievements() {
  const t = useTranslations().achievements;

  return (
    <section id="achievements" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-slate-100">{t.title}</h2>
          <div className="code-lines w-24 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto">{t.subtitle}</p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {t.items.map(({ icon, title, period, description }) => {
            const { icon: Icon, color } = ICONS[icon];
            return (
              <Reveal key={title} className="flex items-start gap-4 bg-slate-700 p-6 rounded-xl border border-slate-600">
                <div className={`bg-gradient-to-br ${color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-mono text-blue-300">{period}</span>
                  <h3 className="font-semibold text-lg text-slate-100 mb-2">{title}</h3>
                  <p className="text-slate-300">{description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
