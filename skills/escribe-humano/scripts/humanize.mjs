#!/usr/bin/env node

import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const DEFAULT_LEXICON = new URL(
  "../references/spanish-lexicon.json",
  import.meta.url,
);

const INVISIBLE_PATTERN = /[\u00AD\u034F\u061C\u180E\u200B\u200C\u2060\u2061\u2062\u2063\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB\u{E0000}-\u{E007F}]/gu;
const SPECIAL_SPACE_PATTERN = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/gu;

export async function loadLexicon(source = DEFAULT_LEXICON) {
  const contents = await readFile(source, "utf8");
  const lexicon = JSON.parse(contents);
  const categories = new Set([
    "temporal-filler", "inflated-purpose", "metadiscourse",
    "mechanical-transition", "formulaic-closing", "empty-intensifier",
    "stock-metaphor", "generic-opening", "formulaic-contrast",
  ]);
  const phrases = new Set();
  const nonEmpty = (value) => typeof value === "string" && value.trim().length > 0;
  if (!lexicon || lexicon.language !== "es" || !nonEmpty(lexicon.purpose) ||
      !Array.isArray(lexicon.entries) || lexicon.entries.length === 0) {
    throw new Error("Invalid Spanish lexicon: expected language es, purpose and non-empty entries");
  }
  for (const [index, entry] of lexicon.entries.entries()) {
    const phrase = nonEmpty(entry?.phrase) ? entry.phrase.toLocaleLowerCase("es") : null;
    if (!phrase || phrases.has(phrase) || !categories.has(entry.category) ||
        !["replace", "review"].includes(entry.action) ||
        (entry.action === "replace" && !nonEmpty(entry.replacement)) ||
        (entry.replacement !== undefined && !nonEmpty(entry.replacement))) {
      throw new Error(`Invalid Spanish lexicon: entry ${index + 1}`);
    }
    phrases.add(phrase);
  }
  return lexicon;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function phrasePattern(phrase) {
  return new RegExp(
    `(?<![\\p{L}\\p{N}])${escapeRegExp(phrase)}(?![\\p{L}\\p{N}])`,
    "giu",
  );
}

function preserveCapitalization(match, replacement) {
  if (!replacement) return replacement;
  if (match[0] === match[0].toLocaleUpperCase("es")) {
    return replacement[0].toLocaleUpperCase("es") + replacement.slice(1);
  }
  return replacement;
}

function protectSegments(text, protectedTerms) {
  if (!Array.isArray(protectedTerms) ||
      protectedTerms.some((term) => typeof term !== "string" || term.length === 0)) {
    throw new Error("protectedTerms must be an array of non-empty literals");
  }
  const ranges = [];
  const patterns = [
    /```[\s\S]*?```/g,
    /`[^`\r\n]+`/g,
    /(?:https?:\/\/|www\.)[^\s<>()]+/giu,
  ];
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      ranges.push([match.index, match.index + match[0].length]);
    }
  }
  for (const term of protectedTerms) {
    for (let start = text.indexOf(term); start !== -1; start = text.indexOf(term, start + 1)) {
      ranges.push([start, start + term.length]);
    }
  }
  ranges.sort((left, right) => left[0] - right[0]);
  const merged = [];
  for (const range of ranges) {
    const previous = merged.at(-1);
    if (previous && range[0] <= previous[1]) previous[1] = Math.max(previous[1], range[1]);
    else merged.push([...range]);
  }
  const segments = [];
  let cursor = 0;
  for (const [start, end] of merged) {
    segments.push({ text: text.slice(cursor, start), protected: false });
    segments.push({ text: text.slice(start, end), protected: true });
    cursor = end;
  }
  segments.push({ text: text.slice(cursor), protected: false });
  return segments;
}

export function cleanText(text, lexicon, options = {}) {
  const { applyLexicon = false, protectedTerms = [] } = options;
  const segments = protectSegments(text, protectedTerms);
  const report = {
    invisibleCharacters: 0,
    normalizedSpaces: 0,
    lexiconReplacements: 0,
    lexiconMatches: [],
  };

  for (const segment of segments) {
    if (segment.protected) continue;
    segment.text = segment.text.replace(INVISIBLE_PATTERN, () => {
      report.invisibleCharacters += 1;
      return "";
    }).replace(SPECIAL_SPACE_PATTERN, () => {
      report.normalizedSpaces += 1;
      return " ";
    });
  }

  for (const entry of lexicon.entries ?? []) {
    const pattern = phrasePattern(entry.phrase);
    let count = 0;
    const replace = applyLexicon && entry.action === "replace" && entry.replacement;
    for (const segment of segments) {
      if (segment.protected) continue;
      if (replace) {
        segment.text = segment.text.replace(pattern, (match) => {
          report.lexiconReplacements += 1;
          return preserveCapitalization(match, entry.replacement);
        });
      } else count += [...segment.text.matchAll(pattern)].length;
    }
    if (count === 0) continue;
    report.lexiconMatches.push({
      phrase: entry.phrase,
      category: entry.category,
      count,
      suggestion: entry.replacement ?? null,
    });
  }

  return { text: segments.map((segment) => segment.text).join(""), report };
}

function parseArguments(argumentsList) {
  const options = {
    applyLexicon: false,
    input: null,
    output: null,
    report: false,
    protectedTerms: [],
  };

  for (let index = 0; index < argumentsList.length; index += 1) {
    const argument = argumentsList[index];
    if (argument === "--apply-lexicon") options.applyLexicon = true;
    else if (argument === "--report") options.report = true;
    else if (argument === "--protect") {
      const term = argumentsList[index + 1];
      if (!term || term.startsWith("--")) {
        throw new Error("--protect requires a non-empty literal");
      }
      options.protectedTerms.push(term);
      index += 1;
    }
    else if (argument === "--output" || argument === "-o") {
      const output = argumentsList[index + 1];
      if (!output || output.startsWith("-")) {
        throw new Error(`${argument} requires an output path`);
      }
      options.output = output;
      index += 1;
    } else if (!options.input) options.input = argument;
    else throw new Error(`Unexpected argument: ${argument}`);
  }

  if (!options.input) {
    throw new Error(
      "Usage: node scripts/humanize.mjs <input> [-o output] [--report] [--apply-lexicon] [--protect literal]...",
    );
  }
  return options;
}

async function main() {
  const options = parseArguments(process.argv.slice(2));
  const [text, lexicon] = await Promise.all([
    readFile(options.input, "utf8"),
    loadLexicon(),
  ]);
  const result = cleanText(text, lexicon, options);

  if (options.output) await writeFile(options.output, result.text, "utf8");
  else process.stdout.write(result.text);

  if (options.report) {
    process.stderr.write(`\n${JSON.stringify(result.report, null, 2)}\n`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
