# Biblioteca de componentes compartidos

Base inicial para 360Emprendimiento. Mantiene los colores, espacios, radios y tamaños de texto de `src/theme.js`. Inspirada en la navegación por tarjetas, listas de opciones y cabeceras de módulos de la [demo del Ing. Diego](https://diegofrans2024.github.io/360Emprendimiento/), con una implementación modular propia, sin modificar la navegación existente.

## Atomic Design

| Nivel | Componente | Uso |
| --- | --- | --- |
| Átomo | AppText | Títulos, texto, métricas y texto auxiliar |
| Átomo | AppIcon | Símbolo semántico en iOS, Android y web |
| Átomo | Button | Acción principal, secundaria, contorno o peligro |
| Átomo | Input | Entrada de texto y estado inválido |
| Átomo | Badge | Estado con etiqueta y acento |
| Átomo | Surface | Tarjeta o panel común |
| Átomo | ProgressBar | Progreso de 0 a 100 |
| Molécula | FormField | Etiqueta, entrada y ayuda/error |
| Molécula | MenuItem | Fila reutilizable para menús y herramientas |
| Molécula | ModuleTile | Botón/tarjeta de acceso a un módulo |
| Molécula | KpiCard | Indicador, detalle y tendencia |
| Molécula | AdvisorNote | Consejo con acción opcional |
| Molécula | SectionHeading | Título y descripción de sección |
| Organismo | ModuleHeader | Cabecera y regreso opcional |
| Organismo | ModuleMenu | Lista de herramientas o rejilla de módulos |
| Organismo | BottomNavigation | Barra presentacional con acción central opcional |
| Plantilla | ScreenContainer | Contenedor adaptable, área segura y desplazamiento |

Las páginas son las pantallas reales de cada área en `src/screens/<area>/`. No duplicar rutas ni componentes existentes. La integración de las rutas en `src/app/` corresponde al integrador.

## Ejemplo de uso

```tsx
import { colors } from '@/theme';
import { Button } from '@/components/atoms';
import { KpiCard, AdvisorNote } from '@/components/molecules';
import { ModuleHeader, ModuleMenu } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';

export function Ejemplo({ onBack, onOpenSales }: {
  onBack: () => void;
  onOpenSales: () => void;
}) {
  const icon = { ios: 'chart.line.uptrend.xyaxis', android: 'monitoring' } as const;
  return (
    <ScreenContainer>
      <ModuleHeader title="Ventas" description="Gestiona tus ventas"
        accent={colors.ventas} icon={icon} onBack={onBack} />
      <KpiCard label="Ingresos" value="$48.250" accent={colors.ventas} />
      <ModuleMenu title="Herramientas" items={[
        { id: 'ventas', title: 'Registrar venta', description: 'Añade un movimiento',
          icon, onPress: onOpenSales, accent: colors.ventas },
      ]} />
      <AdvisorNote message="Registra las ventas del día." />
      <Button label="Continuar" onPress={onOpenSales} />
    </ScreenContainer>
  );
}
```

Para el inicio general, `ModuleMenu` también acepta `layout="grid"` con tarjetas de acceso, que reciben el color e icono de cada área y un callback. No se crean rutas desde la biblioteca. Cada área aporta sus callbacks, y puede utilizar sus componentes especializados sin modificar los compartidos.

## Convenciones

- Importar los tokens de `@/theme`. No redefinir la paleta ni instalar librerías de iconos adicionales.
- Iconos: utilizar el par iOS/Android de expo-symbols (Android se reutiliza en web).
- No añadir botones sin una acción: `MenuItem` puede ser informativo si no tiene callback, y los componentes accionables reciben funciones desde la pantalla.
- Mantener etiquetas de accesibilidad, estados de selección/deshabilitado, tamaños táctiles y texto legible. Probar anchos pequeños y web.
- Los datos siguen perteneciendo a cada módulo o a `src/data/mockData.js`. La biblioteca no guarda datos ni conoce las rutas.
- Si hace falta un componente nuevo de uso general, proponerlo por PR y evitar cambios incompatibles en sus props.
- La navegación existente, los datos, las dependencias y las pantallas de las áreas no se modifican con esta biblioteca.
