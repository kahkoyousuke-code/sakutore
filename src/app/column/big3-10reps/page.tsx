import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR_LIFTS, AUTHOR_START_BENCH_REPS } from "@/lib/author";
import { levelText } from "@/lib/big3Diagnosis";
import { dumbbellPressFromBench, formatDumbbell } from "@/lib/dumbbellStandards";
import {
  LEVEL_EXPERIENCE,
  LIFTS,
  MEN_WEIGHTS,
  SET_RESERVE_REPS,
  SET_SCHEMES,
  WEIGHT_STEP_KG,
  BAR_KG,
  WOMEN_WEIGHTS,
  goalZoneForReps,
  estimate1RM,
  formatRatio,
  levelForRatio,
  levelsFor,
  repsWeightToReach,
  loadPercentForReps,
  rowsFor,
  schemeWeight,
  targetWeight,
  toPlate,
  weightForReps,
  type Gender,
  type LiftId,
} from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "ベンチプレスを10回できる重さは何キロ？スクワット・デッドリフトの目安も体重別・レベル別に早見表 - サクトレ",
  description:
    "10回で限界が来る重さは、1回だけ挙がる重さ（1RM）の約75%。ベンチプレス・スクワット・デッドリフトを10回できる重さを体重別・レベル別・男女別の早見表にしました。「60kgを10回」がどのレベルかの逆引きと、3×10で組むときの重さとの違いも。",
  path: "/column/big3-10reps",
});

const REPS = 10;
const PERCENT = loadPercentForReps(REPS);
/** 10回できた重さに掛けると1RMになる係数（Epley式）。 */
const FACTOR = (1 + REPS / 30).toFixed(2);
/** 10回の重さが1RMより何%軽いか。 */
const LIGHTER = 100 - PERCENT;

const GENDERS: { id: Gender; label: string; weights: number[] }[] = [
  { id: "male", label: "男性", weights: MEN_WEIGHTS },
  { id: "female", label: "女性", weights: WOMEN_WEIGHTS },
];

const LIFT_NAME: Record<LiftId, string> = {
  bench: "ベンチプレス",
  squat: "スクワット",
  deadlift: "デッドリフト",
};

/** 体重・レベルから、そのレベルに届く「10回できる重さ」（バーで組める2.5kg刻みに切り上げ）。 */
const tenRepKg = (bw: number, ratio: number) => repsWeightToReach(targetWeight(bw, ratio), REPS);

const threeByTen = SET_SCHEMES.find((s) => s.label === "3×10")!;

// 例に使う体重（kg）。ほかの記事の例と同じ70kg。
const SAMPLE_BW = 70;

// 逆引き表で使う「10回できた重さ」（kg）。
const REVERSE_KG = [40, 50, 60, 70, 80, 90, 100, 120];

const fmtKg = (kg: number) => `${Number.isInteger(kg) ? kg : kg.toFixed(1)}kg`;

export default function Big3TenRepsPage() {
  const benchMid = rowsFor("male", "bench").find((r) => r.level === "中級者")!;
  const sampleBench1RM = targetWeight(SAMPLE_BW, benchMid.ratio);
  const sampleBench10 = tenRepKg(SAMPLE_BW, benchMid.ratio);
  const sampleSquat = rowsFor("male", "squat").find((r) => r.level === "中級者")!;
  const sampleDead = rowsFor("male", "deadlift").find((r) => r.level === "中級者")!;

  // 3×10で組む重さとの違い（体重70kg・ベンチ中級者）
  const sample3x10 = toPlate(schemeWeight(sampleBench1RM, threeByTen.reps));
  const limitReps = threeByTen.reps + SET_RESERVE_REPS;

  // 逆引きの例：60kgを10回
  const example10 = 60;
  const example1RM = estimate1RM(example10, REPS);
  const exampleLevel = levelForRatio(rowsFor("male", "bench"), example1RM / SAMPLE_BW);

  // 筆者の数字（計算上）
  const authorStart1RM = estimate1RM(AUTHOR_LIFTS.start, AUTHOR_START_BENCH_REPS);
  const authorStart10 = weightForReps(authorStart1RM, REPS);
  const authorBest10 = weightForReps(AUTHOR_LIFTS.bench, REPS);
  const hyper = goalZoneForReps(REPS);

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            ベンチプレスを10回できる重さは何キロ？スクワット・デッドリフトの目安も体重別・レベル別に早見表
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、<span className="font-bold">{REPS}回で限界が来る重さは、1回だけ挙がる重さ（1RM）の約{PERCENT}%</span>です。体重{SAMPLE_BW}kgの男性で、ベンチプレスが中級者（体重×{formatRatio(benchMid.ratio)}＝{fmtKg(sampleBench1RM)}）なら、{REPS}回できる重さは<span className="font-bold">約{fmtKg(sampleBench10)}</span>が目安です。
              </p>
              <p className="mt-2">
                ジムで「1回だけの最大」を測る人は多くありません。ふだん扱っているのは「◯kgを{REPS}回」という重さです。そこでこの記事では、ベンチプレス・スクワット・デッドリフトの3種目について、{REPS}回できる重さを体重別・レベル別・男女別の早見表にしました。自分の「◯kg×{REPS}回」がどのレベルに当たるかの逆引き表と、{threeByTen.label}で組むときの重さとの違いも説明します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">
                10回できる重さは、1RMの約{PERCENT}%
              </h2>
              <p>
                1RMと「◯回できる重さ」の関係は、サクトレでは次の式（Epley式）で計算しています。
              </p>
              <p className="mt-2 font-bold text-gray-800 bg-orange-50 rounded-lg px-3 py-2">
                {REPS}回できる重さ ＝ 1RM ÷（1 ＋ {REPS} ÷ 30）≒ 1RM × {PERCENT}%
              </p>
              <p className="mt-3">
                逆に、{REPS}回できた重さに約{FACTOR}を掛けると1RMの目安になります。
                <Link href="/rm-calculator" className="text-orange-600 font-bold underline">
                  RM計算機
                </Link>
                も同じ式なので、{REPS}回以外の回数（5回・8回など）は計算機で換算できます。
              </p>
              <p className="mt-2">
                ただし、これは計算で出した目安です。回数が多くなるほど計算と実際の差は大きくなり、同じ1RMの人でも、{REPS}回できる重さは人によって数kgずれます。表は「今どのレベルにいるか」を見るために使い、実際に組む重さは、下の「{REPS}回できる重さと{threeByTen.label}で組む重さは違う」の考え方で決めてください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">
                種目別・体重別の早見表（10回できる重さ）
              </h2>
              <p>
                レベルの基準は
                <Link href="/column/strength-standards" className="text-orange-600 font-bold underline">
                  BIG3の重量目安
                </Link>
                と同じ体重比です。その体重比で出した1RMから、{REPS}回できる重さを計算しています。バーで組める{WEIGHT_STEP_KG}kg刻みに切り上げてあるので、<span className="font-bold">表の重さを{REPS}回できれば、そのレベルに届いています</span>。
              </p>
              <p className="mt-2 text-sm">
                表へ移動：
                {GENDERS.map((g, i) => (
                  <span key={g.id}>
                    {i > 0 && "／"}
                    <a href={`#table-${g.id}`} className="text-orange-600 font-bold underline">
                      {g.label}の表
                    </a>
                  </span>
                ))}
              </p>
              {GENDERS.map((g) =>
                LIFTS.map((lift) => {
                  const rows = rowsFor(g.id, lift.id);
                  const levels = levelsFor(g.id);
                  return (
                    <div key={`${g.id}-${lift.id}`} id={lift.id === LIFTS[0].id ? `table-${g.id}` : undefined} className="mt-5 scroll-mt-4">
                      <p className="font-bold text-gray-800 mb-2">
                        {lift.icon} {g.label}・{LIFT_NAME[lift.id]}（{REPS}回できる重さ）
                      </p>
                      <div className="overflow-x-auto -mx-2 px-2">
                        <table className="w-full text-xs md:text-sm border-collapse">
                          <thead>
                            <tr className="bg-orange-50">
                              <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">体重</th>
                              {levels.map((lv) => (
                                <th key={lv} className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                                  {lv}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {g.weights.map((bw) => (
                              <tr key={bw}>
                                <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{bw}kg</td>
                                {rows.map((r) => (
                                  <td key={r.level} className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">
                                    {tenRepKg(bw, r.ratio) <= BAR_KG ? (
                                      <span className="text-gray-400">バーだけ</span>
                                    ) : (
                                      fmtKg(tenRepKg(bw, r.ratio))
                                    )}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })
              )}
              <ul className="mt-3 space-y-1 text-xs text-gray-500">
                <li>
                  ※ 筋トレ歴の目安：
                  {levelsFor("male")
                    .map((lv) => `${lv}＝${LEVEL_EXPERIENCE[lv]}`)
                    .join("、")}
                  。
                </li>
                <li>
                  ※ 女性の表は初心者〜上級者の3段階です（BIG3の重量目安と同じ）。女性の目安の詳しい説明は「
                  <Link href="/column/women-big3" className="text-orange-600 font-bold underline">
                    女性のBIG3の目安
                  </Link>
                  」にあります。
                </li>
                <li>
                  ※ 「バーだけ」の欄は、計算上の重さがバー（{BAR_KG}kg）以下になるところです。バーだけで{REPS}回できれば、そのレベルの目安には届いています。バーが重いと感じたら、ジムにある軽いバーやダンベルから始めて問題ありません（参考：「
                  <Link href="/column/women-big3" className="text-orange-600 font-bold underline">
                    女性のBIG3の目安
                  </Link>
                  」）。
                </li>
                <li>※ 公的な平均の統計はないため、サクトレの基準として示しています。</li>
              </ul>
              <p className="mt-3">
                体重{SAMPLE_BW}kgの男性を例にすると、中級者の目安になる「{REPS}回できる重さ」は、ベンチプレス{fmtKg(sampleBench10)}・スクワット{fmtKg(tenRepKg(SAMPLE_BW, sampleSquat.ratio))}・デッドリフト{fmtKg(tenRepKg(SAMPLE_BW, sampleDead.ratio))}です。3種目の重さの差は、1RMの目安の差（ベンチプレスが体重×{formatRatio(benchMid.ratio)}、スクワットが×{formatRatio(sampleSquat.ratio)}、デッドリフトが×{formatRatio(sampleDead.ratio)}）をそのまま反映しています。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">
                逆引き：「◯kgを10回」はどのレベル？
              </h2>
              <p>
                すでに「◯kgを{REPS}回」できている人は、下の表で現在地を確かめてください。{REPS}回できた重さから1RMを推定し、体重{SAMPLE_BW}kgの男性ならどのレベルに当たるかを並べています。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">{REPS}回できた重さ</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">推定1RM</th>
                      {LIFTS.map((l) => (
                        <th key={l.id} className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">
                          {LIFT_NAME[l.id]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {REVERSE_KG.map((kg) => {
                      const oneRM = estimate1RM(kg, REPS);
                      return (
                        <tr key={kg}>
                          <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{kg}kg</td>
                          <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">約{fmtKg(oneRM)}</td>
                          {LIFTS.map((l) => (
                            <td key={l.id} className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">
                              {levelText(levelForRatio(rowsFor("male", l.id), oneRM / SAMPLE_BW), "male")}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                ※ 体重{SAMPLE_BW}kgの男性の場合。体重や性別が違う人は、推定1RMを
                <Link href="/weight-checker" className="text-orange-600 font-bold underline">
                  筋トレ適正重量診断
                </Link>
                の「今の重量からレベルを判定する」に入れると、自分のレベルがわかります。
                <br />※ スクワットとデッドリフトは、{REPS}回の記録から換算すると、1RMが実際より高めに出ることがあります。より正確に知りたいときは、5回前後の記録を使ってください。
              </p>
              <p className="mt-3">
                たとえば<span className="font-bold">ベンチプレス{example10}kgを{REPS}回</span>できるなら、1RMは約{fmtKg(example1RM)}です。体重{SAMPLE_BW}kgなら{levelText(exampleLevel, "male")}の水準です。{REPS}回の重さは1RMより{LIGHTER}%ほど軽いので、「{REPS}回の重さ」をそのまま1RMの表と比べると、自分を低く見積もってしまいます。比べるときは、必ず1RMに直してからにしてください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">
                「10回できる重さ」と「3×10で組む重さ」は違う
              </h2>
              <p>
                この記事の表の重さは「{REPS}回で限界が来る重さ」です。{REPS}回を3セット続ける{threeByTen.label}をこの重さで行うと、2セット目以降で回数が落ちます。そのため、組むときはもう少し軽くします。
              </p>
              <p className="mt-2">
                サクトレでは、{threeByTen.label}なら<span className="font-bold">{limitReps}回で限界が来る重さ</span>（{REPS}回＋余裕{SET_RESERVE_REPS}回）で始めるのを基準にしています。体重{SAMPLE_BW}kg・ベンチプレス中級者の例なら、{REPS}回できる重さは{fmtKg(sampleBench10)}ですが、{threeByTen.label}で組む重さは{fmtKg(sample3x10)}です。
              </p>
              <p className="mt-2">
                5×5や3×8で組むときの重さや、全セットできたら{WEIGHT_STEP_KG}kgずつ上げていく進め方は、「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量はどう決める？
                </Link>
                」にまとめています。1セットごとに回数を減らして重さを上げる組み方は「
                <Link href="/column/pyramid-sets" className="text-orange-600 font-bold underline">
                  ピラミッド法の重さの決め方
                </Link>
                」にあります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">
                10回できる重さを確かめるときの注意
              </h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">フォームが崩れた回は数えない</span>：お尻が浮いた・バーが胸でバウンドした・腰が丸まった回は、{REPS}回に入れません
                </li>
                <li>
                  ▸ <span className="font-bold">ウォームアップを済ませてから</span>：いきなり{REPS}回の重さに挑まず、軽い重さから段階的に上げます（参考：「
                  <Link href="/column/warmup-sets" className="text-orange-600 font-bold underline">
                    アップセットの重量と回数
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">ベンチプレスとスクワットは、セーフティバーを正しい高さに合わせるか、補助者（そばでバーを支えてくれる人）についてもらう</span>：最後の1〜2回は、挙げきれずにバーが下りてきてしまうことがあります。高さの合わせ方は「
                  <Link href="/column/power-rack" className="text-orange-600 font-bold underline">
                    パワーラックの使い方
                  </Link>
                  」に書きました
                </li>
                <li>
                  ▸ <span className="font-bold">デッドリフトは5回前後で測る</span>：回数が増えるほど腰が丸まりやすい種目です。{REPS}回の限界を試すより、5回前後の記録から換算してください。組むときの回数とセット数は「<Link href="/column/deadlift-sets" className="text-orange-600 font-bold underline">デッドリフトは何回何セット？</Link>」にあります
                </li>
                <li>
                  ▸ <span className="font-bold">毎回限界まで追い込まない</span>：{REPS}回の限界を確かめるのは、現在地を知りたいときだけで十分です。ふだんのセットは、余裕を{SET_RESERVE_REPS}回ほど残して終えます
                </li>
              </ul>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                始めた頃の私は、ベンチプレス{AUTHOR_LIFTS.start}kgを{AUTHOR_START_BENCH_REPS}〜3回がやっとでした。{AUTHOR_START_BENCH_REPS}回として計算すると、1RMは約{fmtKg(authorStart1RM)}、{REPS}回できる重さは約{fmtKg(authorStart10)}です。今の自己ベストは{AUTHOR_LIFTS.bench}kgなので、{REPS}回できる重さは計算上約{fmtKg(authorBest10)}になります。
                <br />
                <br />
                始めたばかりの頃は「{AUTHOR_LIFTS.start}kgを{REPS}回」のような数字が気になりがちです。でも{REPS}回の重さは1RMより{LIGHTER}%ほど軽いので、1RMの表と並べると、どうしても見劣りします。比べるなら1RMに直す。伸びたかどうかを見るなら、同じ回数のまま重さが増えたかを見る。この2つを分けて考えると、記録の見方がずいぶん楽になります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">10回ではなく5回や8回の重さを知りたいときは？</h3>
              <p>
                <Link href="/rm-calculator" className="text-orange-600 font-bold underline">
                  RM計算機
                </Link>
                に、今できている重さと回数を入れてください。1RMと、2〜15回それぞれでできる重さの目安が出ます。計算式はこの記事と同じです。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">10回できる重さは、筋肉を大きくするのに向いていますか？</h3>
              <p>
                はい。サクトレでは、{hyper.reps}で限界が来る重さを「{hyper.goal}」範囲としています。{REPS}回はその中に入ります。重さと回数の目的別の目安は「
                <Link href="/column/beginner-guide" className="text-orange-600 font-bold underline">
                  筋トレ初心者が最初にやるべき5つのこと
                </Link>
                」の表にまとめています。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ダンベルプレスだと何kgですか？</h3>
              <p>
                ダンベルは左右を別々に支えるぶん、同じ合計の重さでもバーベルより挙がりにくくなります。そのため片手で扱える重さは、この表の重さを左右半分ずつに分けた重さより、少し軽くなります。体重{SAMPLE_BW}kgでベンチプレスが中級者の人なら、ダンベルプレスで{REPS}回できる重さは片手{formatDumbbell(dumbbellPressFromBench(sampleBench1RM))}くらいです。体重別の目安は「
                <Link href="/column/dumbbell-press-level" className="text-orange-600 font-bold underline">
                  ダンベルプレス◯kgはどのレベル？
                </Link>
                」を見てください。
              </p>
            </section>

            <RelatedLinks slug="big3-10reps" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ {REPS}回で限界が来る重さは、1RMの約{PERCENT}%。{REPS}回できた重さ×約{FACTOR}で1RMの目安になる</li>
                <li>
                  ▸ 体重{SAMPLE_BW}kgの男性・中級者なら、{REPS}回の目安はベンチプレス{fmtKg(sampleBench10)}・スクワット{fmtKg(tenRepKg(SAMPLE_BW, sampleSquat.ratio))}・デッドリフト{fmtKg(tenRepKg(SAMPLE_BW, sampleDead.ratio))}
                </li>
                <li>▸ 「◯kgを{REPS}回」をそのまま1RMの表と比べない。1RMに直してから比べる</li>
                <li>▸ {threeByTen.label}で組むなら、{REPS}回の限界より軽い「{limitReps}回で限界が来る重さ」から始める</li>
                <li>▸ フォームが崩れた回は数えず、ベンチプレスとスクワットはセーフティバーか補助者を用意して確かめる</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/big3-10reps"
          title="ベンチプレスを10回できる重さは何キロ？スクワット・デッドリフトの目安も体重別・レベル別に早見表"
        />

        <AuthorBox />

        <div className="text-center space-y-3">
          <Link
            href="/questions"
            className="inline-block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-2xl transition-all duration-200 hover:shadow-lg"
          >
            今日の分のメニューを作る
          </Link>
          <div>
            <Link href="/column" className="text-orange-500 font-bold hover:text-orange-600 transition-colors text-sm">
              コラム一覧に戻る
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
