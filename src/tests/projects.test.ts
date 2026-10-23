import { test } from "node:test";
import assert from "node:assert/strict";
import { projects, projectCategories, searchProjects } from "../projects/catalog";
import { projectMessages } from "../i18n/projects";
import { experiments } from "../experiments/catalog";
import type { Lang } from "../i18n";

test("project content is complete in three languages with honest statuses and valid links", () => {
  assert.ok(projects.length >= 8);
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  for (const p of projects) {
    assert.match(p.id, /^[a-z]+(?:-[a-z]+)*$/);
    assert.ok(projectCategories.includes(p.category));
    assert.equal(p.status, p.id === "physics-lab" ? "available" : "idea");
    for (const id of p.relatedExperiments) assert.ok(experiments.some(e => e.id === id));
    assert.deepEqual(Object.keys(p.translations).sort(), ["en", "kk", "ru"]);
    for (const value of Object.values(p.translations)) {
      assert.ok(value.steps.length >= 3 && value.steps.length <= 5);
      assert.ok(value.tools.length > 0 && value.phases.length > 0 && value.tags.length > 0);
      for (const text of Object.values(value).flat()) {
        assert.ok(text.trim().length > 0);
        assert.ok(!text.includes("???") && !text.includes("\uFFFD"), `${p.id}: damaged Unicode`);
      }
    }
    assert.notEqual(p.translations.kk.title, p.translations.en.title);
    assert.notEqual(p.translations.ru.title, p.translations.en.title);
  }
  for (const m of Object.values(projectMessages)) {
    assert.deepEqual(Object.keys(m).sort(), Object.keys(projectMessages.kk).sort());
    for (const v of Object.values(m)) assert.ok(v.trim() && !v.includes("???"));
  }
  assert.ok(projects.find(p => p.id === "mini-wind-tunnel")?.relatedExperiments.includes(13));
  assert.deepEqual(projects.find(p => p.id === "physics-lab")?.relatedExperiments, [1, 11, 13]);
});

test("project search recognises titles, descriptions and tags across languages and composes with category", () => {
  for (const p of projects) for (const lang of ["kk", "ru", "en"] as Lang[]) {
    const v = p.translations[lang];
    for (const query of [v.title.toUpperCase(), v.intro, v.tags[0]])
      assert.ok(searchProjects("all", `  ${query}  `).some(found => found.id === p.id));
    assert.ok(searchProjects(p.category, v.title).some(found => found.id === p.id));
    const other = projectCategories.find(c => c !== p.category)!;
    assert.equal(searchProjects(other, v.title).length, 0);
  }
  assert.equal(searchProjects("all", "no-such-project-9821").length, 0);
  assert.equal(searchProjects("all", "   ").length, projects.length);
});
