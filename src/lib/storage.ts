export interface DayLog {
  date: string;
  wins: string[];
  winsHit: boolean[];
  gym: boolean;
  meals: boolean;
  red: string;
  green: string;
  changeTomorrow: string;
  projectNote: string;
}

const STORAGE_KEY = "commandcentre:log";

function dayKey(date: string): string {
  return `commandcentre:today:${date}`;
}

export function todayDate(): string {
  return new Date().toISOString().split("T")[0];
}

export function defaultDay(date?: string): DayLog {
  return {
    date: date || todayDate(),
    wins: ["", "", ""],
    winsHit: [false, false, false],
    gym: false,
    meals: false,
    red: "",
    green: "",
    changeTomorrow: "",
    projectNote: "",
  };
}

export function loadDay(date: string): DayLog | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(dayKey(date));
  return raw ? JSON.parse(raw) : null;
}

export function saveDay(data: DayLog): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(dayKey(data.date), JSON.stringify(data));
}

export function loadToday(): DayLog | null {
  return loadDay(todayDate());
}

export function saveToday(data: DayLog): void {
  saveDay(data);
}

export function loadLog(): DayLog[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function commitDay(today: DayLog, log: DayLog[]): DayLog[] {
  const updated = [...log.filter((d) => d.date !== today.date), today].slice(-90);
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function getDaysInRange(log: DayLog[], days: number): DayLog[] {
  const now = Date.now();
  return log.filter((d) => {
    const diff = (now - new Date(d.date + "T12:00:00").getTime()) / 86400000;
    return diff >= 0 && diff < days;
  });
}

export interface Stats {
  totalWinsSet: number;
  totalWinsHit: number;
  winRate: number;
  gymDays: number;
  mealDays: number;
  daysLogged: number;
}

export function calcStats(logs: DayLog[]): Stats {
  const totalWinsSet = logs.reduce((a, d) => a + d.wins.filter((w) => w.trim()).length, 0);
  const totalWinsHit = logs.reduce((a, d) => a + d.winsHit.filter(Boolean).length, 0);
  return {
    totalWinsSet,
    totalWinsHit,
    winRate: totalWinsSet > 0 ? Math.round((totalWinsHit / totalWinsSet) * 100) : 0,
    gymDays: logs.filter((d) => d.gym).length,
    mealDays: logs.filter((d) => d.meals).length,
    daysLogged: logs.length,
  };
}
