import {canonicalExperiment} from "../experiments/routes";
import {extensionDictionaries} from "../i18n/extension";
﻿import { test } from "node:test";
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
    [...new Set([...applicationExperimentIds.map(canonicalExperiment),15,17,18,19,20,21,22])].sort((a, b) => a - b),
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
import { readFileSync, statSync } from "node:fs";
import { applicationPhotos } from "../experiments/applicationPhotos";

test("each application photo is a small local JPEG with source and licence metadata", () => {
  const files = new Set<string>();
  for (const id of applicationExperimentIds) {
    assert.equal(applicationPhotos[id].length, 3);
    for (const photo of applicationPhotos[id]) {
      assert.match(photo.src, /^photos\/applications\/[a-z]+\.jpg$/);
      assert.ok(
        photo.source.startsWith("https://commons.wikimedia.org/wiki/File:"),
      );
      assert.ok(photo.author.trim().length > 0);
      assert.ok(photo.license.trim().length > 0);
      if (photo.altKey)
        for (const dictionary of [kk, ru, en])
          assert.ok(dictionary[photo.altKey].trim().length > 0);
      const file = `public/${photo.src}`,
        bytes = readFileSync(file);
      assert.equal(bytes[0], 0xff);
      assert.equal(bytes[1], 0xd8);
      assert.ok(bytes.length < 50000, photo.src);
      files.add(file);
    }
  }
  assert.ok(
    [...files].reduce((sum, file) => sum + statSync(file).size, 0) < 1000000,
  );
});

import { createHash } from "node:crypto";
test("all 42 application photos have distinct paths, original sources and image contents", () => {
  const photos = Object.values(applicationPhotos).flat();
  assert.equal(photos.length, 42);
  assert.equal(new Set(photos.map((p) => p.src)).size, 42);
  assert.equal(new Set(photos.map((p) => p.source)).size, 42);
  assert.equal(
    new Set(
      photos.map((p) =>
        createHash("sha256")
          .update(readFileSync("public/" + p.src))
          .digest("hex"),
      ),
    ).size,
    42,
  );
  assert.notEqual(applicationPhotos[3][0].fit, "contain");
});
