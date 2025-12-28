# Página interactiva de aniversario — Para Cristian

Esta mini-web está pensada para tu aniversario (28/12/2025). Incluye:

- `index.html`: la página principal.
- `styles.css`: estilos y diseño.
- `script.js`: interactividad (sorpresa, fotos, música, confeti).

Se han incluido tus fotos y la canción en la misma carpeta; la página las usa directamente.

Cómo probarlo localmente
- Abre `index.html` con tu navegador (doble clic o usando el menú "Abrir con").
- O desde PowerShell en Windows, dentro de la carpeta:

```powershell
Start-Process "index.html"
```

- Si prefieres un servidor local (recomendado si el navegador bloquea recursos locales):

```powershell
cd "c:\Users\jaurx\OneDrive\Documentos\Juego para mi novio"
python -m http.server 8000; Start-Process "http://localhost:8000/index.html"
```

Notas importantes
- La interfaz ya no permite subir fotos ni música: la página usa únicamente los archivos que ya están en la carpeta.
- Para cambiar textos (mensajes) edita el array `messages` en `script.js`.
- Para cambiar o reemplazar imágenes o la canción, reemplaza los archivos en la carpeta o dime cuál quieres que sustituya y lo haré por ti.

Ya incluido
- La canción `JVKE - oh to be loved (Official Lyric Video).mp3` y las imágenes que proporcionaste están integradas en la galería y el slideshow.
