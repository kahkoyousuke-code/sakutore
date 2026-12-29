/**
 * BIG3（ベンチプレス・スクワット・デッドリフト）の体重比目安。
 *
 * ここがサイト唯一の出典。/column/strength-standards と /weight-checker が
 * 同じ数字を出すために、両方がこのファイルを読む。
 *
 * 以前は2ページが別々に比率をハードコードしていて、体重70kg・中級の
 * スクワットが記事105kg／ツール87.5kgと食い違っていた。
 * 同じ問いに2つの答えを返すのはツール系サイトとして最悪なので、
 * 数字を足すときは必ずここに足すこと。
 */

export type Level = "未経験" | "初心者" | "中級者" | "上級者" | "エリート";

export type Row = {
  level: Level;
  ratio: number;
  note: string;
};

export type Gender = "male" | "female";

export type LiftId = "bench" | "squat" | "deadlift";

// Body weights used as table columns. Men cover the common 50-100kg range,
// women a lighter band, so "BIG3 by body weight" queries land on a real number.
export const MEN_WEIGHTS = [50, 60, 70, 80, 90, 100];
export const WOMEN_WEIGHTS = [45, 50, 55, 60, 65];

/**
 * 次のレベルに上がるまでの期間（月）。[短いほう, 長いほう]。
 * 上級者→エリートは幅を決められないので null（文章は LEVEL_STEP_PERIOD の文言を使う）。
 */
export const LEVEL_STEP_MONTHS: Record<Level, readonly [number, number] | null> = {
  未経験: [6, 12],
  初心者: [12, 24],
  中級者: [36, 60],
  上級者: null,
  エリート: null,
};

/** 月数を「6ヶ月」「1年」「1年半」の形にする。 */
export const formatMonths = (m: number) => {
  if (m < 12) return `${m}ヶ月`;
  const years = Math.floor(m / 12);
  const rest = m % 12;
  if (rest === 0) return `${years}年`;
  if (rest === 6) return `${years}年半`;
  return `${years}年${rest}ヶ月`;
};

/** [短いほう, 長いほう] の月数を「約6ヶ月〜1年」「約1〜2年」の形にする。 */
export const formatMonthRange = ([a, b]: readonly [number, number], about = true) => {
  const head = about ? "約" : "";
  if (a % 12 === 0 && b % 12 === 0) return `${head}${a / 12}〜${b / 12}年`;
  return `${head}${formatMonths(a)}〜${formatMonths(b)}`;
};

/** How long the step up to the next level typically takes. */
export const LEVEL_STEP_PERIOD: Record<Level, string | null> = {
  未経験: formatMonthRange(LEVEL_STEP_MONTHS.未経験!),
  初心者: formatMonthRange(LEVEL_STEP_MONTHS.初心者!),
  中級者: formatMonthRange(LEVEL_STEP_MONTHS.中級者!),
  上級者: "数年〜（到達者はごく一部）",
  エリート: null,
};

const LEVEL_ORDER: Level[] = ["未経験", "初心者", "中級者", "上級者", "エリート"];

/**
 * 始めてから、そのレベルに届くまでの期間（月）。LEVEL_STEP_MONTHS を下から足し上げたもの。
 * 未経験は [0, 0]（始めた時点）。途中に null の段があるレベルは null。
 */
export const levelArrivalMonths = (level: Level): readonly [number, number] | null => {
  let lo = 0;
  let hi = 0;
  for (const lv of LEVEL_ORDER) {
    if (lv === level) return [lo, hi];
    const step = LEVEL_STEP_MONTHS[lv];
    if (!step) return null;
    lo += step[0];
    hi += step[1];
  }
  return null;
};

// Notes that mention time must read from LEVEL_STEP_PERIOD, so a page that
// shows both the note and the period table never gives two answers.
export const benchRows: Row[] = [
  { level: "未経験", ratio: 0.5, note: "はじめてバーベルを握る段階" },
  { level: "初心者", ratio: 0.75, note: `${LEVEL_STEP_PERIOD.未経験}続ければ届く` },
  { level: "中級者", ratio: 1.0, note: "体重と同じ重さ。最初の大きな壁" },
  { level: "上級者", ratio: 1.25, note: "ジムで一目置かれるライン" },
  { level: "エリート", ratio: 1.5, note: "競技志向の領域" },
];

export const squatRows: Row[] = [
  { level: "未経験", ratio: 0.75, note: "フォーム習得が最優先" },
  { level: "初心者", ratio: 1.25, note: "体重の1.25倍" },
  { level: "中級者", ratio: 1.5, note: "下半身が「使える」ラインに" },
  { level: "上級者", ratio: 2.0, note: "体重の2倍。到達者は少数" },
  { level: "エリート", ratio: 2.5, note: "競技志向の領域" },
];

export const deadliftRows: Row[] = [
  { level: "未経験", ratio: 1.0, note: "背中を丸めないことが全て" },
  { level: "初心者", ratio: 1.5, note: "BIG3で最も伸びが速い" },
  { level: "中級者", ratio: 2.0, note: "体重の2倍" },
  { level: "上級者", ratio: 2.5, note: "ベルトとグリップが必須に" },
  { level: "エリート", ratio: 3.0, note: "競技志向の領域" },
];

// Sum of the three lifts at the same level. Quoted as "BIG3 total".
export const totalRows: Row[] = [
  { level: "未経験", ratio: 2.25, note: "3種目とも始めたばかり" },
  { level: "初心者", ratio: 3.5, note: `${LEVEL_STEP_PERIOD.未経験}で届く人が多い` },
  { level: "中級者", ratio: 4.5, note: "BIG3合計の最初の目標地点" },
  { level: "上級者", ratio: 5.75, note: "3種目とも高い水準で揃っている" },
  { level: "エリート", ratio: 7.0, note: "競技志向の領域" },
];

// Women's standards stop at 上級者: there is no reliable 未経験 / エリート
// band to quote, so the tool must not offer those levels for women either.
export const womenBenchRows: Row[] = [
  { level: "初心者", ratio: 0.4, note: "バーベル（20kg）だけでも十分な段階" },
  { level: "中級者", ratio: 0.6, note: "上半身で最も伸びにくい種目" },
  { level: "上級者", ratio: 0.8, note: "続けている女性でも到達者は多くない" },
];

export const womenSquatRows: Row[] = [
  { level: "初心者", ratio: 0.75, note: "自重で深くしゃがめてから重量へ" },
  { level: "中級者", ratio: 1.1, note: "体重を超えるあたり" },
  { level: "上級者", ratio: 1.5, note: "男性の中級者と同じ比率" },
];

export const womenDeadliftRows: Row[] = [
  { level: "初心者", ratio: 1.0, note: "女性が最初に体重を超えやすい種目" },
  { level: "中級者", ratio: 1.3, note: "お尻と背中が使えている証拠" },
  { level: "上級者", ratio: 1.8, note: "男性の中級者に近い水準" },
];

export const LIFTS: { id: LiftId; label: string; icon: string }[] = [
  { id: "bench", label: "ベンチプレス", icon: "🏋️" },
  { id: "squat", label: "スクワット", icon: "🦵" },
  { id: "deadlift", label: "デッドリフト", icon: "💪" },
];

const ROWS: Record<Gender, Record<LiftId, Row[]>> = {
  male: { bench: benchRows, squat: squatRows, deadlift: deadliftRows },
  female: {
    bench: womenBenchRows,
    squat: womenSquatRows,
    deadlift: womenDeadliftRows,
  },
};

/** Rows for one gender / lift. */
export const rowsFor = (gender: Gender, lift: LiftId): Row[] =>
  ROWS[gender][lift];

/**
 * BIG3を週に何回やるかの、サクトレの基準（/column/big3-frequency）。
 * 胸・背中・脚は中2〜3日あける（recoveryStandards の large）ので、1種目の上限は週2回。
 * デッドリフトは背中と脚の両方を使い、スクワットの日・背中の日と重なるので週1回。
 * bench-press-average・squat-average・deadlift-average の「頻度」の項目もここを読む。
 */
export const BIG3_WEEKLY: Record<LiftId, number> = { bench: 2, squat: 2, deadlift: 1 };

/**
 * Levels available for a gender, in order.
 * Bench is the reference lift; all three share the same level set.
 */
export const levelsFor = (gender: Gender): Level[] =>
  ROWS[gender].bench.map((row) => row.level);

/** Training experience each level roughly corresponds to. */
export const LEVEL_EXPERIENCE: Record<Level, string> = {
  未経験: "〜6ヶ月",
  初心者: "6ヶ月〜2年",
  中級者: "2〜5年",
  上級者: "5年以上",
  エリート: "競技志向",
};

/**
 * 逆引き：体重比から、その人が今どのレベルにいるかを返す。
 *
 * 表（レベル→必要重量）とは逆向きの引き方。重量を打ち込んで検索する人
 * （「big3 250kg」「スクワット 140kg」など）に answers を返すために使う。
 * 最も下のレベルにも届かない場合は null（＝未経験の手前）。
 */
export const levelForRatio = (rows: Row[], ratio: number): Level | null => {
  let current: Level | null = null;
  for (const row of rows) {
    if (ratio >= row.ratio) current = row.level;
  }
  return current;
};

/**
 * トレーニングベルトを検討し始める目安（体重比）。スクワット・デッドリフト共通。
 *
 * squat-average / deadlift-average / deadlift-weight-level / lifting-belt に
 * 同じ「体重の1.5倍」が別々に書かれていたので、ここを唯一の出典にする。
 * レベルの境目（squatRows の中級者・deadliftRows の初心者）とは独立した値で、
 * 偶然同じ1.5になっているだけなので、レベル側の比率を流用しないこと。
 */
export const BELT_START_RATIO = 1.5;

/**
 * 回数から1RM（1回だけ挙がる重量）を推定する。Epley式で、1回はそのまま。
 * 「デッドリフト90kgを5回」のような回数込みの検索に、記事側で係数を
 * 直書きせずに答えるために置く。10回を超えると誤差が大きくなるので、
 * 記事では10回までに留めること。
 *
 * 丸めは /rm-calculator と同じ0.1kg単位。0.5kg単位にすると「100kg×5回」が
 * ツールでは116.7kg・記事では116.5kgと食い違うので揃えてある。
 */
export const estimate1RM = (weight: number, reps: number) =>
  reps <= 1 ? weight : Math.round(weight * (1 + reps / 30) * 10) / 10;

/**
 * 1RMから「N回できる重さ」を出す。estimate1RM の逆算（Epley式）で、
 * /rm-calculator の換算表と同じ式・同じ0.1kg丸めにしてある。
 */
export const weightForReps = (oneRM: number, reps: number) =>
  reps <= 1 ? oneRM : Math.round((oneRM / (1 + reps / 30)) * 10) / 10;

/**
 * セットの型（/column/sets-and-reps）。回数と休憩は /column/beginner-guide の目的別の表
 * （筋力 1〜5回・休憩3〜5分／筋肉を大きくする 6〜12回・休憩1〜2分）に合わせてある（GOAL_ZONES が単一ソース）。
 * beginner-guide の表を変えたらここも直すこと。
 */
const restLabel = (min: number, max: number) => `${min}〜${max}分`;

export const SET_SCHEMES = [
  { label: "5×5", sets: 5, reps: 5, restMin: 3, restMax: 5, rest: restLabel(3, 5), purpose: "重量を伸ばす（筋力寄り）" },
  { label: "3×8", sets: 3, reps: 8, restMin: 1, restMax: 2, rest: restLabel(1, 2), purpose: "筋力と筋肥大の中間" },
  { label: "3×10", sets: 3, reps: 10, restMin: 1, restMax: 2, rest: restLabel(1, 2), purpose: "体を大きくする（筋肥大寄り）" },
] as const;

/** その回数で限界が来る重さが、1RMの何%か（Epley式・整数%）。 */
export const loadPercentForReps = (reps: number) =>
  reps <= 1 ? 100 : Math.round(100 / (1 + reps / 30));

type GoalZoneDef = {
  goal: string;
  /** 回数の範囲。repsMax が null は「以上」。 */
  repsMin: number;
  repsMax: number | null;
  rest: string;
};

const GOAL_ZONE_DEFS: GoalZoneDef[] = [
  { goal: "筋力を上げる", repsMin: 1, repsMax: 5, rest: SET_SCHEMES.find((s) => s.label === "5×5")!.rest },
  { goal: "筋肉を大きくする", repsMin: 6, repsMax: 12, rest: SET_SCHEMES.find((s) => s.label === "3×10")!.rest },
  { goal: "筋持久力", repsMin: 13, repsMax: null, rest: "30〜60秒" },
];

/**
 * 目的別の重さ・回数・休憩の単一ソース（/column/beginner-guide の表、/rm-calculator の色分け、
 * /column/rest-interval など）。回数の区切りは切れ目なくつなぎ（1〜5／6〜12／13〜）、
 * 重さの%は回数から Epley 式で出す（例：5回が限界＝約86%）。
 * 筋力と筋肥大の休憩は SET_SCHEMES と同じ値を読む。持久力の行は SET_SCHEMES に型が無いのでここに置く。
 */
export const GOAL_ZONES = GOAL_ZONE_DEFS.map((z) => ({
  ...z,
  reps: z.repsMax === null ? `${z.repsMin}回以上` : `${z.repsMin}〜${z.repsMax}回`,
  load:
    z.repsMin === 1
      ? `${loadPercentForReps(z.repsMax!)}%以上`
      : z.repsMax === null
        ? `${loadPercentForReps(z.repsMin)}%以下`
        : `${loadPercentForReps(z.repsMax)}〜${loadPercentForReps(z.repsMin)}%`,
}));

/** 回数（その重さで限界が来る回数）から、どの目的の帯かを返す。 */
export const goalZoneForReps = (reps: number) =>
  GOAL_ZONES.find((z) => reps >= z.repsMin && (z.repsMax === null || reps <= z.repsMax)) ??
  GOAL_ZONES[GOAL_ZONES.length - 1];

/**
 * 1セット目の最後に残す余裕の回数。全セット同じ重さでやり切るために、
 * 「決めた回数＋この回数」で限界が来る重さを使う（後半のセットで余裕が減るのは想定内）。
 */
export const SET_RESERVE_REPS = 2;

/** 全セット決めた回数ができたら、次に上げる重さ（kg）。バーの片側1.25kgずつ。 */
export const WEIGHT_STEP_KG = 2.5;

/**
 * プレートで作れる重さ（WEIGHT_STEP_KG 刻み）のうち、計算値以下でいちばん重いもの。
 * 計算上の重さ（例：85.1kg）を、実際にバーで組む重さ（85kg）に直すときに使う。
 */
export const toPlate = (kg: number) => Math.floor(kg / WEIGHT_STEP_KG) * WEIGHT_STEP_KG;

/**
 * プレートで作れる重さ（WEIGHT_STEP_KG 刻み）のうち、計算値以上でいちばん軽いもの。
 * 「このレベルに届くには◯kgを10回」のような境目の表示用。切り下げると、表の重さちょうどを
 * こなしても estimate1RM → levelForRatio（/weight-checker の判定）でそのレベルに届かなくなる。
 * 1e-9 は 70 ÷ (1 + 10/30) が 52.50000000000001 になるような誤差で一段上がるのを防ぐため。
 */
export const toPlateUp = (kg: number) => Math.ceil(kg / WEIGHT_STEP_KG - 1e-9) * WEIGHT_STEP_KG;

/**
 * 1RMの目安に届くための「N回できる重さ」（WEIGHT_STEP_KG 刻みに切り上げ）。
 * 実際に組む重さ（schemeWeight → toPlate で切り下げ）とは向きが逆なので混ぜないこと。
 */
export const repsWeightToReach = (oneRM: number, reps: number) =>
  toPlateUp(reps <= 1 ? oneRM : oneRM / (1 + reps / 30));

/**
 * デッドリフトの組み方の、サクトレの基準（/column/deadlift-sets）。
 * 回数は5×5と同じ5回、セット数は5×5の5セットではなく1〜3セット（/column/sets-and-reps と同じ）。
 * 回数が増えるほど後半で腰が丸まりやすいので、10回前後では組まない（big3-10reps・pyramid-sets と同じ方針）。
 */
export const DEADLIFT_REPS = SET_SCHEMES.find((s) => s.label === "5×5")!.reps;
export const DEADLIFT_SETS = { min: 1, max: 3 } as const;

/** 型の回数で全セットやり切れる重さ。1RM × 1/(1 + (回数＋余裕)/30)。 */
export const schemeWeight = (oneRM: number, reps: number) =>
  weightForReps(oneRM, reps + SET_RESERVE_REPS);

/**
 * ピラミッド法（/column/pyramid-sets）の回数。1セットごとに回数を減らし、そのぶん重さを上げる。
 * 3つとも GOAL_ZONES の「筋肉を大きくする」帯（6〜12回）に入る。
 * 4段目（6回など）を足すと、軽い1RMでは2.5kg刻みのため同じ重さが続くので、3段にしてある。
 */
export const PYRAMID_REPS = [12, 10, 8] as const;

/**
 * ピラミッド法の各セットの重さ。重さの決め方は SET_SCHEMES と同じ「回数＋SET_RESERVE_REPS回で限界が来る重さ」
 * （schemeWeight）を、プレートで組める重さに切り下げる。並びは軽い順（PYRAMID_REPS の順）。
 */
export const pyramidWeights = (oneRM: number) =>
  PYRAMID_REPS.map((reps) => ({ reps, kg: toPlate(schemeWeight(oneRM, reps)) }));

/** オリンピックバー（ジムの長いバーベル）の重さ（kg）。 */
export const BAR_KG = 20;

/**
 * 計算で使うプレートの重さ（kg）。重い順。これらがそろっている前提で計算する（ジムによって無いものもある）。
 * いちばん軽い1.25kgを左右に付けると WEIGHT_STEP_KG（2.5kg）になる。25kgのプレートを置いているジムもあるが、ここでは数えない。
 */
export const PLATE_SIZES = [20, 15, 10, 5, 2.5, 1.25] as const;

/**
 * その重さにするために片側に付けるプレート（重い順）。カラーの重さは数えない。
 * バーより軽い、またはプレートで作れない重さ（2.5kg刻みでない）は null。
 */
export const platesPerSide = (totalKg: number, barKg: number = BAR_KG): number[] | null => {
  if (totalKg < barKg) return null;
  let rest = Math.round(((totalKg - barKg) / 2) * 100) / 100;
  const plates: number[] = [];
  for (const p of PLATE_SIZES) {
    while (rest >= p - 1e-9) {
      plates.push(p);
      rest = Math.round((rest - p) * 100) / 100;
    }
  }
  return rest === 0 ? plates : null;
};

/**
 * アップセット（本番の前に軽い重さから上げていくセット）の、サクトレの基準。
 * pct は本番の重さに対する割合で、0 は「バーだけ」。
 * /column/training-order の例（本番80kg → バーだけ10回 → 40kg×5回 → 60kg×3回）と同じ割合。
 * アップで疲れないよう、重くなるほど回数を減らす。
 */
export const WARMUP_STEPS = [
  { pct: 0, reps: 10, label: "バーだけ" },
  { pct: 0.5, reps: 5, label: "本番の半分" },
  { pct: 0.75, reps: 3, label: "本番の4分の3" },
] as const;

/** step は WARMUP_STEPS の何段目か（0 始まり）。飛ばした段は返さない。 */
export type WarmupSet = { kg: number; reps: number; bar: boolean; step: number };

/**
 * 本番の重さ（kg）から、アップセットの重さと回数を出す。
 * 重さはプレートで組める重さ（toPlate）に丸め、バーより軽い段、ひとつ前のセット以下の重さになる段、
 * 本番の重さに届いてしまう段は飛ばす（本番が軽いほど段が減り、本番がバーだけならアップなし）。
 */
export const warmupSets = (workKg: number): WarmupSet[] => {
  const sets: WarmupSet[] = [];
  WARMUP_STEPS.forEach((step, i) => {
    const kg = step.pct === 0 ? BAR_KG : toPlate(workKg * step.pct);
    const prev = sets[sets.length - 1]?.kg ?? 0;
    if (kg < BAR_KG || kg <= prev || kg >= workKg) return;
    sets.push({ kg, reps: step.reps, bar: step.pct === 0, step: i });
  });
  return sets;
};

/**
 * 病み上がりに重さを戻すときの、サクトレの基準（/column/after-illness）。
 * pct は休む前に本番のセットで使っていた重さ（1RMではない）に対する割合。3回かけて上げ、4回目で元の重さに戻す。
 * 医学的に決まった割合ではないので、記事では必ず「目安」と断って使うこと。
 */
export const RETURN_STEPS = [
  { pct: 0.5, sets: "1〜2セット" },
  { pct: 0.7, sets: "2セット" },
  { pct: 0.85, sets: "いつもどおり" },
] as const;

/** 休む前の本番の重さ（kg）から、再開1〜3回目の重さ（プレートで組める重さ・バーより軽くはしない）を出す。 */
export const returnWeights = (workKg: number) =>
  RETURN_STEPS.map((s) => Math.max(BAR_KG, toPlate(workKg * s.pct)));

/**
 * 1RMを実際に測るときの、サクトレの基準（/column/max-test）。
 * 基準は直近の「◯kgを◯回」から出した推定1RM（estimate1RM）。
 * 流れ：warmupSets(推定1RM) → 推定1RMの MAX_TEST_SINGLE_PCT で1回 → 挑戦を最大 MAX_ATTEMPT_PCTS.length + 1 本。
 * 1本目は推定が多少ずれていても挙がりやすい重さ（推定1RMは式によって数%ずれるため90%）、2本目で推定1RM、
 * 3本目は2本目に MAX_ATTEMPT_JUMP_KG を足す。失敗したらその日はそこで終わり（サクトレの安全寄りの基準。
 * 一般的な手順では重さを下げて再挑戦することもある）、最後に挙がった重さを1RMとする。
 * 上げ幅はベンチプレスを小さく、スクワット・デッドリフトを大きくする（扱う重さが大きく、2.5kgでは差が小さすぎるため）。
 */
export const MAX_TEST_SINGLE_PCT = 0.85;
export const MAX_ATTEMPT_PCTS = [0.9, 1] as const;
export const MAX_ATTEMPT_JUMP_KG: Record<LiftId, number> = { bench: 2.5, squat: 5, deadlift: 5 };

export type MaxTestPlan = {
  warmups: WarmupSet[];
  /** アップの最後に1回だけ挙げる重さ。 */
  single: number;
  /** 1本目・2本目・3本目の重さ。 */
  attempts: number[];
};

/** 推定1RM（kg）と種目から、測定の日の重さの並びを出す。重さはプレートで組める重さに切り下げる。 */
export const maxTestPlan = (estimated1RM: number, lift: LiftId): MaxTestPlan => {
  const warmups = warmupSets(estimated1RM);
  const single = toPlate(estimated1RM * MAX_TEST_SINGLE_PCT);
  const base = MAX_ATTEMPT_PCTS.map((pct) => toPlate(estimated1RM * pct));
  return { warmups, single, attempts: [...base, base[base.length - 1] + MAX_ATTEMPT_JUMP_KG[lift]] };
};

/** Target weight for one lift, rounded to 0.1kg as the tool has always done. */
export const targetWeight = (bodyWeight: number, ratio: number) =>
  Math.round(bodyWeight * ratio * 10) / 10;

// Keep one decimal minimum so levels read as x1.0 / x1.25, not x1 / x1.25.
export const formatRatio = (ratio: number) => ratio.toFixed(2).replace(/0$/, "");
