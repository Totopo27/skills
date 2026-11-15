import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { cleanText, loadLexicon } from "./humanize.mjs";

const lexicon = await loadLexicon(
  new URL("../references/spanish-lexicon.json", import.meta.url),
);

test("removes mechanical artifacts without breaking valid joiners", () => {
  const input = "Texto\u200Binvisible con\u00a0espacio y co\u00adpia. 👩‍💻";
  const { text, report } = cleanText(input, lexicon);

  assert.equal(text, "Textoinvisible con espacio y copia. 👩‍💻");
  assert.equal(report.invisibleCharacters, 2);
  assert.equal(report.normalizedSpaces, 1);
});

test("protects URLs and code from every cleanup pass", () => {
  const input = [
    "Hoy, con el objetivo de probar https://ejemplo.test/con\u200Bel-objetivo-de",
    "usa `con el objetivo de\u200B` y con el objetivo de medir.",
    "```txt",
    "en la actualidad\u200B",
    "```",
  ].join("\n");

  const { text } = cleanText(input, lexicon, { applyLexicon: true });

  assert.match(text, /https:\/\/ejemplo\.test\/con\u200Bel-objetivo-de/u);
  assert.match(text, /`con el objetivo de\u200B`/u);
  assert.match(text, /```txt\nen la actualidad\u200B\n```/u);
  assert.match(text, /para medir\./u);
});

test("reports lexicon matches without rewriting them by default", () => {
  const input = "En la actualidad trabajamos con el objetivo de mejorar.";
  const { text, report } = cleanText(input, lexicon);

  assert.equal(text, input);
  assert.deepEqual(
    report.lexiconMatches.map(({ phrase }) => phrase),
    ["en la actualidad", "con el objetivo de"],
  );
});

test("applies only entries explicitly marked safe", () => {
  const input = "En la actualidad conviene destacar que avanzamos con el fin de aprender.";
  const { text, report } = cleanText(input, lexicon, { applyLexicon: true });

  assert.equal(text, "Hoy conviene destacar que avanzamos para aprender.");
  assert.equal(report.lexiconReplacements, 2);
  assert.equal(report.lexiconMatches.length, 1);
  assert.equal(report.lexiconMatches[0].phrase, "conviene destacar que");
});

test("ships a valid, non-empty Spanish lexicon", async () => {
  const source = await readFile(
    new URL("../references/spanish-lexicon.json", import.meta.url),
    "utf8",
  );
  const parsed = JSON.parse(source);

  assert.ok(parsed.entries.length >= 12);
  assert.ok(parsed.entries.every((entry) => entry.phrase && entry.category));
});

for (const outputFlag of ["-o", "--output"]) {
  test(`rejects ${outputFlag} without an output path`, () => {
    const result = spawnSync(
      process.execPath,
      [fileURLToPath(new URL("./humanize.mjs", import.meta.url)), "draft.txt", outputFlag],
      { encoding: "utf8" },
    );

    assert.equal(result.status, 1);
    assert.match(result.stderr, /requires an output path/u);
  });
}

test("preserves declared literals through all passes, including overlaps", () => {
  const quote = "«En la actualidad\u00a0con el objetivo de\u200B»";
  const input = `${quote} / con el objetivo de investigar / en la actualidad.`;
  const { text, report } = cleanText(input, lexicon, {
    applyLexicon: true,
    protectedTerms: [quote, "En la actualidad", "con el objetivo de investigar"],
  });
  assert.equal(text, `${quote} / con el objetivo de investigar / hoy.`);
  assert.equal(report.invisibleCharacters, 0);
  assert.equal(report.normalizedSpaces, 0);
  assert.equal(report.lexiconReplacements, 1);
  assert.deepEqual(report.lexiconMatches, []);
});

test("protects literal substrings case-sensitively without interpreting regex syntax", () => {
  const input = "en la actualidad / En la actualidad / [1].*+ / en la actualidad";
  const { text, report } = cleanText(input, lexicon, {
    applyLexicon: true,
    protectedTerms: ["en la actualidad", "[1].*+"],
  });
  assert.equal(text, "en la actualidad / Hoy / [1].*+ / en la actualidad");
  assert.equal(report.lexiconReplacements, 1);
  assert.throws(() => cleanText(input, lexicon, { protectedTerms: [""] }), /protectedTerms/u);
});

test("keeps numbers, dates, citations and previous capitalization behavior", () => {
  const input = "En la actualidad: 42,5 %, 2026-11-15 [1]. con el fin de medir; CON EL OBJETIVO DE comprobar.";
  const { text, report } = cleanText(input, lexicon, { applyLexicon: true });
  assert.equal(text, "Hoy: 42,5 %, 2026-11-15 [1]. para medir; Para comprobar.");
  assert.equal(report.lexiconReplacements, 3);
});

test("aggregates review matches in lexicon order across protected segments", () => {
  const { text, report } = cleanText("por otro lado `x` en resumen por otro lado", lexicon);
  assert.equal(text, "por otro lado `x` en resumen por otro lado");
  assert.deepEqual(report.lexiconMatches.map(({ phrase, count }) => [phrase, count]), [
    ["por otro lado", 2], ["en resumen", 1],
  ]);
});

test("CLI protects repeated arguments, reports changes and writes only requested output", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "escribe-humano-test-"));
  t.diagnostic(`Scratch directory: ${directory}`);
  const input = join(directory, "draft.txt");
  const output = join(directory, "clean.txt");
  const source = "En la actualidad [1], con el objetivo de avanzar el 2026-11-15.";
  await writeFile(input, source);
  for (const outputArgs of [[], ["-o", output], ["--output", output]]) {
    const result = spawnSync(process.execPath, [
      fileURLToPath(new URL("./humanize.mjs", import.meta.url)), input,
      "--apply-lexicon", "--report", "--protect", "En la actualidad",
      "--protect", "con el objetivo de", ...outputArgs,
    ], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, outputArgs.length ? "" : source);
    if (outputArgs.length) assert.equal(await readFile(output, "utf8"), source);
    assert.equal(JSON.parse(result.stderr).lexiconReplacements, 0);
    assert.equal(await readFile(input, "utf8"), source);
  }
});

test("CLI rejects missing or empty protected literals before writing", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "escribe-humano-test-"));
  t.diagnostic(`Scratch directory: ${directory}`);
  const input = join(directory, "draft.txt");
  const output = join(directory, "existing.txt");
  await writeFile(input, "En la actualidad.");
  await writeFile(output, "unchanged");
  for (const argumentsList of [["--protect"], ["--protect", ""], ["--protect", "--report"]]) {
    const result = spawnSync(process.execPath, [
      fileURLToPath(new URL("./humanize.mjs", import.meta.url)), input,
      "-o", output, ...argumentsList,
    ], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /--protect requires a non-empty literal/u);
    assert.equal(await readFile(output, "utf8"), "unchanged");
    assert.equal(await readFile(input, "utf8"), "En la actualidad.");
  }
});

test("validates lexicon rules before returning them to callers", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "escribe-humano-test-"));
  t.diagnostic(`Scratch directory: ${directory}`);
  const source = join(directory, "lexicon.json");
  const valid = { language: "es", purpose: "test", entries: [
    { phrase: "example", category: "metadiscourse", action: "review" },
  ] };
  await writeFile(source, JSON.stringify(valid));
  assert.deepEqual(await loadLexicon(source), valid);
  for (const invalid of [
    null, { ...valid, language: "en" }, { ...valid, entries: [] },
    { ...valid, entries: [{ ...valid.entries[0], action: "rewrite" }] },
    { ...valid, entries: [{ ...valid.entries[0], category: "unknown" }] },
    { ...valid, entries: [{ ...valid.entries[0], action: "replace" }] },
    { ...valid, entries: [{ ...valid.entries[0], phrase: " " }] },
    { ...valid, entries: [valid.entries[0], { ...valid.entries[0], phrase: "EXAMPLE" }] },
  ]) {
    await writeFile(source, JSON.stringify(invalid));
    await assert.rejects(loadLexicon(source), /Invalid Spanish lexicon/u);
  }
});
