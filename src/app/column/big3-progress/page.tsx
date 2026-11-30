import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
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
  squatRows,
  targetWeight,
  type Level,
  type Row,
} from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "筋トレ1年でベンチプレスは何kg？BIG3が伸びるペースと、レベルごとに届くまでの期間 - サクトレ",
  description:
    "始めて1年でベンチプレスは体重の0.75倍、スクワットは1.25倍、デッドリフトは1.5倍が目安です。始めてから何年でどのレベルに届くかの早見表と、体重別に1年後・3年後の重さ、今のペースが普通かの確かめ方をまとめました。",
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

// 「1年後」「3年後」の表に使うレベル。到達期間の長いほうが、その年数以内に収まるレベル。
const ONE_YEAR: Level = "初心者";
const THREE_YEARS: Level = "中級者";

// 例に使う体重（kg）。
const SAMPLE_BW = 70;
// よくある目標の重さ（kg）。「1年で100kgは無理？」に答えるために使う。
const BENCH_GOAL = 100;
const goalRatio = Math.round((BENCH_GOAL / SAMPLE_BW) * 100) / 100;
const goalLevel = levelForRatio(benchRows, goalRatio);

const arrivalLabel = (level: Level, about = true) => {
  const m = levelArrivalMonths(level)!;
  return m[1] === 0 ? "始めた時点" : formatMonthRange(m, about);
};

export default function Big3ProgressPage() {
  const oneYearMonths = levelArrivalMonths(ONE_YEAR)!;
  const threeYearMonths = levelArrivalMonths(THREE_YEARS)!;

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
                「筋トレを始めて1年たったけど、この重さは普通なのか」。BIG3（ベンチプレス・スクワット・デッドリフト）の伸びるペースは、人と比べにくいぶん気になるところです。
              </p>
              <p className="mt-2">
                サクトレの基準では、続けていれば{arrivalLabel(ONE_YEAR)}で「初心者」のラインに届きます。体重の何倍かで言うと、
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
                レベルごとの体重比と、始めてからそのレベルに届くまでの目安です。期間は、次のレベルに上がるまでの期間（「
                <Link href="/column/plateau" className="text-orange-600 font-bold underline">
                  筋トレの停滞期の抜け方
                </Link>
                」の表と同じ値）を、下から足し上げて出しています。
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
                ※ 男性の目安です。公的な平均の統計はなく、サクトレの基準として体重比で出しています。女性の目安は「
                <Link href="/column/women-big3" className="text-orange-600 font-bold underline">
                  女性のBIG3の目安
                </Link>
                」にあります。
              </p>
              <DiagramFigure
                title="最初の1年がいちばん大きく伸び、上に行くほど1段に時間がかかる"
                label={`レベルごとの体重比と、始めてから届くまでの期間。${LEVELS.map((lv) => `${lv}（${arrivalLabel(lv, false)}）はベンチ×${formatRatio(ratioOf(benchRows, lv))}・スクワット×${formatRatio(ratioOf(squatRows, lv))}・デッド×${formatRatio(ratioOf(deadliftRows, lv))}`).join("、")}。`}
                caption="横軸の下の期間は、始めてからそのレベルに届くまでの目安です。縦は体重の何倍か。オレンジの帯が、1年で届く目安の初心者です。"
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
                体重別：1年後・3年後の重さの目安
              </h2>
              <p>
                1年後は「{ONE_YEAR}」（{arrivalLabel(ONE_YEAR)}で届く）、3年後は「{THREE_YEARS}」（{arrivalLabel(THREE_YEARS)}で届く）のラインで計算しています。
              </p>
              {[
                { label: `1年後（${ONE_YEAR}）`, level: ONE_YEAR, months: oneYearMonths },
                { label: `3年後（${THREE_YEARS}）`, level: THREE_YEARS, months: threeYearMonths },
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
                今の重さが何レベルにあたるかは「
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
                  ▸ <span className="font-bold">表の期間の中にいれば普通</span>：期間には幅があります。長いほうの端に近くても、遅いわけではありません
                </li>
                <li>
                  ▸ <span className="font-bold">期間を過ぎても届かない</span>：記録が何ヶ月も動いていないなら、停滞の対処を試すタイミングです（「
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
                  」で1RM（1回だけ挙げられる最大の重さ）に換算すると、伸びが見えます
                </li>
              </ul>
              <p className="mt-3">
                重さの上げ方は、全セットで決めた回数ができたら{WEIGHT_STEP_KG}kgずつです（「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量はどう決める？
                </Link>
                」）。1回の上げ幅は小さくても、続けるとこの表の差になります。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                私は、BIG3がすべて{AUTHOR_LIFTS.start}kg前後の状態から始めて、自己ベストはベンチプレス{AUTHOR_LIFTS.bench}kg・スクワット{AUTHOR_LIFTS.squat}kg・デッドリフト{AUTHOR_LIFTS.deadlift}kgです。ただ、何年目に何kgだったかという年表は記録していないので、1年目にどこまで伸びたかは出せません。確かなのは、始めた地点と今の自己ベストだけです。
                <br />
                <br />
                だから、これから始める人には、<span className="font-bold">最初から記録を残しておく</span>ことをおすすめします。重さと回数が残っていれば、この記事の表と比べて、自分のペースが普通かどうかを自分で確かめられます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">半年でどれくらい伸びますか？</h3>
              <p>
                早い人は、始めて半年ほどで初心者のラインに届きます（表の「{arrivalLabel(ONE_YEAR)}」の短いほうの端）。始めたばかりの時期は、フォームが固まるだけでも重さが伸びやすいので、最初の半年は記録が動きやすい時期です。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">1年でベンチプレス{BENCH_GOAL}kgは無理ですか？</h3>
              <p>
                体重{SAMPLE_BW}kgの男性なら、ベンチプレス{BENCH_GOAL}kgは体重の約{formatRatio(goalRatio)}倍で、表では「{goalLevel}」の欄に入ります。表の目安では、上級者に届くのは始めて{arrivalLabel("上級者")}なので、1年で届くのはかなり速いペースです。届かなくても、遅いわけではありません。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">年齢が上がると伸びにくくなりますか？</h3>
              <p>
                この記事の期間は、年齢で分けていません。40代から始める場合の考え方は「
                <Link href="/column/over40" className="text-orange-600 font-bold underline">
                  40代からの筋トレ
                </Link>
                」にあります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>
                  ▸ 始めて{arrivalLabel(ONE_YEAR)}で初心者のライン（ベンチ×{formatRatio(ratioOf(benchRows, ONE_YEAR))}・スクワット×{formatRatio(ratioOf(squatRows, ONE_YEAR))}・デッド×{formatRatio(ratioOf(deadliftRows, ONE_YEAR))}）
                </li>
                <li>
                  ▸ 中級者は{arrivalLabel(THREE_YEARS)}、上級者は{arrivalLabel("上級者")}。上に行くほど1段に時間がかかる
                </li>
                <li>▸ 表の期間の中にいれば普通。期間を過ぎても動かなければ停滞の対処へ</li>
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
