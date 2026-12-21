import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR_LIFTS } from "@/lib/author";
import { findExerciseDetail } from "@/lib/exercises";
import {
  BIG3_WEEKLY,
  DEADLIFT_REPS,
  DEADLIFT_SETS,
  SET_RESERVE_REPS,
  SET_SCHEMES,
  WEIGHT_STEP_KG,
  loadPercentForReps,
  schemeWeight,
  toPlate,
} from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "デッドリフトは何回何セット？5回×1〜3セットで組む理由と、1RM別の重さの早見表 - サクトレ",
  description:
    "デッドリフトは、5回を1〜3セットが目安です。回数を増やすほど後半で背中が丸まりやすいため、ほかの種目のように10回前後では組みません。1RMから重さを出す早見表、休憩、重さを上げるタイミング、回数を増やしたいときの代わりの種目をまとめました。",
  path: "/column/deadlift-sets",
});

// 早見表の1RM（kg）
const TABLE_1RM = [60, 80, 100, 120, 140, 160, 180, 200];
// 例に使う1RM（kg）
const SAMPLE_1RM = 120;

const fmtKg = (kg: number) => `${Number.isInteger(kg) ? kg : kg.toFixed(1)}kg`;

export default function DeadliftSetsPage() {
  const fiveByFive = SET_SCHEMES.find((s) => s.label === "5×5")!;
  const threeByEight = SET_SCHEMES.find((s) => s.label === "3×8")!;
  const threeByTen = SET_SCHEMES.find((s) => s.label === "3×10")!;
  const setsLabel = `${DEADLIFT_SETS.min}〜${DEADLIFT_SETS.max}セット`;
  const limitReps = DEADLIFT_REPS + SET_RESERVE_REPS;
  const pct = loadPercentForReps(limitReps);
  const workKg = (oneRM: number) => toPlate(schemeWeight(oneRM, DEADLIFT_REPS));
  const sampleKg = workKg(SAMPLE_1RM);
  const authorKg = workKg(AUTHOR_LIFTS.deadlift);
  const dead = findExerciseDetail("デッドリフト");
  const rdl = findExerciseDetail("ルーマニアンデッドリフト");

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            デッドリフトは何回何セット？5回×1〜3セットで組む理由と、1RM別の重さの早見表
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、サクトレの目安は<span className="font-bold">{DEADLIFT_REPS}回を{setsLabel}</span>です。重さは「{limitReps}回で限界が来る重さ」（1RMの約{pct}%）。1RM（1回だけ挙がる重さ）が{SAMPLE_1RM}kgの人なら、{fmtKg(sampleKg)}で{DEADLIFT_REPS}回を{setsLabel}です。
              </p>
              <p className="mt-2">
                ベンチプレスやスクワットは、{fiveByFive.label}・{threeByEight.label}・{threeByTen.label}のどれで組んでもかまいません（
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量の決め方
                </Link>
                ）。デッドリフトだけは、回数を少なく、セット数も少なくします。この記事では、その理由と、1RMから重さを出す早見表を紹介します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">デッドリフトだけ回数とセット数を減らす理由</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">回数が増えるほど、後半で背中が丸まりやすい</span>：床から引く種目なので、疲れてくると背中をまっすぐに保てなくなります。サクトレでは、デッドリフトは10回前後では組まない方針にしています
                </li>
                <li>
                  ▸ <span className="font-bold">握力が先に限界になりやすい</span>：回数とセット数が多いほど、背中や脚より先に手が離れます（「
                  <Link href="/column/deadlift-grip" className="text-orange-600 font-bold underline">
                    デッドリフトで握力が足りない・持たないときの対処
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">スクワットの日とも背中の日とも重なる</span>：脚と背中の両方を使うので、セット数を増やすと、ほかの種目の日まで疲れが残ります（「
                  <Link href="/column/big3-frequency" className="text-orange-600 font-bold underline">
                    BIG3は週に何回やる？
                  </Link>
                  」）
                </li>
              </ul>
              {dead && (
                <p className="mt-3">
                  フォームでいちばん大事なのは「{dead.formTips}」です。回数とセット数を絞るのは、この形を最後の1回まで保つためです。
                </p>
              )}
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">1RM別・デッドリフトの重さの早見表</h2>
              <p>
                {DEADLIFT_REPS}回を{setsLabel}で組むときの重さです。1RMが分からない人は、最近の「◯kgを◯回」の記録を
                <Link href="/rm-calculator" className="text-orange-600 font-bold underline">
                  RM計算機
                </Link>
                で1RMに換算してください。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">1RM</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">
                        {DEADLIFT_REPS}回×{setsLabel}の重さ
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {TABLE_1RM.map((oneRM) => (
                      <tr key={oneRM}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{oneRM}kg</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{fmtKg(workKg(oneRM))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                ※ 「{DEADLIFT_REPS}回＋{SET_RESERVE_REPS}回」で限界が来る重さを、プレートで組める重さ（{WEIGHT_STEP_KG}kg刻み）に切り下げています。{fiveByFive.label}の重さと同じ計算です。
              </p>
              <p className="mt-3">
                自分の1RMがどのレベルにあたるかは、「
                <Link href="/column/deadlift-average" className="text-orange-600 font-bold underline">
                  デッドリフトの平均は何kg？
                </Link>
                」の体重別の表で確かめられます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">セット数の決め方：1セットから始めていい</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">{DEADLIFT_SETS.min}セット</span>：始めたばかりの人、スクワットと同じ日にやる人。アップセットも含めると、1セットの日でも重い重さを何度か扱うことになります
                </li>
                <li>
                  ▸ <span className="font-bold">{DEADLIFT_SETS.min + 1}〜{DEADLIFT_SETS.max}セット</span>：フォームが安定していて、デッドリフトを伸ばしたい人。最後のセットまで背中がまっすぐ保てる範囲にとどめます
                </li>
              </ul>
              <p className="mt-3">
                最初は{DEADLIFT_SETS.min}セットから始めて、回数とフォームがそろってからセット数を増やしてください。{setsLabel}の中で増やすだけで、{fiveByFive.sets}セットまでは増やしません。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">休憩と、重さを上げるタイミング</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">セット間の休憩は{fiveByFive.rest}</span>：重い{DEADLIFT_REPS}回のセットなので、{fiveByFive.label}と同じです（「
                  <Link href="/column/rest-interval" className="text-orange-600 font-bold underline">
                    筋トレのインターバルは何分？
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">全セットで{DEADLIFT_REPS}回できたら、次から{WEIGHT_STEP_KG}kg上げる</span>：上げた直後に回数が届かなくても、同じ重さで続けて回数がそろってから次に上げます
                </li>
                <li>
                  ▸ <span className="font-bold">頻度は週{BIG3_WEEKLY.deadlift}回</span>：回数とセット数が少ないぶん、毎回しっかり休んでから行います
                </li>
                <li>
                  ▸ <span className="font-bold">アップセットを忘れない</span>：バーだけの段は、立った姿勢からすねまで下ろして戻す練習に置き換えます（「
                  <Link href="/column/warmup-sets" className="text-orange-600 font-bold underline">
                    アップセットの重量と回数
                  </Link>
                  」）
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">回数を増やしたいときは、ルーマニアンデッドリフトで</h2>
              <p>
                「10回前後で組んで、お尻や太もも裏を大きくしたい」という人は、デッドリフトの回数を増やすのではなく、<span className="font-bold">ルーマニアンデッドリフト</span>を別に入れてください。床まで下ろさず、膝を軽く曲げたまま太もも裏を伸ばす種目です。
              </p>
              <p className="mt-2">
                「
                <Link href="/column/leg-training" className="text-orange-600 font-bold underline">
                  脚トレメニューと順番
                </Link>
                」では、ルーマニアンデッドリフトを{threeByEight.label}で組んでいます。
                {rdl && <>フォームのポイントは「{rdl.formTips}」です。</>}
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）のデッドリフトで計算すると
              </p>
              <p className="text-xs leading-relaxed">
                私のデッドリフトの自己ベストは{AUTHOR_LIFTS.deadlift}kgです。仮にこれを1RMとして当てはめると、{DEADLIFT_REPS}回×{setsLabel}の重さは{fmtKg(authorKg)}になります。
                <br />
                <br />
                1RMの約{pct}%なので、{DEADLIFT_REPS}回終えてもまだ{SET_RESERVE_REPS}回ほど余裕が残る重さです。デッドリフトは「最後の1回をなんとか引く」種目にしないほうが、長く続けられます。余裕を残して終え、回数がそろったら{WEIGHT_STEP_KG}kg上げる。この繰り返しが、いちばん確実な伸ばし方です。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">デッドリフトで3×10をやってはいけませんか？</h3>
              <p>
                サクトレではすすめていません。10回目に近づくほど背中が丸まりやすく、握力も先に限界が来るからです。回数を多くこなしたい日は、上で紹介したルーマニアンデッドリフトにしてください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">1回ずつ床に置いていいですか？</h3>
              <p>
                置いてかまいません。毎回床でバーを止めて、背中をまっすぐにしてから次の1回を引くと、回数の後半でも形を保ちやすくなります。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">女性も同じ回数とセット数でいいですか？</h3>
              <p>
                同じです。重さは1RMから決めるので、表の1RMの列を自分の1RMに置きかえてください。女性の1RMの目安は「
                <Link href="/column/women-big3" className="text-orange-600 font-bold underline">
                  女性のBIG3の目安
                </Link>
                」にあります。
              </p>
            </section>

            <RelatedLinks slug="deadlift-sets" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ デッドリフトは{DEADLIFT_REPS}回×{setsLabel}。重さは{limitReps}回で限界が来る重さ（1RMの約{pct}%）</li>
                <li>▸ 回数を増やすほど背中が丸まりやすく、握力も先に限界になるので、10回前後では組まない</li>
                <li>▸ 最初は{DEADLIFT_SETS.min}セットから。フォームが安定したら{DEADLIFT_SETS.max}セットまで増やす</li>
                <li>▸ 休憩は{fiveByFive.rest}、頻度は週{BIG3_WEEKLY.deadlift}回。全セットで{DEADLIFT_REPS}回できたら{WEIGHT_STEP_KG}kg上げる</li>
                <li>▸ 回数を増やしたいなら、ルーマニアンデッドリフトを{threeByEight.label}で別に入れる</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/deadlift-sets"
          title="デッドリフトは何回何セット？5回×1〜3セットで組む理由と、1RM別の重さの早見表"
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
