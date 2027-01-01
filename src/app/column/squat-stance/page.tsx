import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR, AUTHOR_LIFTS } from "@/lib/author";
import { findExerciseDetail } from "@/lib/exercises";

export const metadata = pageMetadata({
  title: "スクワットの足幅とつま先の向きの決め方｜肩幅から始めて、しゃがんで合わせる3ステップ - サクトレ",
  description:
    "スクワットの足幅は、肩幅・つま先やや外から始めて、実際にしゃがみながら自分に合う位置へ少しずつ調整します。しゃがめない・かかとが浮く・膝が内に入るなど、困りごと別の直し方と、決めた足幅を毎回そろえる理由をまとめました。",
  path: "/column/squat-stance",
});

// 困りごと別の足幅・つま先の直し方。
const FIXES = [
  {
    problem: "深くしゃがめない・かかとが浮く",
    fix: "足幅を少し広げ、つま先をもう少し外へ向ける",
  },
  {
    problem: "膝が内側に入る",
    fix: "膝をつま先と同じ方向へ押し開く。広げすぎていたら少し戻す",
  },
  {
    problem: "前ももばかり疲れて、お尻に効かない",
    fix: "肩幅よりやや広くし、つま先を少し外へ",
  },
  {
    problem: "広げたら、しゃがむ途中で足首や股関節がつらい",
    fix: "広げすぎ。肩幅に近づけて、つま先の向きを合わせ直す",
  },
];

export default function SquatStancePage() {
  const squat = findExerciseDetail("スクワット");

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            スクワットの足幅とつま先の向きの決め方｜肩幅から始めて、しゃがんで合わせる3ステップ
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、スクワットの足幅は<span className="font-bold">肩幅・つま先やや外から始めて、実際にしゃがみながら合わせる</span>のがいちばん確実です。体の大きさや股関節の動きは人によって違うので、全員に合う「正解の足幅」はありません。
              </p>
              <p className="mt-2">
                この記事では、バーベルを担ぐスクワットを例に、足幅とつま先の向きを決める3つのステップと、困りごと別の直し方を説明します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">足幅を決める3ステップ</h2>
              <ol className="space-y-3">
                <li>
                  1. <span className="font-bold">肩幅・つま先やや外で立つ</span>：ここが出発点です。
                  {squat && <>サクトレの種目解説でも「{squat.howTo[0]}」としています。</>}
                </li>
                <li>
                  2. <span className="font-bold">空のバーか自分の体重だけで、深くしゃがんでみる</span>：股関節が膝と同じ高さまで下りるか、かかとが床に付いたままか、膝がつま先と同じ方向を向いているかを確かめます
                </li>
                <li>
                  3. <span className="font-bold">合わなければ、足幅とつま先を少しずつ変えて、もう一度しゃがむ</span>：一度に大きく変えず、足半分くらいずつ動かして、しゃがみやすい位置を探します
                </li>
              </ol>
              {squat && (
                <p className="mt-3">
                  しゃがむときのフォームの基本は「{squat.formTips}」です。足幅が合っていると、この形を保ったまま深くしゃがめます。
                </p>
              )}
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">困りごと別の直し方</h2>
              <div className="overflow-x-auto -mx-2 px-2">
                <table className="w-full text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-50">
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">困りごと</th>
                      <th className="border border-gray-200 px-2 py-2 text-left font-bold text-gray-700">直し方</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FIXES.map((f) => (
                      <tr key={f.problem}>
                        <td className="border border-gray-200 px-2 py-2 font-bold text-gray-800">{f.problem}</td>
                        <td className="border border-gray-200 px-2 py-2 text-gray-700">{f.fix}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3">
                お尻に効かせたいときに足幅を少し広げるのは、「
                <Link href="/column/hip-training" className="text-orange-600 font-bold underline">
                  お尻を鍛える筋トレ
                </Link>
                」と同じ考え方です。ただし、広げるほど良いわけではありません。深くしゃがめて、膝とつま先の向きがそろう範囲で選んでください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">膝とつま先は、同じ方向にそろえる</h2>
              <p>
                足幅より大事なのが、<span className="font-bold">膝とつま先の向きをそろえること</span>です。
                {squat && <>種目解説のポイントは「{squat.muscleTips[1]}」です。</>}
                つま先を外に向けたら、膝も同じだけ外へ向けてしゃがみます。
              </p>
              <p className="mt-2">
                膝が内側に入っているかは、自分では気づきにくいものです。正面からスマホで撮ると分かります（「
                <Link href="/column/form-check-video" className="text-orange-600 font-bold underline">
                  フォームを動画で確かめる方法
                </Link>
                」）。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">決めた足幅は、毎回そろえる</h2>
              <p>
                足幅が変わると、しゃがむ深さも、扱える重さも変わります。記録を比べるためにも、<span className="font-bold">一度決めた足幅は毎回同じにしてください</span>。床の目印やラックの柱との位置関係で覚えておくと、毎回そろえやすくなります。
              </p>
              <p className="mt-2">
                記録の比べ方は「
                <Link href="/column/training-log" className="text-orange-600 font-bold underline">
                  筋トレの記録のつけ方
                </Link>
                」にまとめています。足幅が決まったら、重さの目安は「
                <Link href="/column/squat-average" className="text-orange-600 font-bold underline">
                  スクワットの平均は何kg？
                </Link>
                」で確かめられます。重いセットの前には、セーフティバーの高さを合わせておいてください（「
                <Link href="/column/power-rack" className="text-orange-600 font-bold underline">
                  パワーラックの使い方
                </Link>
                」）。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（{AUTHOR.credentials.slice(0, 2).join("・")}）から
              </p>
              <p className="text-xs leading-relaxed">
                私のスクワットの自己ベストは{AUTHOR_LIFTS.squat}kgです。重さの話になりがちなスクワットですが、その数字を比べられるのは、足幅と深さが毎回同じだからです。足幅を変えた日の記録は、別の種目だと思って比べないほうが、自分の伸びを正しく読めます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">膝がつま先より前に出てはいけないのですか？</h3>
              <p>
                深くしゃがむと、膝がつま先より少し前に出るのは自然な動きです。気をつけたいのは、膝だけが前に出てかかとが浮くことと、膝が内側に入ることです。かかとを床に付けたまま、膝とつま先の向きをそろえてしゃがめていれば問題ありません。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">ワイドスクワットとは違うのですか？</h3>
              <p>
                ワイドスクワットは、肩幅よりかなり広く足を開いて、お尻や内ももを狙うやり方です。この記事で扱っているのは、ふだんのバーベルスクワットの足幅で、重さを伸ばしていく基本の形です。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">足幅を変えたら、重さも変わりますか？</h3>
              <p>
                変わることがあります。足幅やしゃがむ深さが違う記録は、同じ条件の記録とは比べないでください。足幅を変えた直後は、少し軽い重さでフォームを確かめてから、重さを戻します。
              </p>
            </section>

            <RelatedLinks slug="squat-stance" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ スクワットの足幅は、肩幅・つま先やや外から始める</li>
                <li>▸ 空のバーか自重で深くしゃがみ、足半分くらいずつ動かして合わせる</li>
                <li>▸ 足幅より大事なのは、膝とつま先の向きをそろえること</li>
                <li>▸ お尻に効かせたいなら少し広め。ただし深くしゃがめる範囲で</li>
                <li>▸ 決めた足幅は毎回そろえる。足幅が違う記録は比べない</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/squat-stance"
          title="スクワットの足幅とつま先の向きの決め方｜肩幅から始めて、しゃがんで合わせる3ステップ"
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
