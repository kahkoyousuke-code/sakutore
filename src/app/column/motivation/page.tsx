import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";

export const metadata = pageMetadata({
  title: "筋トレのモチベーション維持法｜意志ではなく仕組みで続ける - サクトレ",
  description:
    "続かない理由を「意志で解決」と「仕組みで解決」に分けた対処表つき。やる気が落ちるのは自然なことで、筋肉の増えるペースは4年目で1年目の5分の1以下になります。15年続けた筆者の切り替え方も解説します。",
  path: "/column/motivation",
});

export default function MotivationPage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            筋トレのモチベーション維持法
          </h1>

          <div className="space-y-6 text-sm md:text-base text-gray-700 leading-relaxed">
            <section>
              <p className="text-gray-500 italic border-l-2 border-orange-300 pl-3 mb-3">
                筋トレ15年続けてきた私でも、モチベーションが落ちた時期は何度もあります。そこで実際に効果があった方法だけを厳選して紹介します。
              </p>
              <p>
                筋トレを始めたばかりの頃は意欲満々でも、数週間後には「なんとなくサボってしまう」「やる気が出ない」という状態に陥る方は少なくありません。実は筋トレを続けられるかどうかは、意志の強さよりも「仕組みと考え方」にかかっています。この記事では、筋トレを長期間続けるための実践的なモチベーション維持法を紹介します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                続けるためのコツ
              </h2>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                ハードルを極限まで下げる
              </h3>
              <p>
                モチベーションが下がったときでも続けられる人の共通点は、「ハードルを低く設定している」ことです。「今日は疲れているから腕立て伏せ5回だけでいい」という基準を作ってしまいましょう。5回やり始めると不思議と体が動き出し、結局いつものセット数をこなせることがほとんどです。
              </p>
              <p className="mt-2">
                「全力でやれないなら意味がない」と考えるのは危険な思考です。短時間・低強度でも筋トレを続けることの方が、完全にサボるよりずっと価値があります。習慣を途切れさせないことが最優先です。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                トレーニングをルーティン化する
              </h3>
              <p>
                モチベーションに頼らず動けるようにするには、筋トレを「考えなくてもやる行動」にする必要があります。曜日・時間・場所を固定して、歯磨きと同じ感覚でトレーニングできる状態を目指しましょう。
              </p>
              <p className="mt-2">
                たとえば「月・水・金の朝7時に自宅でトレーニング」と決めたら、その時間はトレーニングしかしないと決めてしまいます。習慣化されるまでの目安は66日（約2ヶ月）と言われています。最初の2ヶ月を乗り越えれば、モチベーションがなくても体が動くようになります。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                記録をつけて成長を可視化する
              </h3>
              <p>
                トレーニング記録をつけることは、モチベーション維持に非常に効果的です。重量・回数・セット数を記録しておくと、「先月より5kg重い重量を扱えるようになった」「1ヶ月前より5回多くできた」という成長が数字で見えてきます。
              </p>
              <p className="mt-2">
                人間の脳は数値化された成長に強い達成感を感じます。ノートでもスマホのメモでも、続けやすい方法で記録してみてください。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                仲間やコミュニティを活用する
              </h3>
              <p>
                一人で続けることが難しい場合は、一緒にトレーニングする仲間を作るのが効果的です。ジムで顔見知りを作る、SNSで同じ目標を持つ人とつながる、友人を誘ってみるなど、小さなつながりがサボりにくい環境を作ってくれます。
              </p>
              <p className="mt-2">
                SNSにトレーニング記録を投稿することも、「見てくれている人がいる」というプレッシャーが良い意味でのモチベーションになります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                目標設定の方法
              </h2>
              <p>
                間違った目標設定がモチベーション低下の原因になることがあります。効果的な目標を立てるためのポイントを押さえましょう。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                SMARTな目標を立てる
              </h3>
              <p>
                良い目標の条件として「SMART」という考え方があります。
              </p>
              <div className="bg-gray-50 rounded-xl p-4 mt-3">
                <ul className="space-y-2 text-gray-600">
                  <li><span className="font-bold text-gray-800">S（Specific）具体的</span>：「痩せたい」ではなく「体脂肪率を20%から15%にする」</li>
                  <li><span className="font-bold text-gray-800">M（Measurable）測定可能</span>：体重・体脂肪率・扱える重量など数値で確認できる</li>
                  <li><span className="font-bold text-gray-800">A（Achievable）達成可能</span>：無理なく努力すれば届く範囲の目標</li>
                  <li><span className="font-bold text-gray-800">R（Relevant）関連性</span>：自分の本当の望みと一致している</li>
                  <li><span className="font-bold text-gray-800">T（Time-bound）期限あり</span>：「3ヶ月後までに」など期限を決める</li>
                </ul>
              </div>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                大目標と小目標を組み合わせる
              </h3>
              <p>
                「半年で5kg減らす」という大目標だけでは、途中で達成感が得られずモチベーションが続きにくくなります。大目標を達成するための小目標（マイルストーン）を設定しましょう。
              </p>
              <p className="mt-2">
                たとえば「今月中に腕立て伏せを連続20回できるようにする」「来週は3日間トレーニングする」といった、1〜2週間で達成できる小さな目標を積み重ねることで、達成感が連続し、大目標へのモチベーションが維持されます。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                「なりたい自分」をイメージする
              </h3>
              <p>
                数値目標と合わせて、「なりたい自分の姿」を具体的にイメージすることも重要です。「夏に自信を持って海に行ける体になりたい」「スーツがかっこよく着られるようになりたい」など、感情を伴うビジョンはモチベーションの原動力になります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                続かない理由は、意志では解決できない
              </h2>
              <p>
                「やる気が出ない」と感じるとき、その裏にはたいてい具体的な原因があります。そして<strong className="text-gray-800">そのほとんどは、気合いではなく仕組みで解決するもの</strong>です。
              </p>

              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        続かない理由
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        意志で解決しようとすると
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        仕組みで解決するなら
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">時間がない</td>
                      <td className="border border-gray-200 px-2 py-2">早起きする（たいてい続かない）</td>
                      <td className="border border-gray-200 px-2 py-2">種目を3つに減らす。週2回に下げる</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">効果を感じない</td>
                      <td className="border border-gray-200 px-2 py-2">もっと追い込む（回復が破綻する）</td>
                      <td className="border border-gray-200 px-2 py-2">記録をつけて数字で変化を見る</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">ジムが遠い</td>
                      <td className="border border-gray-200 px-2 py-2">気合いを入れる</td>
                      <td className="border border-gray-200 px-2 py-2">自宅種目に切り替える。近いジムに移る</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">飽きた</td>
                      <td className="border border-gray-200 px-2 py-2">我慢して同じことを続ける</td>
                      <td className="border border-gray-200 px-2 py-2">種目を入れ替える。目標の種類を変える</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">疲れが抜けない</td>
                      <td className="border border-gray-200 px-2 py-2">根性で行く（怪我に近づく）</td>
                      <td className="border border-gray-200 px-2 py-2">休養日を増やす。睡眠を確保する</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-3">
                右の列を見てもらうとわかりますが、<strong className="text-gray-800">仕組みでの解決はどれも「減らす」方向</strong>です。続かないときに量を増やす方向で解決しようとするのは、ほぼ確実に裏目に出ます。種目を減らす方法は
                <Link href="/column/frequency" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  筋トレの頻度
                </Link>
                、疲れの判断は
                <Link href="/column/rest" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  休息の重要性
                </Link>
                を参考にしてください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                やる気が落ちるのは、実際に伸びが小さくなっているから
              </h2>
              <p>
                精神論ではなく数字の話をします。筋肉が増えるペースは、続けた年数によってはっきり落ちていきます。よく引用される目安ではこうなります。
              </p>

              <div className="overflow-x-auto -mx-2 px-2 mt-3">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        経験
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        月あたりの増加
                      </th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700 whitespace-nowrap">
                        1年目との比
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">1年目</td>
                      <td className="border border-gray-200 px-2 py-2">体重の1〜1.5%</td>
                      <td className="border border-gray-200 px-2 py-2">—</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">2〜3年目</td>
                      <td className="border border-gray-200 px-2 py-2">体重の0.5〜1%</td>
                      <td className="border border-gray-200 px-2 py-2">約半分</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-2 py-2 font-bold text-gray-700">4年目〜</td>
                      <td className="border border-gray-200 px-2 py-2">体重の0.25〜0.5%</td>
                      <td className="border border-gray-200 px-2 py-2"><strong>5分の1以下</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-3">
                <strong className="text-gray-800">同じ努力に対して返ってくる量が、年々小さくなっていく</strong>ということです。3年目でやる気が落ちるのは、意志が弱くなったからではありません。実際に手応えが減っているからです。
              </p>
              <p className="mt-2">
                私は15年続けていますが、10年を超えたあたりから重量が伸びること自体は少なくなりました。それでも続けているのは、目的が変わったからです。<strong className="text-gray-800">伸ばすためではなく、維持している状態そのものが同年代に対しての差になる</strong>と気づいた時点で、続ける理由が「成長」から「維持」に移りました。ここを切り替えられるかどうかが、5年目以降の分かれ道だと思っています（
                <Link href="/column/10years" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  10年筋トレを続けてわかったこと
                </Link>
                に詳しく書いています）。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                停滞期の乗り越え方
              </h2>
              <p>
                筋トレを続けていると、必ずと言っていいほど「停滞期」が訪れます。体重が変わらない、重量が伸びない、見た目が変わらない——そんな時期が2〜3ヶ月続くこともあります。停滞期はサボっているからではなく、体が適応している証拠です。
              </p>
              <p className="mt-2">
                ただし、始めて数ヶ月のうちは停滞ではなく<span className="font-bold">順番どおり</span>であることも多いです。見た目が動き出すのは3ヶ月目からで、それまでに伸びるのは扱える重量のほうです。時期ごとの変化は
                <Link href="/column/effect-timeline" className="text-orange-600 font-bold underline">
                  筋トレの効果はいつから出る？
                </Link>
                に表でまとめました。BIG3の重量が止まったときに確かめる順番は
                <Link href="/column/plateau" className="text-orange-600 font-bold underline">
                  筋トレの停滞期の抜け方
                </Link>
                にあります。
              </p>

              <h3 className="font-bold text-gray-800 mt-4 mb-2">
                停滞期に試すべきこと
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">種目を変える前に、原因を確かめる</span>：重量が止まるたびに種目を入れ替えても、それだけで伸びることはあまりありません（筆者もそうでした）。睡眠・食事・頻度、フォーム、限界まで追い込める環境の順に確かめる方法は
                    <Link href="/column/plateau" className="text-orange-600 font-bold underline">
                      筋トレの停滞期の抜け方
                    </Link>
                    にまとめています。飽きて続かないときに種目を入れ替えるのは、気分転換として有効です。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">デロード週を設ける</span>：1〜2ヶ月に一度、負荷を大幅に下げた「軽い週」を設けると、体の疲労が回復してその後の伸びが良くなります。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">食事を見直す</span>：筋肉の成長に必要なタンパク質や総カロリーが不足していないか確認しましょう。停滞の原因が栄養不足であることは多いです。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">比較対象を変える</span>：昨日や先週と比べるのではなく、3ヶ月前・半年前の自分と比べましょう。短期間では見えにくい変化も、長い目で見ると必ず成長しています。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">▸</span>
                  <p>
                    <span className="font-bold">「続けること」自体を目標にする</span>：停滞期こそ、成果を求めず「今日もやった」という事実だけを積み重ねましょう。継続した時間は裏切りません。
                  </p>
                </div>
              </div>
            </section>

            <RelatedLinks slug="motivation" />

            <section>
              <h2 className="font-bold text-orange-500 text-base md:text-lg mb-3">
                まとめ
              </h2>
              <ul className="space-y-1">
                <li>・続かない理由はたいてい具体的。意志ではなく仕組みで解決する</li>
                <li>・仕組みでの解決は基本「減らす」方向。続かないときに量を増やすのは裏目に出る</li>
                <li>・やる気が落ちるのは自然なこと。筋肉の増えるペースは4年目で1年目の5分の1以下になる</li>
                <li>・5年目以降は、続ける理由を「成長」から「維持」に切り替える</li>
                <li>・比較対象は先週ではなく3ヶ月前・半年前の自分にする</li>
              </ul>
              <p className="mt-3">
                私も15年のあいだにモチベーションが落ちた時期は何度もありました。そのたびに効いたのは気合いではなく、環境や量を調整することでした。停滞を実際に破ったのがジムを変えて指導を受けたことだった話は
                <Link href="/column/10years" className="text-orange-500 font-bold hover:text-orange-600 underline">
                  10年筋トレを続けてわかったこと
                </Link>
                に書いています。サクトレでは、あなたのペースや目標に合わせたメニューを自動で作成します。まず「何をすればいいか」を明確にすることが、続けるための第一歩です。
              </p>
            </section>
          </div>
        </div>

        <ShareButtons url="https://sakutore.jp/column/motivation" title="筋トレのモチベーション維持法" />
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
