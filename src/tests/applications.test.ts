import { test } from "node:test";
import assert from "node:assert/strict";
import { kk } from "../i18n/kk";
import { ru } from "../i18n/ru";
import { en } from "../i18n/en";
import {
  applicationExperimentIds,
  applicationKeys,
  hasApplications,
} from "../i18n/applicationKeys";
import { experiments } from "../experiments/catalog";

test("real-life applications cover the exact stable catalogue IDs", () => {
  assert.deepEqual(
    [...applicationExperimentIds].sort((a, b) => a - b),
    experiments.map((e) => e.id).sort((a, b) => a - b),
  );
  assert.equal(hasApplications(0), false);
  assert.equal(hasApplications(15), false);
});
test("each experiment has an introduction and three distinct translated examples in all dictionaries", () => {
  for (const dictionary of [kk, ru, en]) {
    assert.ok(dictionary.applicationsHeading.trim().length > 0);
    for (const id of applicationExperimentIds) {
      const keys = applicationKeys(id);
      assert.ok(
        dictionary[keys.intro].trim().length > 0,
        `Missing intro ${id}`,
      );
      assert.equal(keys.examples.length, 3);
      const titles = new Set<string>(),
        texts = new Set<string>();
      for (const example of keys.examples) {
        const title = dictionary[example.title],
          text = dictionary[example.text];
        assert.ok(title.trim().length > 0, example.title);
        assert.ok(text.trim().length > 0, example.text);
        titles.add(title);
        texts.add(text);
      }
      assert.equal(titles.size, 3);
      assert.equal(texts.size, 3);
    }
  }
});
