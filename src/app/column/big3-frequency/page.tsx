import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import DiagramFigure from "@/components/diagrams/DiagramFigure";
import SplitWeekCalendar, { type SplitSchedule } from "@/components/diagrams/SplitWeekCalendar";
import { AUTHOR_LIFTS } from "@/lib/author";
import { recoveryFor } from "@/lib/recoveryStandards";
import { BIG3_WEEKLY, LIFTS, type LiftId } from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "BIG3は週に何回やる？ベンチプレス・スクワット・デッドリフトの頻度と週の組み方 - サクトレ",
  description:
    "ベンチプレスとスクワットは週2回、デッドリフトは週1回が目安です。胸・背中・脚の回復にかかる日数から決める理由と、週2回・3回・4回それぞれでBIG3をどの曜日に入れるかの例をカレンダーで紹介します。",
  path: "/column/big3-frequency",
});

const LIFT_NAME: Record<LiftId, string> = {
  bench: "ベンチプレス",
  squat: "スクワット",
  deadlift: "デッドリフト",
};

type LiftSlot = { id: LiftId; light?: boolean };
type PlanDay = { day: string; label: string; group: string; lifts: LiftSlot[]; other?: string };
type Plan = { freq: string; split: string; days: PlanDay[] };

// 週の組み方の例。カレンダーの図と曜日ごとの説明は、この配列から作る。
const PLANS: Plan[] = [
  {
    freq: "週2回",
    split: "全身法",
    days: [
      { day: "月", label: "全身A", group: "全身", lifts: [{ id: "squat" }, { id: "bench" }] },
      {
        day: "木",
        label: "全身B",
        group: "全身",
        lifts: [{ id: "deadlift" }, { id: "squat", light: true }, { id: "bench" }],
      },
    ],
  },
  {
    freq: "週3回",
    split: "全身法＋肩・腕の日",
    days: [
      { day: "月", label: "全身A", group: "全身", lifts: [{ id: "squat" }, { id: "bench" }] },
      { day: "水", label: "肩・腕", group: "肩・腕", lifts: [], other: "ショルダープレス・サイドレイズ・腕の種目" },
      {
        day: "金",
        label: "全身B",
        group: "全身",
        lifts: [{ id: "deadlift" }, { id: "squat", light: true }, { id: "bench" }],
      },
    ],
  },
  {
    freq: "週4回",
    split: "上下2分割",
    days: [
      { day: "月", label: "下A", group: "下", lifts: [{ id: "squat" }] },
      { day: "火", label: "上", group: "上", lifts: [{ id: "bench" }] },
      { day: "木", label: "下B", group: "下", lifts: [{ id: "deadlift" }, { id: "squat", light: true }] },
      { day: "金", label: "上", group: "上", lifts: [{ id: "bench" }] },
    ],
  },
];

const toSchedule = (p: Plan): SplitSchedule => ({
  freq: p.freq,
  split: p.split,
  days: p.days.map(({ day, label, group }) => ({ day, label, group })),
});

const dayText = (d: PlanDay) =>
  d.lifts.length
    ? d.lifts.map((l) => `${LIFT_NAME[l.id]}${l.light ? "（軽め）" : ""}`).join("・")
    : d.other ?? "";

/** その組み方で、1週間に何回その種目をやるか（軽めの日も1回と数える）。 */
const countIn = (p: Plan, id: LiftId) => p.days.filter((d) => d.lifts.some((l) => l.id === id)).length;

export default function Big3FrequencyPage() {
  const large = recoveryFor("large");
  const small = recoveryFor("small");

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            BIG3は週に何回やる？ベンチプレス・スクワット・デッドリフトの頻度と週の組み方
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、サクトレの目安は
                <span className="font-bold">
                  {LIFTS.map((l) => `${LIFT_NAME[l.id]}は週${BIG3_WEEKLY[l.id]}回`).join("、")}
                </span>
                です。胸・背中・脚のような大きい筋肉は、回復に{large.hours}かかるので、同じ種目は{large.interval}あけます。そうすると1週間に入れられるのは2回まで。デッドリフトは背中と脚の両方を使うので、さらに1回減らします。
              </p>
              <p className="mt-2">
                筋トレ全体の頻度は「
                <Link href="/column/frequency" className="text-orange-600 font-bold underline">
                  週に何回筋トレすればいい？
                </Link>
                」にまとめています。この記事では、BIG3の3種目を1週間のどこに入れるかに絞って、週2回・3回・4回それぞれの組み方を紹介します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">種目ごとの頻度と理由</h2>
              <div className="overflow-x-auto -mx-2 px-2">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">種目</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">頻度</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">理由</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{LIFT_NAME.bench}</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">週{BIG3_WEEKLY.bench}回</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700">伸びが遅い種目なので、週1回では間があきすぎる。胸の回復（{large.interval}）に合わせて週2回</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{LIFT_NAME.squat}</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">週{BIG3_WEEKLY.squat}回</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700">脚の回復に合わせて週2回。デッドリフトと同じ日は、スクワットを軽めにする</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{LIFT_NAME.deadlift}</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">週{BIG3_WEEKLY.deadlift}回</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700">背中と脚の両方を使う。スクワットの日とも背中の日とも重なるので、週1回で十分</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3">
                ポイントは、<span className="font-bold">デッドリフトを別の日に入れない</span>ことです。スクワットを週2回やっている人が、空いている日にデッドリフトを足すと、脚を休める日が足りなくなります。デッドリフトは2回目のスクワットの日に入れて、その日のスクワットは軽めにします。
              </p>
              <p className="mt-2 text-xs text-gray-500">
                ※ 回復の日数は「
                <Link href="/column/split-routine" className="text-orange-600 font-bold underline">
                  筋トレ分割法の早見表
                </Link>
                」と同じ、サクトレの目安です。年齢や睡眠、その日の量によって変わります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">週2回・3回・4回の組み方</h2>
              <p>
                3つの組み方は、どれも{LIFTS.map((l) => `${LIFT_NAME[l.id]}が週${BIG3_WEEKLY[l.id]}回`).join("・")}になるようにしてあります。
              </p>
              <DiagramFigure
                title="BIG3を入れる曜日の例"
                label={PLANS.map(
                  (p) => `${p.freq}（${p.split}）：${p.days.map((d) => `${d.day}曜は${dayText(d)}`).join("、")}`,
                ).join("。")}
                caption="※ 曜日は例です。同じ部位の間が中2日以上あいていれば、曜日はずらしてかまいません。"
              >
                <SplitWeekCalendar schedules={PLANS.map(toSchedule)} />
              </DiagramFigure>
              {PLANS.map((p) => (
                <div key={p.freq} className="mt-4">
                  <h3 className="font-bold text-gray-800 mb-2">
                    {p.freq}（{p.split}）
                  </h3>
                  <ul className="space-y-1">
                    {p.days.map((d) => (
                      <li key={d.day}>
                        ▸ <span className="font-bold">{d.day}曜（{d.label}）</span>：{dayText(d)}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1 text-xs text-gray-500">
                    1週間で{LIFTS.map((l) => `${LIFT_NAME[l.id]}${countIn(p, l.id)}回`).join("・")}
                  </p>
                </div>
              ))}
              <p className="mt-4">
                週3回の水曜は肩・腕の日です。肩・腕は小さい筋肉で、次に同じ部位をやるまでの目安は{small.interval}なので、月曜のベンチプレスで使った肩や腕の裏側とも重なりすぎません。
              </p>
              <p className="mt-2">
                どの日も、BIG3のあとに補助種目を足して、1回のトレーニングを組みます。何を足すかは「
                <Link href="/column/big3-accessory" className="text-orange-600 font-bold underline">
                  BIG3以外に何をやる？
                </Link>
                」、1日の中での並べ方は「
                <Link href="/column/training-order" className="text-orange-600 font-bold underline">
                  筋トレの順番
                </Link>
                」を見てください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">「軽めのスクワット」はどのくらい？</h2>
              <p>
                デッドリフトと同じ日のスクワットは、いつもより重さを一段落とし、セット数も減らします。目的はフォームを保つことと、週2回の間隔を守ることで、限界まで追い込む日ではありません。
              </p>
              <p className="mt-2">
                重さの決め方は「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量の決め方
                </Link>
                」と同じで、決めた回数より余裕を残して終えます。デッドリフトを先にやって疲れが大きい日は、スクワットを省いてもかまいません。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">週3回の3分割（押す・引く・脚）だとどうなる？</h2>
              <p>
                「
                <Link href="/column/split-routine" className="text-orange-600 font-bold underline">
                  筋トレ分割法の早見表
                </Link>
                」で紹介している3分割（押す日・引く日・脚の日）では、ベンチプレスは押す日、デッドリフトは引く日、スクワットは脚の日に入るので、<span className="font-bold">3種目とも週1回</span>になります。
              </p>
              <p className="mt-2">
                3分割は、BIG3以外の種目も含めて、部位ごとに種目をしっかり入れられるのが良いところです。一方で、BIG3の重さを伸ばすことを優先するなら、ベンチプレスとスクワットを週2回にできる上の組み方のほうが向いています。どちらを選ぶかは、重さを伸ばしたいのか、部位ごとに鍛えたいのかで決めてください。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                私のBIG3の自己ベストは、ベンチプレス{AUTHOR_LIFTS.bench}kg・スクワット{AUTHOR_LIFTS.squat}kg・デッドリフト{AUTHOR_LIFTS.deadlift}kgです。スクワットとベンチプレスが同じ重さで、スクワットが明らかに軽いBIG3です（
                <Link href="/column/big3-balance" className="text-orange-600 font-bold underline">
                  BIG3のバランス
                </Link>
                ）。理由の一つは、フィジーク志向で上半身を優先してきたことです。
                <br />
                <br />
                頻度の話に置きかえると、優先した種目ほど、週の中で良い位置と回数をもらいます。脚を伸ばしたいなら、まずスクワットを週{BIG3_WEEKLY.squat}回にそろえるところからです。何を優先するかを決めることが、週の組み方を決めることになります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ベンチプレスを週3回やってもいいですか？</h3>
              <p>
                胸は{large.interval}あけるのがサクトレの目安なので、週3回だと間が足りなくなります。どうしても回数を増やしたいなら、3回のうち1回を軽い日にして、重い日を週2回に保ってください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">週1回しか行けません。BIG3はどうすればいいですか？</h3>
              <p>
                その日に3種目ともやってかまいません。順番はスクワット → ベンチプレス → デッドリフトのように、脚の種目を続けないようにします。週1回では伸びるペースはゆっくりになるので、行ける日が増えたら、まずベンチプレスとスクワットを週2回にしてください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">デッドリフトとスクワット、どちらを先にやりますか？</h3>
              <p>
                この記事の組み方では、デッドリフトを先にします。週に1回しかない種目なので、疲れていないうちに重さを扱います。その日のスクワットは軽めにして、2種目とも限界まで追い込まないようにしてください。
              </p>
            </section>

            <RelatedLinks slug="big3-frequency" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ {LIFTS.map((l) => `${LIFT_NAME[l.id]}は週${BIG3_WEEKLY[l.id]}回`).join("、")}が目安</li>
                <li>▸ 胸・背中・脚は{large.interval}あけるので、1種目は週2回まで</li>
                <li>▸ デッドリフトは別の日に入れず、2回目のスクワットの日に入れて、その日のスクワットは軽めにする</li>
                <li>▸ 週2回なら全身法、週3回なら全身法＋肩・腕の日、週4回なら上下2分割で組める</li>
                <li>▸ 3分割（押す・引く・脚）では3種目とも週1回。重さを伸ばすことを優先するなら、ベンチプレスとスクワットを週2回にする</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/big3-frequency"
          title="BIG3は週に何回やる？ベンチプレス・スクワット・デッドリフトの頻度と週の組み方"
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
