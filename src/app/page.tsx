"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  DayLog,
  defaultDay,
  todayDate,
  loadDay,
  saveDay,
  loadLog,
  commitDay,
  getDaysInRange,
  calcStats,
} from "@/lib/storage";
import { PROJECTS } from "@/lib/projects";
import TodayView from "@/components/TodayView";
import ScorecardView from "@/components/ScorecardView";
import ReviewView from "@/components/ReviewView";
import ProjectsView from "@/components/ProjectsView";

type View = "today" | "scorecard" | "review" | "projects";

const TABS: { id: View; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "scorecard", label: "Scorecard" },
  { id: "review", label: "Review" },
  { id: "projects", label: "Projects" },
];

function shiftDate(date: string, days: number): string {
  const d = new Date(date + "T12:00:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<string>(todayDate());
  const [day, setDay] = useState<DayLog>(defaultDay());
  const [log, setLog] = useState<DayLog[]>([]);
  const [view, setView] = useState<View>("today");
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isToday = selectedDate === todayDate();

  useEffect(() => {
    setLog(loadLog());
    const existing = loadDay(todayDate());
    if (existing) setDay(existing);
    setLoaded(true);
  }, []);

  const navigateDate = useCallback((days: number) => {
    const newDate = shiftDate(selectedDate, days);
    if (newDate > todayDate()) return; // can't go into the future
    setSelectedDate(newDate);
    const existing = loadDay(newDate);
    setDay(existing || defaultDay(newDate));
    setSaved(false);
  }, [selectedDate]);

  const goToToday = useCallback(() => {
    setSelectedDate(todayDate());
    const existing = loadDay(todayDate());
    setDay(existing || defaultDay());
    setSaved(false);
  }, []);

  const handleUpdate = useCallback((data: DayLog) => {
    setDay(data);
    setSaved(false);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => saveDay(data), 500);
  }, []);

  const handleCommit = useCallback(() => {
    const updated = commitDay(day, log);
    setLog(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [day, log]);

  const activeProject = PROJECTS.find((p) => p.status === "active") || PROJECTS[0];
  const last7 = getDaysInRange(log, 7);
  const last28 = getDaysInRange(log, 28);
  const s7 = calcStats(last7);
  const s28 = calcStats(last28);

  if (!loaded) {
    return (
      <div className="flex items-center justify-center h-screen text-white/30 text-sm">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 md:pb-6">
      <div className="max-w-[720px] mx-auto px-5 pt-6">
        {/* Header */}
        <div className="mb-8">
          <div className="text-[11px] tracking-[0.15em] uppercase text-white/30 mb-1">
            Command Centre
          </div>
          <div className="flex items-center justify-between">
            <h1 className="text-[28px] font-semibold text-white leading-tight">
              {new Date(selectedDate + "T12:00:00").toLocaleDateString("en-NZ", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </h1>
            {view === "today" && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => navigateDate(-1)}
                  className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white/70 transition-colors"
                >
                  ‹
                </button>
                {!isToday && (
                  <button
                    onClick={goToToday}
                    className="px-2.5 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] text-[11px] font-medium text-white/40 hover:text-white/70 transition-colors"
                  >
                    Today
                  </button>
                )}
                <button
                  onClick={() => navigateDate(1)}
                  disabled={isToday}
                  className={`w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center transition-colors ${
                    isToday ? "text-white/10 cursor-not-allowed" : "text-white/40 hover:text-white/70"
                  }`}
                >
                  ›
                </button>
              </div>
            )}
          </div>
          {!isToday && view === "today" && (
            <div className="text-[11px] text-yellow-500/70 mt-1">Backfilling — not today</div>
          )}
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-0 mb-8 border-b border-white/[0.06]">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={`text-[13px] font-medium px-3.5 py-2 transition-colors border-b-2 ${
                view === tab.id
                  ? "text-white border-white"
                  : "text-white/25 border-transparent hover:text-white/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {view === "today" && (
          <TodayView
            today={day}
            activeProject={activeProject}
            saved={saved}
            onUpdate={handleUpdate}
            onCommit={handleCommit}
          />
        )}
        {view === "scorecard" && <ScorecardView last7={last7} s7={s7} s28={s28} />}
        {view === "review" && (
          <ReviewView last7={last7} s7={s7} s28={s28} activeProject={activeProject} />
        )}
        {view === "projects" && <ProjectsView />}

        {/* Footer */}
        <div className="mt-10 pt-5 border-t border-white/[0.04] text-center mb-6">
          <div className="text-[10px] text-white/15 tracking-[0.1em] uppercase">
            Ben Trengrove · Command Centre · {new Date().getFullYear()}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/[0.06] px-2 pb-[env(safe-area-inset-bottom)]">
        <div className="flex justify-around">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={`flex-1 py-3 text-[11px] font-medium transition-colors ${
                view === tab.id ? "text-white" : "text-white/25"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
