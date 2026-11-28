import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import DiagramFigure from "@/components/diagrams/DiagramFigure";
import BedtimeCountdown from "@/components/diagrams/BedtimeCountdown";

export const metadata = pageMetadata({
  title: "筋トレと睡眠の関係｜就寝までの逆算スケジュール表つき - サクトレ",
  description:
    "成長ホルモンの7〜8割は睡眠中に分泌されます。トレーニング量別の必要睡眠時間と、カフェイン・食事・入浴・スマホをいつやめるかを逆算した表を掲載。睡眠が確保できないなら頻度を上げない理由も解説します。",
  path: "/column/sleep",
});

// Countdown to bedtime. The table and the diagram both read this.
// fromHours / toHours: hours before bed; a range means "somewhere in here".
// The timings match the body text below (alcohol 3-4h, screens 1-2h).
// short: label used in the diagram, where a colored bar means "not doing it".
const BEDTIME_STEPS = [
  { when: "6時間前", item: "カフェイン", short: "カフェイン", reason: "半減期が約5〜7時間あり、夜まで残る", fromHours: 6, toHours: 6 },
  { when: "3〜4時間前", item: "お酒（寝酒も含む）", short: "お酒", reason: "寝つきは良くなるが、深い睡眠が減る", fromHours: 4, toHours: 3 },
  { when: "3時間前", item: "食事", short: "食事", reason: "消化中は深い睡眠に入りにくい", fromHours: 3, toHours: 3 },
  { when: "2〜3時間前", item: "激しい運動", short: "激しい運動", reason: "交感神経が優位のままになる", fromHours: 3, toHours: 2 },
  { when: "1〜2時間前", item: "入浴を済ませる", short: "入浴", reason: "体温が下がるときに眠気が来る", fromHours: 2, toHours: 1 },
  { when: "1〜2時間前", item: "スマホ・PC", short: "スマホ・PC", reason: "光と情報の刺激で寝つきが悪くなる", fromHours: 2, toHours: 1 },
];

export default function SleepPage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            筋トレと睡眠の関係
          </h1>

          <div className="space-y-6 text-sm md:text-base text-gray-700 leading-relaxed">
            <section>
              <p>
                「筋トレはしているのに、なかなか筋肉がつかない」「疲れが抜けない」という悩みを抱えている方の中には、睡眠の質や量が不足していることが原因のケースが少なくありません。筋肉はトレーニング中ではなく、睡眠中に成長します。この記事では、睡眠が筋肉に与える影響、理想の睡眠時間、そして睡眠の質を高めるための実践的な方法を解説します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                睡眠が筋肉に与える影響
              </h2>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                成長ホルモンは睡眠中に分泌される
              </h3>
              <p>
                筋肉の修復と成長を促す最も重要なホルモンが「成長ホルモン」です。成長ホルモンは1日を通して少量ずつ分泌されていますが、その分泌量の約70〜80%が睡眠中、特に入眠後1〜3時間の「深い睡眠（ノンレム睡眠のステージ3・4）」の時間帯に集中しています。
              </p>
              <p className="mt-2">
                成長ホルモンには筋肉の合成を促進する働きと、脂肪を分解してエネルギーに変える働きがあります。つまり、十分な深い睡眠を取ることは、筋肥大とダイエットの両方に直接つながるのです。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                睡眠不足がトレーニングに与えるダメージ
              </h3>
              <p>
                睡眠が不足するとどのような悪影響が出るのでしょうか。研究によると、睡眠不足（1日5〜6時間未満）が続くと以下のような問題が起きることがわかっています。
              </p>
              <div className="bg-gray-50 rounded-xl p-4 mt-3">
                <ul className="space-y-2 text-gray-600">
                  <li>
                    <span className="font-bold text-gray-800">筋肉量の減少</span>：コルチゾール（ストレスホルモン）の分泌が増え、筋肉を分解する「カタボリック」な状態が続きます。
                  </li>
                  <li>
                    <span className="font-bold text-gray-800">筋力・パフォーマンスの低下</span>：反応速度・最大筋力・持久力がいずれも低下し、トレーニングの質が落ちます。
                  </li>
                  <li>
                    <span className="font-bold text-gray-800">回復の遅延</span>：微細な筋繊維の損傷が修復されないまま蓄積し、怪我のリスクが高まります。
                  </li>
                  <li>
                    <span className="font-bold text-gray-800">食欲の増加</span>：グレリン（食欲増進ホルモン）が増え、高カロリー食を求めやすくなるため、体脂肪が増えやすくなります。
                  </li>
                  <li>
                    <span className="font-bold text-gray-800">モチベーションの低下</span>：精神的な疲労感が増し、トレーニング自体を続けにくくなります。
                  </li>
                </ul>
              </div>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                テストステロンにも影響する
              </h3>
              <p>
                筋肉の合成に欠かせない男性ホルモン「テストステロン」も、睡眠と深く関係しています。1週間の睡眠時間を5時間に制限した実験では、若い男性のテストステロン値が10〜15%低下したという報告があります。テストステロンが低下すると筋肉がつきにくくなるだけでなく、脂肪が増えやすくなります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                筋トレをしている人の理想の睡眠時間
              </h2>
              <p>
                一般的な成人の推奨睡眠時間は7〜9時間とされていますが、定期的に筋トレをしている方にはそれ以上の睡眠が必要な場合もあります。
              </p>

              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        トレーニング量
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        目安の睡眠時間
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">週1〜2回（軽め）</td>
                      <td className="border border-gray-200 px-2 py-2">7〜8時間</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">週3〜4回（中程度）</td>
                      <td className="border border-gray-200 px-2 py-2">7.5〜8.5時間</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">週5回以上（ハード）</td>
                      <td className="border border-gray-200 px-2 py-2">8〜9時間以上</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-3">
                大切なのは「時間の長さ」だけでなく「睡眠の質」です。8時間眠っていても、途中で何度も目が覚めたり、深い睡眠が少なかったりすると、成長ホルモンの分泌が不十分になります。
              </p>
              <p className="mt-2">
                ここで注意したいのは、<strong className="text-gray-800">この表を「頻度を上げれば睡眠も増やせる」と読まないこと</strong>です。現実には仕事も家庭もあるので、睡眠時間はそう簡単に増やせません。<strong className="text-gray-800">睡眠を8時間確保できないなら、週5回にはしない</strong>——という順番で考えるほうが正しいです。回復が追いついていないサインの見分け方は
                <Link href="/column/rest" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  筋肉を育てる休息の重要性
                </Link>
                に5つのチェック項目としてまとめています。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                就寝までの逆算スケジュール
              </h2>
              <p>
                「睡眠の質を上げましょう」と言われても何をすればいいか迷うので、<strong className="text-gray-800">就寝時刻から逆算した表</strong>にしておきます。上から順にやめていくだけです。
              </p>

              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        就寝の
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        やめること
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        理由
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {BEDTIME_STEPS.map((step, idx) => (
                      <tr key={step.item} className={idx % 2 === 1 ? "bg-gray-50" : undefined}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700 whitespace-nowrap">{step.when}</td>
                        <td className="border border-gray-200 px-2 py-2">{step.item}</td>
                        <td className="border border-gray-200 px-2 py-2">{step.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <DiagramFigure
                title="就寝までの「やめる時間」を並べると"
                label={`就寝までの時間を横軸にしたタイムライン。${BEDTIME_STEPS.map((step) => `${step.short}は${step.when}まで`).join("、")}を目安に切り上げる。いちばん早くやめるのはカフェイン。`}
                caption="※ 色がついている時間帯は、それをしない時間です。薄い色は「このあたりから」という幅を表しています。"
              >
                <BedtimeCountdown
                  items={BEDTIME_STEPS.map((step) => ({ ...step, item: step.short }))}
                />
              </DiagramFigure>

              <p className="mt-3">
                全部やる必要はありません。<strong className="text-gray-800">効果が大きいのはカフェインと食事</strong>です。夕方のコーヒーをやめるだけで寝つきが変わる人はかなり多いので、まずそこからで十分です。お酒については
                <Link href="/column/alcohol" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  筋トレとお酒の付き合い方
                </Link>
                に詳しく書いています。筋トレの後にサウナやお風呂に入るときの注意は
                <Link href="/column/sauna-bath" className="text-orange-600 font-bold underline">
                  筋トレ後のサウナ・お風呂はいい？
                </Link>
                にあります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                睡眠の質を上げるコツ
              </h2>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                就寝・起床時間を固定する
              </h3>
              <p>
                体内時計（サーカディアンリズム）を整えることが睡眠の質向上に最も効果的です。毎日同じ時間に就寝・起床することで、自然と眠りやすく・起きやすくなります。週末だけ大きく生活リズムを崩すと「社会的時差ぼけ」が起き、平日の睡眠の質が落ちます。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                就寝1〜2時間前のブルーライトを避ける
              </h3>
              <p>
                スマートフォンやパソコン、テレビのブルーライトは、眠りを促すホルモン「メラトニン」の分泌を抑制します。就寝の1〜2時間前からは画面を見る時間を減らし、読書や軽いストレッチなど、リラックスできることに時間を使いましょう。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                寝室の環境を整える
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">温度</span>：快眠に最適な室温は18〜22度。体温が下がるにつれて眠気が来るため、やや涼しい環境が理想です。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">暗さ</span>：わずかな光でもメラトニン分泌が妨げられます。遮光カーテンやアイマスクを活用しましょう。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">静音性</span>：騒音が気になる場合は耳栓やホワイトノイズ（ファンの音や自然音）を使うと効果的です。
                  </p>
                </div>
              </div>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                カフェインとアルコールを睡眠前に摂らない
              </h3>
              <p>
                カフェインの半減期は約5〜7時間です。午後2時以降のカフェイン摂取は睡眠の質に影響を与えます。コーヒー・緑茶・エナジードリンクの飲むタイミングに注意しましょう。
              </p>
              <p className="mt-2">
                また、アルコールは一時的に眠くなる作用がありますが、睡眠の後半で眠りが浅くなり、深い睡眠（ノンレム睡眠）が減ることがわかっています。お酒を飲む場合は就寝の3〜4時間前までに留めるのが理想です。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                トレーニングのタイミングを工夫する
              </h3>
              <p>
                激しいトレーニングは交感神経を刺激し、体温と心拍数を上昇させます。就寝直前のハードなトレーニングは眠りにつきにくくなることがあります。トレーニングは就寝の2〜3時間前までに終えるのが理想です。
              </p>
              <p className="mt-2">
                ただし、軽いストレッチやヨガであれば就寝前でも問題なく、むしろ副交感神経を優位にしてリラックス効果があります。
              </p>
            </section>

            <RelatedLinks slug="sleep" />

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                まとめ
              </h2>
              <ul className="space-y-1">
                <li>・成長ホルモンの7〜8割は睡眠中、特に入眠後1〜3時間に出る</li>
                <li>・睡眠5時間が1週間続くとテストステロンが10〜15%下がるという報告がある</li>
                <li>・トレーニング量に応じて必要な睡眠は増える。<strong>確保できないなら頻度を上げない</strong></li>
                <li>・質を上げるなら、まず夕方のカフェインと就寝3時間前の食事から</li>
                <li>・寝酒は寝つきを良くするが、深い睡眠を減らすので逆効果</li>
              </ul>
              <p className="mt-3">
                睡眠は「増やす」より「削らない」ほうが現実的です。私は40代で週5回トレーニングしていますが、それが成立しているのは1部位あたりの頻度を抑えているからで、睡眠を削って回数を稼いでいるわけではありません（
                <Link href="/column/frequency" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  筋トレの頻度
                </Link>
                に週セット数の考え方を書いています）。サクトレでは、あなたのトレーニング頻度に合わせたメニューを作成します。
              </p>
            </section>
          </div>
        </div>

        <ShareButtons url="https://sakutore.jp/column/sleep" title="筋トレと睡眠の関係" />
        <Link
          href="/gear"
          className="block bg-orange-50 hover:bg-orange-100 rounded-2xl p-4 mb-6 border-2 border-orange-200 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl flex-shrink-0">🏋️</span>
            <div>
              <p className="font-bold text-orange-600 text-sm">運営者厳選のおすすめギア</p>
              <p className="text-xs text-gray-500 mt-0.5">実際に使って選んだプロテイン・ベルト・グリップを見る →</p>
            </div>
          </div>
        </Link>

        <AuthorBox />

        <div className="text-center space-y-3">
          <Link
            href="/questions"
            className="inline-block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-2xl transition-all duration-200 hover:shadow-lg"
          >
            さっそくメニューを作る
          </Link>
          <div>
            <Link
              href="/column"
              className="text-orange-500 font-bold hover:text-orange-600 transition-colors text-sm"
            >
              コラム一覧に戻る
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
