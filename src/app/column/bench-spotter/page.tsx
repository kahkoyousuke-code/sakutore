import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { SET_RESERVE_REPS } from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "ベンチプレスの補助のやり方と頼み方｜立ち位置・手の添え方・触るタイミング - サクトレ",
  description:
    "ベンチプレスの補助の役目は、バーをラックから外す手伝い、止まったときに必要な分だけ力を貸すこと、最後にラックへ戻すことの3つです。補助する側の立ち位置と手の添え方、触るタイミング、頼む側が事前に伝える4つのこと、補助が触った回の数え方、セーフティバーとの使い分けをまとめました。",
  path: "/column/bench-spotter",
});

// 頼む前に伝えること。本文とまとめの両方がこれを読む。
const ASK_ITEMS = [
  { title: "何回やるか", body: "「10回の予定です」のように、決めた回数を先に伝えます。そうすれば、補助する人は残りの回数を数えながら構えられます" },
  {
    title: "ラックから外すのを手伝ってほしいか",
    body: "バーをラックから外して、腕を伸ばしたまま肩の真上あたりまで運ぶのを手伝ってもらうかどうかです。重い日はこの動きで肩に力が入り、フォームが崩れやすいので、補助があると楽になります",
  },
  {
    title: "いつ触ってほしいか",
    body: "「止まったら触ってください」が基本です。挙げている最中は長く話せないので、「『はい』と言ったら触る」のように短い合図を決めておくと、早すぎる補助も遅すぎる補助も防げます",
  },
  { title: "最後はラックまで一緒に", body: "終わったら、バーがフックに掛かるまで手を添えてもらいます。最後の1回のあとは腕が疲れていて、フックに掛け損ねやすいからです" },
];

export default function BenchSpotterPage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            ベンチプレスの補助のやり方と頼み方｜立ち位置・手の添え方・触るタイミング
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、ベンチプレスの補助の役目は<span className="font-bold">バーをラックから外す手伝い、止まったときに必要な分だけ力を貸すこと、最後にラックへ戻すこと</span>の3つです。最初から持ち上げてあげるものではありません。補助する人はベンチの頭側に立ち、セット中はバーが止まったときだけ手を貸します。
              </p>
              <p className="mt-2">
                限界に近いセットでは、セーフティバーか補助者のどちらかが必要です。この記事では、補助者（スポッター）としてのつき方と、補助の頼み方をまとめます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">補助が必要なのはどんなとき？</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">必要</span>：限界に近いセット。たとえば、重さを上げた日の最後のセットや、
                  <Link href="/column/big3-10reps" className="text-orange-600 font-bold underline">
                    10回できる重さ
                  </Link>
                  を確かめるとき、
                  <Link href="/column/max-test" className="text-orange-600 font-bold underline">
                    1RM（1回だけ挙がる重さ）を測るとき
                  </Link>
                  です
                </li>
                <li>
                  ▸ <span className="font-bold">なくてもいい</span>：ウォーミングアップのセットや、決めた回数を終えても{SET_RESERVE_REPS}回ほど余裕が残るセット。どちらも最後まで自分の力で挙げきれる重さです
                </li>
              </ul>
              <p className="mt-3">
                <span className="font-bold">セーフティバーのないベンチ台では、限界に近いセットは補助者がいるときだけ</span>にしてください。1人のときは、決めた回数を終えても余裕が残る重さにします（「
                <Link href="/column/power-rack" className="text-orange-600 font-bold underline">
                  パワーラックの使い方
                </Link>
                」と同じ考え方です）。セーフティバーがある台でも、補助者がいれば潰れる前に助けてもらえるので、限界の1回に踏み込みやすくなります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">頼む側：始める前に伝える4つのこと</h2>
              <ol className="space-y-2">
                {ASK_ITEMS.map((item, i) => (
                  <li key={item.title}>
                    {i + 1}. <span className="font-bold">{item.title}</span>：{item.body}
                  </li>
                ))}
              </ol>
              <p className="mt-3">
                頼むときは「ベンチの補助をお願いできますか。10回の予定で、止まったら触ってください」のように、回数と触るタイミングをまとめて伝えると、1回で話が済みます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">補助する側：立ち位置と手の添え方</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">ベンチの頭側に立つ</span>：足を肩幅くらいに開き、膝を軽く曲げて、バーの真上から見下ろせる位置に立ちます
                </li>
                <li>
                  ▸ <span className="font-bold">手はバーの近くに構える</span>：待っている間は、両手のひらを上に向け、相手の手より内側あたりでバーのすぐ下に置いておきます。実際に支えるときやラックへ戻すときは、片手を順手、もう片手を逆手にする握り方（オルタネイトグリップ）でバーを握ると、バーが転がりにくくなります
                </li>
                <li>
                  ▸ <span className="font-bold">ラックから外すときは、相手の合図で一緒に持ち上げる</span>：「1、2、3」などの合図を決めて一緒に外し、肩の真上まで運びます。相手の肘が伸びてバーが安定し、「大丈夫」と言われてから、ゆっくり手を離します
                </li>
                <li>
                  ▸ <span className="font-bold">バーの動きに手をついていく</span>：下ろすときも挙げるときも、バーには触れず、手だけをバーの動きに合わせて動かします。止まった瞬間にすぐ手を出せる距離を保ちます
                </li>
                <li>
                  ▸ <span className="font-bold">止まったら、必要な分だけ力を貸す</span>：バーが止まったとき、下がり始めたとき、左右に大きく傾いたときは手を添えて、相手が押し続けられる程度に助けます。全部を持ち上げようとしないでください
                </li>
                <li>
                  ▸ <span className="font-bold">持ち上げるときは腰ではなく脚で</span>：背中を丸めず、膝を伸ばす力でバーを引き上げます。補助する人自身のけがを防ぐためです
                </li>
                <li>
                  ▸ <span className="font-bold">フックに掛かるまで手を離さない</span>：最後の1回のあと、バーがフックに掛かるのを見届けてから手を離します
                </li>
              </ul>
              <p className="mt-3">
                補助する人がいちばんやってはいけないのは、<span className="font-bold">セット中に目を離すことと、バーがフックに掛かる前に手を離すこと</span>です。バーが落ちたとき、相手は自分では戻せません。
              </p>
              <p className="mt-2">
                反対に、まだ挙がっているのに触るのも避けてください。相手が自分の力で挙げたのか分からなくなります。触るのは「止まったとき」か「合図があったとき」が基本です。迷ったときは、遅れるより早めに手を添えるほうが安全です。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">補助が触った回は、何回に数える？</h2>
              <p>
                <span className="font-bold">補助が触った回は、記録の回数に数えません</span>。たとえば10回の予定で、10回目に補助が触ったなら、記録は9回です。
              </p>
              <p className="mt-2">
                回数に数えるのは、いつもと同じフォームで、自分の力だけで挙げた回です（フォームの基準は「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量の決め方
                </Link>
                」と同じです）。補助ありの回まで数えると、次に重さを上げるタイミングを実際より早く判断してしまいます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">スクワットとデッドリフトはどうする？</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">スクワット</span>：人が後ろから支えるのが難しい種目です。補助者に頼るより、セーフティバーを正しい高さに合わせて、潰れたらそこにバーを乗せて抜け出せるようにします（「
                  <Link href="/column/power-rack" className="text-orange-600 font-bold underline">
                    パワーラックの使い方
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">デッドリフト</span>：挙げきれなくても、バーを床に下ろせば済む種目なので、補助者は要りません。背中が丸まったら、その場で下ろしてください
                </li>
              </ul>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（筋トレ歴15年・フィジーク大会入賞）から
              </p>
              <p className="text-xs leading-relaxed">
                「
                <Link href="/column/bench-press-average" className="text-orange-600 font-bold underline">
                  ベンチプレスの平均は何kg？
                </Link>
                」にも書いたとおり、補助者がいないと、人は限界の手前で止めてしまいがちです。潰れたらバーを戻せないという不安があるうちは、最後の1回に踏み込めません。
                <br />
                <br />
                だからこそ、補助は「頼みにくいもの」ではなく、扱う重さを伸ばすための道具の一つだと考えてください。頼む回数を、重さを上げた日の最後のセットだけに絞れば、相手の時間もほとんど取りません。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ジムで知らない人に補助を頼んでもいいですか？</h3>
              <p>
                頼んでかまいません。ただ、相手が補助に慣れているとは限らないので、上の4つ（回数・ラックから外す手伝い・触るタイミング・ラックまで一緒に）を先に伝えてください。スタッフが補助してくれるジムもあるので、迷ったら受付で聞いてみるとよいでしょう。かなりの重さを扱うなら、相手が支えきれるかも考えて、セーフティバーと併用してください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">補助者がいない日は、どうすればいいですか？</h3>
              <p>
                セーフティバーのある台なら、高さを合わせてから行います。セーフティバーも補助者もないなら、限界まで追い込まず、余裕を残して終えてください。どうしても追い込みたい日は、動く道筋が決まっているチェストプレスなどのマシンを使う方法もあります（「
                <Link href="/column/chest-training" className="text-orange-600 font-bold underline">
                  胸トレのジムメニューと順番
                </Link>
                」）。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ダンベルプレスの補助はどうしますか？</h3>
              <p>
                ダンベルではなく、相手の手首のあたりに手を添えて、押し上げるのを助けます。ダンベルは左右が別々に動くので、片方だけ止まることもあります。止まったほうの手首を支えてください。肘や二の腕を持つと、ダンベルが顔の上に倒れてきやすいので避けます。
              </p>
            </section>

            <RelatedLinks slug="bench-spotter" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ 補助の役目は、ラックから外す手伝い・止まったときに必要な分だけ力を貸すこと・ラックへ戻すことの3つ。最初から持ち上げない</li>
                <li>▸ 頼む前に、{ASK_ITEMS.map((i) => i.title).join("・")}を伝える</li>
                <li>▸ 補助する人は頭側に立ち、手をバーのすぐ下に構えて動きについていく。目を離さず、フックに掛かるまで手を離さない</li>
                <li>▸ 補助が触った回は記録の回数に数えない</li>
                <li>▸ スクワットはセーフティバーで、デッドリフトは補助者なしで安全を確保する</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/bench-spotter"
          title="ベンチプレスの補助のやり方と頼み方｜立ち位置・手の添え方・触るタイミング"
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
