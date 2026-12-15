// Contratos de datos del módulo: la UI no tiene que adivinar las opciones válidas.
export type Rubro = 'alimentos' | 'comercio' | 'servicios' | 'produccion' | 'otro';
export type Gestion = 'cuaderno' | 'hoja-calculo' | 'aplicacion' | 'sin-registro';
export type Perfil = { nombre: string; rubro: Rubro | null; gestion: Gestion | null };
export type PerfilCompleto = { nombre: string; rubro: Rubro; gestion: Gestion };

export function perfilValido(perfil: Perfil): perfil is PerfilCompleto {
  return perfil.nombre.trim().length > 0 && perfil.rubro !== null && perfil.gestion !== null;
}

export type Area = 'ventas' | 'finanzas' | 'stock' | 'posicionamiento' | 'rrhh' | 'asesor';
export type Necesidad = Exclude<Area, 'asesor'> | 'orientacion';
