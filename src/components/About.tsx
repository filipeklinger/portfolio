import { Code } from 'lucide-react';
import { useCurrentYear } from '../hooks/useCurrentYear';
import { translations } from '../translations';
import Reveal from './Reveal';

/** Início da carreira: 1º de janeiro de 2019. */
const CAREER_START_YEAR = 2019;

export default function About() {
  const yearsOfExperience = useCurrentYear() - CAREER_START_YEAR;

  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-slate-100">
            {translations.about.title}
          </h2>
          <div className="code-lines w-24 mx-auto mb-8"></div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal className="min-w-0">
            <div className="tech-grid min-w-0 p-4 sm:p-8 rounded-2xl">
              <div className="min-w-0 bg-gradient-to-br from-slate-700 to-slate-600 p-4 sm:p-8 rounded-xl border border-slate-500">
                <Code className="w-16 h-16 text-blue-400 mb-4" aria-hidden="true" />
                <div className="space-y-4">
                  <div className="flex min-w-0 items-center space-x-2">
                    <div className="w-3 h-3 flex-shrink-0 bg-green-400 rounded-full"></div>
                    <span className="min-w-0 break-all text-sm font-mono text-slate-200">System.Architecture.Design()</span>
                  </div>
                  <div className="flex min-w-0 items-center space-x-2">
                    <div className="w-3 h-3 flex-shrink-0 bg-blue-400 rounded-full"></div>
                    <span className="min-w-0 break-all text-sm font-mono text-slate-200">Code.Quality.Optimize()</span>
                  </div>
                  <div className="flex min-w-0 items-center space-x-2">
                    <div className="w-3 h-3 flex-shrink-0 bg-purple-400 rounded-full"></div>
                    <span className="min-w-0 break-all text-sm font-mono text-slate-200">Team.Leadership.Execute()</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="min-w-0 w-full">
            <h3 className="text-xl sm:text-2xl font-bold mb-6 text-slate-100 break-words">
              {translations.about.roleTitle}
            </h3>
            <p className="text-base sm:text-lg text-slate-300 mb-6 leading-relaxed break-words px-0 sm:px-4">
              {translations.about.description1}
            </p>
            <p className="text-base sm:text-lg text-slate-300 mb-8 leading-relaxed break-words px-0 sm:px-4">
              {translations.about.description2}
            </p>
            <p className="text-base sm:text-lg text-slate-300 mb-8 leading-relaxed break-words px-0 sm:px-4">
              {translations.about.description3}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-400">20+</div>
                <div className="text-sm sm:text-base text-slate-300">{translations.about.projectsDelivered}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-blue-400">{yearsOfExperience}+</div>
                <div className="text-sm sm:text-base text-slate-300">{translations.about.yearsExperience}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
