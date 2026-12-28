import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR } from "@/lib/author";
import { findExerciseDetail } from "@/lib/exercises";

export const metadata = pageMetadata({
  title: "スクワット・ベンチプレス・デッドリフトのフォームを動画で確かめる方法｜撮る角度と見るところ - サクトレ",
  description:
    "BIG3のフォームは、スマホで撮って見返すのがいちばん確実です。スクワット・ベンチプレス・デッドリフトそれぞれで、どの角度から撮り、動画のどこを見ればいいかを種目別にまとめました。撮るときの置き場所とマナー、撮った動画の見方つき。",
  path: "/column/form-check-video",
});

type Check = { angle: string; points: string[] };

export default function FormCheckVideoPage() {
  const squat = findExerciseDetail("スクワット");
  const bench = findExerciseDetail("ベンチプレス");
  const dead = findExerciseDetail("デッドリフト");

  // 種目ごとの撮る角度と見るところ。見るところの文は exercises.ts から読む。
  const lifts: { name: string; checks: Check[] }[] = [
    {
      name: "スクワット",
      checks: [
        {
          angle: "真横から（腰の高さ）",
          points: [squat?.howTo[1], squat?.formTips].filter((v): v is string => Boolean(v)),
        },
        {
          angle: "正面から（少し離れて）",
          points: [squat?.muscleTips[1]].filter((v): v is string => Boolean(v)),
        },
      ],
    },
    {
      name: "ベンチプレス",
      checks: [
        {
          angle: "真横から（ベンチの高さ）",
          points: [bench?.muscleTips[0], bench?.muscleTips[1], bench?.formTips].filter((v): v is string =>
            Boolean(v),
          ),
        },
      ],
    },
    {
      name: "デッドリフト",
      checks: [
        {
          angle: "真横から（腰の高さ）",
          points: [dead?.formTips, dead?.muscleTips[0]].filter((v): v is string => Boolean(v)),
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            スクワット・ベンチプレス・デッドリフトのフォームを動画で確かめる方法｜撮る角度と見るところ
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、BIG3のフォームは<span className="font-bold">スマホで真横から撮って、見るところを1〜2か所に絞って見返す</span>のがいちばん確実です。自分では「しゃがめている」「背中はまっすぐ」と思っていても、動画で見ると違っていることはよくあります。
              </p>
              <p className="mt-2">
                この記事では、スクワット・ベンチプレス・デッドリフトそれぞれで、どの角度から撮り、動画のどこを見ればいいかを説明します。見るところの文は、サクトレの種目解説と同じものです。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">撮る前の準備</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">基本は真横から</span>：深さ、背中の丸まり、バーの通り道は、横から見ないと分かりません。正面からは、膝の向きなど左右の動きを見るときだけで十分です
                </li>
                <li>
                  ▸ <span className="font-bold">カメラの高さは、腰かベンチくらい</span>：見下ろす角度や見上げる角度で撮ると、深さや角度が実際と違って見えます
                </li>
                <li>
                  ▸ <span className="font-bold">全身とバーが最後まで入る距離で</span>：しゃがんだとき・立ち上がったときに、頭や足が切れないか、1回目の前に確かめます
                </li>
                <li>
                  ▸ <span className="font-bold">スマホは通路をふさがない場所に置く</span>：床やベンチの端、壁際など、ほかの人が通らない場所に置きます。スマホ用の小さな三脚があると置き場所に困りません
                </li>
              </ul>
              <p className="mt-3">
                ジムによっては撮影のルールがあります。始める前に確かめて、<span className="font-bold">ほかの利用者が映り込まないように</span>向きを選んでください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">種目別：撮る角度と見るところ</h2>
              {lifts.map((lift) => (
                <div key={lift.name} className="mt-4">
                  <h3 className="font-bold text-gray-800 mb-2">{lift.name}</h3>
                  {lift.checks.map((c) => (
                    <div key={c.angle} className="mt-2">
                      <p className="font-bold text-gray-700">撮る角度：{c.angle}</p>
                      <ul className="mt-1 space-y-1">
                        {c.points.map((p) => (
                          <li key={p}>▸ {p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
              <p className="mt-4">
                スクワットの深さの呼び方（フル・パラレル・ハーフ）は「
                <Link href="/column/squat-average" className="text-orange-600 font-bold underline">
                  スクワットの平均は何kg？
                </Link>
                」にまとめています。サクトレの重さの目安は、太ももが床と平行になるまでしゃがむ深さが前提です。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">撮った動画の見方</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">1回目と最後の回を比べる</span>：フォームが崩れるのは、疲れてきた後半です。同じセットの1回目と最後の回を並べると、どこが崩れたかが分かります（「<Link href="/column/plateau" className="text-orange-600 font-bold underline">停滞期の抜け方</Link>」と同じ見方です）
                </li>
                <li>
                  ▸ <span className="font-bold">スロー再生と一時停止を使う</span>：いちばん深くしゃがんだところ、バーが胸に付いたところ、床から離れる瞬間で止めて見ます
                </li>
                <li>
                  ▸ <span className="font-bold">見るところは1回に1〜2か所</span>：全部を一度に直そうとすると、どれも直りません。上の一覧から、気になるところを1つ選んで見てください
                </li>
                <li>
                  ▸ <span className="font-bold">前回の動画と並べて見る</span>：同じ角度・同じ場所で撮っておくと、重さが増えても形が保てているかを比べられます
                </li>
              </ul>
              <p className="mt-3">
                動画で形が崩れていた回は、記録の回数に数えません（「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量の決め方
                </Link>
                」と同じ数え方です）。崩れた回が多いなら、重さを一段落として形を整えてから、また上げてください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">撮影より安全が先</h2>
              <p>
                撮影に気を取られて、安全の準備を飛ばさないでください。重いセットを撮るときも、セーフティバーの高さは先に合わせておきます（「
                <Link href="/column/power-rack" className="text-orange-600 font-bold underline">
                  パワーラックの使い方
                </Link>
                」）。録画ボタンを押したら、セットが終わるまでスマホのことは忘れて大丈夫です。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（{AUTHOR.credentials.slice(0, 2).join("・")}）から
              </p>
              <p className="text-xs leading-relaxed">
                フォームを直すとき、いちばん頼りにならないのは自分の感覚です。鏡は正面しか映らず、横からの形は見えません。動画なら、深さも背中の形も、あとからゆっくり確かめられます。
                <br />
                <br />
                毎回撮る必要はありません。重さを上げた日の最後のセットだけ撮っておけば、形が保てているかどうかは十分に分かります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">毎回撮ったほうがいいですか？</h3>
              <p>
                毎回でなくてかまいません。重さを上げた日や、フォームを直している最中の日の、最後のセットを撮れば十分です。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">正面と横、どちらから撮ればいいですか？</h3>
              <p>
                まずは横からです。深さ・背中・バーの通り道は横からしか分かりません。スクワットで膝が内側に入っていないかを見たいときだけ、正面からも撮ってください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">鏡で見ながらやるのではだめですか？</h3>
              <p>
                鏡は正面の形しか見えず、横を向いて確かめようとすると、首や体がねじれてフォームが崩れます。セット中は前を向いて、形の確認はあとで動画で行うほうが安全です。
              </p>
            </section>

            <RelatedLinks slug="form-check-video" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ BIG3のフォームは、スマホで真横から撮って見返す</li>
                <li>▸ カメラは腰かベンチの高さに置き、全身とバーが最後まで入る距離で撮る</li>
                <li>▸ 最後のセットの1回目と最後の回を比べる。スロー再生で、見るところを1〜2か所に絞る</li>
                <li>▸ 形が崩れた回は記録に数えず、重さを一段落として整える</li>
                <li>▸ 撮影のルールと周りの人に配慮し、セーフティバーの準備を先に済ませる</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/form-check-video"
          title="スクワット・ベンチプレス・デッドリフトのフォームを動画で確かめる方法｜撮る角度と見るところ"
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
