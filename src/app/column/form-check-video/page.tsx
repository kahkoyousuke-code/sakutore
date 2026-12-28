import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";
import { pageMetadata } from "@/lib/metadata";
import AuthorBox from "@/components/AuthorBox";
import RelatedLinks from "@/components/RelatedLinks";
import { AUTHOR, AUTHOR_LIFTS } from "@/lib/author";
import { findExerciseDetail } from "@/lib/exercises";

export const metadata = pageMetadata({
  title: "スクワット・ベンチプレスのフォームチェック｜動画の撮影角度と見るところ【デッドリフトも】 - サクトレ",
  description:
    "BIG3のフォームチェックは、スマホで撮って見返すのが確実です。スクワット・ベンチプレス・デッドリフトそれぞれで、どの角度から撮り、動画を止めたときに何を見ればいいかを、チェックの問いの形でまとめました。カメラの高さと置き場所、撮った動画の見方つき。",
  path: "/column/form-check-video",
});

type View = { angle: string; questions: string[] };
type Lift = { name: string; views: View[]; form?: string };

export default function FormCheckVideoPage() {
  const squat = findExerciseDetail("スクワット");
  const bench = findExerciseDetail("ベンチプレス");
  const dead = findExerciseDetail("デッドリフト");

  // 角度ごとの「チェックの問い」は、その角度の動画で見て分かることだけにする。
  // 正しい形の説明は exercises.ts の文を添える。
  const lifts: Lift[] = [
    {
      name: "スクワット",
      views: [
        {
          angle: "真横から（腰の高さ）",
          questions: [
            "いちばん深いところで、股関節が膝と同じ高さまで下りているか",
            "かかとが浮いていないか",
            "腰が丸まっていないか",
            "立ち上がるとき、お尻だけが先に上がっていないか",
          ],
        },
        {
          angle: "正面から（少し離れて）",
          questions: ["膝がつま先より内側に入っていないか", "バーが左右に傾いていないか"],
        },
      ],
      form: squat?.formTips,
    },
    {
      name: "ベンチプレス",
      views: [
        {
          angle: "真横から（ベンチの高さ。ラックの柱でバーが隠れるなら頭側へ少しずらす）",
          questions: [
            "バーが毎回同じ位置（胸のいちばん高いところ）に付いているか",
            "バーが胸に付いたとき、前腕が床と垂直か",
            "お尻がベンチから浮いていないか",
            "足裏が床に付いたままか",
          ],
        },
      ],
      form: bench?.formTips,
    },
    {
      name: "デッドリフト",
      views: [
        {
          angle: "真横から（腰の高さ）",
          questions: ["背中が丸まっていないか", "バーがすねから離れていないか", "立ち上がりきったとき、腰を反らしすぎていないか"],
        },
      ],
      form: dead?.formTips,
    },
  ];

  return (
    <main className="min-h-screen flex flex-col items-center px-3 md:px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg px-5 py-6 md:p-6 mb-6">
          <p className="text-xs text-orange-500 font-bold mb-2">コラム</p>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
            スクワット・ベンチプレスのフォームチェック｜動画の撮影角度と見るところ【デッドリフトも】
          </h1>

          <div className="column-body space-y-8 text-base text-gray-700">
            <section>
              <p>
                結論から書くと、BIG3のフォームチェックは<span className="font-bold">スマホで真横から撮って、見るところを1〜2か所に絞って見返す</span>のが確実です。自分では「しゃがめている」「背中はまっすぐ」と思っていても、動画で見ると違っていることはよくあります。
              </p>
              <p className="mt-2">
                この記事では、スクワット・ベンチプレス・デッドリフトそれぞれで、どの角度から撮り、動画を止めたときに何を見ればいいかを、チェックの問いの形で紹介します。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">撮る前の準備</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">基本は真横から</span>：深さ・背中の丸まり・バーの通り道は、横から見るのがいちばん分かりやすいです。正面からの動画は、膝の向きやバーの傾きなど、左右の動きを見るときに使います
                </li>
                <li>
                  ▸ <span className="font-bold">カメラの高さは、腰かベンチくらい</span>：上から見下ろしたり下から見上げたりして撮ると、深さや角度が実際と違って見えます
                </li>
                <li>
                  ▸ <span className="font-bold">全身とバーが最後まで入る距離で</span>：しゃがんだとき・立ち上がったときに頭や足が画面から切れないか、セットを始める前に確かめます。ラックの柱やプレートで体が隠れるときは、スマホを少し斜め前にずらして撮ります
                </li>
                <li>
                  ▸ <span className="font-bold">スマホは通路をふさがない場所に、高さを出して置く</span>：ベンチの上や、壁際に積んだプレートの上など、ほかの人が通らない場所に置きます。床にじかに置くと見上げる角度になるので避けます。スマホ用の小さな三脚があると、高さにも置き場所にも困りません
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
                  {lift.views.map((v) => (
                    <div key={v.angle} className="mt-2">
                      <p className="font-bold text-gray-700">撮る角度：{v.angle}</p>
                      <ul className="mt-1 space-y-1">
                        {v.questions.map((q) => (
                          <li key={q}>▸ {q}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {lift.form && <p className="mt-2 text-sm text-gray-500">正しい形のポイント：{lift.form}</p>}
                </div>
              ))}
              <p className="mt-4">
                スクワットの深さの呼び方（フル・パラレル・ハーフ）は「
                <Link href="/column/squat-average" className="text-orange-600 font-bold underline">
                  スクワットの平均は何kg？
                </Link>
                」の図で見られます。サクトレの重さの目安は、股関節が膝と同じ高さまで下りる深さ（パラレル）を前提にしています。デッドリフトで腰が丸まるときの直し方は「
                <Link href="/column/back-pain" className="text-orange-600 font-bold underline">
                  筋トレで腰が痛いときは休む？
                </Link>
                」にあります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">撮った動画の見方</h2>
              <ul className="space-y-2">
                <li>
                  ▸ <span className="font-bold">1回目と最後の回を比べる</span>：フォームが崩れやすいのは、疲れてきた後半です。同じセットの1回目と最後の回を並べると、どこが崩れたかが分かります（「
                  <Link href="/column/plateau" className="text-orange-600 font-bold underline">
                    停滞期の抜け方
                  </Link>
                  」と同じ見方です）
                </li>
                <li>
                  ▸ <span className="font-bold">スロー再生と一時停止を使う</span>：いちばん深くしゃがんだところ、バーが胸に付いたところ、バーが床から離れる瞬間で止めて見ます
                </li>
                <li>
                  ▸ <span className="font-bold">見るところは1回に1〜2か所</span>：全部を一度に直そうとすると、どれも直りません。上の問いから、気になるものを1〜2個選んで見てください
                </li>
                <li>
                  ▸ <span className="font-bold">前回の動画と並べて見る</span>：同じ角度・同じ場所で撮っておくと、重さが増えても形が保てているかを比べられます
                </li>
                <li>
                  ▸ <span className="font-bold">バーが遅くなる位置も見る</span>：フォームが安定しているなら、バーがいちばん遅くなる位置が、BIG3以外にやる種目（補助種目）を選ぶ手がかりになります（「
                  <Link href="/column/big3-accessory" className="text-orange-600 font-bold underline">
                    BIG3以外に何をやる？
                  </Link>
                  」）
                </li>
              </ul>
              <p className="mt-3">
                動画で形が崩れていた回は、記録の回数に数えません（「
                <Link href="/column/sets-and-reps" className="text-orange-600 font-bold underline">
                  5×5・3×10の重量の決め方
                </Link>
                」と同じ数え方です）。崩れた回が多いなら、重さを少し下げて形を整えてから、また上げてください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">撮影より安全が先</h2>
              <p>
                撮影に気を取られて、安全の準備を飛ばさないでください。重いセットを撮るときも、ベンチプレスとスクワットは<span className="font-bold">セーフティバーを正しい高さに合わせるか、補助者についてもらってから</span>始めます（高さは「
                <Link href="/column/power-rack" className="text-orange-600 font-bold underline">
                  パワーラックの使い方
                </Link>
                」、補助の頼み方は「
                <Link href="/column/bench-spotter" className="text-orange-600 font-bold underline">
                  ベンチプレスの補助のやり方と頼み方
                </Link>
                」）。録画ボタンを押したら、セットが終わるまでスマホのことは忘れて大丈夫です。
              </p>
            </section>

            <section className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <p className="font-bold text-orange-600 mb-2">
                筆者（{AUTHOR.credentials.slice(0, 2).join("・")}）から
              </p>
              <p className="text-xs leading-relaxed">
                私のスクワットの自己ベストは{AUTHOR_LIFTS.squat}kgで、ベンチプレスと同じ重さです。BIG3のバランスで見ると、スクワットは軽めの種目です。こういう種目ほど、重さを足す前に形を確かめる価値があります。フォームを直すとき、いちばん頼りにならないのは自分の感覚です。動画なら、深さも背中の形もあとからゆっくり確かめられます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">よくある質問</h2>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">毎回撮ったほうがいいですか？</h3>
              <p>
                毎回でなくてかまいません。重さを上げた日や、フォームを直している途中の日に、最後のセットだけ撮れば十分です。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">正面と横、どちらから撮ればいいですか？</h3>
              <p>
                まずは横からです。深さ・背中の丸まり・バーの通り道は、横から見るといちばん分かりやすいためです。スクワットで膝が内側に入っていないか、バーが左右に傾いていないかを見たいときは、正面からも撮ってください。
              </p>
              <h3 className="font-bold text-gray-800 mt-5 mb-2">鏡で見ながらやるのではだめですか？</h3>
              <p>
                鏡で見られるのは、ほぼ正面だけです。セット中に横の形を確かめようとすると、首や体がねじれてフォームが崩れます。正面は鏡で、横は動画で、と使い分けてください。
              </p>
            </section>

            <RelatedLinks slug="form-check-video" />

            <section>
              <h2 className="font-bold text-orange-500 text-lg mb-3">まとめ</h2>
              <ul className="space-y-2">
                <li>▸ BIG3のフォームチェックは、スマホで真横から撮って見返す。左右の動きは正面から</li>
                <li>▸ カメラは腰かベンチの高さに置き、全身とバーが最後まで入る距離で撮る。床にじかに置かない</li>
                <li>▸ 同じセットの1回目と最後の回を比べる。スロー再生で、見る問いを1〜2個に絞る</li>
                <li>▸ 形が崩れた回は記録に数えず、重さを少し下げて整える</li>
                <li>▸ 撮影のルールを守り、周りの人に配慮して、セーフティバーか補助者の準備を先に済ませる</li>
              </ul>
            </section>
          </div>
        </div>

        <ShareButtons
          url="https://sakutore.jp/column/form-check-video"
          title="スクワット・ベンチプレスのフォームチェック｜動画の撮影角度と見るところ【デッドリフトも】"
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
