import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Ano atual. O HTML é gerado no build, então a hidratação usa o ano do build e
 * o valor é atualizado em seguida, sem divergência entre servidor e cliente.
 */
export function useCurrentYear() {
  return useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => __BUILD_YEAR__);
}
