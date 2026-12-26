const RIZAP_A8_URL = "https://px.a8.net/svt/ejp?a8mat=2NIA6D+5B4CWQ+3D3Q+62MDE";

/**
 * コラム本文と診断結果ページで共用するRIZAP（A8）アフィリエイトCTA。
 * lead にページごとの導線文を渡して文脈マッチさせる。
 *
 * Copy rules from RIZAP's affiliate guideline (2026-11):
 * - use the word "無料" once per page at most, and only here in the offer part
 * - no absolute claims ("確実に", "最短で"); "結果にコミット" needs the ® mark
 * - explain at least two of RIZAP's own strengths
 * - pages using this component must also show PrNotice at the top
 */
export default function RizapCta({ lead }: { lead: string }) {
  return (
    <div className="my-6 rounded-2xl overflow-hidden shadow-lg border-2 border-red-400 bg-gradient-to-br from-red-50 to-orange-50">
      <div className="bg-red-500 px-4 py-2 text-center">
        <p className="text-white text-xs font-bold tracking-wide">💪 一人で続ける自信がない方へ</p>
      </div>
      <div className="px-6 py-5">
        <p className="text-gray-800 font-bold text-base mb-4 text-center">{lead}</p>
        <p className="text-gray-700 font-bold text-sm mb-2">RIZAP（ライザップ）の特徴</p>
        <ul className="space-y-2 text-gray-600 text-sm mb-5">
          <li>
            <span className="font-bold text-gray-800">専属トレーナーのマンツーマン指導</span>
            ：年齢や体型、生活習慣に合わせてプログラムを組み、食事の指導もあります。「何をどれだけやればいいか」を一人で決めなくていいので、迷って止まりがちな人に向いています。
          </li>
          <li>
            <span className="font-bold text-gray-800">全店舗が完全個室</span>
            ：周りの目を気にせず、フォームの練習に集中できます。人の多いジムが苦手な人も通いやすい環境です。
          </li>
        </ul>
        <a
          href={RIZAP_A8_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="block w-full py-4 px-6 rounded-xl bg-red-500 text-white text-center font-bold text-sm hover:bg-red-600 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
        >
          RIZAPの無料カウンセリングへ →
        </a>
        <p className="text-gray-500 text-xs mt-3 text-center">※ アフィリエイト広告のリンクです。特徴は公式情報をもとにまとめたもので、筆者の利用体験ではありません。</p>
      </div>
    </div>
  );
}
