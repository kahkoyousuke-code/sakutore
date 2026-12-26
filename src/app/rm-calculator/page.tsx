"use client";

import { useState } from "react";
import Link from "next/link";
import GearPick from "@/components/GearPick";
import ShareButtons from "@/components/ShareButtons";
import RmCalculatorGuide from "@/components/guides/RmCalculatorGuide";
import RmConversionTables, { RM_TABLE_LINKS } from "@/components/RmConversionTables";
import SisterArticleCard from "@/components/SisterArticleCard";
import { GOAL_ZONES, goalZoneForReps } from "@/lib/strengthStandards";

type CalcResult = {
  oneRM: number;
  table: { rm: number; weight: number }[];
};

const EXERCISES = [
  { id: "bench", label: "ベンチプレス", icon: "🏋️" },
  { id: "squat", label: "スクワット", icon: "🦵" },
  { id: "deadlift", label: "デッドリフト", icon: "💪" },
] as const;

function calcEpley(weight: number, reps: number): CalcResult {
  const oneRM = reps === 1 ? weight : weight * (1 + reps / 30);
  const table = Array.from({ length: 14 }, (_, i) => {
    const n = i + 2;
    return { rm: n, weight: Math.round((oneRM / (1 + n / 30)) * 10) / 10 };
  });
  return { oneRM: Math.round(oneRM * 10) / 10, table };
}

// 目的の帯は GOAL_ZONES（/column/beginner-guide の表と同じ区切り）から読む。色だけここで決める。
const ZONE_STYLES = [
  { rowClass: "bg-red-50 text-red-700", color: "bg-red-50 border-red-100", text: "text-red-700", desc: "重い重さを少ない回数で扱う。重さを伸ばしたい人向け。重いセットは補助者かセーフティバーを用意する。" },
  { rowClass: "bg-yellow-50 text-yellow-700", color: "bg-yellow-50 border-yellow-100", text: "text-yellow-700", desc: "筋肉を大きくしたい人の定番の回数。初心者から上級者まで使える。" },
  { rowClass: "bg-green-50 text-green-700", color: "bg-green-50 border-green-100", text: "text-green-700", desc: "軽い重さで多めの回数。筋持久力を高めたいときや、フォームを覚えるときに。" },
];

function getZone(rm: number): { label: string; rowClass: string } {
  const zone = goalZoneForReps(rm);
  return { label: zone.goal, rowClass: ZONE_STYLES[GOAL_ZONES.indexOf(zone)].rowClass };
}

export default function RMCalculatorPage() {
  const [exercise, setExercise] = useState<string>("bench");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [result, setResult] = useState<CalcResult | null>(null);
  const [error, setError] = useState("");

  const handleCalc = () => {
    const w = parseFloat(weight);
    const r = parseInt(reps, 10);
    if (!weight || !reps || isNaN(w) || isNaN(r) || w <= 0 || r <= 0) {
      setError("重量と回数を正しく入力してください");
      return;
    }
    if (r > 30) {
      setError("回数は30回以下で入力してください");
      return;
    }
    setError("");
    setResult(calcEpley(w, r));
  };

  const exerciseLabel = EXERCISES.find((e) => e.id === exercise)?.label ?? "";

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <div className="max-w-md w-full animate-slideUp space-y-4">

        <div className="text-center mb-2">
          <h1 className="font-bold text-gray-800">
            <span className="block text-2xl">RM換算表・1RM計算機</span>
            <span className="block text-sm mt-1">（ベンチプレス・スクワット・デッドリフト）</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">挙げた重量と回数から、1RM（MAX）の目安が分かります</p>
        </div>

        <nav aria-label="換算表へのリンク" className="bg-white rounded-2xl shadow-lg p-4">
          <p className="text-sm font-bold text-gray-700 mb-2">換算表をすぐ見る</p>
          <ul className="space-y-1 text-sm">
            {RM_TABLE_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="block py-1.5 text-orange-600 font-bold hover:underline">
                  {label} ↓
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="bg-orange-50 rounded-2xl p-4 text-sm text-gray-700 leading-relaxed">
          <p className="font-bold text-orange-600 mb-1">RMとは？</p>
          <p>
            RM（Repetition Maximum）とは、ある重量で最大何回挙上できるかを示す指標です。
            1RMは1回しか持ち上げられない最大重量のこと。
            トレーニング強度を設定する基準として広く活用されます。
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-5">
          <div>
            <p className="text-sm font-bold text-gray-700 mb-2">種目を選ぶ</p>
            <div className="grid grid-cols-3 gap-2">
              {EXERCISES.map((ex) => (
                <button
                  key={ex.id}
                  onClick={() => setExercise(ex.id)}
                  className={`py-3 px-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                    exercise === ex.id
                      ? "bg-orange-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-orange-100"
                  }`}
                >
                  <div className="text-xl mb-1">{ex.icon}</div>
                  {ex.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">
              使用重量（kg）
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="例: 80"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:border-orange-400 outline-none transition-colors"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700 block mb-1">
              実施回数（回）
            </label>
            <input
              type="number"
              inputMode="numeric"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              placeholder="例: 8"
              min={1}
              max={30}
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:border-orange-400 outline-none transition-colors"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            onClick={handleCalc}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            計算する
          </button>
        </div>

        {result && (
          <>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <p className="text-sm text-gray-500 mb-1">{exerciseLabel} の推定1RM</p>
              <p className="text-5xl font-bold text-orange-500 my-2">
                {result.oneRM}
                <span className="text-2xl ml-1 font-semibold">kg</span>
              </p>
              <p className="text-xs text-gray-400">Epley式による推定値</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="font-bold text-orange-500 mb-3">RM換算表（2〜15RM）</h2>
              <div className="overflow-hidden rounded-xl border border-gray-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-xs">
                      <th className="py-2 px-3 text-left font-semibold">RM</th>
                      <th className="py-2 px-3 text-right font-semibold">重量（kg）</th>
                      <th className="py-2 px-3 text-right font-semibold">目的の目安</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.table.map(({ rm, weight: w }) => {
                      const zone = getZone(rm);
                      return (
                        <tr key={rm} className={`border-t border-gray-100 ${zone.rowClass}`}>
                          <td className="py-2.5 px-3 font-bold">{rm}RM</td>
                          <td className="py-2.5 px-3 text-right font-bold text-base">{w}</td>
                          <td className="py-2.5 px-3 text-right text-xs">{zone.label}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <Link
              href="/questions"
              className="inline-block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-2xl text-lg text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              この重量でメニューを作る
            </Link>

            <SisterArticleCard
              placement="rm-calculator-result-creatine"
              lead="1RMを伸ばす中心はトレーニングと食事で、筆者自身もサプリで数字が動いた経験はありません。それでも試してみるなら、研究の蓄積が厚いクレアチンから、量と続け方を決めてからにしてください。姉妹サイトで整理しています。"
              articleIds={["creatineGuide"]}
            />
          </>
        )}

        <RmConversionTables />

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="font-bold text-orange-500 mb-4">換算表の使い方（強度の目安）</h2>
          <div className="space-y-3 text-sm">
            {GOAL_ZONES.map((z, idx) => ({
              range: z.repsMax === null ? `${z.repsMin}RM以上` : `${z.repsMin}〜${z.repsMax}RM`,
              goal: `${z.goal}（1RMの${z.load}）`,
              ...ZONE_STYLES[idx],
            })).map(({ range, goal, color, text, desc }) => (
              <div key={range} className={`rounded-xl p-4 border ${color}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`font-bold ${text}`}>{range}</span>
                  <span className={`text-xs font-bold ${text}`}>— {goal}</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <GearPick
          placement="rm-calculator-gear"
          lead="1〜5RMの重さを扱う日は、ベンチプレスは手首、スクワット・デッドリフトは腰と体幹が先に音を上げやすくなります。筆者はリストラップとベルトをALLOUTで揃えています。"
          productIds={["alloutWristWrap", "alloutNylonBelt"]}
        />

        <RmCalculatorGuide />

        <Link
          href="/column/strength-standards"
          className="block bg-orange-50 hover:bg-orange-100 rounded-2xl p-4 border-2 border-orange-200 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl flex-shrink-0">📊</span>
            <div>
              <p className="font-bold text-orange-600 text-sm">その1RM、上と下どっち？</p>
              <p className="text-xs text-gray-500 mt-0.5">
                BIG3の重量目安を体重別・レベル別の一覧表で確認する →
              </p>
            </div>
          </div>
        </Link>

        <ShareButtons url="https://sakutore.jp/rm-calculator" title="RM計算機｜ビッグ3の1RM換算ツール" />

        <div className="text-center space-y-3 pb-4">
          <Link
            href="/questions"
            className="inline-block w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          >
            メニューを作る
          </Link>
          <Link
            href="/weight-checker"
            className="inline-block w-full bg-white hover:bg-gray-50 text-orange-500 font-bold py-4 px-8 rounded-2xl border-2 border-orange-500 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          >
            筋トレ適正重量診断を使う
          </Link>
          <Link
            href="/"
            className="inline-block text-orange-500 font-bold hover:text-orange-600 transition-colors text-sm"
          >
            トップに戻る
          </Link>
        </div>
      </div>
    </main>
  );
}
