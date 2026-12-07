import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import DiagramFigure from "@/components/diagrams/DiagramFigure";
import PlateLoadDiagram from "@/components/diagrams/PlateLoadDiagram";
import { AUTHOR_LIFTS } from "@/lib/author";
import { BAR_KG, PLATE_SIZES, WEIGHT_STEP_KG, platesPerSide } from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "バーベルに何kgのプレートを付ける？60kg・100kgの付け方と片側の早見表 - サクトレ",
  description:
    "バーベルの重さは「バー20kg＋片側のプレート×2」です。40〜150kgの片側に付けるプレートの早見表と、片側の計算のしかた、付いているプレートから合計を出す逆算、2.5kgずつ上げるときの付け方をまとめました。",
  path: "/column/plate-math",
});
// description の「20kg」は BAR_KG と同じ値（seo.config.mjs が文字列のまま読むので直書き）。

// 早見表に並べる合計の重さ（kg）。
const TOTALS = [40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150];

// 図の例。
const SAMPLE_TOTAL = 60;

const platesText = (plates: number[] | null) =>
  plates === null ? "—" : plates.length === 0 ? "なし（バーだけ）" : plates.map((p) => `${p}kg`).join("＋");

const perSide = (total: number) => (total - BAR_KG) / 2;

export default function PlateMathPage() {
  const sample = platesPerSide(SAMPLE_TOTAL)!;
  const step = platesPerSide(SAMPLE_TOTAL + WEIGHT_STEP_KG)!;
  const authorBench = platesPerSide(AUTHOR_LIFTS.bench)!;
  const smallest = PLATE_SIZES[PLATE_SIZES.length - 1];

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            バーベルに何kgのプレートを付ける？60kg・100kgの付け方と片側の早見表
          </h1>

          <div className="space-y-6 text-sm md:text-base text-gray-700 leading-relaxed">
            <section>
              <p>
                結論から書くと、バーベルの重さは<span className="font-bold">「バー{BAR_KG}kg＋片側のプレート×2」</span>です。たとえば{SAMPLE_TOTAL}kgにしたいなら、片側に{perSide(SAMPLE_TOTAL)}kg{sample.length > 1 ? `（${platesText(sample)}）` : `のプレートを1枚`}付けます。
              </p>
              <p className="mt-2">
                ジムに慣れないうちは、「片側に何kg付ければいいのか」「付いているプレートで合計何kgなのか」で迷いがちです。この記事では、片側の計算のしかた、重さ別の早見表、逆算のしかた、少しずつ重さを上げるときの付け方を説明します。
              </p>
              <DiagramFigure
                title={`${SAMPLE_TOTAL}kgにするなら、片側に${perSide(SAMPLE_TOTAL)}kg`}
                label={`バーベルの片側の図。バー${BAR_KG}kgに、片側${platesText(sample)}を付けると、合計${SAMPLE_TOTAL}kg。`}
                caption="バーの片側だけを描いています。反対側にも同じプレートを付けます。重いプレートほど内側（バーの中央寄り）に付けます。"
              >
                <PlateLoadDiagram plates={sample} barKg={BAR_KG} totalKg={SAMPLE_TOTAL} />
              </DiagramFigure>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                片側の計算のしかた
              </h2>
              <p className="font-bold text-gray-800">片側のプレート＝（合計の重さ − バー{BAR_KG}kg）÷ 2</p>
              <p className="mt-2">
                たとえば100kgなら、（100 − {BAR_KG}）÷ 2 ＝ {perSide(100)}kgを片側に付けます。プレートの組み合わせは、重いプレートから順に選ぶと枚数が少なく済みます（{platesText(platesPerSide(100))}）。
              </p>
              <p className="mt-2">
                この記事の計算では、一般的なジムにあるプレート（{PLATE_SIZES.map((p) => `${p}kg`).join("・")}）を使い、カラー（プレートを留める留め具）の重さは数えていません。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                重さ別・片側に付けるプレートの早見表
              </h2>
              <div className="overflow-x-auto -mx-2 px-2">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">合計</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">片側</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">片側に付けるプレート</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TOTALS.map((t) => (
                      <tr key={t}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{t}kg</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{perSide(t)}kg</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700">{platesText(platesPerSide(t))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                ※ ジムによって置いているプレートが違います。たとえば15kgのプレートがないジムでは、10kg＋5kgのように組み替えてください。片側の合計が同じなら、組み合わせは自由です。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                付いているプレートから合計を出す（逆算）
              </h2>
              <p>
                前の人が付けたままのバーや、動画で見た重さを知りたいときは逆に計算します。
              </p>
              <p className="mt-2 font-bold text-gray-800">合計＝バー{BAR_KG}kg＋（片側のプレートの合計）× 2</p>
              <p className="mt-2">
                たとえば片側に20kgと10kgが1枚ずつなら、{BAR_KG} ＋ 30 × 2 ＝ {BAR_KG + 30 * 2}kgです。片側だけを数えて2倍にするのを忘れないでください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                {WEIGHT_STEP_KG}kgずつ上げるときの付け方
              </h2>
              <p>
                全セットで決めた回数ができたら、次は{WEIGHT_STEP_KG}kg上げるのがサクトレの決め方です（「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量はどう決める？
                </Link>
                」）。{WEIGHT_STEP_KG}kg上げるには、<span className="font-bold">片側に{smallest}kgずつ</span>足します。
              </p>
              <p className="mt-2">
                たとえば{SAMPLE_TOTAL}kgの次は{SAMPLE_TOTAL + WEIGHT_STEP_KG}kgで、片側は{platesText(step)}です。{smallest}kgのプレートが見当たらないときは、ジムのスタッフに聞いてみてください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                付けるときの注意
              </h2>
              <ul className="space-y-2">
                <li>▸ <span className="font-bold">1枚ずつ左右交互に付ける</span>：片側だけ先に付けると、反対側が跳ね上がることがあります</li>
                <li>▸ <span className="font-bold">重いプレートを内側に</span>：大きいプレートを先に付け、小さいプレートを外側にします</li>
                <li>▸ <span className="font-bold">カラーで留める</span>：動いているうちにプレートが外側へずれるのを防ぎます</li>
              </ul>
              <p className="mt-3">
                詳しい手順と、セーフティバーの高さの決め方は「
                <Link href="/column/power-rack" className="text-orange-600 font-bold underline">
                  パワーラックの使い方
                </Link>
                」にあります。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                私のベンチプレスの自己ベストは{AUTHOR_LIFTS.bench}kgです。この記事の計算に当てはめると、片側に{perSide(AUTHOR_LIFTS.bench)}kg（{platesText(authorBench)}）を付けることになります。
                <br />
                <br />
                重さを上げていくと、片側に付けるプレートは増えていきます。毎回の計算で迷わないように、自分がよく使う重さの組み合わせは覚えてしまうのがおすすめです。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">カラーの重さは数えますか？</h3>
              <p>
                この記事では数えていません。カラーには軽いクリップ式から重いものまであり、重さが違います。気になるときは、使っているカラーの重さをジムで確かめて足してください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">バーが{BAR_KG}kgではないことはありますか？</h3>
              <p>
                あります。ジムの長いバーは{BAR_KG}kgのものが一般的ですが、短いバーや軽いバーを置いているジムもあります。重さが分からないときは、バーに書かれた表示を見るか、スタッフに確かめてください。計算式の「{BAR_KG}kg」を、そのバーの重さに置き換えれば同じように計算できます。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ダンベルの重さはどう数えますか？</h3>
              <p>
                ダンベルは、1個あたりの重さで数えるのが一般的です。「ダンベルプレス20kg」なら、片手20kgのダンベルを2個使います。種目ごとの重さの目安は「
                <Link href="/column/dumbbell-weight" className="text-orange-600 font-bold underline">
                  ダンベルは何kgを買えばいい？
                </Link>
                」にあります。
              </p>
            </section>

            <RelatedLinks slug="plate-math" />

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>
                  ▸ バーベルの重さは<span className="font-bold">バー{BAR_KG}kg＋片側のプレート×2</span>
                </li>
                <li>▸ 片側＝（合計 − {BAR_KG}kg）÷ 2。重いプレートから順に選ぶ</li>
                <li>▸ 逆算は、片側の合計を2倍してバーを足す</li>
                <li>▸ {WEIGHT_STEP_KG}kg上げるときは、片側に{smallest}kgずつ</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/plate-math"
          title="バーベルに何kgのプレートを付ける？60kg・100kgの付け方と片側の早見表"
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
