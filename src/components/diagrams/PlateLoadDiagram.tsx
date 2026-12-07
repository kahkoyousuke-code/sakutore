import { PLATE_SIZES } from "@/lib/strengthStandards";

const GRAY_700 = "#374151";
const GRAY_500 = "#6b7280";
const GRAY_300 = "#d1d5db";
const ORANGE_500 = "#f97316";
const ORANGE_300 = "#fdba74";

const W = 360;
const H = 222;
const CY = 92;
const SLEEVE_X = 210; // where the right sleeve (plate side) starts
const PLATE_W = 14;
const GAP = 2;

type Props = {
  /** Plates on ONE side, heaviest first (inner to outer). */
  plates: number[];
  barKg: number;
  totalKg: number;
};

// Half of a barbell seen from the front: the bar on the left, plates stacked on the
// right sleeve from heavy (inner) to light (outer). Plate height follows its weight.
export default function PlateLoadDiagram({ plates, barKg, totalKg }: Props) {
  const maxH = 130;
  const heightFor = (kg: number) => Math.max(36, (maxH * Math.sqrt(kg)) / Math.sqrt(Math.max(...PLATE_SIZES)));
  const perSide = plates.reduce((a, b) => a + b, 0);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      aria-hidden="true"
      style={{ fontFamily: '"Noto Sans JP", sans-serif' }}
    >
      {/* bar */}
      <rect x={16} y={CY - 4} width={SLEEVE_X - 16} height={8} rx={2} fill={GRAY_300} />
      <rect x={SLEEVE_X - 8} y={CY - 12} width={8} height={24} rx={2} fill={GRAY_500} />
      <rect x={SLEEVE_X} y={CY - 6} width={W - SLEEVE_X - 12} height={12} rx={2} fill={GRAY_300} />
      <text x={80} y={CY - 16} textAnchor="middle" fontSize={13} fill={GRAY_700}>
        バー {barKg}kg
      </text>
      {plates.map((kg, i) => {
        const h = heightFor(kg);
        const x = SLEEVE_X + 4 + i * (PLATE_W + GAP);
        return (
          <g key={i}>
            <rect
              x={x}
              y={CY - h / 2}
              width={PLATE_W}
              height={h}
              rx={3}
              fill={i === 0 ? ORANGE_500 : ORANGE_300}
            />
            <text x={x + PLATE_W / 2} y={CY + h / 2 + 14} textAnchor="middle" fontSize={13} fill={GRAY_700}>
              {kg}
            </text>
          </g>
        );
      })}
      <text x={16} y={H - 30} fontSize={13} fill={GRAY_700}>
        片側：{plates.length > 1 ? `${plates.map((p) => `${p}kg`).join("＋")}＝${perSide}kg` : `${perSide}kg`}
      </text>
      <text x={16} y={H - 8} fontSize={13} fontWeight={700} fill={GRAY_700}>
        {barKg}kg ＋ {perSide}kg × 2 ＝ {totalKg}kg
      </text>
      {new Set(plates).size > 1 && (
        <text x={SLEEVE_X + 4} y={18} fontSize={13} fill={GRAY_500}>
          ↓ 重いプレートが内側
        </text>
      )}
    </svg>
  );
}
