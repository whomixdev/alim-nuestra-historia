# ALIM — Nuestra Historia

Experiencia web romántica e interactiva dedicada a Milagros Arias, “Alim”.

## Cómo ejecutarla

```bash
npm install
npm run dev
```

## Página publicada en GitHub Pages

La experiencia está preparada para abrirse directamente en:

`https://whomixdev.github.io/alim-nuestra-historia/`

El archivo `index.html`, la carpeta `github-assets/` y la copia de `photos/`
forman la versión que GitHub Pages muestra en el navegador. Para regenerarla
después de cambiar textos, estilos o fotografías:

```bash
npm run build:github
```

## Qué puedes editar

- `app/config.ts`: nombre, palabra de acceso, fechas y funciones opcionales.
- `app/data.ts`: cartas, razones, línea del tiempo, gustos, planes y promesas.
- `app/page.tsx`: estructura e interacciones de la experiencia.
- `app/globals.css`: identidad visual, responsive y animaciones.

## Fotografías

Las fotografías seleccionadas por Juan ya están integradas en `public/photos/`, por lo que aparecen desde cualquier dispositivo autorizado. Cada espacio conserva el botón **Cambiar** para hacer una sustitución local desde la PC. Esa sustitución se guarda únicamente en el navegador mediante IndexedDB.

Para reemplazar una imagen, usa **Cambiar**. Al pulsar la fotografía se abre una vista ampliada.

## Rocola de canciones para ti

La rocola contiene cinco canciones alojadas en YouTube. Los identificadores y textos se editan en `app/data.ts`; la página no almacena copias de los audios y nunca reproduce música automáticamente.

## Nuestro día 13

La sección de futuro reconoce el día 13 de cada mes como fecha de la relación y calcula automáticamente cuántos días faltan para el siguiente.

## Acceso

La palabra inicial es `alim` y se cambia en `app/config.ts`. Esta barrera es simbólica y no protege información sensible. La privacidad real debe configurarse en el alojamiento o mediante autenticación del servidor.

## Fechas y contenido real

No se inventaron fechas, lugares ni recuerdos concretos. Los textos editoriales de la línea del tiempo indican claramente dónde agregar la historia real sin mostrar instrucciones técnicas poco elegantes a Alim.

## Progreso y secreto

El navegador guarda cartas abiertas, razones descubiertas, música reproducida y el secreto. El corazón secreto aparece después de recorrer al menos 70%, abrir 3 cartas, descubrir 10 razones y reproducir una canción.

## Accesibilidad y rendimiento

La experiencia admite teclado, cierre con Escape, controles táctiles, diseño móvil, `prefers-reduced-motion`, imágenes locales sin íconos rotos y animaciones centradas en `transform` y `opacity`.
