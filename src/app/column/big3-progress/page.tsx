import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR_LIFTS } from "@/lib/author";
import DiagramFigure from "@/components/diagrams/DiagramFigure";
import LevelLadderChart from "@/components/diagrams/LevelLadderChart";
import {
  MEN_WEIGHTS,
  WEIGHT_STEP_KG,
  benchRows,
  deadliftRows,
  formatMonthRange,
  formatRatio,
  levelArrivalMonths,
  levelForRatio,
  LEVEL_EXPERIENCE,
  squatRows,
  targetWeight,
  type Level,
  type Row,
} from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "筋トレ1年でベンチプレスは何kg？BIG3が伸びるペースと、レベルごとに届くまでの期間 - サクトレ",
  description:
    "始めて1年でベンチプレスは体重の0.75倍、スクワットは1.25倍、デッドリフトは1.5倍が目安です。始めてから何年でどのレベルに届くかの早見表と、体重別の1年後・3年後の重さ、今のペースが普通かどうかの確かめ方をまとめました。",
  path: "/column/big3-progress",
});
// description の倍率は benchRows / squatRows / deadliftRows の「初心者」と同じ値（seo.config.mjs が文字列のまま読むので直書き）。

// 期間を出せるレベル（エリートは「届くまで」の幅を決められないので除く）。
const LEVELS: Level[] = ["未経験", "初心者", "中級者", "上級者"];

const LIFT_ROWS: { name: string; short: string; rows: Row[] }[] = [
  { name: "ベンチプレス", short: "ベンチ", rows: benchRows },
  { name: "スクワット", short: "スクワット", rows: squatRows },
  { name: "デッドリフト", short: "デッド", rows: deadliftRows },
];

const ratioOf = (rows: Row[], level: Level) => rows.find((r) => r.level === level)!.ratio;

// 「1年」「3年」続けたら届いているレベル。届くまでの期間の長いほうが、その月数以内に収まるいちばん上のレベル。
const levelWithin = (months: number): Level =>
  LEVELS.filter((lv) => levelArrivalMonths(lv)![1] <= months).at(-1)!;
const ONE_YEAR = levelWithin(12);
const THREE_YEARS = levelWithin(36);

// 例に使う体重（kg）。
const SAMPLE_BW = 70;
// よくある目標の重さ（kg）。「1年で100kgは無理？」に答えるために使う。
const BENCH_GOAL = 100;
const goalRatio = Math.round((BENCH_GOAL / SAMPLE_BW) * 100) / 100;
const goalLevel = levelForRatio(benchRows, goalRatio);

const arrivalLabel = (level: Level, about = true) => {
  const m = levelArrivalMonths(level)!;
  return m[1] === 0 ? "始めたころ" : formatMonthRange(m, about);
};

export default function Big3ProgressPage() {
  const pace = (from: Level, to: Level) => {
    const gain = targetWeight(SAMPLE_BW, ratioOf(benchRows, to)) - targetWeight(SAMPLE_BW, ratioOf(benchRows, from));
    const m = levelArrivalMonths(to)!;
    const f = levelArrivalMonths(from)!;
    const lo = m[0] - f[0];
    const hi = m[1] - f[1];
    return { gain, min: Math.round((gain / hi) * 10) / 10, max: Math.round((gain / lo) * 10) / 10 };
  };
  const firstPace = pace("未経験", ONE_YEAR);
  const secondPace = pace(ONE_YEAR, THREE_YEARS);
  const heavyBw = 90;
  const heavyRatio = Math.round((BENCH_GOAL / heavyBw) * 100) / 100;

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            筋トレ1年でベンチプレスは何kg？BIG3が伸びるペースと、レベルごとに届くまでの期間
          </h1>

          <div className="space-y-6 text-sm md:text-base text-gray-700 leading-relaxed">
            <section>
              <p>
                結論から書くと、筋トレを始めて1年の目安は、ベンチプレスが体重の{formatRatio(ratioOf(benchRows, ONE_YEAR))}倍（体重{SAMPLE_BW}kgなら{targetWeight(SAMPLE_BW, ratioOf(benchRows, ONE_YEAR))}kg）です。BIG3（ベンチプレス・スクワット・デッドリフト）が伸びるペースは、人と比べにくいぶん気になるところなので、この記事で目安をまとめます。
              </p>
              <p className="mt-2">
                サクトレの基準では、週2〜3回のトレーニングを続けて、記録を見ながら重さを上げていけば、{arrivalLabel(ONE_YEAR)}で「{ONE_YEAR}」のラインに届きます。体重の何倍かで言うと、
                <span className="font-bold">
                  ベンチプレス×{formatRatio(ratioOf(benchRows, ONE_YEAR))}・スクワット×{formatRatio(ratioOf(squatRows, ONE_YEAR))}・デッドリフト×{formatRatio(ratioOf(deadliftRows, ONE_YEAR))}
                </span>
                です。体重{SAMPLE_BW}kgなら、ベンチプレス{targetWeight(SAMPLE_BW, ratioOf(benchRows, ONE_YEAR))}kg・スクワット{targetWeight(SAMPLE_BW, ratioOf(squatRows, ONE_YEAR))}kg・デッドリフト{targetWeight(SAMPLE_BW, ratioOf(deadliftRows, ONE_YEAR))}kgにあたります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                始めてから何年で、どのレベルに届くか
              </h2>
              <p>
                レベルごとの体重比と、始めてからそのレベルに届くまでの目安です。期間は、1つ上のレベルに上がるまでにかかる目安（「
                <Link href="/column/plateau" className="text-orange-600 font-bold underline">
                  筋トレの停滞期の抜け方
                </Link>
                」の表と同じ値）を、下のレベルから順に足して出しています。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">レベル</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">始めてから</th>
                      {LIFT_ROWS.map((l) => (
                        <th key={l.name} className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                          {l.short}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {LEVELS.map((lv) => (
                      <tr key={lv}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{lv}</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{arrivalLabel(lv)}</td>
                        {LIFT_ROWS.map((l) => (
                          <td key={l.name} className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">
                            ×{formatRatio(ratioOf(l.rows, lv))}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                ※ 表の数字はすべて、1RM（1回だけ挙げられる最大の重さ）が体重の何倍かを表しています。未経験の数字は、フォームを覚えた最初のころの目安で、始めてすぐは届いていなくても普通です。
              </p>
              <p className="mt-2 text-xs text-gray-500">
                ※ 「始めてから」は、そのレベルに初めて届くまでの期間です。「
                <Link href="/weight-checker" className="text-orange-600 font-bold underline">
                  重量チェッカー
                </Link>
                」や「BIG3の目安一覧」にある「筋トレ歴の目安」は、そのレベルにいる人が筋トレを始めて何年目くらいかを表すので、少し後ろにずれています（例：中級者に届くのは{arrivalLabel("中級者")}、中級者の人の筋トレ歴は{LEVEL_EXPERIENCE.中級者}）。
              </p>
              <p className="mt-2 text-xs text-gray-500">
                ※ 男性の目安です。体重比にも期間にも公的な統計はなく、サクトレの基準として出しています。女性の目安は「
                <Link href="/column/women-big3" className="text-orange-600 font-bold underline">
                  女性のBIG3の目安
                </Link>
                」にあります。
              </p>
              <DiagramFigure
                title="1段上がる幅はあまり変わらないのに、届くまでの期間は上のレベルほど長くなる"
                label={`レベルごとの体重比と、始めてから届くまでの期間。${LEVELS.map((lv) => `${lv}（${arrivalLabel(lv, false)}）はベンチ×${formatRatio(ratioOf(benchRows, lv))}・スクワット×${formatRatio(ratioOf(squatRows, lv))}・デッド×${formatRatio(ratioOf(deadliftRows, lv))}`).join("、")}。`}
                caption="横軸に並ぶ期間は、始めてからそのレベルに届くまでの目安です。縦軸は体重の何倍かを表します。オレンジの帯は、1年で届く目安の「初心者」です。"
              >
                <LevelLadderChart
                  levels={LEVELS.map((lv) => ({ level: lv, experience: arrivalLabel(lv, false) }))}
                  series={[
                    { name: "ベンチ", ratios: LEVELS.map((lv) => ratioOf(benchRows, lv)), labels: LEVELS.map((lv) => `×${formatRatio(ratioOf(benchRows, lv))}`), color: "#6b7280", dashed: true },
                    { name: "スクワット", ratios: LEVELS.map((lv) => ratioOf(squatRows, lv)), labels: LEVELS.map((lv) => `×${formatRatio(ratioOf(squatRows, lv))}`), color: "#fb923c" },
                    { name: "デッド", ratios: LEVELS.map((lv) => ratioOf(deadliftRows, lv)), labels: LEVELS.map((lv) => `×${formatRatio(ratioOf(deadliftRows, lv))}`), color: "#c2410c" },
                  ]}
                  focusLevel={ONE_YEAR}
                />
              </DiagramFigure>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                体重別：1年・3年続けたら届く重さの目安（男性）
              </h2>
              <p>
                1年続けた場合は「{ONE_YEAR}」（{arrivalLabel(ONE_YEAR)}で届く）、3年続けた場合は「{THREE_YEARS}」（{arrivalLabel(THREE_YEARS)}で届く）のラインで計算しています。伸びが早い人は、この表より上にいます。
              </p>
              <p className="mt-2">
                表の重さはすべて1RMです。「◯kgを10回」の記録と比べるときは、「
                <Link href="/rm-calculator" className="text-orange-600 font-bold underline">
                  RM計算機
                </Link>
                」で1RMに直してから見てください。ベンチプレスだけの体重別・男女別の表は「
                <Link href="/column/bench-press-average" className="text-orange-600 font-bold underline">
                  ベンチプレスの平均は何kg？
                </Link>
                」にあります。
              </p>
              {[
                { label: `1年続けたら届くライン（${ONE_YEAR}）`, level: ONE_YEAR },
                { label: `3年続けたら届くライン（${THREE_YEARS}）`, level: THREE_YEARS },
              ].map((block) => (
                <div key={block.label} className="mt-3">
                  <p className="font-bold text-gray-800 mb-2">{block.label}</p>
                  <div className="overflow-x-auto -mx-2 px-2">
                    <table className="w-full text-xs md:text-sm border-collapse">
                      <thead>
                        <tr className="bg-orange-50">
                          <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">体重</th>
                          {LIFT_ROWS.map((l) => (
                            <th key={l.name} className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                              {l.short}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {MEN_WEIGHTS.map((bw) => (
                          <tr key={bw}>
                            <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{bw}kg</td>
                            {LIFT_ROWS.map((l) => (
                              <td key={l.name} className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">
                                {targetWeight(bw, ratioOf(l.rows, block.level))}kg
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
              <p className="mt-3">
                今の重さがどのレベルにあたるかは「
                <Link href="/weight-checker" className="text-orange-600 font-bold underline">
                  重量チェッカー
                </Link>
                」で確かめられます。種目ごとの詳しい目安は「
                <Link href="/column/strength-standards" className="text-orange-600 font-bold underline">
                  BIG3の目安一覧
                </Link>
                」にまとめています。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                今のペースが普通か確かめる
              </h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">表の期間の中にいれば普通</span>：期間には幅があります。長いほうに近くても、遅いわけではありません
                </li>
                <li>
                  ▸ <span className="font-bold">期間を過ぎても届かない</span>：同じ重さで決めた回数ができない日が数週間続き、できる回数も増えていないなら、停滞への対処を試すタイミングです（「
                  <Link href="/column/plateau" className="text-orange-600 font-bold underline">
                    筋トレの停滞期の抜け方
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">重さが同じでも回数が増えていれば伸びている</span>：「◯kgを◯回」の記録を「
                  <Link href="/rm-calculator" className="text-orange-600 font-bold underline">
                    RM計算機
                  </Link>
                  」で1RMに換算すると、伸びがわかります
                </li>
              </ul>
              <p className="mt-3">
                重さは、全セットで決めた回数ができたら{WEIGHT_STEP_KG}kgずつ上げます（「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量はどう決める？
                </Link>
                」）。1回の上げ幅は小さくても、続けるうちに表のレベル差になります。体重{SAMPLE_BW}kgの人のベンチプレスなら、未経験から{ONE_YEAR}までは{firstPace.gain}kgを月{firstPace.min}〜{firstPace.max}kgほど、{ONE_YEAR}から{THREE_YEARS}までは同じ{secondPace.gain}kgを月{secondPace.min}〜{secondPace.max}kgほどのペースで上げていく計算です。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                BIG3がすべて{AUTHOR_LIFTS.start}kg前後の状態から始めて、自己ベストはベンチプレス{AUTHOR_LIFTS.bench}kg・スクワット{AUTHOR_LIFTS.squat}kg・デッドリフト{AUTHOR_LIFTS.deadlift}kgです。ただ、何年目に何kgだったかは記録を残していなかったので、1年目にどこまで伸びたかはお伝えできません。確かなのは、始めたときの重さと自己ベスト（体重80kg台のころの記録）だけです（「
                <Link href="/column/10years" className="text-orange-600 font-bold underline">
                  10年筋トレを続けてわかったこと
                </Link>
                」）。
                <br />
                <br />
                そのため、これから始める人には、<span className="font-bold">最初から記録を残しておく</span>ことをおすすめします。重さと回数が残っていれば、この記事の表と比べて、自分のペースが普通かどうかを確かめられます。サクトレで作ったメニューでは、種目ごとに重さと回数をその場で記録できます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">半年でスクワット・ベンチはどれくらい伸びますか？</h3>
              <p>
                早い人は、始めて半年ほどで{ONE_YEAR}のライン（体重{SAMPLE_BW}kgならスクワット{targetWeight(SAMPLE_BW, ratioOf(squatRows, ONE_YEAR))}kg・ベンチプレス{targetWeight(SAMPLE_BW, ratioOf(benchRows, ONE_YEAR))}kg・デッドリフト{targetWeight(SAMPLE_BW, ratioOf(deadliftRows, ONE_YEAR))}kg）に届きます。届くまでの目安は{arrivalLabel(ONE_YEAR)}なので、半年で届いていなくても遅くはありません。始めたばかりのころは、筋肉が太くなる前に、力の出し方を体が覚えるだけでも重さが伸びます（「
                <Link href="/column/effect-timeline" className="text-orange-600 font-bold underline">
                  筋トレの効果はいつから出る？
                </Link>
                」）。そのため、最初の半年は記録が伸びやすい時期です。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">1年でベンチプレス{BENCH_GOAL}kgは無理ですか？</h3>
              <p>
                体重{SAMPLE_BW}kgの男性なら、ベンチプレス{BENCH_GOAL}kgは体重の約{formatRatio(goalRatio)}倍で、表では「{goalLevel}」の欄に入ります。上級者に届くのは始めて{arrivalLabel("上級者")}が目安なので、1年で届くのはかなり速いペースです。届かなくても、遅いわけではありません。体重が重い人ほど届きやすくなり、体重{heavyBw}kgなら約{formatRatio(heavyRatio)}倍で「{levelForRatio(benchRows, heavyRatio)}」の欄です。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">年齢が上がると伸びにくくなりますか？</h3>
              <p>
                40代から始めても重さは伸びます。ただ、年齢が上がるほど回復に時間がかかります。この記事の期間は年齢で分けていないので、40代から始める場合は、表の期間の長いほうを目安にしてください。40代から始める場合の考え方は「
                <Link href="/column/over40" className="text-orange-600 font-bold underline">
                  40代からの筋トレ
                </Link>
                」にあります。
              </p>
            </section>

            <RelatedLinks slug="big3-progress" />

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>
                  ▸ 始めて{arrivalLabel(ONE_YEAR)}で初心者のラインに届く（ベンチプレス×{formatRatio(ratioOf(benchRows, ONE_YEAR))}・スクワット×{formatRatio(ratioOf(squatRows, ONE_YEAR))}・デッドリフト×{formatRatio(ratioOf(deadliftRows, ONE_YEAR))}）
                </li>
                <li>
                  ▸ 中級者は{arrivalLabel(THREE_YEARS)}、上級者は{arrivalLabel("上級者")}。上のレベルほど、1段上がるのに時間がかかる
                </li>
                <li>▸ 表の期間の中にいれば普通。期間を過ぎても記録が伸びなければ、停滞への対処を試す</li>
                <li>▸ 最初から重さと回数の記録を残しておく</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/big3-progress"
          title="筋トレ1年でベンチプレスは何kg？BIG3が伸びるペースと、レベルごとに届くまでの期間"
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
