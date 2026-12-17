"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const window = {};
vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, "../js/levels.js"), "utf8"),
  { window }
);

test("defines five playable levels with progressively longer sequences", () => {
  const levels = window.CryoLevels;
  assert.equal(levels.length, 5);
  assert.deepEqual(Array.from(levels, (level) => level.sequence.length), [4, 5, 6, 7, 8]);
});

test("each level has valid bobbin pairs and positive resources", () => {
  for (const level of window.CryoLevels) {
    assert.ok(level.seconds > 0);
    assert.ok(level.thread > 0);
    assert.ok(level.phaseSeconds > 0);
    for (const pair of level.sequence) {
      assert.equal(pair.length, 2);
      assert.ok(pair.every((bobbin) => Number.isInteger(bobbin) && bobbin >= 0 && bobbin < 6));
      assert.notEqual(pair[0], pair[1]);
    }
  }
});
