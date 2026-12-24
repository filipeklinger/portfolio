import { FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { useLocale, useTranslations } from '../i18n/context';
import { CV_PATH } from '../site';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';

const BLUE = { box: 'bg-blue-600 group-hover:bg-blue-500', text: 'group-hover:text-blue-400' };
const GREEN = { box: 'bg-green-600 group-hover:bg-green-500', text: 'group-hover:text-green-400' };

export default function Contact() {
  const t = useTranslations().contact;
  const cvPath = CV_PATH[useLocale()];

  const links = [
    { label: t.emailLabel, value: 'filipeklinger@gmail.com', href: 'mailto:filipeklinger@gmail.com', icon: Mail, color: BLUE },
    { label: t.linkedinLabel, value: 'linkedin.com/in/filipeklinger', href: 'https://linkedin.com/in/filipeklinger', icon: Linkedin, color: BLUE },
    { label: t.githubLabel, value: 'github.com/filipeklinger', href: 'https://github.com/filipeklinger', icon: Github, color: BLUE },
    {
      label: t.whatsappLabel,
      value: t.phone,
      href: `https://wa.me/5521972935253?text=${encodeURIComponent(t.whatsappMessage)}`,
      icon: WhatsAppIcon,
      color: GREEN,
    },
    { label: t.cvLabel, value: t.cvDescription, href: cvPath, icon: FileDown, color: BLUE },
  ];

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-blue-400">&lt;</span>{t.title}<span className="text-blue-400">/&gt;</span>
          </h2>
          <div className="code-lines w-24 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto">{t.subtitle}</p>
        </Reveal>

        <div className="max-w-96 mx-auto flex">
          <Reveal>
            <h3 className="text-2xl font-bold mb-6">{t.contactTitle}</h3>
            <div className="space-y-6">
              {links.map(({ label, value, href, icon: Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  download={href === cvPath || undefined}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="flex items-center space-x-4 hover:bg-slate-700/50 p-3 rounded-lg transition-colors group"
                >
                  <div className={`${color.box} w-12 h-12 rounded-lg flex items-center justify-center transition-colors`}>
                    <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold">{label}</div>
                    <div className={`text-slate-300 ${color.text} transition-colors`}>{value}</div>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
