# Experiencia del emprendedor

## Propósito y alcance

Facilitar que una persona con poca experiencia tecnológica comience a usar 360Emprendimiento y tenga una ruta práctica de mejora. El punto de partida es una entrevista **simulada** con el propietario de una panadería-cafetería que administra el negocio en un cuaderno. La demo compartida del equipo se mantiene como Coffee Book, sin alterar sus datos generales.

El módulo no registra ventas, gastos ni inventario por su cuenta: orienta al usuario a las áreas que ya desarrollan los responsables. La ruta es una sugerencia determinista en función del perfil y las necesidades declaradas, no un análisis de IA ni un diagnóstico financiero.

## Flujo y condiciones

1. **Configuración:** el nombre debe contener caracteres distintos de espacios; se elige uno de cinco rubros y una forma de administración. El ejemplo Coffee Book permite probarlo.
2. **Diagnóstico:** se seleccionan una o más necesidades. «Aún no sé por dónde empezar» excluye las otras opciones. No se continúa sin selección.
3. **Ruta:** se genera una secuencia sin duplicados y con ejemplos adaptados al rubro. Si se administra en cuaderno o no hay registros, Finanzas se coloca primero. Si no hay una prioridad clara, se orienta hacia Finanzas, Ventas y Asesor 360.
4. **Acompañamiento:** se presentan guías de tres acciones; el usuario confirma o desmarca cada paso. El avance se calcula a partir de los elementos activos. Puede regresar y modificar prioridades.

El nombre, las respuestas y el avance viven en memoria mientras el módulo está montado. No se guardan en una base de datos ni se modifican los mocks. Al cambiar el nombre o el rubro se reinicia el avance; al cambiar prioridades, el cálculo considera solo la ruta vigente. Las acciones se confirman manualmente, no se verifican automáticamente en otros módulos.

## Cómo está construido (leer en este orden)

| Archivo | Responsabilidad |
| --- | --- |
| `types.ts` | Tipos de rubro, administración, necesidades y perfil; valida cuándo un perfil está completo. |
| `ChoiceCard.tsx` | Componente específico reutilizado en los cuestionarios; recibe sus props y no guarda el estado. |
| `ConfiguracionScreen.tsx` | Presentación de los campos y opciones; delega los cambios al padre. |
| `diagnostico.ts` | Regla pura de selección múltiple, sin mutación del arreglo. |
| `DiagnosticoScreen.tsx` | Presenta necesidades y notifica al contenedor qué opción se pulsó. |
| `ruta.ts` | Genera pasos y ejemplos según rubro; calcula progreso. |
| `RutaScreen.tsx` | Renderiza el resultado de la regla y permite comenzar o editar. |
| `AcompanamientoScreen.tsx` | Muestra el progreso y guías; el estado local de expansión solo controla qué guía se muestra. |
| `ExperienciaModulo.tsx` | Contenedor: conserva el estado del flujo, coordina pantallas y transmite callbacks. |
| `index.ts` | Punto de entrada público para el integrador. |
| `tests/logica.test.cjs` | Ocho pruebas automatizadas de las reglas de negocio. |

### Conceptos que debes comprender para defender el código

- **Props:** cuando una pantalla recibe `perfil`, solo recibe una descripción del estado actual. Cuando llama `onChange({...perfil, nombre})`, genera una copia, cambia el nombre y se lo comunica al padre.
- **Estado:** en `ExperienciaModulo`, `useState` mantiene perfil, necesidades, vista y acciones completadas. Ese es el origen de verdad para las respuestas compartidas.
- **Eventos:** `ChoiceCard` ejecuta el callback que le pasa la pantalla. El componente no conoce las reglas de diagnóstico ni el siguiente paso.
- **Renderizado declarativo:** la vista se construye con `map`, condiciones y propiedades; al actualizar un estado React vuelve a calcular qué mostrar.
- **Validación:** `perfilValido` es un guard de TypeScript. Tras verificar las tres respuestas, el perfil se puede tratar como `PerfilCompleto` y se elimina la necesidad de forzar tipos.
- **Reglas puras:** `generarRuta` recibe datos y devuelve pasos. No usa React, navegación, red ni almacenamiento, por lo que se puede probar sin un dispositivo.
- **Progreso derivado:** `calcularAvance` cuenta pasos que pertenecen a la ruta vigente. No guardamos un porcentaje separado que pueda quedar desactualizado.
- **Atomic Design:** se reutilizan `AppText`, `Button`, `Badge`, `ProgressBar`, `Surface`, `FormField`, `SectionHeading`, `ModuleHeader` y `ScreenContainer`. `ChoiceCard` permanece dentro del módulo porque es específica de los cuestionarios.
- **Línea gráfica:** el color del área y los tokens de estilo provienen de `src/theme.js`. No se cambian los estilos ni dependencias compartidas.

## Integración

El módulo expone un componente independiente. El inicio general y la decisión de cuándo mostrar el onboarding son responsabilidad del integrador. Una ruta de Expo Router puede importar:

```tsx
export { default } from '@/screens/experiencia';
```

Si el integrador dispone de las rutas oficiales, puede pasar `alVolver` y `onOpenModule(area)` para regresar o abrir el módulo correspondiente. Los ids válidos son `ventas`, `finanzas`, `stock`, `posicionamiento`, `rrhh`, `asesor`. Si no se pasa el segundo callback, se ocultan los botones de acceso a otras áreas, pero las guías y el seguimiento funcionan completos.

No se agregan rutas de forma unilateral. Los cuatro pasos son vistas de un mismo flujo, utilizando estado local, no cuatro rutas globales. El integrador podrá montar el componente en la navegación de Expo Router según el contrato acordado.

## Pruebas

Con Node 24 (sin instalar dependencias de prueba):

```powershell
node --experimental-strip-types --test src/screens/experiencia/tests/logica.test.cjs
```

Casos manuales para móvil y web:

- Formulario vacío: Continuar deshabilitado.
- Cargar Coffee Book; elegir "Vender más" y "Controlar mis productos"; aparece Finanzas antes de Ventas y Stock.
- Cambiar rubro a Servicios y revisar ejemplos de la guía.
- Marcar y desmarcar una acción; comprobar porcentaje.
- Volver al diagnóstico, elegir "Aún no sé por dónde empezar" y comprobar que las otras necesidades se quitan.
- Revisar lectura, desplazamiento, teclado y controles con accesibilidad en pantalla pequeña.

El lint del módulo y la exportación web aislada se verifican sin agregar dependencias. La comprobación general de TypeScript del repositorio tiene dos errores preexistentes de importación CSS en archivos de la plantilla Expo; el módulo pasa con una declaración temporal. La validación visual y del flujo en el dispositivo queda pendiente.
