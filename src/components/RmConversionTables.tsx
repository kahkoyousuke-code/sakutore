import Link from "next/link";
import { GuideCard, GuideNote } from "@/components/GuideCard";
import { GOAL_ZONES, estimate1RM, goalZoneForReps } from "@/lib/strengthStandards";

/**
 * /rm-calculator に静的に出力する換算表。
 *
 * ツール本体は "use client" で、換算表は「計算する」を押すまで描画されない。
 * つまり検索エンジンが読むHTMLには表が1つも存在しない状態だった。
 * 「rm 換算 表」「ベンチプレス 換算」で探している人に表を返すため、
 * 入力なしでも読める表をサーバーコンポーネントとして置く。
 *
 * 先頭の表は「使用重量×回数 → 1RM」（順方向）、続く2つは「1RM → 各RMの重量」（逆方向）。
 * 「ベンチプレス 換算表」で探す人が見たいのは順方向なので、最初に置く（2026-12-26 追加）。
 */

// Epley: 1RM = weight x (1 + reps / 30).
// Reversed: weight = 1RM / (1 + reps / 30).
// 1 rep is the 1RM itself, so it is not run through the formula
// (matches the reps === 1 special case in /rm-calculator).
const epleyRatio = (reps: number) => (reps === 1 ? 1 : 1 / (1 + reps / 30));

// Brzycki: 1RM = weight x 36 / (37 - reps).
const brzycki1RM = (weight: number, reps: number) => (weight * 36) / (37 - reps);
const epley1RM = (weight: number, reps: number) =>
  reps === 1 ? weight : weight * (1 + reps / 30);

const ALL_REPS = Array.from({ length: 15 }, (_, i) => i + 1);
const KEY_REPS = [1, 3, 5, 8, 10, 12, 15];
const BASE_1RM = [40, 60, 80, 100, 120, 140];
const COMPARE_REPS = [1, 3, 5, 8, 10, 12, 15];
const COMPARE_WEIGHT = 80;

// Forward table: 40-140kg in 5kg steps x 2-10 reps.
const LIFT_WEIGHTS = Array.from({ length: 21 }, (_, i) => 40 + i * 5);
const LIFT_REPS = Array.from({ length: 9 }, (_, i) => i + 2);
const EXAMPLE = { weight: 80, reps: 10 };

/** In-page links shown at the top of /rm-calculator. Ids match the GuideCards below. */
export const RM_TABLE_LINKS = [
  { id: "bench-table", label: "ベンチプレス換算表（重量×回数→1RM）" },
  { id: "percent-table", label: "1RMに対する割合の早見表" },
  { id: "weight-table", label: "1RM別・重量換算表（1RM→重量）" },
] as const;

// 目的の帯は GOAL_ZONES（/column/beginner-guide・/rm-calculator と同じ区切り）から読む。
const zoneOf = (reps: number) => goalZoneForReps(reps).goal;
const SIZE_ZONE = GOAL_ZONES[1];

const th =
  "border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap";
const td = "border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap";
const tdHead =
  "border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap";

// Tighter cells so all 10 columns of the forward table fit the card on desktop.
const liftTh = th.replace("px-2", "px-1.5");
const liftTd = td.replace("px-2", "px-1.5");

export default function RmConversionTables() {
  return (
    <>
      <GuideCard id="bench-table" title="ベンチプレス換算表（重量×回数→1RM）">
        <p>
          <span className="font-bold">使った重量</span>を左の列から、<span className="font-bold">限界まで挙げた回数</span>を上の行から選びます。交わるところが推定1RM（MAX重量）です。
          たとえば<span className="font-bold">{EXAMPLE.weight}kgを{EXAMPLE.reps}回なら約{Math.round(estimate1RM(EXAMPLE.weight, EXAMPLE.reps))}kg</span>。
          スクワットとデッドリフトも同じ表で換算できますが、回数が多いと外れやすいので、3〜5回の列で見てください。
        </p>
        <p className="text-xs text-gray-500 sm:hidden">表は横にスクロールできます（10回まで）。</p>
        {/* No side padding here: cells would show through beside the sticky column. */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-orange-50">
                <th className={`${liftTh} sticky -left-px bg-orange-50`}>重量</th>
                {LIFT_REPS.map((reps) => (
                  <th key={reps} className={liftTh}>{reps}回</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {LIFT_WEIGHTS.map((w) => (
                <tr key={w}>
                  <th scope="row" className={`${liftTh} sticky -left-px bg-white`}>{w}kg</th>
                  {LIFT_REPS.map((reps) => (
                    <td key={reps} className={liftTd}>{Math.round(estimate1RM(w, reps))}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500">
          単位はkg。Epley式の値を1kg単位に丸めています。回数が増えるほど誤差が大きくなるため、10回までにしています。
          ベンチプレスでは5〜8回の値がいちばん当てになります。重量はバーを含めた合計です。
          表にない重量は、ページ上部の計算機に入れてください。
        </p>
      </GuideCard>

      <GuideCard id="percent-table" title="RM換算表：1RMに対する割合（早見表）">
        <p>
          計算機を使わずに暗算したいとき用の早見表です。
          <span className="font-bold">1RM（1回だけ挙げられる最大重量）に何%を掛ければ、その回数が限界の重量になるか</span>
          を並べてあります。上の計算機と同じEpley式から逆算した値です。
        </p>
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-orange-50">
                <th className={th}>回数（RM）</th>
                <th className={th}>1RMに対する割合</th>
                <th className={th}>掛ける係数</th>
                <th className={th}>主な目的</th>
              </tr>
            </thead>
            <tbody>
              {ALL_REPS.map((reps) => {
                const ratio = epleyRatio(reps);
                return (
                  <tr key={reps}>
                    <td className={tdHead}>{reps}RM</td>
                    <td className={td}>{(ratio * 100).toFixed(1)}%</td>
                    <td className={td}>×{ratio.toFixed(3)}</td>
                    <td className={`${td} text-gray-500`}>{zoneOf(reps)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500">
          読み方：1RMが100kgなら、10RM（10回が限界）の重量は 100 × 0.750 ＝ <span className="font-bold">75kg</span>。
          「筋肉を大きくするなら{SIZE_ZONE.reps}」と言われますが、重量に直すと1RMの{SIZE_ZONE.load}という意外に狭い幅です。
        </p>
      </GuideCard>

      <GuideCard id="weight-table" title="1RM別・重量換算表（ベンチプレス／スクワット／デッドリフト共通）">
        <p>
          上の割合を実際のkgに直した表です。自分の1RMに近い列を縦に読むと、
          その日に組むべき重量がそのまま出ます。
          <span className="font-bold">式は種目で変わらない</span>ので、ベンチプレスでもスクワットでもデッドリフトでも同じ表を使えます。
        </p>
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-orange-50">
                <th className={th}>回数</th>
                {BASE_1RM.map((w) => (
                  <th key={w} className={th}>
                    1RM {w}kg
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {KEY_REPS.map((reps) => {
                const ratio = epleyRatio(reps);
                return (
                  <tr key={reps}>
                    <td className={tdHead}>{reps}RM</td>
                    {BASE_1RM.map((w) => (
                      <td key={w} className={td}>
                        {Math.round(w * ratio)}kg
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500">
          表の重量はすべて<span className="font-bold">その回数が限界になる重さ</span>です。
          余力を残して組みたい場合は、1つ下の行（回数の多いほう）の重量を選ぶと扱いやすくなります。
          5×5・3×10のように何セットもそろえる型の重さは
          <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
            5×5・3×10の重量の決め方
          </Link>
          にまとめています。
          自分の1RMがこの6つの間にある場合は、ページ上部の計算機に実際の重量と回数を入れてください。
        </p>
      </GuideCard>

      <GuideCard title="Epley式とBrzycki式では、どれくらい数字が変わるか">
        <p>
          1RMの推定式は1つではありません。代表的なのがEpley式とBrzycki（ブジッキー）式で、
          このツールはEpley式を使っています。
          <span className="font-bold">同じ「80kg×○回」を両方の式に入れると、こうなります。</span>
        </p>
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-orange-50">
                <th className={th}>80kg × 回数</th>
                <th className={th}>Epley式</th>
                <th className={th}>Brzycki式</th>
                <th className={th}>差</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_REPS.map((reps) => {
                const e = epley1RM(COMPARE_WEIGHT, reps);
                const b = brzycki1RM(COMPARE_WEIGHT, reps);
                const diff = b - e;
                return (
                  <tr key={reps}>
                    <td className={tdHead}>{reps}回</td>
                    <td className={td}>{e.toFixed(1)}kg</td>
                    <td className={td}>{b.toFixed(1)}kg</td>
                    <td className={`${td} text-gray-500`}>
                      {Math.abs(diff) < 0.05
                        ? "±0kg"
                        : `${diff > 0 ? "+" : "−"}${Math.abs(diff).toFixed(1)}kg`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <GuideNote>
          <p className="font-bold text-orange-600 mb-1">10回でぴったり一致する</p>
          <p>
            Epley式の係数は 1 + 10 ÷ 30 ＝ 1.333、Brzycki式は 36 ÷（37 − 10）＝ 1.333。
            <span className="font-bold">10回のときだけ2つの式は完全に同じ数字を返します。</span>
            そして2〜9回ではBrzyckiのほうが低く、11回以上ではBrzyckiのほうが高く出ます。
            15回では約11kgの差です。
          </p>
        </GuideNote>
        <p className="text-xs text-gray-500">
          式が違えば答えも違う、という事実のほうが大事です。
          推定1RMは「絶対値」ではなく、<span className="font-bold">同じ式で追いかけたときの変化</span>を見るための数字だと考えてください。
          途中で式を変えると、強くなったのか式が変わっただけなのか判別できなくなります。
        </p>
      </GuideCard>

      <GuideCard title="種目によって、この換算が当たる度合いは変わる">
        <p>
          式そのものは種目を区別しませんが、<span className="font-bold">実際の当たりやすさは種目ごとに違います</span>。
          限界の来かたが違うからです。
        </p>
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-orange-50">
                <th className={th}>種目</th>
                <th className={th}>推定の当たりやすさ</th>
                <th className={th}>理由</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={tdHead}>ベンチプレス</td>
                <td className={td}>高い</td>
                <td className={`${td} whitespace-normal`}>
                  挙がらなくなった時点がはっきりしていて、限界の回数を数えやすい。
                </td>
              </tr>
              <tr>
                <td className={tdHead}>スクワット</td>
                <td className={td}>やや低い</td>
                <td className={`${td} whitespace-normal`}>
                  回数が増えると筋力より先に呼吸・心肺がきつくなり、実力より少ない回数で止まりやすい。
                </td>
              </tr>
              <tr>
                <td className={tdHead}>デッドリフト</td>
                <td className={td}>低い</td>
                <td className={`${td} whitespace-normal`}>
                  高回数だと握力と腰が先に限界を迎える。回数からの逆算は特に外れやすい。
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500">
          スクワットとデッドリフトは、<span className="font-bold">できるだけ少ない回数（3〜5回）</span>から換算したほうが実態に近づきます。
          出した1RMが自分の体格に対して上か下かを見たいときは、
          <Link
            href="/column/strength-standards"
            className="text-orange-500 font-bold hover:underline"
          >
            BIG3の重量目安を体重別・レベル別にまとめた一覧
          </Link>
          と突き合わせてください。
        </p>
      </GuideCard>
    </>
  );
}
