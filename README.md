# EcoSepara Bogotá

Sitio web estático para una actividad universitaria que orienta a los habitantes de Bogotá sobre la separación de los residuos del hogar según el código de colores de Colombia (Resolución 2184 de 2019 del Ministerio de Ambiente): bolsa blanca para aprovechables, bolsa verde para orgánicos y bolsa negra para no aprovechables.

Cuatro páginas: inicio, guía detallada, buscador de residuos y quiz de autoevaluación.

Repositorio: https://github.com/nicxlasj/Actividad-4-EcoSepara.git

## Tecnologías

- HTML5 semántico, CSS3 y JavaScript vanilla. Sin npm ni paso de compilación.
- Tailwind CSS cargado por CDN en modo navegador, sin configuración de build.
- Iconos en SVG y formas dibujadas con CSS; no se usan fotografías.
- Google Fonts: Poppins para títulos y Open Sans para el cuerpo, con fuentes de respaldo.

> Nota: Tailwind se usa desde su CDN para mantener el proyecto listo para GitHub Pages sin instalar dependencias.

## Estructura

```text
ecosepara-bogota/
├── index.html
├── como-separar.html
├── buscador.html
├── quiz.html
├── css/estilos.css
├── js/buscador.js
├── js/quiz.js
├── img/hoja.svg
├── .gitignore
└── README.md
```

Todas las rutas son relativas y no empiezan con `/`, para que el sitio funcione también en una subcarpeta de GitHub Pages.

## Ejecutar en local

1. Opción simple: abre `index.html` con doble clic en tu navegador.
2. Opción recomendada: abre la carpeta del proyecto en Visual Studio Code y usa la extensión **Live Server** → clic derecho en `index.html` → **Open with Live Server**.

El buscador y el quiz funcionan solo con JavaScript del navegador, sin servicios externos.

## Publicar en GitHub Pages

El repositorio del proyecto es https://github.com/nicxlasj/Actividad-4-EcoSepara.git .

1. Sube el contenido de esta carpeta a la rama `main`:

```bash
git remote add origin https://github.com/nicxlasj/Actividad-4-EcoSepara.git
git add .
git commit -m "Versión inicial de EcoSepara Bogotá"
git push -u origin main
```

2. En el repositorio ve a **Settings → Pages**.
3. En **Build and deployment**, elige **Source: Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
5. El sitio quedará en `https://nicxlasj.github.io/Actividad-4-EcoSepara/`.
