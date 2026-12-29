import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import DiagramFigure from "@/components/diagrams/DiagramFigure";
import SessionFlowDiagram from "@/components/diagrams/SessionFlowDiagram";
import { RETURN_STEPS, returnWeights } from "@/lib/strengthStandards";

const TITLE = "病み上がりの筋トレはいつから？再開の目安と重さの戻し方";

export const metadata = pageMetadata({
  title: `${TITLE} - サクトレ`,
  description:
    "風邪やインフルエンザのあと、筋トレは何日休めばいいのか。日数ではなく体の状態で決める4つのチェックと、休む前の重さの半分から戻す早見表（40〜140kg）をまとめました。運動せずに受診したほうがいいサインも載せています。",
  path: "/column/after-illness",
});

const LINK = "text-orange-600 font-bold underline";
const H2 = "font-bold text-orange-500 text-lg mb-3";
const H3 = "font-bold text-gray-800 mt-5 mb-2";
const TH = "border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap";
const TD = "border border-gray-200 px-2 py-2";

// 再開してよいかのチェック。1つでも欠けたら休む。
const READY_CHECKS = [
  "薬を飲まなくても平熱で、熱が下がってから丸1日以上たっている",
  "だるさ・関節や筋肉の痛み・息苦しさ・胸に響く咳がない",
  "食事と水分がいつもどおりとれて、眠れている",
  "階段や買い物など、ふだんの生活で息が切れない・疲れない",
];

// 受診のサイン。感染後の心筋炎について、医療機関の一般向けの案内に共通する症状に絞った。
const URGENT_SIGNS = ["強い胸の痛みがある", "気を失った、失いそうになった", "横になれないほど息が苦しい"];
const SOON_SIGNS = [
  "熱が下がったのに、動悸・息切れ・胸の痛みがある",
  "いったん下がった熱が、また上がってきた",
  "強いだるさが続く、日ごとに悪くなる",
];

const WORK_WEIGHTS = [40, 60, 80, 100, 120, 140];

const pctLabel = (pct: number) => `${Math.round(pct * 100)}%`;

const FLOW = [
  ...RETURN_STEPS.map((s, i) => ({
    step: String(i + 1),
    name: `再開${i + 1}回目`,
    time: `いつもの${pctLabel(s.pct)}`,
  })),
  { step: String(RETURN_STEPS.length + 1), name: `再開${RETURN_STEPS.length + 1}回目`, time: "いつもの重さ" },
];

export default function AfterIllnessPage() {
  const example = returnWeights(80);

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">{TITLE}</h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                熱は下がった。でも、今日ジムに行っていいのか。行くとして、いつもの重さを持っていいのか。風邪やインフルエンザのあとは、この2つで迷います。
              </p>
              <p className="mt-2">
                先に答えを書きます。<span className="font-bold">再開は「何日たったか」ではなく、ふだんの生活が元どおりにできるかで決めます。重さは、休む前の半分から始めて、{RETURN_STEPS.length + 1}回目のトレーニングで元に戻します。</span>
              </p>
              <p className="mt-2">
                この記事は、風邪やインフルエンザなどで数日〜1週間ほど休んだ人に向けたものです。病院の代わりにはなりません。入院した人、心臓や肺に持病がある人、医師から運動を止められている人は、再開の時期を医師に確かめてください。
              </p>
            </section>

            <section>
              <h2 className={H2}>筋トレを再開していいかの4つのチェック</h2>
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                <p className="font-bold text-orange-600 mb-2">4つとも当てはまれば、軽い重さから再開</p>
                <ul className="space-y-1">
                  {READY_CHECKS.map((s) => (
                    <li key={s}>□ {s}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-3">
                <span className="font-bold">1つでも欠けたら、今日は休みです。</span>翌日にもう一度チェックしてください。迷う状態なら、1日余分に休むほうを選びます。
              </p>
              <h3 className={H3}>「◯日休めばOK」と言えない理由</h3>
              <p>
                スポーツ選手の風邪などの呼吸器の病気について、54本の研究をまとめた報告があります。その中で、競技に戻るまでの日数を調べていた研究は4本だけで、結果は0日から8.5日まで開きがありました。報告は、何日で戻ってよいかをはっきり勧められるだけの証拠はまだ足りない、としています。だから、日数ではなく体の状態で決めます。
              </p>
              <h3 className={H3}>自分は元気でも、人にうつす時期は行かない</h3>
              <p>
                ジムは、息を切らした人が同じ器具を触る場所です。学校では、インフルエンザの出席停止は「発症後5日を経過し、かつ熱が下がって2日（幼児は3日）を経過するまで」と決められています。これは運動してよい目安ではなく、人にうつさないための基準です。大人のジム通いにそのまま当てはまる決まりではありませんが、<span className="font-bold">この期間は最低でもジムに行かない</span>と考えるのが安全です。
              </p>
            </section>

            <section>
              <h2 className={H2}>運動せずに受診したほうがいいサイン</h2>
              <p className="mb-3">
                ウイルスに感染したあと、まれに心臓の筋肉に炎症が起きることがあります（心筋炎）。症状は、風邪のような症状が出てから数日〜数週間後に現れることがあります。この状態で運動すると悪化するおそれがあるので、「体力が落ちただけ」と決めつけないでください。
              </p>
              <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                <p className="font-bold text-red-600 mb-2">すぐに119番</p>
                <ul className="space-y-1">
                  {URGENT_SIGNS.map((s) => (
                    <li key={s}>▸ {s}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mt-3">
                <p className="font-bold text-orange-600 mb-2">運動はせず、早めに受診</p>
                <ul className="space-y-1">
                  {SOON_SIGNS.map((s) => (
                    <li key={s}>▸ {s}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-3">
                トレーニング中に胸の痛み・動悸・めまい、いつもと違う息切れが出たときも、そのセットで終わりにして受診してください。
              </p>
            </section>

            <section>
              <h2 className={H2}>重さの戻し方：半分から始めて、{RETURN_STEPS.length + 1}回目で元に戻す</h2>
              <DiagramFigure
                title="再開してからの重さの戻し方"
                label={`再開してからの重さの戻し方。${FLOW.map((s) => `${s.name}は${s.time}`).join("、")}。`}
                caption="数字はサクトレの目安です。医学的に決まった割合ではありません。"
              >
                <SessionFlowDiagram steps={FLOW} highlightStep="1" />
              </DiagramFigure>
              <p>
                「いつもの重さ」は、休む前に本番のセットで使っていた重さです。1回だけ挙がる最大の重さ（1RM）ではありません。回数はいつもと同じにして、重さとセット数を減らします。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className={TH}>休む前の重さ</th>
                      {RETURN_STEPS.map((s, i) => (
                        <th key={s.pct} className={TH}>
                          {i + 1}回目（{pctLabel(s.pct)}）
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {WORK_WEIGHTS.map((kg, i) => (
                      <tr key={kg} className={i % 2 === 1 ? "bg-gray-50" : undefined}>
                        <td className={`${TD} font-bold text-gray-700`}>{kg}kg</td>
                        {returnWeights(kg).map((w, j) => (
                          <td key={j} className={TD}>
                            {w}kg
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr className="bg-orange-50">
                      <td className={`${TD} font-bold text-gray-700`}>セット数</td>
                      {RETURN_STEPS.map((s) => (
                        <td key={s.pct} className={TD}>
                          {s.sets}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                ※ プレートで組める2.5kg刻みに切り下げています。20kgはバーだけの重さです。
              </p>
              <p className="mt-3">
                たとえばベンチプレスを80kgで組んでいた人なら、{example.join("kg → ")}kg → 80kgの順です。1回目は「軽すぎる」と感じるはずですが、それで合っています。<span className="font-bold">1回目の目的は鍛えることではなく、動いても体調が崩れないかを確かめること</span>だからです。
              </p>
              <h3 className={H3}>次に進むか、戻るかの決め方</h3>
              <ul className="space-y-1">
                <li>▸ <span className="font-bold">翌日の体調がいつもどおり</span>：中1日以上あけて、次の重さへ進む</li>
                <li>▸ <span className="font-bold">翌日にいつもより疲れが残った</span>：疲れが抜けるまで休み、次も同じ重さでやる</li>
                <li>▸ <span className="font-bold">熱・咳・だるさがぶり返した</span>：トレーニングをやめ、4つのチェックからやり直す</li>
              </ul>
              <p className="mt-3">
                {RETURN_STEPS.length + 1}回目でも、いつもの重さが挙がらないことはあります。そのときは回数をこなそうと粘らず、できる重さに下げてください。2週間以上休んだ人は、同じ重さを2回ずつくり返すくらいゆっくりで構いません。
              </p>
            </section>

            <section>
              <h2 className={H2}>数日〜1週間休んでも、筋肉はほとんど落ちない</h2>
              <p>
                急いで戻したくなるのは、「休んだぶん筋肉が落ちた」と思うからです。でも、焦るほどの差は出にくいことが分かっています。
              </p>
              <p className="mt-2">
                筋トレ未経験の男性を対象にした研究では、6週間トレーニングしたあとに3週間休んでも、筋肉の太さと1RMに、はっきりした低下は見られませんでした。健康な人が休んだ場合の結果なので、熱で寝込み、食事もとれなかったときは、これより落ちる可能性があります。それでも、<span className="font-bold">数日の休みを取り返すために無理をする理由にはなりません。</span>
              </p>
              <p className="mt-2">
                休み明けに体重が減って見えたり、重く感じたりするのは、食事や水分が減っていた影響もあります。まず食事と睡眠を戻してください。
              </p>
            </section>

            <section>
              <h2 className={H2}>やりがちな3つの失敗</h2>
              <h3 className={H3}>1. 休んだ分を取り返そうとする</h3>
              <p>
                セット数を増やす、休んだ部位をまとめてやる、といった埋め合わせはしません。抜けた分は忘れて、次の予定から再開します。
              </p>
              <h3 className={H3}>2. 薬で症状を抑えてジムに行く</h3>
              <p>
                解熱剤や風邪薬で楽になっているときは、治ったかどうかが分かりません。薬がいらなくなってから、4つのチェックをします。
              </p>
              <h3 className={H3}>3. 「汗をかけば治る」と動く</h3>
              <p>
                筋トレで汗をかいても、風邪が早く治るわけではありません。水分が減り、体の負担が増えるだけです。熱があるときは、家での軽い筋トレも休んでください。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                この記事を書いている私も、同じ失敗をしました。熱が下がったのでトレーニングをしたら、また熱が出ました。「熱が下がった」と「治った」は別ものです。
              </p>
            </section>

            <section>
              <h2 className={H2}>よくある質問</h2>
              <h3 className={H3}>鼻水だけ残っています。筋トレしてもいいですか？</h3>
              <p>
                スポーツの現場では、「首から上の軽い症状だけか、首から下にも症状があるか」で分ける考え方がよく使われます。鼻水や軽い鼻づまりだけなら、家で軽く動くくらいは構いません。<span className="font-bold">熱・体の痛み・胸に響く咳など、首から下の症状があれば休みます。</span>ただし、これは大まかな目安です。くしゃみや咳が出るうちは、ジムは控えてください。
              </p>
              <h3 className={H3}>咳だけが長引いています。</h3>
              <p>
                息をこらえて力む種目は、咳が出ると危険です。特にベンチプレスとスクワットは、バーを支えている最中に咳き込むと逃げられません。咳がおさまるまでは休み、2週間以上続くなら受診してください。
              </p>
              <h3 className={H3}>おなかの風邪（胃腸炎）のあとは？</h3>
              <p>
                下痢や吐き気が止まり、ふつうの食事が1日とれてから考えます。体の水分が減ったままだと、ふらつきやすくなります。再開の重さは、上の表と同じで大丈夫です。
              </p>
              <h3 className={H3}>最初の日は、どの種目をやればいいですか？</h3>
              <p>
                いつものメニューから2〜3種目に絞り、30分ほどで終えます。デッドリフトや高重量のスクワットのように全身が疲れる種目は、2回目以降に回すと安心です。フォームを確かめながら上げていく手順は
                <Link href="/column/warmup-sets" className={LINK}>
                  アップセットの記事
                </Link>
                が参考になります。
              </p>
              <h3 className={H3}>何度も風邪をひいて、そのたびに休んでいます。</h3>
              <p>
                トレーニングのやりすぎや、睡眠不足が重なっていないかを見直してください。休めているかを数字で判断する表が
                <Link href="/column/rest" className={LINK}>
                  筋肉を育てる休息の重要性
                </Link>
                にあります。続くようなら、一度受診しておくと安心です。
              </p>
            </section>

            <RelatedLinks slug="after-illness" />

            <section>
              <h2 className={H2}>まとめ</h2>
              <ul className="space-y-1">
                <li>▸ 再開は日数ではなく、<span className="font-bold">熱・症状・食事と睡眠・ふだんの生活</span>の4つで決める</li>
                <li>▸ 熱が下がったあとの<span className="font-bold">胸の痛み・動悸・息切れ</span>は、運動せずに受診する</li>
                <li>▸ 重さは<span className="font-bold">{RETURN_STEPS.map((s) => pctLabel(s.pct)).join(" → ")} → いつもの重さ</span>の順に戻す</li>
                <li>▸ 数日〜1週間の休みで筋肉はほとんど落ちない。取り返そうとしない</li>
              </ul>
            </section>

            <section>
              <h2 className={H2}>参考にした資料</h2>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>
                  ・スポーツ選手の呼吸器の病気と競技復帰についての研究のまとめ（
                  <a href="https://pubmed.ncbi.nlm.nih.gov/34789459/" target="_blank" rel="noopener noreferrer" className="underline">
                    Br J Sports Med 2022・英語
                  </a>
                  ）
                </li>
                <li>
                  ・筋トレを3週間休んだときの筋肉の太さと1RMの変化（
                  <a href="https://pubmed.ncbi.nlm.nih.gov/21771261/" target="_blank" rel="noopener noreferrer" className="underline">
                    筋トレ未経験の男性を対象にした研究・英語
                  </a>
                  ）
                </li>
                <li>・インフルエンザの出席停止の期間：学校保健安全法施行規則</li>
                <li>・受診のサインは、感染後の心筋炎について医療機関が出している一般向けの案内をもとにまとめました</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons url="https://sakutore.jp/column/after-illness" title={TITLE} />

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
