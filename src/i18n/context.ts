import { createContext, useContext } from 'react';
import { translations, type Locale } from '.';
import type { Route } from '../routes';

/** Rota atual, de onde vem o idioma da página. */
export const RouteContext = createContext<Route>({ page: 'home', locale: 'pt' });

export const useRoute = () => useContext(RouteContext);
export const useLocale = (): Locale => useRoute().locale;
export const useTranslations = () => translations[useLocale()];
