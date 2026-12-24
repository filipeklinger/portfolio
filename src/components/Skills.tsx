import { Cloud, Database, Laptop, Server } from 'lucide-react';
import { useTranslations } from '../i18n/context';
import Reveal from './Reveal';

const DOT_COLORS = ['bg-blue-400', 'bg-green-400', 'bg-purple-400', 'bg-teal-400', 'bg-orange-400'];

export default function Skills() {
  const t = useTranslations().skills;

  const groups = [
    { title: t.frontendTitle, icon: Laptop, color: 'from-blue-500 to-blue-600', items: ['React', 'Angular', 'TypeScript', 'React Native', 'HTML + JS'] },
    { title: t.backendTitle, icon: Server, color: 'from-green-500 to-green-600', items: ['C# .NET', 'Entity Framework', 'Node.js', 'PHP'] },
    { title: t.databaseTitle, icon: Database, color: 'from-purple-500 to-purple-600', items: ['MySQL/MariaDB', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Redis'] },
    { title: t.cloudTitle, icon: Cloud, color: 'from-orange-500 to-orange-600', items: ['AWS (SQS, Lambda, EC2, S3)', 'Serverless', 'Docker', 'Azure DevOps'] },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-slate-100">
            <span className="text-blue-400">&lt;</span>{t.title}<span className="text-blue-400">/&gt;</span>
          </h2>
          <div className="code-lines w-24 mx-auto mb-8"></div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
          {groups.map(({ title, icon: Icon, color, items }) => (
            <Reveal key={title} className="text-center">
              <div className={`bg-gradient-to-br ${color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <Icon className="w-7 h-7 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-100">{title}</h3>
              <ul className="space-y-2 text-slate-300">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="text-2xl font-bold text-center mb-8 text-slate-100">{t.competenciesTitle}</h3>
          <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-6">
            {t.competencies.map(({ title, description }, index) => (
              <div key={title} className="w-full md:w-[calc(50%-0.75rem)] bg-slate-700 p-6 rounded-xl border border-slate-600">
                <div className="flex items-center mb-3">
                  <div className={`w-3 h-3 ${DOT_COLORS[index % DOT_COLORS.length]} rounded-full mr-3`}></div>
                  <span className="font-semibold text-lg text-slate-100">{title}</span>
                </div>
                <p className="text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
