import { COLUMN_ARTICLES } from "@/lib/columns";

/**
 * 「合わせて読みたい」に出すリンク。記事ごとに手で選ぶ（同じカテゴリの自動表示はしない）。
 * 選び方: その記事を読み終えた人が次に持つ疑問に答えるページ。本文中にすでにリンクがある記事はなるべく避ける。
 * タイトルはコラム一覧（columns.ts）とツールの表から引くので、ここには書かない。
 */

// Tool pages that can appear in the box. Labels are shown as the link title.
const TOOLS: Record<string, { title: string; description: string }> = {
  "/weight-checker": {
    title: "筋トレ適正重量診断｜BIG3の目標重量を体重比で判定",
    description: "体重と今の重量を入れると、BIG3それぞれのレベルと次の目標重量が分かります。",
  },
  "/rm-calculator": {
    title: "RM換算表と1RM計算機",
    description: "「60kgを8回」のような記録から、1RMと何kgで何回できるかを計算します。",
  },
  "/calorie-calculator": {
    title: "筋トレカロリー消費計算ツール",
    description: "種目と体重・時間から、筋トレで消費するカロリーを計算します。",
  },
  "/questions": {
    title: "今日の筋トレメニューをAIで作る（無料）",
    description: "いくつかの質問に答えるだけで、今日1回分のメニューが出ます。",
  },
};

const RELATED: Record<string, string[]> = {
  "10years": ["motivation", "effect-timeline", "/questions"],
  "abs-body-fat": ["protein", "/calorie-calculator", "muscle-vs-cardio-women"],
  "abs-training": ["workout-time", "split-routine", "metabolism"],
  "after-illness": ["sleep", "everyday-training", "/questions"],
  alcohol: ["sleep", "abs-body-fat", "protein"],
  "arm-training": ["chest-training", "sets-and-reps", "dumbbell-weight"],
  "back-benefits": ["back-pain", "deadlift-average", "pullup-progression"],
  "back-pain": ["warmup-sets", "power-rack", "stretch"],
  "beginner-guide": ["gym-beginner", "split-routine", "/questions"],
  "bench-press-average": ["chest-training", "plateau", "warmup-sets"],
  "big3-accessory": ["plateau", "workout-time", "/weight-checker"],
  "big3-balance": ["plateau", "women-big3", "sets-and-reps"],
  "big3-progress": ["big3-accessory", "big3-total", "warmup-sets"],
  "big3-total": ["big3-accessory", "plateau", "women-big3"],
  "chest-home": ["dumbbell-press-level", "home-back", "pullup-progression"],
  "chest-training": ["warmup-sets", "plateau", "/weight-checker"],
  "deadlift-average": ["back-pain", "warmup-sets", "big3-balance"],
  "deadlift-grip": ["back-pain", "home-back", "strength-standards"],
  "deadlift-weight-level": ["warmup-sets", "plateau", "big3-accessory"],
  "diet-rebound-muscle": ["muscle-vs-cardio-women", "women-40s-training", "protein"],
  "dumbbell-curl": ["sets-and-reps", "dumbbell-press-level", "/rm-calculator"],
  "dumbbell-press-level": ["chest-training", "warmup-sets", "shoulder-training"],
  "dumbbell-weight": ["home-back", "arm-training", "dumbbell-press-level"],
  "effect-timeline": ["motivation", "10years", "beginner-guide"],
  "everyday-training": ["workout-time", "sleep", "/questions"],
  frequency: ["workout-time", "beginner-guide", "/questions"],
  "gym-beginner": ["power-rack", "training-order", "workout-time"],
  "hip-training": ["women-big3", "back-pain", "metabolism"],
  "home-back": ["chest-home", "pushup-pullup-average", "back-benefits"],
  "leg-training": ["warmup-sets", "lifting-belt", "back-pain"],
  "lifting-belt": ["warmup-sets", "power-rack", "deadlift-average"],
  metabolism: ["muscle-vs-cardio-women", "protein", "women-muscle-slim"],
  motivation: ["effect-timeline", "workout-time", "/questions"],
  "muscle-soreness": ["everyday-training", "split-routine", "protein"],
  "muscle-vs-cardio-women": ["women-training-timing", "abs-body-fat", "women-muscle-slim"],
  over40: ["women-40s-training", "back-pain", "frequency"],
  "personal-gym-cost": ["gym-beginner", "beginner-guide", "/questions"],
  plateau: ["sleep", "warmup-sets", "big3-accessory"],
  "squat-stance": ["squat-weight-level", "leg-training", "warmup-sets"],
  "training-log": ["max-test", "pyramid-sets", "big3-total"],
  "form-check-video": ["warmup-sets", "squat-weight-level", "deadlift-sets"],
  "wrist-wrap": ["bench-spotter", "bench-press-average", "chest-training"],
  "bench-spotter": ["plateau", "pyramid-sets", "/weight-checker"],
  "deadlift-sets": ["deadlift-weight-level", "lifting-belt", "big3-accessory"],
  "big3-frequency": ["workout-time", "plateau", "bench-press-average"],
  "diet-big3": ["big3-progress", "big3-total", "metabolism"],
  "pyramid-sets": ["big3-10reps", "dumbbell-press-level", "plateau"],
  "max-test": ["big3-10reps", "big3-progress", "plateau"],
  "big3-10reps": ["big3-progress", "plateau", "bench-press-average"],
  "plate-math": ["warmup-sets", "bench-press-average", "/rm-calculator"],
  "power-rack": ["warmup-sets", "lifting-belt", "squat-weight-level"],
  "protein-guide": ["protein", "diet-rebound-muscle", "alcohol"],
  protein: ["protein-guide", "sleep", "alcohol"],
  "pullup-progression": ["home-back", "back-benefits", "pushup-pullup-average"],
  "pushup-pullup-average": ["pullup-progression", "chest-home", "home-back"],
  rest: ["sleep", "after-illness", "muscle-soreness"],
  "rest-interval": ["training-order", "split-routine", "/questions"],
  "sauna-bath": ["stretch", "alcohol", "everyday-training"],
  "sets-and-reps": ["big3-balance", "dumbbell-weight", "/weight-checker"],
  "shoulder-training": ["chest-training", "dumbbell-press-level", "workout-time"],
  sleep: ["muscle-soreness", "protein", "everyday-training"],
  "split-routine": ["everyday-training", "workout-time", "chest-training"],
  "squat-average": ["leg-training", "warmup-sets", "back-pain"],
  "squat-weight-level": ["leg-training", "lifting-belt", "big3-balance"],
  "strength-standards": ["big3-accessory", "plateau", "sets-and-reps"],
  stretch: ["warmup-sets", "back-pain", "training-order"],
  "training-order": ["split-routine", "sets-and-reps", "/questions"],
  "warmup-sets": ["back-pain", "workout-time", "bench-press-average"],
  "women-40s-training": ["diet-rebound-muscle", "women-big3", "women-muscle-slim"],
  "women-big3": ["hip-training", "lifting-belt", "power-rack"],
  "women-muscle-slim": ["hip-training", "muscle-vs-cardio-women", "women-big3"],
  "women-training-timing": ["muscle-vs-cardio-women", "women-muscle-slim", "everyday-training"],
  "workout-time": ["split-routine", "everyday-training", "/questions"],
};

export type RelatedLink = { href: string; title: string; description: string };

/** Resolve the related links for a column slug. Throws at build time on unknown targets. */
export function relatedLinks(slug: string): RelatedLink[] {
  const targets = RELATED[slug];
  if (!targets) throw new Error(`relatedLinks: no entry for "${slug}" in relatedLinks.ts`);
  return targets.map((target) => {
    if (target.startsWith("/")) {
      const tool = TOOLS[target];
      if (!tool) throw new Error(`relatedLinks: unknown tool "${target}"`);
      return { href: target, ...tool };
    }
    const href = `/column/${target}`;
    if (target === slug) throw new Error(`relatedLinks: "${slug}" links to itself`);
    const article = COLUMN_ARTICLES.find((a) => a.href === href);
    if (!article) throw new Error(`relatedLinks: "${target}" is not in columns.ts`);
    return article;
  });
}
