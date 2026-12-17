# Ferran Garcia Berenguer

Portfolio estático en español e inglés. Usar Node 22.19 o posterior de la rama 22 para cubrir los requisitos de undici.

- Instalar con `npm ci` y desarrollar con `npm run dev`.
- Verificar con `npm run check` y compilar con `npm run build`.
- Previsualizar con `npm run preview`. Para publicar, usar únicamente `dist/`.

## Dónde editar

- `src/portfolio/activities.ts` contiene las actividades en el orden de la vista inicial. Cada una tiene un identificador estable, nombre, organización, fechas, categorías y resumen. El título corto es opcional. Para actividades abiertas, usar `end: 'ongoing'`.
- `src/portfolio/calendar.mjs` define los extremos del eje y el primer año de la vista reciente. Actualizar `last` al publicar un nuevo año. Es una fecha editorial, independiente del reloj del visitante.
- `src/portfolio/model.ts` define las categorías, sus traducciones y colores. Mantener los códigos de URL existentes. Los textos bilingües usan las claves `es` y `en`.
- `src/portfolio/projects/` contiene un archivo por proyecto, con bloques en orden de lectura. Para añadir uno, crear la actividad con categoría `projects`, referenciar su identificador desde `activityId` y registrar el proyecto en `src/data.ts`. La compilación comprueba identificadores, fechas y correspondencias. El primer encabezado sirve también como enlace desde la trayectoria.
- `src/components/Home.astro` contiene la presentación, las competencias y el texto personal.

## Pruebas

Ejecutar `npx playwright install chromium` al preparar el entorno. Usar `npm run check` para comprobar tipos y `npm test` para compilar y probar la web en un servidor temporal en el puerto 4593. No hace falta arrancar otro servidor. Para comprobar un subdirectorio, ejecutar `PAGES_BASE=/portfolio/ npm test`. La última compilación determina la base de `dist/`.

El archivo `tests/reference.json` contiene las huellas SHA-256 de 22 capturas y 8 documentos con textos y enlaces. Las pruebas generan los archivos en memoria y comparan sus huellas. Solo se guardan en disco los resultados que difieren de la referencia. Usar el mismo entorno gráfico, Chromium y fuentes para evitar diferencias de renderizado. Las diferencias se guardan en `checks/screens/actual/`. Revisar los archivos que indique el fallo. Solo si los cambios son intencionados, actualizar las referencias con `npm run test:reference` y revisar las diferencias antes de incorporarlas al repositorio.

El archivo público `public/CV-2026-v2.pdf` es el CV original e incluye el teléfono. Para actualizarlo, sustituir el PDF en esa ruta y volver a compilar.

## GitHub Pages

El flujo `.github/workflows/deploy.yml` compila y publica el portfolio al subir cambios a `main`. También se puede ejecutar manualmente desde GitHub Actions. En la configuración del repositorio, seleccionar **Settings → Pages → Build and deployment → Source → GitHub Actions**.

La URL prevista es `https://prim2.github.io/portfolio/`. El paso de compilación establece `PAGES_BASE=/portfolio/`. Si cambia el nombre del repositorio, actualizar esta ruta.

Para reproducir la compilación localmente desde la raíz del repositorio, ejecutar `npm ci` y después `PAGES_BASE=/portfolio/ npm run build`.
