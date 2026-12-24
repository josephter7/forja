# Forja

App web personal para seguir un plan de gimnasio y alimentación. Funciona en el iPhone como app instalada desde Safari (PWA), sin internet, y se publica con GitHub Pages en https://josephter7.github.io/forja/.

El usuario habla español: la interfaz, los textos y los comentarios del código van en español.

## Cómo está hecha

- HTML, CSS y JavaScript sin frameworks, sin dependencias y sin paso de compilación. Se edita y se sube tal cual.
- Los scripts son clásicos (no módulos ES) y comparten variables globales. Se cargan en orden en `index.html`, y cada archivo puede usar lo que definen los anteriores:
  1. `js/util.js`: DOM, fechas (`'AAAA-MM-DD'` en hora local), números y avisos (`toast`).
  2. `js/data.js`: la rutina (`W`), la progresión de 9 semanas (`plan`, `progWeek`) y los nombres de ejercicios.
  3. `js/store.js`: los datos (`days`, `cfg`) y su guardado en `localStorage`. Al principio del archivo está descrito el formato.
  4. `js/foods.js`: alimentos, recetas y metas de calorías y macros de la cocina.
  5. `js/moves.js`: ficha de cada ejercicio (dibujo SVG hecho con poses, claves de técnica y últimas marcas).
  6. `js/live.js`: modo de entrenamiento en vivo (serie por serie, cronómetro de descanso).
  7. `js/today.js`: pestaña Hoy, el planificador del día (lo que toca ahora, el día por horas y los hábitos).
  8. `js/kitchen.js`: pestaña Cocina (menú semanal, lista del súper, qué cocinar).
  9. `js/progress.js`: pestaña Progreso (gráficas SVG hechas a mano y récords).
  10. `js/settings.js`: pestaña Ajustes (inicio del plan, descansos, respaldo).
  11. `js/app.js`: pestañas y arranque.
- `css/styles.css`: todos los estilos. La paleta está en `:root`. Las tipografías (Inter y Barlow Condensed) están en `fonts/` para que funcionen sin internet.
- `sw.js`: el modo sin conexión. Va primero a la red y usa la copia guardada si no hay internet.

## Reglas al cambiar algo

- **No romper los datos guardados.** Todo vive en `localStorage['forja-heroe-v1']` como `{days, cfg, inv}`. Si cambias el formato, haz que el código lea también el formato viejo. `inv` es de una versión anterior con juego: no se usa, pero se conserva.
- **Si agregas un archivo** (JS, CSS, imagen, fuente), añádelo a `FILES` en `sw.js`.
- **En cada cambio, sube el número de `CACHE`** en `sw.js` (por ejemplo, `forja-v9` → `forja-v10`) para que el iPhone descargue la versión nueva.
- La app tiene que verse bien en un iPhone (unos 390 px de ancho) y respetar las zonas seguras (`env(safe-area-inset-*)`).
- Los botones táctiles miden al menos 44 px.

## Probarla en la computadora

Abre una terminal en esta carpeta y ejecuta `python -m http.server 8000`; luego entra a http://localhost:8000. El modo sin conexión solo se activa en la versión publicada (https).

## Publicar

Haz commit y push a `main`. GitHub Pages publica la versión nueva en uno o dos minutos. En el iPhone, abre la app con internet; si no se actualiza, ciérrala del todo y vuelve a abrirla.

## Limpieza pendiente

`fonts/pixelify-*` y `fonts/rubik-*` son de una versión anterior y ya no se usan. Se pueden borrar.
