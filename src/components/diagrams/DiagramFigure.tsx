import type { ReactNode } from "react";

type Props = {
  /** Short heading shown above the diagram. */
  title: string;
  /** Plain-text summary for screen readers (what the diagram shows). */
  label: string;
  /** One-line note below the diagram (source, assumptions). */
  caption?: ReactNode;
  children: ReactNode;
};

// Shared frame for all article diagrams so they look the same across columns.
export default function DiagramFigure({ title, label, caption, children }: Props) {
  return (
    // On phones the figure spans the full width of the article card (-mx-5 cancels the card's px-5)
    // and the drawing itself drops the side padding, so a 360-wide viewBox is shown at close to
    // 1:1 and 12px text stays readable. From md up it is a normal inset box.
    <figure
      className="my-4 -mx-5 border-y border-orange-100 bg-orange-50/40 p-3 md:mx-0 md:rounded-xl md:border md:p-4"
      role="img"
      aria-label={label}
    >
      <p className="mb-2 text-xs md:text-sm font-bold text-gray-700">{title}</p>
      <div className="-mx-3 md:mx-0">{children}</div>
      {caption && (
        <figcaption className="mt-2 text-xs text-gray-500 leading-relaxed">{caption}</figcaption>
      )}
    </figure>
  );
}
