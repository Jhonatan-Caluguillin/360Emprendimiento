# 360Emprendimiento

**Una app para que los emprendedores manejen todo su negocio en un solo lugar: ventas, posicionamiento, equipo, inventario y finanzas, con un Asesor 360 que les da consejos y alertas en lenguaje sencillo.**

Estamos construyendo una herramienta pensada para negocios pequeños que hoy llevan sus cuentas en papel, hojas de cálculo o aplicaciones separadas. Cada área del equipo propone soluciones viables, las probamos con emprendedores reales y las mostramos funcionando en React Native.

Universidad Central del Ecuador · Desarrollo de Aplicaciones Móviles

---

## Sobre el proyecto

Muchos emprendedores llevan sus ventas, redes sociales, equipo e inventario en herramientas separadas y no siempre tienen formación administrativa. Les cuesta saber cómo va su negocio y qué decisión tomar.

**360Emprendimiento** busca ser su asistente empresarial. La pregunta que guía al equipo es:

> ¿Qué puede hacer la app, en concreto, para que a este emprendedor le vaya bien?

## Objetivos

| Nivel | Objetivo |
|---|---|
| **Social** | Entender al emprendedor: conocer sus problemas reales hablando con al menos uno. |
| **Solución** | Proponer soluciones viables que un negocio pequeño pueda usar desde el primer día. |
| **Equipo** | Construir un solo producto: cada área aporta su parte y el integrador las une. |
| **Técnico** | Mostrarlo en la app: pantallas en React Native que funcionen en el teléfono y en la web. |

## Equipo

| # | Responsable | Área | Pregunta que resuelve | GitHub |
|---|---|---|---|---|
| 1 | Jhonatan Andrés Caluguillín Pulamarín | **Integrador** y presentación final | ¿Cómo se conectan los módulos para que el emprendedor tenga todo en un solo lugar? | [@Jhonatan-Caluguillin](https://github.com/Jhonatan-Caluguillin) |
| 2 | Damián Alejandro Quezada López | **Ventas** | ¿Cómo ayuda la app a vender más, cumplir metas y saber qué cliente o producto deja más ganancia? | [@Sliver9425](https://github.com/Sliver9425) |
| 3 | Luis Andrés Aucancela Morocho | **Posicionamiento** | ¿Cómo ayuda a darse a conocer, publicar mejor en redes y entender a la competencia? | [@AndyA14](https://github.com/AndyA14) |
| 4 | Abel Alexander López Ballesteros | **Recursos Humanos** | ¿Cómo ayuda a organizar y motivar a un equipo pequeño: horarios, tareas y pagos? | [@aalopezb](https://github.com/aalopezb) |
| 5 | Paúl Sebastián Benalcázar Bedón | **Stock** | ¿Cómo evita que el negocio se quede sin producto o compre de más? | _Pendiente_ |
| 6 | Karen Alejandra García Barragán | **Finanzas y reportes** | ¿Cómo ve el emprendedor si gana o pierde dinero y qué reportes le ayudan a decidir? | [@KarenGarciaDev](https://github.com/KarenGarciaDev) |
| 7 | Xavier Alejandro Andrade Coronado | **Asesor 360 (IA)** | ¿Qué consejos, alertas y oportunidades da el asesor usando la información de todas las áreas? | [@xaandrade](https://github.com/xaandrade) |
| 8 | Petter Alejandro Rodríguez Proaño | **Experiencia del emprendedor** | ¿Cómo empieza a usar la app sin complicarse y cómo aprende a mejorar su negocio? | [@Petterouski](https://github.com/Petterouski) |
| 9 | Steven Alexander Saragosin Robalino | Clientes y Fidelización | ¿Cómo ayuda la app a conocer a los clientes frecuentes, cobrar saldos pendientes y hacer que vuelvan a comprar? | @sssaragosin13 |

## Versión web

Demo de referencia del Ing.: https://diegofrans2024.github.io/360Emprendimiento/

Nuestra versión publicada: _(enlace pendiente)_

## Tecnologías

- [React Native](https://reactnative.dev/) con [Expo](https://expo.dev/)
- Expo Router (navegación)
- Datos de ejemplo simulados (negocio ficticio **Coffee Book**)
- GitHub Pages (versión web) · Jira (gestión de tareas)

## Cómo ejecutar el proyecto

**Requisitos:** [Node.js LTS](https://nodejs.org) y [Git](https://git-scm.com).

```bash
git clone https://github.com/Jhonatan-Caluguillin/360Emprendimiento.git
cd 360Emprendimiento
npm install
npx expo start
```

Con la terminal abierta:

- Presiona **`w`** para abrir la versión web.
- Escanea el **código QR** con la app **Expo Go** en tu teléfono (misma red Wi-Fi).

## Estructura del proyecto

```
360Emprendimiento/
├── src/
│   ├── theme.js             # Colores y estilos comunes
│   ├── data/
│   │   └── mockData.js      # Datos de ejemplo compartidos (Coffee Book)
│   ├── components/          # Componentes reutilizables (plantilla de módulo, etc.)
│   └── screens/
│       ├── ventas/
│       ├── posicionamiento/
│       ├── rrhh/
│       ├── stock/
│       ├── finanzas/
│       ├── asesor/
│       ├── experiencia/
│       └── fidelizacion/
└── README.md
```

> Cada responsable trabaja **solo en la carpeta de su área**. Si necesitas tocar navegación, tema o componentes comunes, avisa al integrador.

## Flujo de trabajo con Git

1. Clona el repositorio y ejecuta `npm install`.
2. Crea tu rama con el formato `area/descripcion`:
   ```bash
   git checkout -b ventas/pantalla-resumen
   ```
3. Trabaja **solo en tu carpeta** `src/screens/<tu-area>/`.
4. Tus datos de ejemplo van en `mockData.js`, dentro de **tu propia sección** (`ventas: {...}`, `stock: {...}`), para no pisarnos.
5. Haz commits pequeños y claros:
   ```bash
   git add .
   git commit -m "ventas: agrega pantalla de metas comerciales"
   git push -u origin ventas/pantalla-resumen
   ```
6. Abre un **Pull Request** hacia `main`. El integrador lo revisa y lo une.

**Reglas:**

- No subir directamente a `main`.
- No subir `node_modules` ni archivos de configuración personales.
- Antes de empezar a trabajar: `git pull origin main`.
- Dudas o conflictos: escribir al integrador antes de resolverlos a ciegas.

---

Universidad Central del Ecuador · Desarrollo de Aplicaciones Móviles · 2026
