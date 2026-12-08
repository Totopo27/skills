# Modo técnico y GitHub

Carga esta referencia al redactar o revisar comentarios de PR, code reviews, triaje de issues, descripciones de PR, mensajes de commit o postulaciones técnicas en repositorios Open Source.

## Principios operativos

1. **Causalidad directa y verificable:** Estructura toda intervención en orden **síntoma → causa raíz (`archivo:línea`, commit SHA) → verificación (comando y salida real)**. Prohibido introducir anacronías, suspenso o cabos sueltos artificiales.
2. **Frontera estricta de evidencia:** Separa explícitamente lo verificado en local (sistema operativo, runtime, suite ejecutada) de lo que no pudiste probar (por ejemplo, otra plataforma o entorno). Nunca inventes cobertura ni asumas resultados ajenos.
3. **Tono par-a-par sin autoridad impuesta:**
   - Cero halagos de cortesía artificial ni cierres ceremoniales (*"Thanks for the great review!"*, *"This makes the codebase cleaner for everyone"*).
   - Mientras no tengas permisos de mantenedor (`write` / `maintain`) en un repositorio externo, nunca publiques veredictos de `Approve` / `Reject` ni tablas autoritarias de aceptación. Aporta hallazgos concretos con `archivo:línea` y deja la decisión de diseño o merge al mantenedor (compatible con la Capa 2 de `pr-review-discipline`).
4. **Idioma del destino:** Redacta artefactos públicos en el idioma del repositorio objetivo (inglés por defecto en OSS internacional), salvo indicación contraria del usuario o del hilo.

## Higiene mecánica y léxica en texto técnico

- **No apliques `spanish-lexicon.json` a texto en inglés.**
- Si pasas un borrador técnico por `scripts/humanize.mjs`, declara antes identificadores, flags, rutas y citas literales con `--protect` para evitar alterar nombres o símbolos relevantes.
- Conserva intactos bloques de código, comandos, hashes de commit, URLs y formato Markdown.

## Checklist antes de publicar

- [ ] ¿Abre con el hecho, reproducción o hallazgo verificado sin relleno introductorio?
- [ ] ¿Cada afirmación señala `archivo:línea`, commit SHA o comando realmente ejecutado?
- [ ] ¿Declara explícitamente qué pruebas o plataformas quedaron sin verificar?
- [ ] ¿Evita cierres reflexivos/moralistas y veredictos autoritarios sin permisos?
- [ ] ¿Está escrito en el idioma del repositorio destino con las literales protegidas?
