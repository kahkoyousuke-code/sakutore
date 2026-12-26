/**
 * Ad disclosure shown at the top of pages that carry a RIZAP (A8) link.
 * A8 requires it where readers notice it first, e.g. above the article body.
 */
export default function PrNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs text-gray-600 bg-gray-100 rounded px-3 py-2 ${className}`}>
      【PR】本ページはプロモーションを含みます
    </p>
  );
}
