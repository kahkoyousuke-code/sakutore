import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR, AUTHOR_LIFTS, AUTHOR_START_BENCH_REPS } from "@/lib/author";
import { BAR_KG, SET_RESERVE_REPS, estimate1RM } from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "筋トレの記録のつけ方｜何を書く？BIG3は推定1RMに直すと伸びが分かる - サクトレ",
  description:
    "筋トレの記録に書くのは、日付・種目・重さ・回数・セット数の5つで足ります。重さだけ見ると上下して伸びが分かりにくいBIG3も、「重さ×回数」を推定1RMに直して並べると、伸びているかどうかがはっきりします。記録例の表と、換算するときの注意をまとめました。",
  path: "/column/training-log",
});

// 記録に書くもの。本文とまとめの両方がこれを読む。
const FIELDS = [
  { name: "日付", why: "伸びのペースを見るのに使います" },
  { name: "種目", why: "同じ種目どうしでしか比べられません" },
  { name: "重さ", why: `バーベル種目は、バー（${BAR_KG}kg）とプレートを合わせた重さです` },
  { name: "回数", why: "いつものフォームでできた回だけを、セットごとに書きます（例：5・5・5・4・4）" },
  { name: "セット数", why: "同じ重さで予定のセット数をやり切れたかどうかで、次に重さを上げるかを判断します" },
];

// ベンチプレスの記録の例（2週ごと。重さは上下するが、推定1RMは流れとして伸びている）。
// 伸び幅は /column/big3-progress の始めたばかりのペースに収まる大きさにしてある。
const SAMPLE_LOG = [
  { week: 1, kg: 60, reps: 5 },
  { week: 3, kg: 55, reps: 8 },
  { week: 5, kg: 62.5, reps: 4 },
  { week: 7, kg: 57.5, reps: 8 },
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
            筋トレの記録のつけ方｜何を書く？BIG3は推定1RMに直すと伸びが分かる
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、筋トレの記録に書くのは<span className="font-bold">{FIELDS.map((f) => f.name).join("・")}の{FIELDS.length}つ</span>で足ります。そのうえでBIG3は、「重さ×回数」を<span className="font-bold">推定1RM（1回だけ挙げられる重さを計算で出した値）</span>に直して並べると、伸びているかどうかがはっきりします。
              </p>
              <p className="mt-2">
                写真やメジャーを使った体の変化の記録は「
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
                細かく書くことより、続けることのほうが大事です。体重と、ベルトやリストラップなどの道具を使ったかどうかは、書けるときに書いておけば十分です（道具を書いておくのは、使う道具が変わると記録を比べにくくなるためです）。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">重さだけ見ても、伸びは分かりにくい</h2>
              <p>
                BIG3を週2回やる場合、5×5（5回×5セット）の日と3×8（8回×3セット）の日を分けたり、体調が悪い日に重さを下げたりするので、重さと回数は記録ごとに変わりがちです。下のベンチプレスの記録は、重い日（5回前後）と軽めの日（8回）が交互に入った例です。重さだけ見ると上がったり下がったりで、伸びているのかどうか分かりません。右の列が、同じ記録を推定1RMに直したものです。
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
                重さは{fmtKg(first.kg)}から{fmtKg(last.kg)}に下がっていますが、推定1RMは約{fmtKg(first.oneRM)}から約{fmtKg(last.oneRM)}に上がっています。重さを落として回数を増やした週も、力は伸びていたことになります。ただし推定1RMも、記録ごとに見れば上下します（この例でも、3週目は1週目より少し下がっています）。1回ごとではなく、数週間〜数ヶ月の流れで見てください。
              </p>
              <p className="mt-2">
                換算には、
                <Link href="/rm-calculator" className="text-orange-600 font-bold underline">
                  RM計算機
                </Link>
                を使ってください。サクトレの各記事と同じ式（Epley式）で計算しています。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">推定1RMに直すときの注意</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">10回までの記録を使う</span>：回数が多いほど、計算と実際の差が大きくなります。5回前後で限界が来た記録なら誤差が小さく、実際に1回だけの限界の重さを試すより安全です（「
                  <Link href="/column/big3-10reps" className="text-orange-600 font-bold underline">
                    ベンチプレスを10回できる重さは何キロ？
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">フォームが崩れた回と、補助者がバーに触れた回は数えない</span>：数えると、推定1RMが実際より高く出ます（「
                  <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                    5×5・3×10の重量の決め方
                  </Link>
                  」と同じ数え方です）
                </li>
                <li>
                  ▸ <span className="font-bold">余裕を残したセットは、推定1RMが低めに出る</span>：計算式は「その回数で限界が来た」場合を前提にしています。5×5のように、あと{SET_RESERVE_REPS}回できる余裕を残して終えたセットをそのまま換算すると、実力より低い値になります。今のレベルを確かめるときは、残した余裕の回数を足して換算します（例：80kgを5回挙げて、あと{SET_RESERVE_REPS}回できそうだった → 80kg×{5 + SET_RESERVE_REPS}回で換算）
                </li>
                <li>
                  ▸ <span className="font-bold">比べるのは同じ条件どうし</span>：道具のあり・なしや、スクワットのしゃがむ深さ・足幅が違う記録は混ぜません
                </li>
                <li>
                  ▸ <span className="font-bold">毎回同じ位置のセットで比べる</span>：同じ日に何セットもやった場合は、毎回同じ位置のセット（5×5なら1セット目）を、その日の値にします。疲れてくる後半のセットと比べると、伸びが分かりにくくなります
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">伸びの読み方</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">推定1RMが上がっていれば、伸びは止まっていない</span>：重さが同じでも、回数が1回増えれば推定1RMは上がります
                </li>
                <li>
                  ▸ <span className="font-bold">推定1RMが数週間横ばいなら、伸びが止まっているかもしれない</span>：「
                  <Link href="/column/plateau" className="text-orange-600 font-bold underline">
                    停滞期の抜け方
                  </Link>
                  」に書いた順番で確かめてください
                </li>
                <li>
                  ▸ <span className="font-bold">推定1RMが下がってきたら、疲れのサインかもしれない</span>：停滞と決めつける前に、「停滞期の抜け方」で紹介している、重さを少し下げてやり直す方法を試してください
                </li>
                <li>
                  ▸ <span className="font-bold">伸びのペースは、レベルが上がるほどゆっくりになる</span>：1ヶ月単位では数字が動かないように見えても、おかしくありません。どのくらいのペースが普通かは「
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
                ノートでも、スマホのメモでも、続けられるものでかまいません。サクトレで作ったメニューなら、各種目のセットごとに重さと回数をその場で入力でき、「今日のトレーニング完了！」を押した日はカレンダーに残ります（
                <Link href="/questions" className="text-orange-600 font-bold underline">
                  今日のメニューを作る
                </Link>
                ）。ただ、過去の重さと回数を一覧で見返す機能はまだないため、推定1RMの流れはノートやメモに書き写して並べてください。また、記録はお使いのブラウザの中に保存されるので、機種変更やブラウザのデータ削除で消えてしまう点にも注意してください。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（{AUTHOR.credentials.slice(0, 2).join("・")}）の数字で計算すると
              </p>
              <p className="text-xs leading-relaxed">
                始めたころの私のベンチプレスは、{AUTHOR_LIFTS.start}kgを{AUTHOR_START_BENCH_REPS}〜3回挙げるのがやっとでした。{AUTHOR_START_BENCH_REPS}回として推定1RMに直すと約{fmtKg(authorStart)}です。自己ベストは{AUTHOR_LIFTS.bench}kg（体重80kg台のころの記録）です。
                <br />
                <br />
                私は何年目に何kgだったかを記録していないので、{fmtKg(authorStart)}から{AUTHOR_LIFTS.bench}kgまでのどこで伸びがゆっくりになったかは分かりません。重さと回数を残して推定1RMで並べておけば、伸びが遅くなった時期も、自分の記録で確かめられます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">アップセットも記録しますか？</h3>
              <p>
                記録しなくてかまいません。比べるのは、決めた重さで行う本番のセットだけです。アップセット（本番の前に軽い重さで行うセット）の重さは、本番の重さから決められます（「
                <Link href="/column/warmup-sets" className="text-orange-600 font-bold underline">
                  アップセットの重量と回数
                </Link>
                」）。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">BIG3以外の種目も推定1RMに直したほうがいいですか？</h3>
              <p>
                直さなくてかまいません。ダンベルやマシンの種目は、「前回より重さか回数が増えたか」を見れば十分です。推定1RMに直すと便利なのは、レベルの目安（適正重量診断や「筋トレ1年でベンチプレスは何kg？」の表）が1RMで書かれているBIG3です。回数の違う日の記録も、同じ物差しで並べられます。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">減量中の記録はどう見ればいいですか？</h3>
              <p>
                減量中は伸びにくいので、推定1RMを保てていれば十分です。下がったときは、体重も一緒に記録して体重比で見ると、力が落ちたのか、体重が減っただけなのかが分かります（「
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
                <li>▸ 換算は10回までの記録で。フォームが崩れた回と補助者がバーに触れた回は数えない</li>
                <li>▸ 余裕を残したセットは低めに出る。比べるのは同じ型のセットどうし</li>
                <li>▸ 推定1RMが上がっていれば伸びは止まっていない。数週間横ばいなら停滞を疑う</li>
                <li>▸ 推定1RMが分かれば、1RMを測らなくても今のレベルを確かめられる</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/training-log"
          title="筋トレの記録のつけ方｜何を書く？BIG3は推定1RMに直すと伸びが分かる"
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
