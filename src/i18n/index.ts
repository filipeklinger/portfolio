import { en } from './en';
import { pt, type Translations } from './pt';

export type Locale = 'pt' | 'en';

export const LOCALES: Locale[] = ['pt', 'en'];

/** Código do idioma usado em `<html lang>` e `hreflang`. */
export const HTML_LANG: Record<Locale, string> = { pt: 'pt-BR', en: 'en' };

export const translations: Record<Locale, Translations> = { pt, en };
