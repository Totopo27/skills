# Skills para agentes de IA

[![Formato: SKILL.md](https://img.shields.io/badge/Formato-SKILL.md-0288D1.svg)](#anatomía-de-una-skill)
[![Redacción: escribe-humano](https://img.shields.io/badge/Redacci%C3%B3n-escribe--humano-6A1B9A.svg)](skills/escribe-humano/)
[![Evaluación: intake](https://img.shields.io/badge/Evaluaci%C3%B3n-intake-00897B.svg)](skills/intake/)
[![Autoría: lab](https://img.shields.io/badge/Autor%C3%ADa-lab-E65100.svg)](skills/lab/)
[![Naming: 6 etapas](https://img.shields.io/badge/Naming-6%20etapas-2E7D32.svg)](docs/NAMING_WORKFLOW.md)

Una colección para editar sin perder la voz del autor, decidir qué skills incorporar y desarrollar nombres de marca. Cada `SKILL.md` indica qué debe comprobar el agente, qué debe entregar y cuándo necesita una decisión tuya.

![Dictamen de intake: no incorporar notice-summary porque existing-summary ya produce el mismo tipo de resumen.](docs/intake-evaluacion.svg)

En esta [prueba de `intake`](skills/intake/references/contract-tests.md), el agente comparó lo que pedían las dos skills, no solo sus nombres. El dictamen fue `reject` por propósito duplicado (G2). `intake` recomienda; no instala ni modifica archivos.

---

## Elige por tarea

| Quiero… | Por dónde empezar | Qué obtengo |
| --- | --- | --- |
| Editar un texto sin perder mi voz | [`escribe-humano`](skills/escribe-humano/) | Una edición que conserva el tono del original, también en comentarios de revisión, PRs e issues. |
| Decidir si incorporar una skill externa | [`intake`](skills/intake/) | Un dictamen con evidencia sobre lo que aporta, lo que duplica y los requisitos que impone. |
| Crear o mejorar una skill propia | [`lab`](skills/lab/) | Un borrador o diff que indica qué comportamiento se conserva. Tú lo apruebas antes de que se escriba. |
| Encontrar y presentar un nombre de marca | [Flujo de naming](docs/NAMING_WORKFLOW.md) | Del brief a 70 candidatos y una selección de 10–15. El proceso ayuda a detectar posibles conflictos antes de la revisión legal. |

---

## Anatomía de una Skill

Cada herramienta se aloja en su propio directorio dentro de `skills/`:

```text
skills/{nombre-de-la-skill}/
├── SKILL.md              # Contrato de runtime: YAML frontmatter, activación, reglas duras y salidas esperadas.
├── assets/               # Plantillas, esquemas o ejemplos de apoyo para el agente (opcional).
└── references/           # Archivos locales de consulta, papers o guías de referencia rápida (opcional).
```

---

## Cómo Usarlas

### En OpenCode
Las skills dentro de este repositorio quedan listas para ser consumidas si clonás o vinculás el repositorio en tu espacio de trabajo:

```bash
git clone https://github.com/Totopo27/skills.git
```

### En Claude Code o Runtimes Globales
Para disponer de estas instrucciones de forma global en tu máquina:

```bash
# Copia directa a la carpeta global de skills de tu agente
cp -r skills/* ~/.agents/skills/
# O en el caso específico de Claude Code:
cp -r skills/* ~/.claude/skills/
```

---

## Licencia

Salvo indicación distinta en un subdirectorio, este repositorio se distribuye bajo la licencia [Apache-2.0](LICENSE). Las skills [`intake`](skills/intake/LICENSE) y [`lab`](skills/lab/LICENSE) conservan su licencia MIT propia.
