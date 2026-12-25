import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import GearPick from "@/components/GearPick";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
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
  { title: "バーを持つと、手首が後ろに大きく反る", body: "手の甲側に折れて、バーが手のひらの上のほうに乗っている状態です" },
  { title: "ベンチプレスのあとに手首が痛む", body: "重い日のあとだけ痛むなら、重さに手首が負けているサインです" },
  { title: "挙げている途中でバーがぐらつく", body: "手首が安定しないと、左右の手でバーの高さがそろわなくなります" },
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
                結論から書くと、リストラップは<span className="font-bold">ベンチプレスで手首が後ろに反る・痛むようになったら</span>使い始める道具です。何kgからという線で決めるより、手首の反り方で決めます。
              </p>
              <p className="mt-2">
                ベルトは、スクワットやデッドリフトで腰を支える道具でした（「
                <Link href="/column/lifting-belt" className="text-orange-600 font-bold underline">
                  トレーニングベルトはいつから必要？
                </Link>
                」）。ベンチプレスで道具が助けになるのは、腰ではなく手首です。この記事では、リストラップが必要になるサインと、巻き方、使う場面を説明します。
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
                どれも、扱う重さが増えるほど出やすくなります。始めたばかりで軽い重さのうちは、手首が反らなければリストラップは要りません。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">買う前に、握り方を見直す</h2>
              <p>
                手首が反る原因は、リストラップがないことより、<span className="font-bold">バーの握り方</span>であることが多いです。バーを指の付け根のほうで握ると、重さで手首が後ろに倒れます。
              </p>
              <ul className="mt-2 space-y-2">
                <li>▸ バーは、手のひらの付け根（親指の付け根のふくらみのあたり）に乗せる</li>
                <li>▸ 横から見て、バー・手首・肘がなるべく一直線に並ぶようにする</li>
                <li>▸ 空のバーで握り方を確かめてから、重さを足す</li>
              </ul>
              <p className="mt-3">
                握り方を直しても手首が反る、痛むなら、そこでリストラップを使います。順番を逆にすると、リストラップで手首を固めたまま、握り方のくせが残ってしまいます。
                {bench && <>ベンチプレス全体のフォームのポイントは「{bench.formTips}」です。</>}
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">巻き方：手首の関節にかかるように</h2>
              <ol className="space-y-2">
                <li>
                  1. <span className="font-bold">親指の輪っかを通す</span>：多くのリストラップには親指に掛ける輪があります。輪を親指に掛けてから巻き始めます
                </li>
                <li>
                  2. <span className="font-bold">手首の関節にかかる位置に巻く</span>：手のひらの付け根と、腕の骨のつなぎ目をまたぐように巻きます。腕のほうに下がりすぎると、手首を支えられません
                </li>
                <li>
                  3. <span className="font-bold">引っ張りながら、ずらさずに重ねる</span>：きつめに巻くほど手首は固まりますが、指先がしびれるほど締めないでください
                </li>
                <li>
                  4. <span className="font-bold">巻き終わりを留めてから、親指を輪から外す</span>：輪を掛けたままだと、バーを握りにくくなります
                </li>
              </ol>
              <p className="mt-3">
                <span className="font-bold">セットが終わったら、すぐにゆるめます</span>。巻いたまま休憩すると、手が圧迫されたままになります。次のセットの直前に巻き直してください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">使うのは重いセットだけ</h2>
              <p>
                リストラップは、<span className="font-bold">メインの重いセットだけ</span>に使います。軽いアップセットでは外して、自分の手首で支える練習を続けてください。ベルトを重いセットだけに使う（「
                <Link href="/column/lifting-belt" className="text-orange-600 font-bold underline">
                  トレーニングベルトはいつから必要？
                </Link>
                」）のと同じ考え方です。
              </p>
              <p className="mt-2">
                記録を比べるときは、リストラップあり・なしの条件をそろえてください。条件が変わると、伸びたのか道具が変わっただけなのか分からなくなります（「
                <Link href="/column/big3-total" className="text-orange-600 font-bold underline">
                  BIG3合計◯kgはどのレベル？
                </Link>
                」のFAQと同じ考え方です）。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">ベンチプレス以外では？</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">ショルダープレス・ディップス</span>：手首に重さが乗る押す種目なので、手首が反るなら同じように使えます
                </li>
                <li>
                  ▸ <span className="font-bold">デッドリフト</span>：リストラップではなく、握力を補うパワーグリップの出番です（「
                  <Link href="/column/deadlift-grip" className="text-orange-600 font-bold underline">
                    デッドリフトで握力が足りない・持たないときの対処
                  </Link>
                  」）
                </li>
                <li>
                  ▸ <span className="font-bold">スクワット</span>：バーを担ぐときに手首が痛むなら、まず担ぐ位置と握る幅を見直してください。手首でバーを支えようとしている可能性があります
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">どれを選ぶ？</h2>
              <p>
                リストラップには、短いものと長いものがあります。短いものは手首を動かしやすく、長いものは何周も巻けるぶん固定が強くなります。初めての1本なら、紹介している商品の説明にある長さの目安を参考にしてください。
              </p>
              <GearPick
                placement="wrist-wrap-main"
                lead="ベンチプレスで手首が反るなら、まず1本。"
                productIds={[wrap.id]}
              />
            </section>

            {usesIt && (
              <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                <p className="font-bold text-orange-600 mb-2">
                  筆者（筋トレ歴15年・フィジーク大会入賞）から
                </p>
                <p className="text-xs leading-relaxed">
                  上で紹介しているリストラップは、筆者も使っているものです（
                  <Link href="/gear" className="text-orange-600 font-bold underline">
                    おすすめギアの一覧
                  </Link>
                  ）。
                  <br />
                  <br />
                  道具は、足りないところを補うために使うものです。手首が反っていないうちに巻いても、得られるものはあまりありません。まず握り方を整え、それでも手首が負けるようになったら、そのときが使い始めるタイミングです。
                </p>
              </section>
            )}

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">初心者がリストラップを使うのはよくないですか？</h3>
              <p>
                よくないわけではありません。ただ、軽い重さで手首が反るなら、先に握り方を見直してください。握り方を直しても痛むなら、初心者でも使ってかまいません。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">手首が痛いままベンチプレスを続けてもいいですか？</h3>
              <p>
                リストラップで痛みが消えないなら、続けないでください。痛みが続く、腫れている、軽い重さでも痛むときは、整形外科などで診てもらってください。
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
                <li>▸ 買う前に、バーを手のひらの付け根に乗せる握り方を見直す</li>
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
