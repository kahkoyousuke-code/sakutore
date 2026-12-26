import { pageMetadata } from "@/lib/metadata";
import { estimate1RM } from "@/lib/strengthStandards";

export const metadata = pageMetadata({
  title: "RM換算表と1RM計算機 | ベンチプレス・スクワット・デッドリフト対応",
  description: `ベンチプレス80kgを10回なら、1RM（MAX）は約${Math.round(estimate1RM(80, 10))}kg。重量40〜140kg×2〜10回からすぐ引ける換算表と、入力するだけの計算機です。1RMから各回数の重量を出す早見表つき。スクワット・デッドリフトにも使えます。`,
  path: "/rm-calculator",
  type: "website",
});

export default function RmCalculatorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
