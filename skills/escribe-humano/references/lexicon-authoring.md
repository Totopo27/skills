# Edición del léxico español

Carga esta referencia antes de editar `spanish-lexicon.json`. Conserva el significado y el registro; una coincidencia no prueba autoría ni autoriza una sustitución fuera de contexto.

## Contrato validado

`loadLexicon` exige `language: "es"`, `purpose` no vacío y una lista `entries` no vacía. Cada entrada contiene:

- `phrase`: texto no vacío; único sin distinguir mayúsculas.
- `category`: uno de `temporal-filler`, `inflated-purpose`, `metadiscourse`, `mechanical-transition`, `formulaic-closing`, `empty-intensifier`, `stock-metaphor`, `generic-opening`, `formulaic-contrast`.
- `action`: `review` o `replace`.
- `replacement`: texto no vacío obligatorio con `replace`; opcional con `review` como sugerencia, nunca sustitución automática.

Los campos adicionales no intervienen en la transformación. El validador comprueba formato, no equivalencia semántica. La API `cleanText` admite léxicos ya cargados; usa `loadLexicon` para validar archivos externos.

## Criterio editorial

Prefiere `review` cuando una expresión pueda ser técnica, un título, una cita, una transición legítima o una elección de voz. Reserva `replace` para simplificaciones justificadas en el contexto autorizado; conserva el reemplazo léxico desactivado por defecto. No amplíes el diccionario con traducciones automáticas de listas inglesas.

Al añadir o modificar una regla, incorpora una prueba con un ejemplo de aplicación y un contraejemplo que deba conservarse. Para `replace`, prueba el comportamiento sin la opción, con la opción y dentro de un fragmento protegido. Mantén las pruebas de las reglas anteriores.

Ejemplo de contexto autorizado: `con el objetivo de medir` puede simplificarse a `para medir`. Contraejemplo: la cita `«Con el objetivo de medir»` debe conservarse; declárala con `--protect` antes de limpiar. Si hay duda semántica, informa la coincidencia y deja la edición a criterio humano.

Ejecuta `node --test scripts/humanize.test.mjs` desde la carpeta de la skill. No consideres una validación de formato o una puntuación de detector como prueba de fidelidad del texto.
