import type { Necesidad } from './types';

/** Se pueden elegir varias áreas; "no estoy seguro" siempre es una opción exclusiva. */
export function alternarNecesidad(actuales: readonly Necesidad[], id: Necesidad): Necesidad[] {
  if (actuales.includes(id)) return actuales.filter((item) => item !== id);
  if (id === 'orientacion') return ['orientacion'];
  return [...actuales.filter((item) => item !== 'orientacion'), id];
}
