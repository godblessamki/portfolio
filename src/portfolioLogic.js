/** Pure logic, kept away from the DOM so it can be unit tested. */

/**
 * Filter projects by category id. 'all' (or nothing) returns every project.
 * @param {Array<{category: string}>} projects
 * @param {string} category
 */
export function filterProjects(projects, category) {
  if (!Array.isArray(projects)) return [];
  if (!category || category === 'all') return projects;
  return projects.filter((project) => project.category === category);
}

const ease = (t) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/**
 * How far the sun has set, from 0 (dusk) to 1 (night), eased at both ends.
 * Night is reached after scrolling 60% of one screen.
 * @param {number} scrollY
 * @param {number} viewportHeight
 */
export function getNightProgress(scrollY, viewportHeight) {
  return viewportHeight > 0 ? ease(scrollY / (viewportHeight * 0.6)) : 0;
}

/**
 * How close the page is to its end, from 0 to 1 over the last 60% of a screen.
 * @param {number} remaining pixels left to scroll
 * @param {number} viewportHeight
 */
export function getEndProgress(remaining, viewportHeight) {
  return viewportHeight > 0 ? ease(1 - remaining / (viewportHeight * 0.6)) : 0;
}
