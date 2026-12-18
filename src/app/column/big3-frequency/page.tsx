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
    split: "上下2分割（背中は下の日）",
    days: [
      { day: "月", label: "下A", group: "脚・背中", lifts: [{ id: "squat" }] },
      { day: "火", label: "上", group: "胸・肩・腕", lifts: [{ id: "bench" }] },
      { day: "木", label: "下B", group: "脚・背中", lifts: [{ id: "deadlift" }, { id: "squat", light: true }] },
      { day: "金", label: "上", group: "胸・肩・腕", lifts: [{ id: "bench" }] },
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
                結論から書くと、サクトレでは
                <span className="font-bold">
                  {LIFTS.map((l) => `${LIFT_NAME[l.id]}は週${BIG3_WEEKLY[l.id]}回`).join("、")}
                </span>
                を目安にしています。胸・背中・脚のような大きい筋肉は、回復に{large.hours}かかるのが目安なので、同じ部位を使う種目は{large.interval}あけます。そうすると、しっかり重さを扱えるのは1種目につき週2回までです。スクワットを週2回やると、脚を休める日で1週間が埋まります。デッドリフトは背中と脚の両方を使うため、別の日に足す余裕はありません。そこで2回目のスクワットの日に入れて、週1回にします。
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
                      <td className="border border-gray-200 px-2 py-2 text-gray-700">扱う重さが小さく、伸びもゆっくり。週1回にまとめるより、胸の回復（{large.interval}）に合わせて週2回に分けるのがサクトレの目安</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{LIFT_NAME.squat}</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">週{BIG3_WEEKLY.squat}回</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700">週2回のうち1回は重い日、もう1回（デッドリフトと同じ日）は軽い日にする</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{LIFT_NAME.deadlift}</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">週{BIG3_WEEKLY.deadlift}回</td>
                      <td className="border border-gray-200 px-2 py-2 text-gray-700">背中と脚の両方を使う。スクワットとも背中の種目とも使う部位が重なるので、週1回で十分</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3">
                ポイントは、<span className="font-bold">デッドリフトを別の日に入れない</span>ことです。スクワットを週2回やっている人が、空いている日にデッドリフトを足すと、脚を休める日が足りなくなります。デッドリフトは2回目のスクワットの日に一緒に行い、その日のスクワットは軽めにします。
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
                title="BIG3を入れる日の並び"
                label={PLANS.map(
                  (p) => `${p.freq}（${p.split}）：${p.days.map((d) => `${d.day}曜は${dayText(d)}`).join("、")}`,
                ).join("。")}
                caption={`※ 曜日は例です。胸・背中・脚は${large.interval}、肩・腕は${small.interval}あいていれば、曜日はずらしてかまいません。`}
              >
                <SplitWeekCalendar schedules={PLANS.map(toSchedule)} excludeFromRest={["肩・腕"]} />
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
                週3回の水曜は肩・腕の日です。肩と腕は小さい筋肉なので、次に同じ部位を鍛えるまでの間隔は{small.interval}が目安です。月曜と金曜のベンチプレスでも肩や二の腕の裏側を使いますが、水曜とはどちらも中1日あくので重なりすぎません。金曜のベンチプレスに響かないよう、水曜は追い込みすぎないでください。
              </p>
              <p className="mt-2">
                全身法を月・水・金に行う場合、毎回BIG3を入れると、ベンチプレスとスクワットが週3回になり、間が中1日しかあきません。そこで真ん中の水曜だけBIG3を入れない日にしたのが、上の週3回の組み方です。
              </p>
              <p className="mt-2">
                週4回の組み方では、ロウやラットプルダウンなどの背中の種目を下の日（月・木）に入れ、上の日（火・金）は胸・肩・腕にします。デッドリフトで背中を使った木曜の翌日に、続けて背中を鍛えないようにするためです。上の日と下の日は、どちらから始めてもかまいません。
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
                」を参考にしてください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">「軽めのスクワット」はどのくらい？</h2>
              <p>
                デッドリフトと同じ日のスクワットは、重い日より重さを落とし、セット数も半分ほどにします。この日の目的は、フォームを保つことと、週2回のペースを守ることです。限界まで追い込む日ではありません。
              </p>
              <p className="mt-2">
                重さの選び方は「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量の決め方
                </Link>
                」と同じです。予定の回数を終えた時点で、まだ余裕が残る重さにしてください。デッドリフトを先にやって疲れが大きい日は、スクワットを省いてもかまいません。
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
                3分割の良いところは、BIG3以外も含めて、部位ごとに種目をしっかり入れられることです。一方で、BIG3の重さを伸ばすことを優先するなら、ベンチプレスとスクワットを週2回にできる上の組み方のほうが向いています。どちらを選ぶかは、重さを伸ばしたいのか、部位ごとに鍛えたいのかで決めてください。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）のBIG3から言えること
              </p>
              <p className="text-xs leading-relaxed">
                私のBIG3の自己ベストは、ベンチプレス{AUTHOR_LIFTS.bench}kg・スクワット{AUTHOR_LIFTS.squat}kg・デッドリフト{AUTHOR_LIFTS.deadlift}kgです。スクワットとベンチプレスが同じ重さで、スクワットが明らかに軽いバランスです（「
                <Link href="/column/big3-balance" className="text-orange-600 font-bold underline">
                  BIG3のバランス
                </Link>
                」）。
                <br />
                <br />
                伸ばしたい種目があるなら、まずその種目を、週の中で回数を確保できる日に置くことから始めてください。スクワットを伸ばしたいなら、まずスクワットを週{BIG3_WEEKLY.squat}回にそろえます。何を優先するかが決まれば、週の組み方も決まります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ベンチプレスを週3回やってもいいですか？</h3>
              <p>
                胸は{large.interval}あけるのがサクトレの目安なので、週3回だと間が足りなくなります。どうしても回数を増やしたいなら、3回のうち1回を軽い日にして、重い日を週2回に保ってください。軽い日は重い日と重い日の間に置き、限界まで追い込みません。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">週1回しか行けません。BIG3はどうすればいいですか？</h3>
              <p>
                1回で3種目ともやってかまいません。並びは上の全身Bと同じく、デッドリフト → スクワット（軽め）→ ベンチプレスにします。脚と背中を先に、胸を後にする順番です（「<Link href="/column/training-order" className="text-orange-600 font-bold underline">筋トレの順番</Link>」）。スクワットを重くしたい週はスクワットを先にしてデッドリフトを軽めにするなど、週ごとに入れ替えても大丈夫です。週1回だと重さの伸びはゆっくりになります。行ける日が増えたら、まずベンチプレスとスクワットを週2回にしてください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">デッドリフトとスクワット、どちらを先にやりますか？</h3>
              <p>
                この記事の組み方では、デッドリフトを先にします。週に1回しかない種目なので、疲れていないうちにしっかり重さを扱うためです。その日のスクワットは軽めにして、2種目とも限界まで追い込まないようにしてください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">デッドリフトを週2回やってもいいですか？</h3>
              <p>
                やる場合は、1回を軽い日にします。重い日は週{BIG3_WEEKLY.deadlift}回のままにして、軽い日はスクワットの重い日とは別の日に置いてください。
              </p>
            </section>

            <RelatedLinks slug="big3-frequency" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ {LIFTS.map((l) => `${LIFT_NAME[l.id]}は週${BIG3_WEEKLY[l.id]}回`).join("、")}が目安</li>
                <li>▸ 胸・背中・脚は{large.interval}あけるので、しっかり重さを扱うのは1種目につき週2回まで（サクトレの目安）</li>
                <li>▸ デッドリフトは別の日にせず、2回目のスクワットの日に入れる。その日のスクワットは軽めにする</li>
                <li>▸ 週2回なら全身法、週3回なら全身法＋肩・腕の日、週4回なら上下2分割（背中は下の日）で組める</li>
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
