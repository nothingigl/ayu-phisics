import { test } from "node:test";
import assert from "node:assert/strict";
import { shortTitles, summaries, relatedExperiments } from "../experiments/reading";
import { experiments } from "../experiments/catalog";
test("short reading content and related links cover all existing experiments", () => {
  for (const lang of ["kk", "ru", "en"] as const) {
    assert.equal(shortTitles[lang].length, 14);
    assert.equal(summaries[lang].length, 14);
    for (const text of [...shortTitles[lang], ...summaries[lang]]) assert.ok(text.trim() && !text.includes("???"));
  }
  assert.equal(relatedExperiments.length, 14);
  relatedExperiments.forEach((ids, index) => {
    assert.ok(ids.length >= 2 && ids.length <= 3);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(!ids.includes(index + 1));
    for (const id of ids) assert.ok(experiments.some(e => e.id === id));
  });
});
