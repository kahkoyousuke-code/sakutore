import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { COLUMN_CATEGORIES } from "@/lib/columns";

export const metadata = pageMetadata({
  title: "筋トレコラム - サクトレ",
  description:
    "筋トレ初心者から中級者に向けたコラム記事。トレーニングの基礎知識、栄養、休息、ストレッチなど、筋トレに役立つ情報をわかりやすく解説します。",
  path: "/column",
  type: "website",
});

const categories = COLUMN_CATEGORIES;

// "Start here" picks: one entry point per reader type. Titles come from `categories`.
const startHere = [
  { href: "/column/beginner-guide", label: "これから筋トレを始める人" },
  { href: "/column/strength-standards", label: "今の重量がどのレベルか知りたい人" },
  { href: "/column/women-muscle-slim", label: "女性・ダイエット目的の人" },
];

const allArticles = categories.flatMap((category) => category.articles);
const startHereArticles = startHere.map((pick) => {
  const article = allArticles.find((a) => a.href === pick.href);
  if (!article) throw new Error(`startHere: ${pick.href} is not in categories`);
  return { ...pick, title: article.title };
});

export default function ColumnPage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md md:max-w-2xl w-full animate-slideUp">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-xl font-bold text-gray-800 mb-2">
            筋トレコラム
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            筋トレに役立つ知識をわかりやすく解説します。
          </p>

          <section className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6">
            <h2 className="text-sm font-bold text-orange-600 mb-3">
              📌 まずはこの3本
            </h2>
            <ol className="space-y-2">
              {startHereArticles.map((article, i) => (
                <li key={article.href}>
                  <Link
                    href={article.href}
                    className="flex gap-3 bg-white rounded-lg p-3 hover:bg-orange-100 transition-colors"
                  >
                    <span className="flex-none w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-xs text-orange-600 mb-0.5">
                        {article.label}
                      </span>
                      <span className="block font-bold text-gray-800 text-sm">
                        {article.title}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <div className="space-y-6">
            {categories.map((category) => (
              <section key={category.name}>
                <h2 className="text-sm font-bold text-orange-500 mb-3">
                  {category.name}
                </h2>
                <div className="space-y-3">
                  {category.articles.map((article) => (
                    <Link
                      key={article.href}
                      href={article.href}
                      className="block border border-gray-100 rounded-xl p-4 hover:bg-gray-50 transition-colors"
                    >
                      <p className="font-bold text-gray-800 text-sm mb-1">
                        {article.title}
                      </p>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {article.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="text-center space-y-3">
          <Link
            href="/questions"
            className="inline-block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-2xl transition-all duration-200 hover:shadow-lg"
          >
            さっそくメニューを作る
          </Link>
          <div>
            <Link
              href="/"
              className="text-orange-500 font-bold hover:text-orange-600 transition-colors text-sm"
            >
              トップに戻る
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
