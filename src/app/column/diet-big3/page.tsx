import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR_LIFTS, AUTHOR_WEIGHT_LOSS } from "@/lib/author";
import {
  LIFTS,
  formatRatio,
  levelForRatio,
  rowsFor,
  targetWeight,
  type LiftId,
} from "@/lib/strengthStandards";
import { levelText } from "@/lib/big3Diagnosis";

export const metadata = pageMetadata({
  title: "減量中にベンチプレスの重量が落ちるのは普通？体重が減ったときのBIG3を体重比で見る早見表 - サクトレ",
  description:
    "減量中はBIG3が伸びにくく、少し落ちるのも普通です。見るべきは重さそのものより体重比。同じ重さを保ったまま体重が減ると体重比はどれだけ上がるか、同じレベルを保つには何kgあればいいかを早見表にしました。",
  path: "/column/diet-big3",
});

const LIFT_NAME: Record<LiftId, string> = {
  bench: "ベンチプレス",
  squat: "スクワット",
  deadlift: "デッドリフト",
};

// 例：体重80kgで中級者（3種目とも中級者の体重比ちょうど）の男性が、70kgまで減量する
const START_BW = 80;
const BODY_WEIGHTS = [80, 77.5, 75, 72.5, 70];
const LEVEL = "中級者";

const fmtKg = (kg: number) => `${Number.isInteger(kg) ? kg : kg.toFixed(1)}kg`;

export default function DietBig3Page() {
  const ratioOf = (lift: LiftId) => rowsFor("male", lift).find((r) => r.level === LEVEL)!.ratio;
  // 体重80kgのときの重さ（3種目とも中級者の体重比ちょうど）
  const startKg = Object.fromEntries(LIFTS.map((l) => [l.id, targetWeight(START_BW, ratioOf(l.id))])) as Record<
    LiftId,
    number
  >;
  const endBw = BODY_WEIGHTS[BODY_WEIGHTS.length - 1];
  const lost = START_BW - endBw;
  const benchEndRatio = startKg.bench / endBw;

  const authorLost = AUTHOR_WEIGHT_LOSS.from - AUTHOR_WEIGHT_LOSS.to;
  const authorFromRatio = AUTHOR_LIFTS.bench / AUTHOR_WEIGHT_LOSS.from;
  const authorToRatio = AUTHOR_LIFTS.bench / AUTHOR_WEIGHT_LOSS.to;

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            減量中にベンチプレスの重量が落ちるのは普通？体重が減ったときのBIG3を体重比で見る早見表
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、<span className="font-bold">減量中はBIG3が伸びにくく、少し落ちるのも普通</span>です。伸ばすより、重さを保てていれば十分と考えてください（
                <Link href="/column/plateau" className="text-orange-600 font-bold underline">
                  停滞期の抜け方
                </Link>
                でも同じことを書いています）。
              </p>
              <p className="mt-2">
                そのうえで見てほしいのが<span className="font-bold">体重比</span>です。体重が減ると、同じ重さでも体重比は上がります。体重{START_BW}kgでベンチプレス{fmtKg(startKg.bench)}の人が、重さを保ったまま{fmtKg(endBw)}まで落とせば、体重比は×{formatRatio(ratioOf("bench"))}から×{formatRatio(benchEndRatio)}になります。この記事では、減量中のBIG3を体重比で確かめる早見表を紹介します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">同じ重さのまま体重が減ると、体重比はこう上がる</h2>
              <p>
                体重{START_BW}kgで、3種目とも{LEVEL}の目安ちょうど（ベンチプレス{fmtKg(startKg.bench)}・スクワット{fmtKg(startKg.squat)}・デッドリフト{fmtKg(startKg.deadlift)}）の男性を例にします。重さを保ったまま体重だけが減ったときの体重比です。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">体重</th>
                      {LIFTS.map((l) => (
                        <th key={l.id} className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">
                          {LIFT_NAME[l.id]}
                          <span className="block text-xs font-normal text-gray-500">{fmtKg(startKg[l.id])}のまま</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {BODY_WEIGHTS.map((bw) => (
                      <tr key={bw}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{fmtKg(bw)}</td>
                        {LIFTS.map((l) => (
                          <td key={l.id} className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">
                            ×{formatRatio(startKg[l.id] / bw)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3">
                {fmtKg(endBw)}まで落としても、3種目ともレベルは
                {LIFTS.map((l) => levelText(levelForRatio(rowsFor("male", l.id), startKg[l.id] / endBw), "male"))
                  .filter((v, i, a) => a.indexOf(v) === i)
                  .join("・")}
                のままです。レベルの段は広いので、数kgの減量では段が変わらないことが多いです。それでも体重比は確実に上がっていて、体重あたりの力は強くなっています。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">同じ体重比を保つには、何kgあればいい？</h2>
              <p>
                反対に、重さが少し落ちても、体重も同じだけ落ちていれば体重比は変わりません。下の表は、{LEVEL}の体重比をちょうど保つのに必要な重さです。
              </p>
              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">体重</th>
                      {LIFTS.map((l) => (
                        <th key={l.id} className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">
                          {LIFT_NAME[l.id]}
                          <span className="block text-xs font-normal text-gray-500">×{formatRatio(ratioOf(l.id))}</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {BODY_WEIGHTS.map((bw) => (
                      <tr key={bw}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{fmtKg(bw)}</td>
                        {LIFTS.map((l) => (
                          <td key={l.id} className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">
                            {fmtKg(targetWeight(bw, ratioOf(l.id)))}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3">
                体重が{lost}kg減った場合、ベンチプレスが{fmtKg(startKg.bench - targetWeight(endBw, ratioOf("bench")))}、スクワットが{fmtKg(startKg.squat - targetWeight(endBw, ratioOf("squat")))}、デッドリフトが{fmtKg(startKg.deadlift - targetWeight(endBw, ratioOf("deadlift")))}落ちても、体重比は減量前と同じです。重さが落ちたことだけを見て「筋肉が落ちた」と決めつけないでください。
              </p>
              <p className="mt-2 text-xs text-gray-500">
                ※ 体重比のレベルは「
                <Link href="/column/strength-standards" className="text-orange-600 font-bold underline">
                  BIG3の重量目安
                </Link>
                」と同じ基準です。自分の体重と重さで確かめるなら、
                <Link href="/weight-checker" className="text-orange-600 font-bold underline">
                  筋トレ適正重量診断
                </Link>
                に、今の体重を入れて判定してください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">減量中のトレーニングで気をつけること</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">重さを伸ばそうとしない</span>：目標は「保つ」です。前回と同じ重さ・同じ回数ができていれば合格です
                </li>
                <li>
                  ▸ <span className="font-bold">体重比で記録を見る</span>：重さと一緒に、その日の体重もメモしておくと、上の表と同じ見方ができます
                </li>
                <li>
                  ▸ <span className="font-bold">1RMは測らない</span>：減量中は食事を減らしていて、ふだんより体に余裕がありません。限界の1回に挑むのは、減量が終わってからで十分です（「
                  <Link href="/column/max-test" className="text-orange-600 font-bold underline">
                    MAX（1RM）の測り方
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">重さも体重比も大きく落ちているなら、減量ペースを見直す</span>：体重比まで下がっている場合は、体重より先に力が落ちています。落とすペースが速すぎないかは「
                  <Link href="/column/diet-rebound-muscle" className="text-orange-600 font-bold underline">
                    食事制限だけでリバウンドする理由
                  </Link>
                  」の減量ペースの目安で確かめてください
                </li>
              </ul>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                私は体重を{AUTHOR_WEIGHT_LOSS.from}kgから{AUTHOR_WEIGHT_LOSS.to}kgまで、{authorLost}kg落としました。この{authorLost}kgの差を、今のベンチプレスの自己ベスト{AUTHOR_LIFTS.bench}kgに当てはめて計算すると、体重比は×{formatRatio(authorFromRatio)}から×{formatRatio(authorToRatio)}まで変わります（あくまで計算上の例です）。
                <br />
                <br />
                同じ{AUTHOR_LIFTS.bench}kgでも、体重が違えば意味が変わります。減量中に重さが伸びないと焦りがちですが、体重が減っているなら、体重比は止まっているどころか上がっていることもあります。重さだけで判断せず、体重とセットで見てください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">体重比が上がったら、強くなったと言えますか？</h3>
              <p>
                体重あたりの力は強くなっています。ただ、挙げている重さ自体は同じなので、重さで比べる場面（たとえば「ベンチプレス100kg」のような目標）では、まだ届いていません。目標を体重比で立てるか、重さで立てるかを決めておくと、減量中に迷わずに済みます。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">減量中は、軽い重さで回数を増やしたほうがいいですか？</h3>
              <p>
                サクトレでは、ふだんと同じ重さと回数を続けるのをすすめています。重さを大きく下げると、保てているかどうかを確かめられなくなるからです。疲れが抜けない日は、重さはそのままでセット数を減らすほうが、記録を比べやすくなります。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">女性も同じ見方でいいですか？</h3>
              <p>
                同じです。体重比の目安は男女で違うので、「
                <Link href="/column/women-big3" className="text-orange-600 font-bold underline">
                  女性のBIG3の目安
                </Link>
                」の表に、今の体重を当てはめてください。
              </p>
            </section>

            <RelatedLinks slug="diet-big3" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ 減量中にBIG3が伸びない・少し落ちるのは普通。保てていれば十分</li>
                <li>▸ 同じ重さのまま体重が減れば、体重比は上がる（体重{START_BW}kg→{fmtKg(endBw)}なら、ベンチプレス×{formatRatio(ratioOf("bench"))}→×{formatRatio(benchEndRatio)}）</li>
                <li>▸ 体重と同じ割合で重さが落ちても、体重比は変わらない。重さだけで「筋肉が落ちた」と決めつけない</li>
                <li>▸ 減量中は1RMを測らず、重さと一緒に体重も記録する</li>
                <li>▸ 体重比まで大きく下がっているなら、減量ペースを見直す</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/diet-big3"
          title="減量中にベンチプレスの重量が落ちるのは普通？体重が減ったときのBIG3を体重比で見る早見表"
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
