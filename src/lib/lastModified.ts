/**
 * Per-page "last significant update" dates for sitemap.xml <lastmod>.
 *
 * Google only uses lastmod when it is consistently accurate. Stamping every
 * URL with the same date on each deploy makes Google ignore it, so each page
 * keeps its own date here.
 *
 * Bump a page's date when its main content changes (text, tables, numbers,
 * links). Layout or styling changes do not count. If you change a shared
 * module such as strengthStandards.ts, bump the pages whose numbers moved.
 *
 * Initial values (2026-11-22) are each page's last git commit, ignoring the
 * two site-wide layout commits of 2026-10-24 (f65d772, 33d3bf7).
 */
export const PAGE_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-08-11",
  "/column": "2026-12-07",
  "/questions": "2026-08-01",
  "/rm-calculator": "2026-12-26",
  "/weight-checker": "2026-12-07",
  "/calorie-calculator": "2026-09-18",
  "/guide": "2026-12-30",
  "/faq": "2026-07-04",
  "/gear": "2026-12-26",
  "/about": "2026-08-09",
  "/privacy": "2026-12-26",
  "/terms": "2026-07-04",

  "/column/10years": "2026-11-12",
  "/column/abs-body-fat": "2026-11-09",
  "/column/abs-training": "2026-11-09",
  "/column/alcohol": "2026-09-18",
  "/column/arm-training": "2026-12-04",
  "/column/back-benefits": "2026-12-07",
  "/column/back-pain": "2026-11-19",
  "/column/beginner-guide": "2026-12-07",
  "/column/bench-press-average": "2026-12-23",
  "/column/big3-accessory": "2026-10-19",
  "/column/big3-balance": "2026-11-02",
  "/column/big3-total": "2026-11-02",
  "/column/chest-home": "2026-11-27",
  "/column/deadlift-average": "2026-12-21",
  "/column/deadlift-grip": "2026-10-12",
  "/column/deadlift-weight-level": "2026-11-19",
  "/column/diet-rebound-muscle": "2026-12-16",
  "/column/dumbbell-press-level": "2026-10-01",
  "/column/dumbbell-weight": "2026-12-07",
  "/column/effect-timeline": "2026-12-30",
  "/column/everyday-training": "2026-10-26",
  "/column/frequency": "2026-12-18",
  "/column/gym-beginner": "2026-11-23",
  "/column/hip-training": "2026-11-16",
  "/column/home-back": "2026-11-05",
  "/column/leg-training": "2027-01-01",
  "/column/lifting-belt": "2026-12-25",
  "/column/metabolism": "2026-09-18",
  "/column/motivation": "2026-11-12",
  "/column/muscle-soreness": "2026-10-26",
  "/column/muscle-vs-cardio-women": "2026-09-18",
  "/column/over40": "2026-08-02",
  "/column/personal-gym-cost": "2026-12-26",
  "/column/plateau": "2026-12-28",
  "/column/power-rack": "2026-12-23",
  "/column/protein": "2026-11-08",
  "/column/protein-guide": "2026-11-08",
  "/column/pullup-progression": "2026-12-07",
  "/column/pushup-pullup-average": "2026-12-07",
  "/column/rest": "2026-12-29",
  "/column/sauna-bath": "2026-10-26",
  "/column/sets-and-reps": "2026-12-28",
  "/column/shoulder-training": "2026-10-29",
  "/column/sleep": "2026-11-03",
  "/column/split-routine": "2026-10-25",
  "/column/squat-average": "2026-12-18",
  "/column/squat-weight-level": "2026-10-22",
  "/column/strength-standards": "2026-11-30",
  "/column/stretch": "2026-09-18",
  "/column/training-order": "2026-12-07",
  "/column/women-40s-training": "2026-09-22",
  "/column/women-big3": "2026-12-11",
  "/column/women-muscle-slim": "2026-09-22",
  "/column/women-training-timing": "2026-08-02",
  "/column/warmup-sets": "2026-12-07",
  "/column/workout-time": "2026-12-02",
  "/column/chest-training": "2026-11-27",
  "/column/big3-progress": "2026-11-30",
  "/column/rest-interval": "2026-12-07",
  "/column/dumbbell-curl": "2026-12-04",
  "/column/plate-math": "2026-12-07",
  "/column/big3-10reps": "2026-12-21",
  "/column/max-test": "2026-12-30",
  "/column/pyramid-sets": "2026-12-14",
  "/column/diet-big3": "2026-12-16",
  "/column/big3-frequency": "2026-12-18",
  "/column/deadlift-sets": "2026-12-21",
  "/column/bench-spotter": "2026-12-23",
  "/column/wrist-wrap": "2026-12-25",
  "/column/form-check-video": "2026-12-28",
  "/column/training-log": "2026-12-30",
  "/column/squat-stance": "2027-01-01",
  "/column/after-illness": "2026-12-29",
};

/**
 * Returns the page's lastmod. Throws at build time when a page has no entry,
 * so a new article cannot ship without its own date.
 */
export function lastModifiedFor(path: string): Date {
  const date = PAGE_LAST_MODIFIED[path];
  if (!date) {
    throw new Error(
      `No lastmod for ${path}. Add it to PAGE_LAST_MODIFIED in src/lib/lastModified.ts.`,
    );
  }
  return new Date(date);
}
