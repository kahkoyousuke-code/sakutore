import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import GearPick from "@/components/GearPick";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR } from "@/lib/author";
import { findExerciseDetail } from "@/lib/exercises";
import { getProduct } from "@/lib/gear";

export const metadata = pageMetadata({
  title: "リストラップはいつから必要？ベンチプレスで手首が反る・痛むときの使い方と巻き方 - サクトレ",
  description:
    "リストラップは、ベンチプレスで手首が後ろに反る・痛む人のための道具です。何kgからという線より、手首の反り方で決めます。必要になるサイン、まず握り方を見直す理由、巻く位置と締め方、使うのは重いセットだけにする理由をまとめました。",
  path: "/column/wrist-wrap",
});

// リストラップが要るかどうかのサイン。本文とまとめの両方がこれを読む。
const SIGNS = [
  { title: "バーを持つと、手首が後ろに大きく反る", body: "手首が手の甲側に折れて、バーが指の付け根のほうに乗っている状態です" },
  {
    title: "ベンチプレスのあとに手首が痛む",
    body: "重い日のあとだけ痛むなら、重さに負けて手首の角度を保てていない可能性があります。軽い重さでも痛む・腫れるときは、道具より先に受診を考えてください",
  },
  { title: "重いセットの後半ほど、手首が反っていく", body: "最初の数回はまっすぐでも、疲れてくると手首が後ろに倒れていく状態です" },
];

export default function WristWrapPage() {
  const bench = findExerciseDetail("ベンチプレス");
  const wrap = getProduct("alloutWristWrap");
  const usesIt = wrap.tags.includes("愛用");

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            リストラップはいつから必要？ベンチプレスで手首が反る・痛むときの使い方と巻き方
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、リストラップは<span className="font-bold">ベンチプレスで手首が後ろに反る・痛むようになったら</span>使い始める道具です。何kgになったらという基準ではなく、手首の反り方で判断します。
              </p>
              <p className="mt-2">
                リストラップは、手首に巻いて面ファスナーで留める布のバンドで、手首が後ろに反るのを抑えます。名前が似ている「リストストラップ」は、バーに巻き付けて握力を補う別の道具で、パワーグリップと同じくデッドリフトなど引く種目で使います。
              </p>
              <p className="mt-2">
                一方、トレーニングベルトは、スクワットやデッドリフトでお腹の張り（腹圧）を作りやすくする道具です（「
                <Link href="/column/lifting-belt" className="text-orange-600 font-bold underline">
                  トレーニングベルトはいつから必要？
                </Link>
                」）。ベンチプレスで道具が助けになるのは、お腹や腰ではなく手首です。この記事では、リストラップが必要になるサイン、巻き方、使う場面を説明します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">リストラップが必要になる3つのサイン</h2>
              <ol className="space-y-2">
                {SIGNS.map((s, i) => (
                  <li key={s.title}>
                    {i + 1}. <span className="font-bold">{s.title}</span>：{s.body}
                  </li>
                ))}
              </ol>
              <p className="mt-3">
                どれも、扱う重さが増えるほど出やすくなります。筋トレを始めたばかりで重さが軽いうちは、手首が反っていなければリストラップは要りません。今のベンチプレスの重さが体重に対してどのくらいかは、「
                <Link href="/column/bench-press-average" className="text-orange-600 font-bold underline">
                  ベンチプレスの平均は何kg？
                </Link>
                」や
                <Link href="/weight-checker" className="text-orange-600 font-bold underline">
                  筋トレ適正重量診断
                </Link>
                で確かめられます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">買う前に、握り方を見直す</h2>
              <p>
                手首が反る原因は、リストラップがないことよりも、<span className="font-bold">バーの握り方</span>にあることがよくあります。バーを指の付け根のほうで握ると、重さで手首が後ろに倒れます。
              </p>
              <ul className="mt-2 space-y-2">
                {bench?.muscleTips[1] && <li>▸ {bench.muscleTips[1]}</li>}
                <li>▸ 空のバーで握り方を確かめてから、重さを足す</li>
              </ul>
              <p className="mt-3">
                握り方を直しても手首が反るなら、そこで初めてリストラップを使います。順番を逆にすると、リストラップで手首を固めたまま、握り方のくせが直らずに残ってしまいます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">巻き方：手首の関節にかかるように</h2>
              <ol className="space-y-2">
                <li>
                  1. <span className="font-bold">親指を輪に掛ける</span>：多くのリストラップには、親指用の輪が付いています。この輪を親指に掛けてから巻き始めます
                </li>
                <li>
                  2. <span className="font-bold">手首の関節にかかる位置に巻く</span>：手のひらの付け根と腕の骨のつなぎ目（手首の関節）をまたぐように巻きます。ひじ側に下がりすぎると、手首を支えられません
                </li>
                <li>
                  3. <span className="font-bold">引っ張りながら、ずらさずに重ねる</span>：きつめに巻くほど手首はしっかり固定されますが、指先がしびれるほど締めないでください
                </li>
                <li>
                  4. <span className="font-bold">巻き終わりを留めてから、親指を輪から外す</span>：輪を掛けたままだと、バーが握りにくく、親指にも負担がかかります
                </li>
              </ol>
              <p className="mt-3">
                <span className="font-bold">セットが終わったら、すぐにゆるめます</span>。巻いたまま休憩すると、手が圧迫され続けます。次のセットの直前に巻き直してください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">使うのは重いセットだけ</h2>
              <p>
                リストラップは、<span className="font-bold">メインの重いセットだけ</span>に使います。ウォーミングアップの軽いセットでは外して、自分の手首で支える練習を続けてください。トレーニングベルトを重いセットだけに使うのと同じです（「
                <Link href="/column/lifting-belt" className="text-orange-600 font-bold underline">
                  トレーニングベルトはいつから必要？
                </Link>
                」）。
              </p>
              <p className="mt-2">
                記録を比べるときは、リストラップあり・なしの条件をそろえてください。条件が違うと、力が伸びたのか、道具が変わっただけなのか分からなくなります（「
                <Link href="/column/big3-total" className="text-orange-600 font-bold underline">
                  BIG3合計◯kgはどのレベル？
                </Link>
                」のFAQと同じ考え方です）。使い始めた日から記録に「リストラップあり」とメモしておけば、取り違えません。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">ベンチプレス以外では？</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">ショルダープレス・ディップス</span>：どちらも手首に重さが乗る押す種目なので、反りが気になるならベンチプレスと同じように使えます
                </li>
                <li>
                  ▸ <span className="font-bold">デッドリフト</span>：リストラップではなく、握力を補うパワーグリップの出番です（「
                  <Link href="/column/deadlift-grip" className="text-orange-600 font-bold underline">
                    デッドリフトで握力が足りない・持たないときの対処
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">スクワット</span>：バーを担ぐときに手首が痛むなら、まず担ぐ位置と握る幅を見直してください。バーを手首で支えてしまっている可能性があります
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">どれを選ぶ？</h2>
              <p>
                リストラップには、短いものと長いものがあります。短いものは手首を動かしやすく、長いものは何周も巻けるぶん固定が強くなります。手首の反りが大きいうちは、しっかり固定できる長めのものが向いています。
              </p>
              <GearPick
                placement="wrist-wrap-main"
                lead="ベンチプレスで手首が反るなら、まず1本。"
                productIds={[wrap.id]}
              />
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                <p className="font-bold text-orange-600 mb-2">
                  筆者（{AUTHOR.credentials.slice(0, 2).join("・")}）から
                </p>
                <p className="text-xs leading-relaxed">
                  {usesIt && (
                    <>
                      上で紹介しているリストラップは、筆者も使っているものです（
                      <Link href="/gear" className="text-orange-600 font-bold underline">
                        おすすめギアの一覧
                      </Link>
                      ）。
                      <br />
                      <br />
                    </>
                  )}
                  道具は、足りないところを補うために使うものです。手首が反っていないうちに巻いても、得られるものはあまりありません。まず握り方を整え、それでも手首が重さに負けるようになったら、そのときが使い始めるタイミングです。
                </p>
              </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ベンチプレスにリストラップは必要ですか？</h3>
              <p>
                全員に必要なわけではありません。握り方を直しても、重いセットで手首が反る・痛む人のための道具です。軽い重さで手首をまっすぐ保てているうちは要りません。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">初心者がリストラップを使うのはよくないですか？</h3>
              <p>
                よくないわけではありません。ただ、軽い重さで手首が反るなら、先に握り方を見直してください。握り方を直しても手首が反るなら、初心者でも使ってかまいません。軽い重さでも痛む・腫れるときは、道具より先に受診を考えてください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">手首が痛いままベンチプレスを続けてもいいですか？</h3>
              <p>
                痛みがあるときは、リストラップに頼って無理に続けないでください。その日は重さを落とすか、ベンチプレスを中止します。リストラップは手首の反りを防ぐ道具で、痛めた手首を治すものではありません。痛みが数日続く、腫れている、軽い重さでも痛むときは、整形外科で診てもらってください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">パワーグリップとの違いは？</h3>
              <p>
                リストラップは手首を固めて反りを防ぐ道具、パワーグリップは握力を補う道具です。押す種目（ベンチプレスなど）はリストラップ、引く種目（デッドリフトなど）はパワーグリップ、と分けて考えてください。
              </p>
            </section>

            <RelatedLinks slug="wrist-wrap" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ リストラップは、ベンチプレスで手首が反る・痛むようになったら使う。何kgからではなく、手首の反り方で決める</li>
                <li>▸ サインは「{SIGNS.map((s) => s.title).join("」「")}」</li>
                <li>▸ 買う前に握り方を見直す。バーは手のひらの付け根に乗せる</li>
                <li>▸ 手首の関節にかかる位置に巻き、セットが終わったらすぐゆるめる</li>
                <li>▸ 使うのは重いセットだけ。記録はリストラップあり・なしの条件をそろえて比べる</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/wrist-wrap"
          title="リストラップはいつから必要？ベンチプレスで手首が反る・痛むときの使い方と巻き方"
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
