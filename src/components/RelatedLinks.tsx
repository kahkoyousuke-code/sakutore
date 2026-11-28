import Link from "next/link";
import { relatedLinks } from "@/lib/relatedLinks";

/**
 * 「合わせて読みたい」。記事本文の途中（まとめの直前）に置く。
 * クリックは GoogleAnalytics.tsx が data-related-from を見て related_click で数える。
 */
export default function RelatedLinks({ slug }: { slug: string }) {
  const links = relatedLinks(slug);
  return (
    <aside
      data-related-from={`/column/${slug}`}
      className="rounded-xl border border-orange-200 bg-orange-50 p-4"
    >
      <p className="text-sm font-bold text-orange-600 mb-3">📖 合わせて読みたい</p>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block bg-white rounded-lg p-3 hover:bg-orange-100 transition-colors"
            >
              <span className="block font-bold text-gray-800 text-sm leading-snug">
                {link.title}
              </span>
              <span className="block text-xs text-gray-500 leading-relaxed mt-1">
                {link.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
