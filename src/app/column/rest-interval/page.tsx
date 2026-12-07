import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { GOAL_ZONES, SET_RESERVE_REPS, SET_SCHEMES } from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "筋トレのインターバルは何分？セット間の休憩時間の目安｜目的別・5×5・3×10の早見表 - サクトレ",
  description:
    "セット間の休憩は、重さを伸ばすなら3〜5分、体を大きくするなら1〜2分、筋持久力なら30〜60秒が目安です。目的別・セットの型別の休憩時間の表と、休憩を短くしすぎたときのサイン、時間がない日の詰め方をまとめました。",
  path: "/column/rest-interval",
});
// description の休憩時間は GOAL_ZONES と同じ値（seo.config.mjs が文字列のまま読むので直書き）。

const fiveByFive = SET_SCHEMES.find((s) => s.label === "5×5")!;
const threeByEight = SET_SCHEMES.find((s) => s.label === "3×8")!;
const threeByTen = SET_SCHEMES.find((s) => s.label === "3×10")!;

export default function RestIntervalPage() {
  const strength = GOAL_ZONES[0];
  const size = GOAL_ZONES[1];
  const endurance = GOAL_ZONES[2];

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            筋トレのインターバルは何分？セット間の休憩時間の目安｜目的別・5×5・3×10の早見表
          </h1>

          <div className="space-y-6 text-sm md:text-base text-gray-700 leading-relaxed">
            <section>
              <p>
                結論から書くと、セット間の休憩（インターバル）は、<span className="font-bold">重いセットほど長く</span>とります。重さを伸ばしたい（筋力を上げる）なら{strength.rest}、体を大きくしたい（筋肉を大きくする）なら{size.rest}、筋持久力が目的なら{endurance.rest}が目安です。
              </p>
              <p className="mt-2">
                この記事では、目的別とセットの型別の休憩時間、休憩を短くしすぎたときのサイン、時間がない日の詰め方を説明します。トレーニングの日と日のあいだに何日休むかは「
                <Link href="/column/rest" className="text-orange-600 font-bold underline">
                  筋肉を育てる休息の重要性
                </Link>
                」にまとめています。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                目的別の休憩時間
              </h2>
              <div className="overflow-x-auto -mx-2 px-2">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">目的</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">重さ（1RM比）</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">回数</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">休憩</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GOAL_ZONES.map((z) => (
                      <tr key={z.goal}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{z.goal}</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{z.load}</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{z.reps}</td>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{z.rest}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                ※ 1RM＝1回だけ挙げられる最大の重さ。表は「
                <Link href="/column/beginner-guide" className="text-orange-600 font-bold underline">
                  筋トレ初心者が最初にやるべき5つのこと
                </Link>
                」の目的別の表と同じ値です。
              </p>
              <p className="mt-3">
                重いセットや限界に近いセット、スクワットのように大きな筋肉を使う種目ほど、次のセットで同じ回数をこなせる状態に戻るまで時間がかかります。重さを伸ばしたい日に休憩を削ると、2セット目以降で回数が落ちやすく、練習の効率が下がります。
              </p>
              <p className="mt-2">
                筋肉を大きくしたい場合も、休憩は長めで不利になるわけではありません。1分と3分を比べて、3分のほうが筋肉が大きくなったという研究もあります。表の{size.rest}は「時間内に終えやすく、回数もそろいやすい目安」で、上限ではありません。回数がそろわないなら、{threeByTen.restMax}分を超えて休んでかまいません。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                5×5・3×8・3×10の休憩時間
              </h2>
              <p>
                5×5のようなセットの型でメニューを決めている人は、こちらの表を見てください。1種目に何分かかるかは「
                <Link href="/column/workout-time" className="text-orange-600 font-bold underline">
                  筋トレ1回は何分やればいい？
                </Link>
                」の表で計算できます。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">型</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">休憩</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">向いている目的</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SET_SCHEMES.map((s) => (
                      <tr key={s.label}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{s.label}</td>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{s.rest}</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-600">{s.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3">
                {fiveByFive.label}の重さは、目的別の表の「筋力を上げる」行（1RMの{strength.load}）より少し軽めですが、1セット5回の型なので、休憩は「筋力を上げる」行と同じにしています。
              </p>
              <p className="mt-2">
                同じ日のなかでも、休憩は種目ごとに変えてかまいません。たとえば、最初のベンチプレスは{fiveByFive.label}で{fiveByFive.rest}、後半のダンベルの種目は{threeByTen.label}で{threeByTen.rest}、という組み方です。型と重さの決め方は「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量はどう決める？
                </Link>
                」にあります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                休憩を短くしすぎたときのサイン
              </h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">2セット目以降で、決めた回数ができない</span>：1セット目では、あと{SET_RESERVE_REPS}回できる余裕があったのに、後半で回数が落ちるなら、休憩を目安の長いほうに寄せます。1セット目から余裕がなかったなら、休憩より先に重さを見直します
                </li>
                <li>
                  ▸ <span className="font-bold">息が整う前に次のセットを始めている</span>：とくにスクワットやデッドリフトは、息が上がったまま始めるとフォームが崩れやすくなります
                </li>
                <li>
                  ▸ <span className="font-bold">フォームが崩れてきた</span>：重さを落とすか、休憩を長くします
                </li>
              </ul>
              <p className="mt-3">
                反対に、目安より長く休んでも、決めた回数がそろうなら問題ありません。休憩は「次のセットで決めた回数をこなすための時間」と考えて、回数がそろう長さをとってください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                時間がない日の詰め方
              </h2>
              <p>
                時間がない日に、全部の種目の休憩を一律に削るのはおすすめしません。重いメイン種目の休憩は削らずに、補助種目の数を減らすほうが、重さの伸びを保ちやすくなります。それでも収まらない日は、メインの型を{fiveByFive.label}から{threeByEight.label}に替えます。{threeByEight.label}は{fiveByFive.label}より軽い重さで行うので、休憩を短くしても回数がそろいます。休憩だけを削って、重さはそのまま、という組み方は避けてください。
              </p>
              <p className="mt-2">
                30分・45分・60分の日の組み方は「
                <Link href="/column/workout-time" className="text-orange-600 font-bold underline">
                  筋トレ1回は何分やればいい？
                </Link>
                」で紹介しています。
              </p>
              <p className="mt-2">
                予定どおりに終えたい日は、タイマーで休憩を測りましょう。セットの合間にスマホを見続けると、知らないうちに休憩が延びて、予定より遅く終わりがちです。サクトレで作ったメニューなら、種目ごとの休憩時間のボタンを押すとタイマーが動きます。ジムでは、休憩中にマシンを長く独り占めしないのもマナーです（詳しくは「
                <Link href="/column/gym-beginner" className="text-orange-600 font-bold underline">
                  ジム初心者が最初にやるべきマシン5選
                </Link>
                」）。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                私は40代で週5回トレーニングしていて、時間がない日は種目の数を減らしてでもウォームアップは残す、という優先順位で組んでいます。
                <br />
                <br />
                休憩も、ウォームアップと同じく「削ると、結局その日の練習の質が落ちる」側に入れて考えるのがおすすめです。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ベンチプレスのインターバルは何分ですか？</h3>
              <p>
                5回前後の重い日（{fiveByFive.label}）なら{fiveByFive.rest}、10回前後の日（{threeByTen.label}）なら{threeByTen.rest}が目安です。スクワットやデッドリフトのように大きな筋肉を使う種目は、同じ回数でも目安の長いほうに寄せてください。アップセット（本番前の軽いセット）のあいだの休憩は短くてかまいません。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">アップセットのあいだも、同じだけ休みますか？</h3>
              <p>
                アップセット同士の休憩は短くてかまいません。最後のアップセットと本番のセットのあいだだけ、息が整うまで少し空けます。アップセットの組み方は「
                <Link href="/column/warmup-sets" className="text-orange-600 font-bold underline">
                  アップセットの重量と回数
                </Link>
                」にあります。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">休憩中は何をすればいいですか？</h3>
              <p>
                座って息を整えるだけで十分です。次のセットの重さを確かめたり、前のセットの回数を記録したりするのにも使えます。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">自重トレーニングでも休憩は必要ですか？</h3>
              <p>
                必要です。腕立て伏せや懸垂でも、限界近くまでやるなら、1セット{endurance.repsMin}回以上できる場合でも{size.rest}休んで、次のセットで回数がそろうか確かめてください。
              </p>
            </section>

            <RelatedLinks slug="rest-interval" />

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>
                  ▸ 休憩は重いセットほど長く。<span className="font-bold">筋力アップ{strength.rest}／筋肉を大きくする{size.rest}（長めでも可）／筋持久力{endurance.rest}</span>
                </li>
                <li>▸ 2セット目以降で回数が落ちるなら、休憩を長いほうに寄せる</li>
                <li>▸ 長く休んでも回数がそろうなら問題ない</li>
                <li>▸ 時間がない日は休憩を一律に削らず、補助種目の数で調整する</li>
              </ul>
              <p className="mt-3">
                サクトレのメニュー作成では、種目ごとに休憩時間のボタンが表示され、押すとタイマーが動きます。重さを伸ばしたい日は、最初の重い種目だけ休憩を{strength.rest}に延ばしてかまいません。
              </p>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/rest-interval"
          title="筋トレのインターバルは何分？セット間の休憩時間の目安｜目的別・5×5・3×10の早見表"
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
