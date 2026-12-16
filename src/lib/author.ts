/**
 * 筆者の減量の記録（kg）。90kg超から78kgまで、約1年かけて落とした（diet-rebound-muscle・metabolism・effect-timeline と同じ事実）。
 * 本文に文章で書かれている箇所もあるので、値を変えるときは `grep -rn "78kg" src` で探して合わせて直す。
 */
export const AUTHOR_WEIGHT_LOSS = { from: 90, to: 78 } as const;

/**
 * 運営者（著者）情報の単一ソース。
 * E-E-A-T（経験・専門性・権威性・信頼性）を全ページで一貫して示すため、
 * 著者ボックス・about・gear など複数箇所でここを参照する。
 */
export const AUTHOR = {
  // 姉妹サービス（サクメシ・サクサプ）と note・X で共通のハンドル。
  // どこから辿っても同一人物だと分かるよう、変更するときは3サービス揃えること。
  name: "motsu",
  handle: "@MotMotsu",
  xUrl: "https://x.com/MotMotsu",
  noteUrl: "https://note.com/kahko",
  height: "173cm",
  // 実体験ベースの実績。具体的な数字ほど信頼性が高い。
  credentials: [
    "筋トレ歴15年",
    "フィジーク大会入賞",
    `${AUTHOR_WEIGHT_LOSS.from}kg→${AUTHOR_WEIGHT_LOSS.to}kg（−${AUTHOR_WEIGHT_LOSS.from - AUTHOR_WEIGHT_LOSS.to}kg）`,
  ],
  bioShort:
    "20代で体重90kg超の運動不足から一念発起。試行錯誤の末に大会入賞レベルまで体を変えた実体験をもとに発信しています。",
  aboutPath: "/about",
} as const;

/**
 * 筆者のBIG3の記録（kg）。start は始めた頃の重さ（3種目とも60kg前後）、ほかは自己ベスト。
 * 何年目に何kgだったかの年表は残っていない（/column/10years）。年表を作る文章に使わないこと。
 * 記事の本文（筆者欄・ガイド）にも同じ数字が文章で書かれている箇所があるので、値を変えるときは
 * `grep -rn "120kg\|160kg\|60kg前後" src` で探して合わせて直す。
 */
export const AUTHOR_LIFTS = { start: 60, bench: 120, squat: 120, deadlift: 160 } as const;

/** 始めた頃、ベンチプレスで start の重さを何回挙げられたか（「60kgを2〜3回がやっと」の少ないほう）。 */
export const AUTHOR_START_BENCH_REPS = 2;

/**
 * 自己ベストを体重比に直すときの体重（kg）。記録は体重80kg台の頃で正確な体重は残っていないため、
 * 計算上は85kgとし、低めに見積もるときは80kgを使う。
 */
export const AUTHOR_BEST_BODY_WEIGHT = 85;
export const AUTHOR_BEST_BODY_WEIGHT_LOW = 80;

/** JSON-LD の sameAs に渡す、同一人物であることを裏づける外部プロフィール。 */
export const AUTHOR_SAME_AS: string[] = [
  AUTHOR.xUrl,
  AUTHOR.noteUrl,
  "https://sakumeshi.app/about#author",
];
