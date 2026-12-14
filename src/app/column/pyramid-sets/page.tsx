import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import DiagramFigure from "@/components/diagrams/DiagramFigure";
import WarmupRamp from "@/components/diagrams/WarmupRamp";
import { AUTHOR_LIFTS } from "@/lib/author";
import {
  PYRAMID_REPS,
  SET_RESERVE_REPS,
  SET_SCHEMES,
  WEIGHT_STEP_KG,
  goalZoneForReps,
  loadPercentForReps,
  pyramidWeights,
  schemeWeight,
  toPlate,
} from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "ピラミッド法（ピラミッドセット）の重量設定｜12→10→8回の重さを1RMから出す早見表 - サクトレ",
  description:
    "ピラミッド法（ピラミッドセット）は、1セットごとに回数を減らして重さを上げる組み方です。ベンチプレスやスクワットで12回→10回→8回と組むときの重さを1RM（1回だけ挙がる重さ）から出す早見表と、3×10との違い、逆ピラミッド、重さを上げるタイミング、デッドリフトで使わない理由をまとめました。",
  path: "/column/pyramid-sets",
});

// 例に使う1RM（kg）
const SAMPLE_1RM = 100;

// 早見表の1RM（kg）
const TABLE_1RM = [40, 50, 60, 70, 80, 100, 120, 140, 160];

const fmtKg = (kg: number) => `${Number.isInteger(kg) ? kg : kg.toFixed(1)}kg`;

export default function PyramidSetsPage() {
  const threeByTen = SET_SCHEMES.find((s) => s.label === "3×10")!;
  const sample = pyramidWeights(SAMPLE_1RM);
  const sample3x10 = toPlate(schemeWeight(SAMPLE_1RM, threeByTen.reps));
  const zone = goalZoneForReps(PYRAMID_REPS[0]);
  const repsLabel = PYRAMID_REPS.map((r) => `${r}回`).join("→");
  const reverseLabel = [...PYRAMID_REPS].reverse().map((r) => `${r}回`).join("→");
  const author = pyramidWeights(AUTHOR_LIFTS.bench);
  const first = PYRAMID_REPS[0];
  const last = PYRAMID_REPS[PYRAMID_REPS.length - 1];

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            ピラミッド法（ピラミッドセット）の重量設定｜12→10→8回の重さを1RMから出す早見表
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                ピラミッド法（ピラミッドセット）は、<span className="font-bold">1セットごとに回数を減らし、そのぶん重さを上げていく組み方</span>です。サクトレでは{repsLabel}の3セットを基準にしています。重さは、どのセットも「決めた回数＋{SET_RESERVE_REPS}回で限界が来る重さ」です。重さを上げたあと、また軽くして回数を増やす「フルピラミッド」もありますが、この記事では重さを上げていく組み方と、その逆の「逆ピラミッド」を扱います。
              </p>
              <p className="mt-2">
                たとえば1RM（1回だけ挙がる重さ）が{SAMPLE_1RM}kgの人なら、
                <span className="font-bold">
                  {sample.map((s) => `${fmtKg(s.kg)}×${s.reps}回`).join(" → ")}
                </span>
                です。この記事では、1RMから3セットの重さを出す早見表のほか、全セット同じ重さで組む{threeByTen.label}との違いや、重さを上げるタイミングを説明します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">ピラミッド法の重さの決め方</h2>
              <p>
                3つのセットとも、同じルールで重さを決めます。使うのは<span className="font-bold">「そのセットの回数＋{SET_RESERVE_REPS}回」で限界が来る重さ</span>です。{first}回のセットなら{first + SET_RESERVE_REPS}回、{last}回のセットなら{last + SET_RESERVE_REPS}回で限界が来る重さ、ということです。
              </p>
              <p className="mt-2">
                最後に余裕を{SET_RESERVE_REPS}回残すのは、
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量の決め方
                </Link>
                と同じ考え方です。毎セット限界まで追い込むと、2セット目以降でフォームが崩れやすくなり、決めた回数もそろわなくなります。
              </p>
              <p className="mt-2">
                よく紹介されるピラミッド法では、最後のセットを限界近くの重さまで上げます。サクトレでは、どのセットも計算上{SET_RESERVE_REPS}回の余裕が残る重さにしているので、それより少し軽めです。3セットとも回数をそろえ、{WEIGHT_STEP_KG}kgずつ確実に上げていくための設定です。
              </p>
              <p className="mt-2">
                ピラミッド法でも、1セット目の前に<span className="font-bold">アップセットは必要</span>です。1セット目（{first}回）の重さを本番とみなして、軽い重さで体を慣らす
                <Link href="/column/warmup-sets" className="text-orange-600 font-bold underline">
                  アップセット
                </Link>
                を済ませてから始めてください。
              </p>
              <DiagramFigure
                title={`1RM ${SAMPLE_1RM}kgなら、${sample.map((s) => fmtKg(s.kg)).join(" → ")}`}
                label={`1RM ${SAMPLE_1RM}kgの人のピラミッド法。${sample
                  .map((s, i) => `${i + 1}セット目は${fmtKg(s.kg)}を${s.reps}回`)
                  .join("、")}。`}
                caption={`※ 回数を減らすぶん、重さを上げます。数字は「回数＋${SET_RESERVE_REPS}回で限界が来る重さ」を、プレートで組める重さに切り下げたものです。`}
              >
                <WarmupRamp
                  sets={sample.map((s, i) => ({ kg: s.kg, reps: s.reps, label: `${i + 1}セット目`, main: true }))}
                />
              </DiagramFigure>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">1RM別・ピラミッド法の重さの早見表</h2>
              <p>
                1RMが分からない人は、最近の「◯kgを◯回」の記録を
                <Link href="/rm-calculator" className="text-orange-600 font-bold underline">
                  RM計算機
                </Link>
                で1RMに換算してください。表の数字は、プレートで組める重さ（{WEIGHT_STEP_KG}kg刻み）に切り下げています。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">1RM</th>
                      {PYRAMID_REPS.map((r, i) => (
                        <th key={r} className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                          {i + 1}セット目
                          <span className="block text-xs font-normal text-gray-500">
                            {r}回・1RMの約{loadPercentForReps(r + SET_RESERVE_REPS)}%
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TABLE_1RM.map((oneRM) => (
                      <tr key={oneRM}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{oneRM}kg</td>
                        {pyramidWeights(oneRM).map((s) => (
                          <td key={s.reps} className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">
                            {fmtKg(s.kg)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                ※ 計算上の目安です。1セット目で余裕が{SET_RESERVE_REPS}回残らなかったら、2セット目・3セット目も一段軽くしてください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">3×10とどう違う？</h2>
              <p>
                {threeByTen.label}の重さは、ピラミッド法の2セット目（{PYRAMID_REPS[1]}回）と同じです。1RM {SAMPLE_1RM}kgの例なら、{threeByTen.label}は{fmtKg(sample3x10)}を{threeByTen.sets}セット、ピラミッド法は{sample.map((s) => fmtKg(s.kg)).join("・")}です。
              </p>
              <p className="mt-2">
                つまりピラミッド法は、<span className="font-bold">{threeByTen.label}の1セット目を軽くして回数を増やし、3セット目を重くして回数を減らした組み方</span>です。挙げた重さの合計（重さ×回数）は、{threeByTen.label}とほぼ同じです。1セット目が軽いぶん、体を慣らしながら3セット目に進めて、最後のセットでは{threeByTen.label}より少し重い重量に触れられます。そのかわり、3つの重さに合わせてプレートを付け替える手間がかかります。
              </p>
              <p className="mt-2">
                どちらも、回数で見ると{zone.reps}の「{zone.goal}」範囲に入るので、目的はほぼ同じです。ただし1セット目の重さは1RMの約{loadPercentForReps(first + SET_RESERVE_REPS)}%で、「<Link href="/column/beginner-guide" className="text-orange-600 font-bold underline">筋トレ初心者が最初にやるべき5つのこと</Link>」の目的別の表にある「{zone.goal}」（{zone.load}）より少し軽くなります。3セットとも回数をそろえられるよう、余裕を残しているからです。迷ったら、重さの管理が簡単な{threeByTen.label}から始めて、慣れてきたらピラミッド法に切り替えれば十分です。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">逆ピラミッド（重い順）にしてもいい？</h2>
              <p>
                重い順に{reverseLabel}と並べる組み方を「逆ピラミッド」と呼びます。重さは早見表のまま、順番を逆にするだけです。
              </p>
              <p className="mt-2">
                逆ピラミッドの良いところは、<span className="font-bold">いちばん重いセットを、疲れていないうちにできる</span>ことです。この場合は、1セット目（{last}回）の重さを本番とみなしてアップセットを組みます。そのため、ふつうのピラミッドよりアップセットの最後が重くなります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">休憩と、重さを上げるタイミング</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">セット間の休憩は{zone.rest}</span>：3セットとも「{zone.goal}」範囲なので、
                  <Link href="/column/rest-interval" className="text-orange-600 font-bold underline">
                    セット間の休憩
                  </Link>
                  で紹介している目安と同じです。回数がそろわないときは、{threeByTen.restMax}分を超えて休んでもかまいません
                </li>
                <li>
                  ▸ <span className="font-bold">3セットとも決めた回数をこなせたら、次から全部{WEIGHT_STEP_KG}kg上げる</span>：3セット目だけでなく、3セットすべての重さを上げます
                </li>
                <li>
                  ▸ <span className="font-bold">上げた直後に回数が届かなくてもふつう</span>：同じ重さで続け、3セットとも回数がそろってから次に上げます
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">どの種目で使う？</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">ベンチプレス</span>：いちばん使いやすい種目です。セーフティバーを設置するか、補助者についてもらってから行います（セーフティバーの高さは「
                  <Link href="/column/power-rack" className="text-orange-600 font-bold underline">
                    パワーラックの使い方
                  </Link>
                  」を見てください）
                </li>
                <li>
                  ▸ <span className="font-bold">ダンベルプレス</span>：セットごとに持ち替えるだけで重さを変えられます。ただし、ダンベルは1本ずつの重さで考えるので、この記事の表は使えません。目安は「
                  <Link href="/column/dumbbell-press-level" className="text-orange-600 font-bold underline">
                    ダンベルプレス◯kgはどのレベル？
                  </Link>
                  」を見てください
                </li>
                <li>
                  ▸ <span className="font-bold">スクワット</span>：使えます。ベンチプレスと同じく、セーフティバーの高さを合わせてから行います。回数が多いセットほど、後半は疲れてしゃがむ深さが浅くなりがちです。最後の1回まで同じ深さを保てているかに気をつけてください
                </li>
                <li>
                  ▸ <span className="font-bold">デッドリフト</span>：サクトレでは、デッドリフトは少ない回数（5回前後）で組むのをすすめています。回数が増えるほど、後半で腰が丸まりやすい種目だからです
                </li>
              </ul>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                私のベンチプレスの自己ベストは{AUTHOR_LIFTS.bench}kgです。仮にこれを1RMとして当てはめると、ピラミッド法は{author.map((s) => `${fmtKg(s.kg)}×${s.reps}回`).join(" → ")}になります。
                <br />
                <br />
                こうして見ると、3セットの重さの差は思ったより小さく、{WEIGHT_STEP_KG}kg刻みで数段ずつです。サクトレのピラミッド法は、「最後に限界まで重くする」組み方ではありません。どのセットも、計算上は{SET_RESERVE_REPS}回の余裕が残る重さです。それでも疲れはたまるので、3セット目がぎりぎりになるのは想定どおりです。この考え方さえ押さえておけば、{threeByTen.label}と同じように重さを管理できます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ピラミッド法は初心者でもやっていいですか？</h3>
              <p>
                やってかまいません。ただ、最初の数ヶ月はフォームを覚える時期なので、重さを1つに固定する{threeByTen.label}のほうが、記録の伸びを確かめやすいです。{threeByTen.label}で重さを上げる流れに慣れてから、ピラミッド法に切り替えても遅くありません。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ドロップセットとは違いますか？</h3>
              <p>
                違います。ドロップセットは、限界まで挙げたら休まずに重さを下げて続ける方法です。ピラミッド法は、セットごとにしっかり休み、計算上の余裕を残した重さで回数をそろえます。ピラミッド法の途中にドロップセットを挟むと、余裕を残して回数をそろえるという前提が崩れます。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">4セット目（6回など）を足してもいいですか？</h3>
              <p>
                足してもかまいません。ただ、重さは{WEIGHT_STEP_KG}kg刻みでしか変えられないため、1RMが小さいうちは4セット目が3セット目と同じ重さになることがあります。サクトレの表が3セットなのはそのためです。
              </p>
            </section>

            <RelatedLinks slug="pyramid-sets" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ ピラミッド法は、{repsLabel}と回数を減らしながら重さを上げる組み方</li>
                <li>▸ 重さはどのセットも「回数＋{SET_RESERVE_REPS}回で限界が来る重さ」。1RM {SAMPLE_1RM}kgなら{sample.map((s) => fmtKg(s.kg)).join(" → ")}</li>
                <li>▸ 2セット目の重さは{threeByTen.label}と同じ。迷ったら{threeByTen.label}から始める</li>
                <li>▸ 休憩は{zone.rest}。3セットとも回数をこなせたら、全部{WEIGHT_STEP_KG}kg上げる</li>
                <li>▸ アップセットは、1セット目の重さを本番とみなして先に済ませる</li>
                <li>▸ ベンチプレス・スクワット向き（セーフティバーか補助者を用意）。デッドリフトは少ない回数で組む</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/pyramid-sets"
          title="ピラミッド法（ピラミッドセット）の重量設定｜12→10→8回の重さを1RMから出す早見表"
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
