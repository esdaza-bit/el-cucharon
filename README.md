# 🥄 El Cucharón — Recetas caseras y del mundo

Aplicación web interactiva hecha con **HTML5, CSS3 y JavaScript Vanilla** (sin librerías ni frameworks) para la práctica **M04 · Lenguajes de Marcas — ENDTERM** (La Salle FP).

- 🌐 **Web desplegada (Vercel):** https://el-cucharon.vercel.app
- 📦 **Repositorio (GitHub):** https://github.com/esdaza-bit/el-cucharon

![Inicio en escritorio](assets/capturas/01-inicio-escritorio.png)

---

## 1. Planificación

| Requisito | Respuesta |
|---|---|
| **Temática** | Recetario de cocina: recetas caseras españolas + buscador de recetas del mundo y planificador de menú semanal. |
| **Objetivo** | Permitir al usuario buscar y filtrar recetas en tiempo real, consultar su detalle (ingredientes y preparación), descubrir recetas internacionales a través de una API pública y organizar su menú semanal mediante un formulario. |
| **Target** | Estudiantes que se independizan, jóvenes adultos (18-35 años) y cualquier aficionado a la cocina casera que quiere ideas rápidas y organizarse la semana. |
| **Alcance** | Nacional (España) en el recetario de la casa, y global en la sección de recetas del mundo. |
| **Nombre del sitio** | El Cucharón |
| **Logo del sitio** | [`assets/logo.svg`](assets/logo.svg) — cucharón blanco sobre círculo naranja. |
| **Paleta de colores** | Primario **Deep Orange** `#E64A19` (oscuro `#BF360C`, claro `#FFCCBC`) · Secundario/acento **Light Green** `#689F38` (oscuro `#33691E`) · Texto `#212121` / `#616161` · Fondo `#FFFAF6` · Superficie `#FFFFFF`. Basada en materialpalette.com. Incluye variante de modo oscuro. |
| **Nombre y URL API externa** | **TheMealDB** (gratuita, sin clave) · `https://www.themealdb.com/api/json/v1/1/search.php?s={plato}` y `https://www.themealdb.com/api/json/v1/1/random.php` |
| **Tipografía principal** | **Poppins** (600/700) · H1: 32px (40px en escritorio), H2: 24px (28px en escritorio), H3: 18px. |
| **Tipografía secundaria** | **Open Sans** (400/600) · párrafo 16px (1rem), texto pequeño 14px. |
| **Repositorio GitHub** | https://github.com/esdaza-bit/el-cucharon |
| **Despliegue Vercel** | https://el-cucharon.vercel.app |

## 2. Bocetos (diseño previo)

| Móvil (Mobile-First) | Escritorio |
|---|---|
| ![Boceto móvil](assets/boceto-mobile.jpg) | ![Boceto escritorio](assets/boceto-desktop.jpg) |

## 3. Estructura del proyecto

```
/
├── index.html            Documento HTML principal
├── README.md             Esta documentación
├── css/
│   └── styles.css        Hoja de estilos (Mobile-First, Grid + Flexbox, variables)
├── js/
│   ├── data.js           Datos del recetario de la casa
│   └── main.js           Lógica: filtro, controles del DOM, API y formulario
└── assets/
    ├── logo.svg          Logo y favicon
    ├── hero-olla.svg     Ilustración de portada
    ├── boceto-mobile.jpg
    ├── boceto-desktop.jpg
    └── capturas/         Capturas usadas en este README
```

## 4. Funcionamiento de la web

### 4.1 Cabecera, navegación y accesibilidad
- Cabecera fija (`sticky`) con logo, menú y botones de ajuste de vista.
- **Indicador de ubicación:** el enlace de la sección visible se resalta automáticamente (IntersectionObserver).
- **Menú colapsable** en móvil con el botón ☰ (`aria-expanded`).
- **Modo oscuro/claro** (🌙/☀️) y **tamaño de letra** (A− / A+). Las preferencias se recuerdan con `localStorage`.

| Móvil | Menú desplegado | Modo oscuro + letra grande |
|---|---|---|
| ![Móvil](assets/capturas/10-movil.png) | ![Menú móvil](assets/capturas/11-movil-menu.png) | ![Modo oscuro](assets/capturas/09-modo-oscuro.png) |

### 4.2 Recetario de la casa — buscador y filtro en tiempo real
Buscador por nombre **o ingrediente** (ignora mayúsculas y tildes), filtro por categoría, por dificultad (chips) y ordenación por nombre, tiempo o dificultad. Las tarjetas, el contador de resultados y la tabla se redibujan al instante sin recargar.

![Filtro: "tomate" + Entrantes](assets/capturas/02-filtro.png)

### 4.3 Panel de detalle colapsable
Al pulsar **Ver receta** se abre un panel con ingredientes y preparación. Se puede **minimizar/desplegar** (▲/▼) o cerrar (✕).

| Panel abierto | Panel minimizado |
|---|---|
| ![Detalle](assets/capturas/03-panel-detalle.png) | ![Minimizado](assets/capturas/04-panel-minimizado.png) |

### 4.4 Explorar recetas del mundo (API TheMealDB)
Petición con `fetch()` + `async/await` dentro de `try...catch`. Mientras responde se muestra un indicador de carga; si hay resultados se pintan las tarjetas con foto, categoría, país e ingredientes (`<details>`); si no hay coincidencias o falla la red se muestra un aviso comprensible.

| Resultados | Error de conexión controlado |
|---|---|
| ![Resultados API](assets/capturas/05-api-resultados.png) | ![Error API](assets/capturas/06-api-error.png) |

### 4.5 Planificador del menú semanal (formulario)
Formulario accesible con `label for` + `id`: nombre, email, **día (select)**, **receta (select)** y comensales. Validación nativa (`required`, `minlength`, `type="email"`, `min/max`) con **realimentación visual en tiempo real** (borde rojo/verde) y el botón **deshabilitado** mientras haya errores. Cada envío añade una fila a la tabla del menú, que se puede borrar.

| Validación en tiempo real | Menú añadido |
|---|---|
| ![Validación](assets/capturas/07-validacion.png) | ![Menú semanal](assets/capturas/08-menu-semanal.png) |

## 5. Detalles técnicos

- **HTML5 semántico:** `header`, `nav`, `main`, `section`, `aside`, `footer`, `figure`, tablas con `caption`/`scope`, imágenes con `alt`, `lang="es"`, `meta viewport`, favicon y scripts con `defer`. Rutas relativas para todos los recursos internos.
- **CSS:** Mobile-First con `min-width` en `em` (40em tablet, 64em escritorio). **Grid** para el layout global (body, main, hero, rejillas de tarjetas, formularios) y **Flexbox** para los componentes (cabecera, botones, tarjetas, chips). Variables en `:root` para colores, tipografías, espaciados, sombras y transiciones. Unidades relativas, márgenes mínimos de 8px/16px y objetivos táctiles de 48×48px. Respeta `prefers-reduced-motion`.
- **JavaScript Vanilla:** manipulación del DOM, delegación de eventos, `IntersectionObserver`, `FormData`, `localStorage` protegido con `try...catch`, `fetch` asíncrono con gestión de estados.

## 6. Ejecutar en local

No necesita instalación: abre `index.html` en el navegador o usa la extensión *Live Server* de VS Code.

## 7. Declaración Transparente de IA

| Herramienta | Uso |
|---|---|
| **Claude (Anthropic)** | Generó la propuesta de diseño, el código HTML, CSS y JavaScript, los bocetos de maquetación, las capturas y este README, y ayudó a configurar el repositorio de GitHub y el despliegue en Vercel. El alumno eligió la temática, revisó el resultado y realizó las pruebas finales. |

---
© 2026 Elías Serrano Daza · La Salle FP · Datos de recetas del mundo: [TheMealDB](https://www.themealdb.com/)
