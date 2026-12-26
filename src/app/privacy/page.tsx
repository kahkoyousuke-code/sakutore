import Link from "next/link";
import { AMAZON_ASSOCIATE_STATEMENT } from "@/lib/gear";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "プライバシーポリシー - サクトレ",
  description:
    "サクトレのプライバシーポリシー。個人情報の取り扱い、アクセス解析、広告配信についてご案内します。",
  path: "/privacy",
  type: "website",
});

export default function PrivacyPage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-xl font-bold text-gray-800 mb-6">
            プライバシーポリシー
          </h1>

          <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
            <section>
              <h2 className="font-bold text-gray-800 mb-2">広告配信について</h2>
              <p>
                当サービスでは、第三者配信の広告サービス「Google
                AdSense」を利用しています。Google
                AdSenseは、ユーザーの興味に基づいた広告を表示するために、Cookie（クッキー）を使用することがあります。
              </p>
              <p className="mt-2">
                Google
                AdSenseの詳細については、Google公式サイトをご確認ください。ユーザーは、Google広告設定ページよりパーソナライズ広告を無効にすることができます。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">
                アフィリエイト広告について
              </h2>
              <p>
                当サービスは、Amazonアソシエイト・プログラムと、アフィリエイトサービス「A8.net」に参加しています。サイト内の商品・サービスのリンクから購入や申し込みがあると、運営者が報酬を受け取ることがあります。
              </p>
              <p className="mt-2">{AMAZON_ASSOCIATE_STATEMENT}</p>
              <p className="mt-2">
                リンクをクリックすると、Amazon、A8.net、リンク先の事業者が、成果の計測のためにCookieを使用することがあります。商品やサービスの内容・価格は、リンク先の公式サイトでご確認ください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">
                Cookieの使用について
              </h2>
              <p>
                当サービスでは、広告配信、アクセス解析、アフィリエイトの成果計測のためにCookieを使用する場合があります。Cookieはブラウザの設定で無効にできますが、一部の機能が正しく動作しなくなることがあります。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">
                アクセス解析について
              </h2>
              <p>
                当サービスでは、サービス改善のためにアクセス解析ツール「Googleアナリティクス」を利用しています。Googleアナリティクスはトラフィックデータの収集のためにCookieを使用しますが、このデータは匿名で収集されており、個人を特定するものではありません。
              </p>
              <p className="mt-2">
                この機能はCookieを無効にすることで収集を拒否できます。Googleアナリティクスの利用規約およびプライバシーポリシーについては、Google公式サイトをご確認ください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">
                個人情報の取り扱いについて
              </h2>
              <p>
                当サービスでは、ユーザーの個人情報（氏名、メールアドレス等）を収集することはありません。質問への回答内容はトレーニングメニュー生成のためにのみ使用され、サーバーに保存されることはありません。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">運営者・お問い合わせ</h2>
              <p>
                当サービスは個人が運営しています。運営者の詳細は
                <Link
                  href="/about"
                  className="text-orange-500 font-semibold hover:text-orange-600 transition-colors"
                >
                  運営者情報
                </Link>
                をご覧ください。
              </p>
              <p className="mt-2">
                本ポリシーに関するお問い合わせは{" "}
                <a
                  href="mailto:sakutore.contact@gmail.com"
                  className="text-orange-500 font-semibold hover:text-orange-600 transition-colors"
                >
                  sakutore.contact@gmail.com
                </a>{" "}
                までご連絡ください。
              </p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">
                プライバシーポリシーの変更
              </h2>
              <p>
                当サービスは、必要に応じて本プライバシーポリシーの内容を変更することがあります。変更後のプライバシーポリシーは、本ページに掲載した時点から効力を生じるものとします。
              </p>
            </section>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="text-orange-500 font-bold hover:text-orange-600 transition-colors text-sm"
          >
            トップに戻る
          </Link>
        </div>
      </div>
    </main>
  );
}
