import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProjects, getEndProgress, getNightProgress } from './portfolioLogic.js';
import { PROJECTS, PROJECT_CATEGORIES } from './portfolioData.js';
import { PROJECT_ART } from './projectArt.js';

test('filterProjects returns every project for "all"', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, PROJECTS.length);
});

test('filterProjects filters by category', () => {
  const titles = (category) => filterProjects(PROJECTS, category).map((p) => p.title);
  assert.deepEqual(titles('backend'), ['OrderingSystemMenza']);
  assert.deepEqual(titles('mobile'), ['IronTrack', 'SkyScan']);
  assert.deepEqual(titles('ml'), ['Air Drawing & Gesture Recognition']);
  assert.deepEqual(titles('nonexistent'), []);
});

test('every project has the same fields, a known category and an illustration', () => {
  const shape = Object.keys(PROJECTS[0]);
  const categories = PROJECT_CATEGORIES.map((c) => c.id);
  for (const project of PROJECTS) {
    assert.deepEqual(Object.keys(project), shape, project.id);
    assert.ok(categories.includes(project.category), project.id);
    assert.ok(PROJECT_ART[project.id], project.id);
    assert.equal(project.highlights.length, 3, project.id);
    assert.match(project.url, /^https:\/\/github\.com\/godblessamki\//);
  }
});

test('getNightProgress runs from dusk to night and stays in range', () => {
  assert.equal(getNightProgress(0, 900), 0);
  assert.equal(getNightProgress(-50, 900), 0);
  assert.equal(getNightProgress(270, 900), 0.5);
  assert.equal(getNightProgress(5000, 900), 1);
  assert.equal(getNightProgress(100, 0), 0);
});

test('getEndProgress only starts near the bottom of the page', () => {
  assert.equal(getEndProgress(2000, 900), 0);
  assert.equal(getEndProgress(270, 900), 0.5);
  assert.equal(getEndProgress(0, 900), 1);
  assert.equal(getEndProgress(-5, 900), 1);
});
