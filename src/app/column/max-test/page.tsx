import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR_LIFTS } from "@/lib/author";
import {
  BAR_KG,
  BELT_START_RATIO,
  GOAL_ZONES,
  MAX_ATTEMPT_JUMP_KG,
  MAX_ATTEMPT_PCTS,
  MAX_TEST_SINGLE_PCT,
  WARMUP_STEPS,
  estimate1RM,
  formatRatio,
  maxTestPlan,
} from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "ベンチプレスのMAX（1RM）の測り方｜アップから3本の挑戦まで、何kgで何回やるかの早見表 - サクトレ",
  description:
    "1RM（1回だけ挙がる最大の重さ）は、ふだんの「◯kgを5回」から推定できるので、必ずしも測る必要はありません。それでも測るときの手順を、推定1RMからアップセット・1回だけのセット・3本の挑戦の重さまで早見表にしました。ベンチプレス・スクワット・デッドリフトの安全の注意つき。",
  path: "/column/max-test",
});

// 例に使う記録：ベンチプレス80kgを5回
const SAMPLE_KG = 80;
const SAMPLE_REPS = 5;

// 早見表の推定1RM（kg）
const TABLE_1RM = [40, 50, 60, 80, 100, 120, 140, 160];

const pct = (p: number) => `${Math.round(p * 100)}%`;
const fmtKg = (kg: number) => `${Number.isInteger(kg) ? kg : kg.toFixed(1)}kg`;

export default function MaxTestPage() {
  const strength = GOAL_ZONES[0];
  const sample1RM = estimate1RM(SAMPLE_KG, SAMPLE_REPS);
  const plan = maxTestPlan(sample1RM, "bench");
  const [first, second, third] = plan.attempts;
  const benchJump = MAX_ATTEMPT_JUMP_KG.bench;
  const legJump = MAX_ATTEMPT_JUMP_KG.squat;
  const half = WARMUP_STEPS[1];
  const threeQuarter = WARMUP_STEPS[2];
  const author = maxTestPlan(AUTHOR_LIFTS.bench, "bench");

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            ベンチプレスのMAX（1RM）の測り方｜アップから3本の挑戦まで、何kgで何回やるかの早見表
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、<span className="font-bold">1RM（1回だけ挙がる最大の重さ）は、必ずしも測る必要はありません</span>。ふだんの「◯kgを5回」の記録から計算で出せるからです。限界の1回に挑むと、フォームが崩れやすく、けがのリスクも上がります。
              </p>
              <p className="mt-2">
                それでも「実際に挙がる最大の重さを知りたい」「自己ベストを記録したい」ときは、<span className="font-bold">計算で出した1RM（推定1RM）を基準に、軽い重さから段階を踏んで上げ、挑戦は3本まで</span>にします。この記事では、推定1RMをもとに測る日の重さと回数を決める手順を、サクトレの基準として早見表つきで紹介します。
              </p>
              <p className="mt-2">
                たとえばベンチプレス{SAMPLE_KG}kgを{SAMPLE_REPS}回できる人なら、測る日の流れは
                <span className="font-bold">
                  {[
                    ...plan.warmups.map((s) => `${fmtKg(s.kg)}×${s.reps}回`),
                    `${fmtKg(plan.single)}×1回`,
                  ].join(" → ")}
                  {" → "}挑戦 {plan.attempts.map(fmtKg).join(" → ")}
                </span>
                です。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まず、記録から推定1RMを出す</h2>
              <p>
                測る日の重さは、すべて推定1RMから決めます。直近の「◯kgを◯回」の記録を、
                <Link href="/rm-calculator" className="text-orange-600 font-bold underline">
                  RM計算機
                </Link>
                で1RMに換算してください。5回前後で限界が来た記録を使うと、計算の誤差が小さくなります。
              </p>
              <p className="mt-2">
                たとえば<span className="font-bold">ベンチプレス{SAMPLE_KG}kgを{SAMPLE_REPS}回</span>できたなら、推定1RMは約{fmtKg(sample1RM)}です。以下では、この数字を例に説明します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">1RM測定の手順（推定1RM {fmtKg(sample1RM)}の例）</h2>
              <ol className="space-y-2">
                <li>
                  1. <span className="font-bold">アップセット</span>：
                  {plan.warmups.map((s) => `${s.bar ? `バーだけ（${BAR_KG}kg）` : fmtKg(s.kg)}×${s.reps}回`).join(" → ")}
                  。推定1RMを本番の重さとみなし、「
                  <Link href="/column/warmup-sets" className="text-orange-600 font-bold underline">
                    アップセットの重量と回数
                  </Link>
                  」と同じく、バーだけ・{half.label}・{threeQuarter.label}の3段で上げます
                </li>
                <li>
                  2. <span className="font-bold">{fmtKg(plan.single)}×1回</span>：推定1RMの{pct(MAX_TEST_SINGLE_PCT)}。重さに体を慣らすための1回なので、限界までは追い込みません
                </li>
                <li>
                  3. <span className="font-bold">1本目 {fmtKg(first)}</span>：推定1RMの{pct(MAX_ATTEMPT_PCTS[0])}。推定1RMは計算式によって数%ずれるので、多少ずれていても挙がりやすい重さから入り、まず記録を1つ確保します。ここで重いと感じたら、2本目は推定1RMではなく、1本目に{benchJump}kg（スクワット・デッドリフトは{legJump}kg）足した重さにします
                </li>
                <li>
                  4. <span className="font-bold">2本目 {fmtKg(second)}</span>：推定1RMちょうど（プレートで組める重さに切り下げ）
                </li>
                <li>
                  5. <span className="font-bold">3本目 {fmtKg(third)}</span>：2本目に{benchJump}kg足した重さ。スクワット・デッドリフトは{legJump}kg足します
                </li>
              </ol>
              <p className="mt-3">
                重い1回と次の1回の間は、<span className="font-bold">{strength.rest}</span>休みます（
                <Link href="/column/rest-interval" className="text-orange-600 font-bold underline">
                  筋力を上げるセットの休憩
                </Link>
                と同じです）。休憩を短くすると、2本目・3本目で本来の力が出ません。
              </p>
              <p className="mt-2">
                サクトレでは、<span className="font-bold">失敗したら、その日の挑戦はそこで終わり</span>にします。最後に挙がった重さが、その日の1RMです。疲れた状態で挑戦を重ねると、フォームが崩れやすく、記録も伸びにくいからです。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">推定1RM別・測る日の重さの早見表</h2>
              <p>
                表の重さは、すべてプレートで組める重さ（2.5kg刻み）に切り下げています。アップセットの最初は、どの場合もバーだけ（{BAR_KG}kg）で10回です。デッドリフトは、バーだけの段を「立った姿勢からすねまで下ろして戻す」練習に置き換えます（「
                <Link href="/column/warmup-sets" className="text-orange-600 font-bold underline">
                  アップセットの重量と回数
                </Link>
                」と同じやり方です）。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">推定1RM</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">
                        推定1RMの{pct(half.pct)}×{half.reps}回
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">
                        推定1RMの{pct(threeQuarter.pct)}×{threeQuarter.reps}回
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">
                        推定1RMの{pct(MAX_TEST_SINGLE_PCT)}×1回
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">1本目</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">2本目</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TABLE_1RM.map((oneRM) => {
                      const p = maxTestPlan(oneRM, "bench");
                      const stepKg = (step: number) => {
                        const s = p.warmups.find((w) => w.step === step);
                        return s ? fmtKg(s.kg) : "—";
                      };
                      return (
                        <tr key={oneRM}>
                          <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{oneRM}kg</td>
                          <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{stepKg(1)}</td>
                          <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{stepKg(2)}</td>
                          <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{fmtKg(p.single)}</td>
                          <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{fmtKg(p.attempts[0])}</td>
                          <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{fmtKg(p.attempts[1])}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-gray-500">
                <li>
                  ※ 3本目は2本目＋{benchJump}kg（ベンチプレス）、＋{legJump}kg（スクワット・デッドリフト）です。
                </li>
                <li>※ 「—」は、重さがバー（{BAR_KG}kg）以下になるため飛ばす段です。</li>
                <li>※ 割合と上げ幅は、サクトレの基準です。</li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">種目ごとの安全の注意</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">ベンチプレス</span>：セーフティバーは、空のバーを胸に付けた状態で胸の張りをゆるめたときに、バーが乗る高さに合わせます。<span className="font-bold">セーフティバーのないベンチ台なら、補助者（そばでバーを支えてくれる人）がいる日だけ測ります</span>。挙げきれなかったら、バーを首や顔のほうではなく、胸の上まで下ろしてセーフティバーに乗せてください
                </li>
                <li>
                  ▸ <span className="font-bold">スクワット</span>：パワーラックで行い、セーフティバーは、いちばん深くしゃがんだときのバーの位置より数cm下に合わせます。詳しい合わせ方は「
                  <Link href="/column/power-rack" className="text-orange-600 font-bold underline">
                    パワーラックの使い方
                  </Link>
                  」で解説しています。<span className="font-bold">セーフティバーのないラックでは測りません</span>
                </li>
                <li>
                  ▸ <span className="font-bold">潰れ方を先に試す</span>：測る日の前に、空のバーで一度わざと潰れて（挙げきれなかったつもりでセーフティバーに下ろして）、バーがどこに乗るかを体で覚えておきます（「パワーラックの使い方」にある練習と同じです）
                </li>
                <li>
                  ▸ <span className="font-bold">デッドリフト</span>：引いている途中で背中が丸まったら、その場で下ろして終わりにします。丸めたまま引ききった1回は、記録に入れません
                </li>
                <li>
                  ▸ <span className="font-bold">ベルト</span>：スクワット・デッドリフトの重さが体重の{formatRatio(BELT_START_RATIO)}倍を超えてきたら、使うかどうかを考える時期です。使う場合も、{pct(MAX_TEST_SINGLE_PCT)}の1回と3本の挑戦のときだけ巻き、アップセットでは外します（詳しくは「
                  <Link href="/column/lifting-belt" className="text-orange-600 font-bold underline">
                    トレーニングベルトはいつから必要？
                  </Link>
                  」）
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">測るのは節目だけでいい</h2>
              <p>
                1RMの測定は、ふだんのトレーニング1回分の代わりになります。重い1回を何本も挙げるぶん疲れも大きいので、毎週のように測るものではありません。寝不足の日や体調がよくない日、関節に痛みがある日も測りません。伸びたかどうかは、ふだんの記録で分かります（記録を推定1RMに直して見る方法は「<Link href="/column/training-log" className="text-orange-600 font-bold underline">筋トレの記録は何を書く？</Link>」）。同じ回数のまま重さが増えていれば、1RMも伸びています。
              </p>
              <p className="mt-2">
                測った1RMは、
                <Link href="/weight-checker" className="text-orange-600 font-bold underline">
                  筋トレ適正重量診断
                </Link>
                で今のレベルを確かめるのに使えます。ふだんのセットの重さを決めるときは、
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量の決め方
                </Link>
                に当てはめてください。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                私のベンチプレスの自己ベストは{AUTHOR_LIFTS.bench}kgです。仮にこれを推定1RMとしてこの手順に当てはめると、{pct(MAX_TEST_SINGLE_PCT)}の1回が{fmtKg(author.single)}、1本目が{fmtKg(author.attempts[0])}、2本目が{fmtKg(author.attempts[1])}、3本目が{fmtKg(author.attempts[2])}になります。
                <br />
                <br />
                1本目は自己ベストより1割ほど軽い重さです。3本の挑戦は、1本目で記録を確保し、2本目で今の実力を確かめ、3本目だけで少し上を狙う組み方です。最初から自己ベストを超えに行くより、失敗しても記録が残る順番にしておくほうが、測る日を落ち着いて迎えられます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">初心者も1RMを測ったほうがいいですか？</h3>
              <p>
                測らなくてかまいません。フォームが固まっていない時期に限界の1回に挑むのは、得られるものよりけがのリスクのほうが大きいからです。「◯kgを5回」の記録から推定1RMを出せば、レベルの確認にも、セットの重さ決めにも十分使えます。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">1本目で失敗したらどうすればいいですか？</h3>
              <p>
                その日は測るのをやめて、ふだんのトレーニングに切り替えます。原因は、推定1RMが高すぎたか、その日の調子がよくなかったかのどちらかです。次に測るときは、新しい記録から推定1RMを出し直してください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">推定1RMと実際に測った1RMがずれるのはなぜですか？</h3>
              <p>
                計算式は、多くの人の平均に合わせた目安だからです。軽めの重さで回数をこなすのが得意な人は、実際に測った1RMが推定より低く出ることがあります。反対に、重い1回が得意な人は推定より高く出ることがあります。測った1RMが推定とずれていても、どちらかが間違いというわけではありません。
              </p>
            </section>

            <RelatedLinks slug="max-test" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ 1RMは必ずしも測る必要はない。「◯kgを5回」の記録から推定1RMを出せば足りる</li>
                <li>
                  ▸ 測るなら、推定1RMを本番とみなしたアップセット → {pct(MAX_TEST_SINGLE_PCT)}を1回 → 3本の挑戦（{pct(MAX_ATTEMPT_PCTS[0])} → 推定1RM → ＋{benchJump}kg、スクワット・デッドリフトは＋{legJump}kg）
                </li>
                <li>▸ 重い1回ごとに{strength.rest}休む。失敗したらその日の挑戦は終わりで、最後に挙がった重さが1RM</li>
                <li>▸ ベンチプレスはセーフティバーを合わせるか補助者をつける。スクワットはセーフティバーのあるラックで。デッドリフトは背中が丸まったら中止</li>
                <li>▸ 測るのは節目だけ。伸びはふだんの記録で確かめる</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/max-test"
          title="ベンチプレスのMAX（1RM）の測り方｜アップから3本の挑戦まで、何kgで何回やるかの早見表"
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
