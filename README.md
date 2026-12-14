# Portfolio

Web estática (HTML, CSS y JavaScript) lista para GitHub Pages. No necesita instalar nada.

## Estructura

```
index.html        Home: presentación + grid de proyectos
info.html         Página de información
css/styles.css    Estilos (colores y medidas arriba, en :root)
js/projects.js    ← TUS PROYECTOS: aquí editas textos e imágenes (en inglés y español)
js/i18n.js        Textos fijos de la web en los dos idiomas (menú, Info, etiquetas)
js/main.js        Lógica del grid y del proyecto desplegable
img/              Imágenes (ahora hay de ejemplo)
assets/cv.pdf     Tu CV (créalo tú; se enlaza desde Info)
```

## Cómo personalizarlo

1. **Tu nombre, email y redes:** busca `Tu Nombre`, `hola@tunombre.com` y `tuusuario` en `index.html` e `info.html` y reemplázalos.
2. **Proyectos:** edita `js/projects.js`. Cada proyecto tiene título, categorías (`ux`, `branding`, `graphic`, puede tener varias), cliente, año, servicios, descripción y una lista de `blocks` (pareja de imágenes, banner o texto) que puedes repetir y ordenar como quieras. Lo que está entre [corchetes] falta por completar.
3. **Imágenes:** ponlas en `img/proyectos/` y cambia las rutas en `projects.js`. Tamaños recomendados:
   - Portada del grid: 1000 × 1000 px (cuadrada)
   - Las dos imágenes juntas: 1200 × 900 px
   - Banner: 2000 × 860 px
   Exporta en JPG o WebP y comprímelas (por ejemplo con squoosh.app) para que la web cargue rápido.
4. **Idiomas (EN / ES):** el botón de arriba a la derecha cambia el idioma y la web lo recuerda. La primera vez se elige solo según el idioma del navegador.
   - En `projects.js`, cualquier texto puede ser igual en los dos idiomas (`"Branding"`) o tener dos versiones: `title: { en: "Corporate card app", es: "App de tarjetas corporativas" }`.
   - Los textos fijos (menú, página Info, etiquetas como "Cliente" o "Año") están en `js/i18n.js`.
5. **Colores:** cambia las variables al inicio de `css/styles.css`.

Para verlo en tu ordenador, abre `index.html` con el navegador.

## Publicar en GitHub Pages

1. Crea una cuenta en github.com si no tienes.
2. Crea un repositorio nuevo llamado **`tuusuario.github.io`** (con tu usuario exacto) y márcalo como público.
3. Pulsa **Add file → Upload files** y arrastra todo el contenido de esta carpeta (no la carpeta en sí: `index.html` debe quedar en la raíz).
4. Pulsa **Commit changes**.
5. Ve a **Settings → Pages**, en *Source* elige **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Guarda.
6. En uno o dos minutos tu web estará en `https://tuusuario.github.io`.

Cada vez que subas cambios, la web se actualiza sola.

### Dominio propio (opcional)

Si compras un dominio (p. ej. `tunombre.com`), añádelo en **Settings → Pages → Custom domain** y sigue las instrucciones de DNS que te da GitHub.
