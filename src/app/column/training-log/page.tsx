import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR, AUTHOR_LIFTS, AUTHOR_START_BENCH_REPS } from "@/lib/author";
import { estimate1RM } from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "筋トレの記録は何を書く？BIG3は「重さ×回数」を推定1RMに直すと伸びが見える - サクトレ",
  description:
    "筋トレの記録に書くのは、日付・種目・重さ・回数・セット数の5つで足ります。重さだけ見ると上下して伸びが分かりにくいBIG3も、「重さ×回数」を推定1RMに直して並べると、伸びているかどうかがはっきりします。記録例の表と、換算するときの注意をまとめました。",
  path: "/column/training-log",
});

// 記録に書くもの。本文とまとめの両方がこれを読む。
const FIELDS = [
  { name: "日付", why: "伸びのペースを見るのに使います" },
  { name: "種目", why: "同じ種目どうしでしか比べられません" },
  { name: "重さ", why: "プレートを含めたバーの合計の重さです" },
  { name: "回数", why: "いつものフォームでできた回だけを書きます" },
  { name: "セット数", why: "同じ重さで何セットできたかで、余裕が分かります" },
];

// ベンチプレスの記録の例（重さは上下するが、推定1RMは伸びている）。
const SAMPLE_LOG = [
  { week: 1, kg: 80, reps: 5 },
  { week: 2, kg: 75, reps: 8 },
  { week: 3, kg: 82.5, reps: 4 },
  { week: 4, kg: 77.5, reps: 8 },
];

const fmtKg = (kg: number) => `${Number.isInteger(kg) ? kg : kg.toFixed(1)}kg`;

export default function TrainingLogPage() {
  const rows = SAMPLE_LOG.map((r) => ({ ...r, oneRM: estimate1RM(r.kg, r.reps) }));
  const first = rows[0];
  const last = rows[rows.length - 1];
  const authorStart = estimate1RM(AUTHOR_LIFTS.start, AUTHOR_START_BENCH_REPS);

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            筋トレの記録は何を書く？BIG3は「重さ×回数」を推定1RMに直すと伸びが見える
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、筋トレの記録に書くのは<span className="font-bold">{FIELDS.map((f) => f.name).join("・")}の{FIELDS.length}つ</span>で足ります。そのうえでBIG3は、「重さ×回数」を<span className="font-bold">推定1RM（1回だけ挙がる重さの計算上の値）</span>に直して並べると、伸びているかどうかがはっきりします。
              </p>
              <p className="mt-2">
                写真やメジャーなど体の変化の記録は「
                <Link href="/column/effect-timeline" className="text-orange-600 font-bold underline">
                  筋トレの効果はいつから出る？
                </Link>
                」にまとめています。この記事では、重さの記録の残し方と、記録から伸びを読む方法に絞って説明します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">記録に書くのは{FIELDS.length}つだけ</h2>
              <ul className="space-y-2">
                {FIELDS.map((f) => (
                  <li key={f.name}>
                    ▸ <span className="font-bold">{f.name}</span>：{f.why}
                  </li>
                ))}
              </ul>
              <p className="mt-3">
                続けられることのほうが、細かく書くことより大事です。体重と、ベルトやリストラップなどの道具を使ったかどうかは、書けるときだけで十分です（使った道具が変わると、記録を比べにくくなるためです）。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">重さだけ見ても、伸びは分かりにくい</h2>
              <p>
                BIG3の記録は、日によって重さも回数も変わります。下のベンチプレスの記録は、重さだけ見ると上がったり下がったりで、伸びているのか分かりません。右の列が、同じ記録を推定1RMに直したものです。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">週</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">記録</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">推定1RM</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.week}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{r.week}週目</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">
                          {fmtKg(r.kg)}×{r.reps}回
                        </td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">約{fmtKg(r.oneRM)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3">
                重さは{fmtKg(first.kg)}から{fmtKg(last.kg)}に下がっていますが、推定1RMは約{fmtKg(first.oneRM)}から約{fmtKg(last.oneRM)}に上がっています。重さを落として回数が増えた週も、力としては伸びていたということです。
              </p>
              <p className="mt-2">
                換算には、
                <Link href="/rm-calculator" className="text-orange-600 font-bold underline">
                  RM計算機
                </Link>
                を使ってください。サクトレの記事と同じ式（Epley式）で計算しています。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">推定1RMに直すときの注意</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">10回までの記録を使う</span>：回数が多いほど、計算と実際の差が大きくなります。5回前後の記録がいちばん正確です（「
                  <Link href="/column/big3-10reps" className="text-orange-600 font-bold underline">
                    ベンチプレスを10回できる重さは何キロ？
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">フォームが崩れた回と、補助が触った回は数えない</span>：数えると、推定1RMが実際より高く出ます（「
                  <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                    5×5・3×10の重量の決め方
                  </Link>
                  」と同じ数え方です）
                </li>
                <li>
                  ▸ <span className="font-bold">比べるのは同じ条件どうし</span>：道具のあり・なしや、深さが違う記録は混ぜません
                </li>
                <li>
                  ▸ <span className="font-bold">各日のいちばん良いセットで比べる</span>：同じ日に何セットもやった場合は、推定1RMがいちばん高いセットを、その日の値にします
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">伸びの読み方</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">推定1RMが上がっていれば、止まっていない</span>：重さが同じでも、回数が1回増えれば推定1RMは上がります
                </li>
                <li>
                  ▸ <span className="font-bold">数週間、推定1RMが横ばいなら、止まっているかもしれない</span>：そのときの確かめ方は「
                  <Link href="/column/plateau" className="text-orange-600 font-bold underline">
                    停滞期の抜け方
                  </Link>
                  」の順番で見てください
                </li>
                <li>
                  ▸ <span className="font-bold">伸びのペースは、レベルが上がるほどゆっくりになる</span>：1ヶ月単位では動いて見えなくても普通です。どのくらいのペースが普通かは「
                  <Link href="/column/big3-progress" className="text-orange-600 font-bold underline">
                    筋トレ1年でベンチプレスは何kg？
                  </Link>
                  」で確かめられます
                </li>
              </ul>
              <p className="mt-3">
                推定1RMが分かれば、
                <Link href="/weight-checker" className="text-orange-600 font-bold underline">
                  筋トレ適正重量診断
                </Link>
                で今のレベルも確かめられます。わざわざ1RMを測らなくても、ふだんの記録だけで現在地が分かります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">どこに記録する？</h2>
              <p>
                ノートでも、スマホのメモでも、続けられるものでかまいません。サクトレで作ったメニューなら、各種目に重さと回数をその場で記録でき、トレーニングした日はカレンダーに残ります（
                <Link href="/questions" className="text-orange-600 font-bold underline">
                  今日のメニューを作る
                </Link>
                ）。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（{AUTHOR.credentials.slice(0, 2).join("・")}）の数字で計算すると
              </p>
              <p className="text-xs leading-relaxed">
                始めた頃の私のベンチプレスは、{AUTHOR_LIFTS.start}kgを{AUTHOR_START_BENCH_REPS}〜3回がやっとでした。{AUTHOR_START_BENCH_REPS}回として推定1RMに直すと約{fmtKg(authorStart)}で、今の自己ベストは{AUTHOR_LIFTS.bench}kgです。
                <br />
                <br />
                こうして推定1RMに直すと、回数の違う記録どうしでも、同じ物差しで比べられます。重さが上がらない時期でも、回数が増えていれば伸びています。記録を推定1RMで見る習慣は、伸びが遅くなってからのほうが役に立ちます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">アップセットも記録しますか？</h3>
              <p>
                しなくてかまいません。比べるのは、決めた重さで行う本番のセットだけです。アップセットの重さは、本番の重さから決められます（「
                <Link href="/column/warmup-sets" className="text-orange-600 font-bold underline">
                  アップセットの重量と回数
                </Link>
                」）。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">BIG3以外の種目も推定1RMに直したほうがいいですか？</h3>
              <p>
                直さなくてかまいません。ダンベルやマシンの種目は、「前回より重さか回数が増えたか」を見れば十分です。推定1RMに直すと便利なのは、日によって重さと回数を変えることが多いBIG3です。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">減量中の記録はどう見ればいいですか？</h3>
              <p>
                体重が減ると、同じ推定1RMでも体重比は上がります。重さだけでなく体重も一緒に記録して、体重比で見てください（「
                <Link href="/column/diet-big3" className="text-orange-600 font-bold underline">
                  減量中にベンチプレスの重量が落ちるのは普通？
                </Link>
                」）。
              </p>
            </section>

            <RelatedLinks slug="training-log" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ 記録に書くのは{FIELDS.map((f) => f.name).join("・")}の{FIELDS.length}つ</li>
                <li>▸ BIG3は「重さ×回数」を推定1RMに直して並べると、伸びが見える</li>
                <li>▸ 換算は10回までの記録で。フォームが崩れた回と補助が触った回は数えない</li>
                <li>▸ 推定1RMが上がっていれば止まっていない。数週間横ばいなら停滞を疑う</li>
                <li>▸ 推定1RMが分かれば、1RMを測らなくても今のレベルを確かめられる</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/training-log"
          title="筋トレの記録は何を書く？BIG3は「重さ×回数」を推定1RMに直すと伸びが見える"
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
