import { test } from "node:test";
import assert from "node:assert/strict";
import { projects, projectCategories, searchProjects } from "../projects/catalog";
import { projectMessages } from "../i18n/projects";
import { experiments } from "../experiments/catalog";
import type { Lang } from "../i18n";

test("project content is complete in three languages with honest statuses and valid links", () => {
  assert.equal(projects.length, 5);
  assert.ok(projects.every(p=>p.photo));
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  for (const p of projects) {
    assert.match(p.id, /^[a-z]+(?:-[a-z]+)*$/);
    assert.ok(projectCategories.includes(p.category));
    assert.equal(p.status, p.photo ? "prototype" : p.id === "physics-lab" ? "available" : "idea");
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


test("only five supplied photographed prototypes remain, with unique local assets", async () => {
  const {readFileSync,statSync}=await import('node:fs');
  const photos=projects.filter(p=>p.photo);
  assert.equal(photos.length,5);
  assert.equal(new Set(photos.map(p=>p.photo!.src)).size,5);
  assert.deepEqual(photos.map(p=>p.photo!.source),['IMG_0775.HEIC','IMG_0780.HEIC','IMG_0787.HEIC','IMG_0798.HEIC','IMG_0800.HEIC']);
  for(const id of ['obstacle-robot','sorting-arm','physics-lab','study-planner','solar-angle','smart-irrigation','insulation','mini-wind-tunnel'])assert.ok(!projects.some(p=>p.id===id));
  for(const p of photos) {
    for(const path of [p.photo!.src,p.photo!.thumbnail]) {
      const bytes=readFileSync('public/'+path);
      assert.equal(bytes.toString("ascii",0,4),"RIFF");
      assert.equal(bytes.toString("ascii",8,12),"WEBP");
      assert.equal(bytes.toString("ascii",12,16),"VP8X");
      assert.ok(bytes[20] & 0x10, "Real alpha channel required");
      assert.equal(bytes.readUIntLE(24,3)+1,path.includes("-thumb")?600:1200);
      assert.equal(bytes.readUIntLE(27,3)+1,path.includes("-thumb")?450:900);
      assert.ok(statSync('public/'+path).size<160000);
    }
    assert.ok(Object.values(p.translations).every(t=>t.photoAlt && t.photoAlt.length>25));
  }
});


test("project experiment explanations cover exactly the linked stable IDs in every language",async()=>{
 const {projectExperimentNotes}=await import('../i18n/project-links');
 for(const lang of ['kk','ru','en'] as const){
  assert.deepEqual(Object.keys(projectExperimentNotes[lang]).sort(),projects.map(p=>p.id).sort());
  for(const project of projects){const notes=projectExperimentNotes[lang][project.id];assert.deepEqual(Object.keys(notes).map(Number).sort((a,b)=>a-b),[...project.relatedExperiments].sort((a,b)=>a-b));for(const note of Object.values(notes))assert.ok(note.length>35&&!note.includes('???'));}
 }
});
