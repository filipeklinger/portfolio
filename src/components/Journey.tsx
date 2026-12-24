import { translations, type JourneyEvent } from '../translations';
import Reveal from './Reveal';

/** Descrição do evento, com o trecho `highlight` em negrito quando houver. */
function EventDescription({ description, highlight }: JourneyEvent) {
  if (!highlight) return description;
  const [before, after = ''] = description.split(highlight);
  return <>{before}<strong>{highlight}</strong>{after}</>;
}

export default function Journey() {
  return (
    <section id="journey" className="py-20 bg-slate-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-slate-100">
            <span className="text-blue-400">{translations.journey.titleHighlight}</span> {translations.journey.title}
          </h2>
          <div className="code-lines w-24 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto">
            {translations.journey.subtitle}
          </p>
        </Reveal>

        <div className="timeline">
          {translations.journey.events.map((event) => (
            <Reveal key={event.title} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true"></div>
              <div className="timeline-content">
                <span className="text-xs font-mono text-blue-400 mb-2 block">{event.year}</span>
                <div className="timeline-heading flex items-center gap-3 mb-3">
                  <div className="text-4xl" aria-hidden="true">{event.icon}</div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-100">{event.title}</h3>
                </div>
                <p className="text-sm md:text-base text-slate-300 leading-relaxed"><EventDescription {...event} /></p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
