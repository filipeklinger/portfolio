import type { Accent } from '../data/projects';

/**
 * Estilos por cor de destaque, compartilhados pelo card e pelo modal de cada
 * projeto. As classes são literais para que o Tailwind as encontre no build.
 */
export const ACCENTS: Record<Accent, { icon: string; bar: string; pill: string; link: string; gradient: string }> = {
  blue: {
    icon: 'bg-blue-600',
    bar: 'bg-blue-500',
    pill: 'bg-blue-100 text-blue-800',
    link: 'text-blue-400 hover:text-blue-300',
    gradient: 'from-blue-500 to-blue-700',
  },
  orange: {
    icon: 'bg-orange-600',
    bar: 'bg-orange-500',
    pill: 'bg-orange-100 text-orange-800',
    link: 'text-orange-400 hover:text-orange-300',
    gradient: 'from-orange-500 to-orange-700',
  },
  purple: {
    icon: 'bg-purple-600',
    bar: 'bg-purple-500',
    pill: 'bg-purple-100 text-purple-800',
    link: 'text-purple-400 hover:text-purple-300',
    gradient: 'from-purple-500 to-purple-700',
  },
  green: {
    icon: 'bg-green-600',
    bar: 'bg-green-500',
    pill: 'bg-green-100 text-green-800',
    link: 'text-green-400 hover:text-green-300',
    gradient: 'from-green-500 to-green-700',
  },
  pink: {
    icon: 'bg-pink-600',
    bar: 'bg-pink-500',
    pill: 'bg-pink-100 text-pink-800',
    link: 'text-pink-400 hover:text-pink-300',
    gradient: 'from-pink-500 to-pink-700',
  },
  teal: {
    icon: 'bg-teal-600',
    bar: 'bg-teal-500',
    pill: 'bg-teal-100 text-teal-800',
    link: 'text-teal-400 hover:text-teal-300',
    gradient: 'from-teal-500 to-teal-700',
  },
  indigo: {
    icon: 'bg-indigo-600',
    bar: 'bg-indigo-500',
    pill: 'bg-indigo-100 text-indigo-800',
    link: 'text-indigo-400 hover:text-indigo-300',
    gradient: 'from-indigo-500 to-indigo-700',
  },
};
