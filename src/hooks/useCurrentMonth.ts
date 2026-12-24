import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** Mês corrido desde o ano 0, para comparar datas com uma conta simples. */
export const monthIndex = (year: number, month: number) => year * 12 + (month - 1);

const currentMonth = () => {
  const now = new Date();
  return monthIndex(now.getFullYear(), now.getMonth() + 1);
};

/**
 * Mês atual, como índice de `monthIndex`. O HTML é gerado no build, então a
 * hidratação usa o mês do build e o valor é atualizado em seguida, sem
 * divergência entre servidor e cliente.
 */
export function useCurrentMonth() {
  return useSyncExternalStore(subscribe, currentMonth, () => __BUILD_MONTH__);
}
