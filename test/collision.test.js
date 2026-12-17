"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const window = {};
vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, "../js/collision.js"), "utf8"),
  { window, Math }
);

test("detects a fracture intersecting a bobbin connection", () => {
  const start = { x: 0, y: 0 };
  const end = { x: 10, y: 0 };
  assert.equal(window.CryoCollision.segmentHitsCircle(start, end, { x: 5, y: 1, radius: 1 }), true);
});

test("does not detect a fracture outside the connection radius", () => {
  const start = { x: 0, y: 0 };
  const end = { x: 10, y: 0 };
  assert.equal(window.CryoCollision.segmentHitsCircle(start, end, { x: 5, y: 2, radius: 1 }), false);
});

test("handles a zero-length connection", () => {
  const point = { x: 4, y: 7 };
  assert.equal(window.CryoCollision.segmentHitsCircle(point, point, { x: 4, y: 7, radius: 0 }), true);
});
