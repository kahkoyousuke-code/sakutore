import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata = pageMetadata({
  title: "筋トレは朝と夜どっち？｜時間帯別メリット比較表 - サクトレ",
  description:
    "朝・昼・夕方〜夜の強みと弱みを比較表で整理。ただし時間帯の差は「続くかどうか」の差に比べれば誤差です。潰れにくい時間帯の選び方と、週の頻度の決め方を解説します。",
  path: "/column/women-training-timing",
});

export default function WomenTrainingTimingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            女性が筋トレで痩せやすい時間帯と頻度
          </h1>

          <div className="space-y-6 text-sm md:text-base text-gray-700 leading-relaxed">
            <section>
              <p className="text-gray-500 italic border-l-2 border-orange-300 pl-3 mb-3">
                私は男性なので、女性ホルモンの周期に合わせた調整について体感で語ることはできません。ただ仕事をしながら40代でいまも週5回続けている立場から、時間帯と頻度をどう決めれば潰れにくいかは書けます。そこに絞って紹介します。
              </p>
              <p>
                「筋トレはいつやるのが一番効果的？」「週に何回やればいい？」——これは筋トレを始めた多くの方が抱く疑問です。実は、トレーニングの時間帯や頻度を少し工夫するだけで、同じ努力でも得られる効果が変わってきます。この記事では、女性が脂肪燃焼効果を最大化するための時間帯と頻度を、科学的な根拠をもとに解説します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                脂肪燃焼に効果的な時間帯
              </h2>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                朝トレーニングのメリット
              </h3>
              <p>
                朝（特に起床後1〜2時間以内）のトレーニングは、脂肪燃焼の観点から非常に優れた時間帯です。起床直後は体内のグリコーゲン（糖質）が枯渇した状態にあるため、体が優先的に脂肪をエネルギーとして使いやすい状態になっています。
              </p>
              <p className="mt-2">
                また、朝のトレーニングはコルチゾール（ストレスホルモン）の分泌が自然と高い時間帯にあたります。コルチゾールは脂肪分解を促進する働きがあり、この時間帯の運動との相乗効果が期待できます。
              </p>
              <p className="mt-2">
                さらに、朝トレーニングを習慣化することで1日のスタートに活力が生まれ、仕事の生産性向上にもつながります。「朝トレをした日は頭がすっきりする」という感覚を経験している方も多いのではないでしょうか。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                夕方〜夜トレーニングのメリット
              </h3>
              <p>
                一方で、夕方から夜（16時〜20時ごろ）は体温が最も高くなる時間帯であり、筋肉の柔軟性や反応速度がピークに達します。この時間帯は筋力パフォーマンスが高く、より高強度のトレーニングが行いやすいという利点があります。
              </p>
              <p className="mt-2">
                高強度のトレーニングが行えるということは、それだけ多くのカロリーを消費し、アフターバーン効果（運動後の代謝亢進）も高くなります。筋肥大や筋力向上を重視するなら、夕方のトレーニングが有利です。
              </p>

              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        時間帯
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        強み
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        弱み
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        向いている人
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700 whitespace-nowrap">朝</td>
                      <td className="border border-gray-200 px-2 py-2">習慣化しやすい。予定に潰されない</td>
                      <td className="border border-gray-200 px-2 py-2">体温が低く力が出にくい。ウォームアップ必須</td>
                      <td className="border border-gray-200 px-2 py-2">夜の予定が読めない人</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700 whitespace-nowrap">昼</td>
                      <td className="border border-gray-200 px-2 py-2">体温が上がりきっている</td>
                      <td className="border border-gray-200 px-2 py-2">まとまった時間を取りにくい</td>
                      <td className="border border-gray-200 px-2 py-2">在宅勤務・時間の自由が利く人</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700 whitespace-nowrap">夕方〜夜</td>
                      <td className="border border-gray-200 px-2 py-2">体温がピークで最も力が出る</td>
                      <td className="border border-gray-200 px-2 py-2">予定に潰されやすい。寝つきに影響することも</td>
                      <td className="border border-gray-200 px-2 py-2">決まった時間を確保できる人</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-3">
                ここまで時間帯別の特徴を書いてきましたが、正直なところを書きます。<strong className="text-gray-800">「痩せやすい時間帯」の差は、続けられるかどうかの差に比べれば誤差です</strong>。朝は脂肪が使われやすい、夜は力が出る——どちらも事実ですが、その差で最終的な体型が決まることはありません。
              </p>
              <p className="mt-2">
                決まるのは、<strong className="text-gray-800">週2回を1年続けられたかどうか</strong>のほうです。時間帯を最適化して3週間でやめるより、ベストではない時間帯でも1年続いたほうが確実に結果が出ます。上の表は「どれが優れているか」ではなく<strong className="text-gray-800">「自分の生活で潰れにくいのはどれか」で選んでください</strong>。
              </p>
              <p className="mt-2">
                ひとつだけ実務的な注意点として、就寝直前の高強度トレーニングは寝つきを悪くすることがあります。夜にやるなら就寝の2〜3時間前までに終えるのが目安です（
                <Link href="/column/sleep" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  筋トレと睡眠の関係
                </Link>
                に逆算スケジュール表があります）。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                最も大切なのは「続けられる時間帯」
              </h2>
              <p>
                朝と夕方のどちらが優れているかより、実際に「続けられる時間帯」に行うことの方がずっと重要です。週に1回しかできない「最適な時間帯」より、週3〜4回できる「自分に合った時間帯」の方が、長期的には圧倒的に高い効果をもたらします。
              </p>
              <p className="mt-2">
                仕事が忙しい平日は夜にトレーニングし、週末の朝は有酸素運動を組み合わせるなど、自分のライフスタイルに合わせた柔軟なスケジュールを組むことが長続きのコツです。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                女性に最適なトレーニング頻度
              </h2>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                初心者：週2〜3回
              </h3>
              <p>
                筋トレを始めて間もない方には、週2〜3回が最適です。筋トレで筋肉に負荷をかけると、筋繊維に微細な損傷が生じます。回復（超回復）には48〜72時間が必要であるため、同じ部位を毎日鍛えることは逆効果です。
              </p>
              <p className="mt-2">
                週2〜3回であれば十分な回復時間を確保しながら、体を徐々に筋トレに慣らしていけます。最初の1〜3ヶ月はこのペースで継続し、体の変化と疲労感を観察しながら徐々に頻度を上げていきましょう。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                中級者：週3〜4回（分割法）
              </h3>
              <p>
                ある程度体が慣れてきたら、週3〜4回に増やし、部位を分けてトレーニングする「分割法」を取り入れましょう。分割法とは、「上半身と下半身」「前面と後面」のように体の部位ごとにトレーニングする日を分ける方法です。
              </p>

              <div className="bg-gray-50 rounded-xl p-4 mt-3">
                <p className="font-bold text-gray-800 mb-2">週4回・2分割の例</p>
                <ul className="space-y-1 text-gray-600">
                  <li>・月：下半身（スクワット・ランジ・ヒップリフト）</li>
                  <li>・火：休息</li>
                  <li>・水：上半身（プッシュアップ・ダンベルロウ・肩）</li>
                  <li>・木：休息</li>
                  <li>・金：下半身（月と同様またはバリエーションを変える）</li>
                  <li>・土：上半身（水と同様またはバリエーションを変える）</li>
                  <li>・日：休息</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                忙しい女性でも続けやすいスケジュール術
              </h2>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">曜日を固定する</span>：「月・水・金にトレーニングする」と曜日を決めることで習慣化しやすくなります。毎回「今日やるか迷う」という意志力の消耗がなくなります。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">20〜30分でもOK</span>：時間がない日は20〜30分の短いトレーニングで構いません。「完璧にできない日はやらない」という考え方を捨て、短くても継続することを優先しましょう。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">着替えの手間を減らす</span>：自宅でトレーニングできる環境を整えると、ジムへの移動時間が不要になり継続しやすくなります。ヨガマット1枚あればスクワット・プランク・ヒップリフトなどの基本種目は十分行えます。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">生理周期を考慮する</span>：生理前〜生理中は体が重くなりやすく、無理に高強度トレーニングを行う必要はありません。この時期は強度を下げてストレッチや軽いウォーキング程度にとどめることも選択肢の一つです。
                  </p>
                </div>
              </div>
            </section>

            <RelatedLinks slug="women-training-timing" />

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                まとめ
              </h2>
              <ul className="space-y-1">
                <li>・朝は脂肪が使われやすく習慣化しやすい。夕方は体温がピークで最も力が出る</li>
                <li>・ただし<strong>時間帯の差は、続くかどうかの差に比べれば誤差</strong></li>
                <li>・選ぶ基準は「優れているか」ではなく「自分の生活で潰れにくいか」</li>
                <li>・夜にやるなら就寝の2〜3時間前までに終える</li>
                <li>・頻度は週2〜3回から。増やすときは休みを削らず、部位の分け方を変える</li>
              </ul>
              <p className="mt-3">
                時間帯を最適化して3週間でやめるより、ベストでない時間でも1年続いたほうが確実に結果が出ます。頻度の考え方は
                <Link href="/column/frequency" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  筋トレの頻度
                </Link>
                、続ける仕組みは
                <Link href="/column/motivation" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  モチベーション維持法
                </Link>
                にまとめています。サクトレでは生活スタイルに合わせたメニューを提案します。
              </p>
            </section>
          </div>
        </div>

        <ShareButtons url="https://sakutore.jp/column/women-training-timing" title="女性が筋トレで痩せやすい時間帯と頻度" />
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
