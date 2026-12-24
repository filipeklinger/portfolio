import { useEffect, useState } from 'react';

/** Distância do topo (px) em que uma seção passa a ser considerada ativa. */
const OFFSET = 200;

/**
 * Retorna o id da seção visível conforme o scroll. `ids` deve seguir a ordem
 * da página e ser uma referência estável (constante de módulo).
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const update = () => {
      let current = ids[0];
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - OFFSET) current = id;
      }
      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [ids]);

  return active;
}
