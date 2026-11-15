# Limpieza mecánica

Usa `scripts/humanize.mjs` únicamente al editar un borrador existente o cuando el usuario pida limpiar huellas mecánicas. La herramienta reduce artefactos triviales; no determina autoría ni garantiza resultados frente a detectores.

## Uso

```bash
node scripts/humanize.mjs borrador.txt --report
node scripts/humanize.mjs borrador.txt -o limpio.txt --report
node scripts/humanize.mjs borrador.txt -o limpio.txt --report --apply-lexicon
node scripts/humanize.mjs borrador.txt --report --apply-lexicon --protect "En la actualidad" --protect "Proyecto Aurora"
```

Sin `--apply-lexicon`, el script elimina caracteres invisibles seleccionados, normaliza espacios Unicode y solo informa coincidencias del léxico. Con la opción activa, reemplaza además las entradas explícitamente marcadas como seguras; las demás continúan como observaciones editoriales.

## Contenido literal

Antes de limpiar, identifica citas textuales, nombres propios y terminología que deban conservarse. Usa `--protect "fragmento exacto"` una vez por cada término o fragmento; incluye la cita completa y sus signos si también deben permanecer intactos. Las coincidencias son subcadenas literales, sensibles a mayúsculas y espacios: se preservan todas las apariciones exactas, incluso cuando se solapan. Declara variantes por separado. No se interpretan expresiones regulares.

Los fragmentos declarados quedan fuera de todos los pases y del informe léxico, también cuando contienen espacios especiales o invisibles. El script no reconoce por sí mismo citas, nombres, terminología, fórmulas ni LaTeX. La selección y la revisión contextual corresponden al agente/editor. No actives sustituciones si no puedes delimitar el contenido literal con seguridad.

La API equivalente es `cleanText(text, lexicon, { applyLexicon: true, protectedTerms: ["fragmento exacto"] })`. Por defecto, `protectedTerms` es una lista vacía. La CLI rechaza argumentos vacíos o que comiencen por `--`; para esos literales usa la API. No hay inferencia de variantes ni de límites de palabra.

## Validación

Al cargar el léxico, se valida su estructura antes de procesar o escribir el texto. Consulta [Edición del léxico](lexicon-authoring.md) antes de cambiar reglas.

Ejecuta las pruebas desde la carpeta de la skill:

```bash
node --test scripts/humanize.test.mjs
```

Las pruebas de CLI crean archivos temporales fuera de la skill y muestran sus rutas para su limpieza posterior.

## Límites de seguridad

- Protege URLs, código en línea y bloques cercados de todos los pases.
- Conserva el zero-width joiner para no romper secuencias emoji ni escrituras que lo necesiten.
- Conserva rayas, comillas curvas, elipsis y viñetas: su uso no prueba generación automática.
- No modifica el archivo original sin `-o`; por defecto escribe el resultado en stdout.
- Revisa siempre el informe y el resultado. Una coincidencia léxica es contexto para decidir, no una orden de sustitución.
