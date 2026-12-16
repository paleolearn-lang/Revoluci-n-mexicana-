# PaleoLearn

App estilo Duolingo para aprender a **paleografiar** (leer y transcribir) manuscritos novohispanos de los siglos XVI al XVIII.

## Uso

```bash
npm install
npm run dev        # servidor de desarrollo
npm test           # pruebas (calificación y coherencia del contenido)
npm run build      # build de producción + PWA (carpeta dist/)
npm run preview    # sirve el build
```

## Estructura

```
src/
  components/   componentes pequeños (uno por archivo)
  exercises/    un componente por tipo de ejercicio + registro (index.ts)
  screens/      Inicio, Lección, Resultado, Practicar, Glosario, Perfil, Créditos
  store/        estado con Zustand guardado en localStorage
  lib/          calificación (normalizar, Levenshtein, diferencias), fechas, práctica
  content/      unidades.json, lecciones/*.json, glosario.json, creditos.json
```

## Contenido

Todo el texto de las lecciones vive en `src/content/`. Para agregar una lección, crea
`src/content/lecciones/uN-lM.json` y añade su id a la unidad en `unidades.json`.

Campos útiles:

- `muestra`: texto que se dibuja con fuente antigua mientras no haya imagen real (se marca como «Ejemplo»).
  Usa `^` para letras voladas: `"Fran^co"`.
- `estilo`: `"humanistica"` (por defecto) o `"procesal"`.
- `imagen`: ruta a un recorte real (reemplaza a `muestra`). Registra su fuente y licencia en `creditos.json`.
- `reglas` de la lección: `{ "uv": true, "ij": true }` para tratar u/v o i/j como iguales.
- `respuesta` puede ser una lista de formas aceptadas (`["que", "q[ue]"]`).
- `completa_renglon` marca los huecos con `{{palabra}}`.

Tipos: `opcion_letra`, `transcribe_palabra`, `abreviatura`, `une_parejas`,
`completa_renglon`, `ordena_palabras`, `lee_fecha`.

## Calificación

Antes de comparar se normaliza: minúsculas, sin corchetes, ſ → s, sin acentos (se conservan ñ y ç),
puntuación opcional y espacios simples. Un error de 1 carácter en una palabra de 5 letras o más
cuenta como «casi» (se acepta y se muestra la diferencia). No se moderniza la ortografía: «dijo» no vale por «dixo».
