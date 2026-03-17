"use client";

import { DayLog, Stats } from "@/lib/storage";

interface Props {
  last7: DayLog[];
  s7: Stats;
  s28: Stats;
}

function statColor(val: number, good: number, ok: number): string {
  if (val >= good) return "text-green-500";
  if (val >= ok) return "text-yellow-500";
  return "text-red-500";
}

export default function ScorecardView({ last7, s7, s28 }: Props) {
  return (
    <div>
      {/* 7-Day Scorecard */}
      <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-5">
        7-Day Scorecard
      </div>
      <div className="grid grid-cols-3 gap-3 mb-7">
        {[
          { label: "Win Rate", value: `${s7.winRate}%`, sub: `${s7.totalWinsHit}/${s7.totalWinsSet}`, color: statColor(s7.winRate, 65, 40) },
          { label: "Gym", value: `${s7.gymDays}/3`, sub: "sessions", color: statColor(s7.gymDays, 3, 2) },
          { label: "Meals", value: `${s7.mealDays}/5`, sub: "days", color: statColor(s7.mealDays, 4, 2) },
        ].map((card) => (
          <div key={card.label} className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 text-center">
            <div className="text-[10px] text-white/25 uppercase tracking-[0.1em] mb-2">{card.label}</div>
            <div className={`text-[28px] font-bold ${card.color}`}>{card.value}</div>
            <div className="text-[11px] text-white/20 mt-1">{card.sub}</div>
          </div>
        ))}
      </div>

      {/* 28-Day Trends */}
      <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-3">
        28-Day Trends
      </div>
      <div className="grid grid-cols-3 gap-3 mb-7">
        {[
          { label: "Win Rate", value: `${s28.winRate}%`, color: statColor(s28.winRate, 65, 40) },
          { label: "Gym", value: `${s28.gymDays}`, color: statColor(s28.gymDays, 10, 6) },
          { label: "Logged", value: `${s28.daysLogged}d`, color: statColor(s28.daysLogged, 15, 8) },
        ].map((card) => (
          <div key={card.label} className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-3.5 text-center">
            <div className="text-[10px] text-white/25 uppercase tracking-[0.1em] mb-1.5">{card.label}</div>
            <div className={`text-[22px] font-bold ${card.color}`}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* This Week Detail */}
      <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-3">
        This Week
      </div>
      {last7.length === 0 ? (
        <div className="text-white/20 text-[13px] py-5 text-center">No data yet.</div>
      ) : (
        [...last7]
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((d) => (
            <div
              key={d.date}
              className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-[10px] mb-2"
            >
              <div>
                <div className="text-[13px] font-medium text-white/75">
                  {new Date(d.date + "T12:00:00").toLocaleDateString("en-NZ", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  })}
                </div>
                <div className="text-[11px] text-white/25 mt-0.5">
                  {d.wins
                    .filter((w) => w.trim())
                    .map((_, i) => (
                      <span
                        key={i}
                        className={d.winsHit[i] ? "text-green-500" : "text-red-500"}
                      >
                        {i > 0 ? " · " : ""}
                        {d.winsHit[i] ? "✓" : "✗"}
                      </span>
                    ))}
                </div>
              </div>
              <div className="flex gap-2">
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-md ${
                    d.gym
                      ? "bg-green-500/10 text-green-500"
                      : "bg-red-500/[0.04] text-white/15"
                  }`}
                >
                  {d.gym ? "🏋️" : "—"}
                </span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-md ${
                    d.meals
                      ? "bg-green-500/10 text-green-500"
                      : "bg-red-500/[0.04] text-white/15"
                  }`}
                >
                  {d.meals ? "🍽️" : "—"}
                </span>
              </div>
            </div>
          ))
      )}

      {/* Pattern Alerts */}
      {s7.winRate < 50 && last7.length >= 3 && (
        <div className="mt-4 p-4 bg-red-500/[0.04] border border-red-500/[0.08] rounded-[10px]">
          <div className="text-xs font-semibold text-red-500 mb-1">Trajectory Warning</div>
          <div className="text-[13px] text-white/50 leading-relaxed">
            Win rate below 50%. Project timeline is slipping.
          </div>
        </div>
      )}
      {s7.gymDays < 2 && last7.length >= 4 && (
        <div className="mt-2.5 p-4 bg-yellow-500/[0.04] border border-yellow-500/[0.08] rounded-[10px]">
          <div className="text-xs font-semibold text-yellow-500 mb-1">Health Pattern</div>
          <div className="text-[13px] text-white/50 leading-relaxed">
            Passion is displacing health. This is the pattern.
          </div>
        </div>
      )}
    </div>
  );
}
