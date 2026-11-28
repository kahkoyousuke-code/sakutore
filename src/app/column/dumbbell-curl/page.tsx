import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR_LIFTS } from "@/lib/author";
import {
  DUMBBELL_LEVELS,
  dumbbellRatio,
  dumbbellWeight,
  formatDumbbell,
} from "@/lib/dumbbellStandards";
import {
  LEVEL_EXPERIENCE,
  MEN_WEIGHTS,
  SET_RESERVE_REPS,
  SET_SCHEMES,
  WOMEN_WEIGHTS,
  type Gender,
} from "@/lib/strengthStandards";
import { findExerciseDetail } from "@/lib/exercises";

export const metadata = pageMetadata({
  title: "ダンベルカールは何kg？体重別・男女別の重さの目安｜ハンマーカール・インクラインも - サクトレ",
  description:
    "ダンベルカールは、反動なしでちょうど10回できる重さが目安です。体重別・男女別の早見表と、3×8・3×10で組むときの重さ、ハンマーカールやインクラインカールとの違い、重すぎるときのサインをまとめました。",
  path: "/column/dumbbell-curl",
});

const GENDERS: { id: Gender; label: string; weights: number[] }[] = [
  { id: "male", label: "男性", weights: MEN_WEIGHTS },
  { id: "female", label: "女性", weights: WOMEN_WEIGHTS },
];

const threeByEight = SET_SCHEMES.find((s) => s.label === "3×8")!;
const threeByTen = SET_SCHEMES.find((s) => s.label === "3×10")!;

// 例に使う体重（kg）。女性は /column/dumbbell-weight の例と同じ体重。
const SAMPLE_BW = 70;
const SAMPLE_FEMALE_BW = 55;

// カールの種類。重さの数字はモジュールに無いので、ダンベルカールとの比べ方だけを書く。
const VARIANTS = [
  {
    name: "ダンベルカール",
    feature: "基本の種目。手のひらを上に向けるようにひねりながら曲げる",
    weight: "表の重さ",
  },
  {
    name: "ハンマーカール",
    feature: "手のひらを内側に向けたまま曲げる。腕の外側と前腕にも効く",
    weight: "同じくらい（人により前後）",
  },
  {
    name: "インクラインダンベルカール",
    feature: "背もたれを倒したベンチで、肘を体の後ろに置いて行う。力こぶの筋肉（二頭筋）を大きく伸ばした位置から曲げられる",
    weight: "表より軽め",
  },
  {
    name: "コンセントレーションカール",
    feature: "座って肘を内ももに当て、片手ずつ曲げる。反動を使いにくい",
    weight: "表より軽め",
  },
];

export default function DumbbellCurlPage() {
  const curl = findExerciseDetail("ダンベルカール");
  const incline = findExerciseDetail("インクラインダンベルカール");
  const sampleBeginner = dumbbellWeight(SAMPLE_BW, "curl", "male", "初心者");
  const sampleMid = dumbbellWeight(SAMPLE_BW, "curl", "male", "中級者");
  const femaleBeginner = dumbbellWeight(SAMPLE_FEMALE_BW, "curl", "female", "初心者");
  const femaleMid = dumbbellWeight(SAMPLE_FEMALE_BW, "curl", "female", "中級者");
  const tableReps = threeByEight.reps + SET_RESERVE_REPS;

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            ダンベルカールは何kg？体重別・男女別の重さの目安｜ハンマーカール・インクラインも
          </h1>

          <div className="space-y-6 text-sm md:text-base text-gray-700 leading-relaxed">
            <section>
              <p>
                結論から書くと、ダンベルカールは<span className="font-bold">反動なしでちょうど{tableReps}回できる（{tableReps}回で限界が来る）重さ</span>が目安です。体重{SAMPLE_BW}kgの男性なら、初心者で片手{formatDumbbell(sampleBeginner)}、中級者で片手{formatDumbbell(sampleMid)}くらいです。体重{SAMPLE_FEMALE_BW}kgの女性なら、初心者で片手{formatDumbbell(femaleBeginner)}、中級者で片手{formatDumbbell(femaleMid)}くらいです。
              </p>
              <p className="mt-2">
                カールは、重くするほど体を後ろに反らして反動をつけやすい種目です。この記事では、体重別・男女別の重さの目安、セットを組むときの重さ、カールの種類による違い、重すぎるときのサインを説明します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                体重別・男女別の重さの目安（片手）
              </h2>
              {GENDERS.map((g) => (
                <div key={g.id} className="mt-3">
                  <p className="font-bold text-gray-800 mb-2">{g.label}（片手・反動なしでちょうど{tableReps}回できる重さ）</p>
                  <div className="overflow-x-auto -mx-2 px-2">
                    <table className="w-full text-xs md:text-sm border-collapse">
                      <thead>
                        <tr className="bg-orange-50">
                          <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">体重</th>
                          {DUMBBELL_LEVELS.map((lv) => (
                            <th key={lv} className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                              {lv}
                              <span className="block text-[10px] font-normal text-gray-400">筋トレ歴{LEVEL_EXPERIENCE[lv]}</span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {g.weights.map((bw) => (
                          <tr key={bw}>
                            <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800 whitespace-nowrap">{bw}kg</td>
                            {DUMBBELL_LEVELS.map((lv) => (
                              <td key={lv} className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">
                                {formatDumbbell(dumbbellWeight(bw, "curl", g.id, lv))}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
              <ul className="mt-2 space-y-1 text-xs text-gray-500">
                <li>
                  ※ 体重に対する割合は、男性の初心者が{Math.round(dumbbellRatio("curl", "male", "初心者") * 100)}%、中級者が{Math.round(dumbbellRatio("curl", "male", "中級者") * 100)}%、女性の初心者が{Math.round(dumbbellRatio("curl", "female", "初心者") * 100)}%、中級者が{Math.round(dumbbellRatio("curl", "female", "中級者") * 100)}%です。公的な平均の統計はないため、サクトレの基準として示しています。
                </li>
                <li>
                  ※ 「
                  <Link href="/column/dumbbell-weight" className="text-orange-600 font-bold underline">
                    ダンベルは何kgを買えばいい？
                  </Link>
                  」の表と同じ基準です。ジムや自宅に表と同じ重さのダンベルがないときは、前後の重さのうち軽いほうから始めてください。
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                セットを組むときの重さ
              </h2>
              <p>
                表は「{tableReps}回で限界が来る重さ」なので、{threeByEight.label}ならそのまま使えます。{threeByTen.label}で組むなら、表より一段軽いダンベルで始めてください。休憩は{threeByEight.rest === threeByTen.rest ? `どちらも${threeByTen.rest}` : `${threeByEight.label}なら${threeByEight.rest}、${threeByTen.label}なら${threeByTen.rest}`}が目安です（詳しくは「
                <Link href="/column/rest-interval" className="text-orange-600 font-bold underline">
                  筋トレのインターバルは何分？
                </Link>
                」）。
              </p>
              <p className="mt-2">
                全セットで決めた回数をこなせたら、次から一段重いダンベルに替えます。カールは扱う重さが軽いので、一段重くするだけでも負荷が大きく上がります。重くした直後に回数が減るのは普通のことです。決めた回数に戻るまで、同じ重さで続けてください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                カールの種類と重さの違い
              </h2>
              <div className="overflow-x-auto -mx-2 px-2">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">種目</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">特徴</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">重さ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VARIANTS.map((v) => (
                      <tr key={v.name}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800">{v.name}</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700">{v.feature}</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700 whitespace-nowrap">{v.weight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3">
                ハンマーカールは、ダンベルカールと同じくらいの重さが目安です。手のひらを内側に向けたまま曲げるので、力こぶに加えて、腕の外側や前腕の筋肉も使います。人によって、ダンベルカールより少し重く持てることも、軽くなることもあります。表の重さから始めて、反動なしで{tableReps}回できるかで調整してください。
              </p>
              <p className="mt-2">
                インクラインダンベルカールでは、肘を体の後ろに置くので、二頭筋が大きく伸ばされた位置から曲げることになります。反動も使えないので、同じ重さでもきつく感じます。表の重さより一段か二段軽いダンベルから試して、{tableReps}回できる重さを探してください。
                {incline && <>フォームのポイントは「{incline.formTips}」です。</>}
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                重すぎるときのサイン
              </h2>
              <ul className="space-y-2">
                <li>▸ <span className="font-bold">体を後ろに反らして持ち上げている</span>：腰で反動をつけている状態です</li>
                <li>▸ <span className="font-bold">肘が前に出ている</span>：肩の力で持ち上げています</li>
                <li>▸ <span className="font-bold">下ろすときにダンベルが一気に落ちる</span>：下ろす動きを支えきれていません</li>
                <li>▸ <span className="font-bold">下まで下ろさず、途中で切り返している</span>：動かす幅が狭くなっています</li>
              </ul>
              <p className="mt-3">
                どれかに当てはまったら、一段軽いダンベルに替えてください。
                {curl && <>フォームのポイントは「{curl.formTips}」です。</>}
                壁に背中をつけて立つと、反動を使っていないか確かめやすくなります。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）の場合
              </p>
              <p className="text-xs leading-relaxed">
                正直に書くと、私の腕が育った時期は、腕トレを増やした時期ではありませんでした。腕が太くなった時期は、ベンチプレスの重さが伸びた時期と重なっています（ベンチプレスの自己ベストは{AUTHOR_LIFTS.bench}kgです）。腕の日ばかり熱心にやっていた時期は、疲れてベンチプレスの重さが落ち、腕の成長も止まりました。
                <br />
                <br />
                そのため、カールの重さを伸ばすことにこだわる必要はありません。表の重さを反動なしで扱えれば十分です。腕を太くしたいなら、カールより先に、腕の裏側（三頭筋）の種目や、ベンチプレスのような押す種目を見直すほうが近道です（「
                <Link href="/column/arm-training" className="text-orange-600 font-bold underline">
                  腕を太くする筋トレ
                </Link>
                」）。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">片手ずつ交互と両手同時、どちらがいいですか？</h3>
              <p>
                どちらでもかまいません。片手ずつ交互に行うと、反対の手を休めながら進められるので、1回ずつ丁寧に動かしやすいと感じる人が多いです。両手同時なら、短い時間で済みます。交互に行うときも、回数は片手ごとに数えます（片手{tableReps}回ずつ）。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">バーベルカールとどちらがいいですか？</h3>
              <p>
                バーベルカールは重さを少しずつ上げやすく、ダンベルカールは左右を別々に動かせます。どちらでも二頭筋は鍛えられるので、ジムの空き具合や好みで選んでかまいません。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">自宅用に何kgのダンベルを買えばいいですか？</h3>
              <p>
                カールだけでなく、ダンベルプレスやワンハンドロウにも使うなら、重いダンベルを使う種目に合わせて選ぶ必要があります。種目ごとに必要な重さは「
                <Link href="/column/dumbbell-weight" className="text-orange-600 font-bold underline">
                  ダンベルは何kgを買えばいい？
                </Link>
                」にまとめています。
              </p>
            </section>

            <RelatedLinks slug="dumbbell-curl" />

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ ダンベルカールは、反動なしでちょうど{tableReps}回できる重さが目安。体重別の表で確かめる</li>
                <li>
                  ▸ {threeByEight.label}なら表の重さのまま、{threeByTen.label}なら一段軽く
                </li>
                <li>▸ ハンマーカールは表と同じくらい、インクラインやコンセントレーションは表より軽め</li>
                <li>▸ 体を反らす・肘が前に出る・一気に落ちる・途中で切り返すなら重すぎる</li>
                <li>▸ 腕を太くしたいなら、カールより先に三頭筋や押す種目を見直す</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/dumbbell-curl"
          title="ダンベルカールは何kg？体重別・男女別の重さの目安｜ハンマーカール・インクラインも"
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
