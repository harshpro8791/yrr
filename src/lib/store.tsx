"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { todayKey } from "./data";

export type Mission = { id: string; category: string; title: string; desc: string; xp: number; done: boolean; date: string };
export type LogEntry = { id: string; title: string; category: string; xp: number; date: string };
export type State = {
  name: string; goal: string; level: string;
  xp: number; streak: number; lastActive: string;
  missions: Mission[]; logs: LogEntry[];
  lessonsDone: string[]; skillsDone: string[]; casesDone: string[];
  bookProgress: Record<string, number>; bookmarks: string[]; notes: Record<string, string>; readHistory: string[];
  medSessions: { date: string; minutes: number }[];
  diet: { age: number; activity: string; pref: string; allergies: string; home: string; plan: Record<string,string> | null; date: string };
  subjectProgress: Record<string, number>;
  badges: string[]; coach: { role: string; content: string }[];
  water: Record<string, number>;
  chessWins: number; mindBest: number; pianoPractice: number; calligraphy: number;
  onboarded: boolean;
  diary: Record<string, { text: string; mood: string }>;
  focusSessions: { date: string; minutes: number }[];
};

const DEFAULTS: State = {
  name: "Student", goal: "Life Mastery", level: "beginner",
  xp: 0, streak: 0, lastActive: "",
  missions: [], logs: [], lessonsDone: [], skillsDone: [], casesDone: [],
  bookProgress: {}, bookmarks: [], notes: {}, readHistory: [],
  medSessions: [], diet: { age: 20, activity: "Moderate", pref: "veg", allergies: "", home: "", plan: null, date: "" },
  subjectProgress: {}, badges: [], coach: [], water: {},
  chessWins: 0, mindBest: 0, pianoPractice: 0, calligraphy: 0, onboarded: false,
  diary: {}, focusSessions: [],
};

type Ctx = { s: State; addXp: (xp:number, title:string, category:string)=>void; toggleMission:(id:string)=>void; setMissions:(m:Mission[])=>void; patch:(p:Partial<State>)=>void; reset:()=>void; level:number; };
const StoreCtx = createContext<Ctx | null>(null);
const KEY = "mastery-academy-v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setS({ ...DEFAULTS, ...JSON.parse(raw) });
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(s)); }, [s, loaded]);

  // streak update on load
  useEffect(() => {
    if (!loaded) return;
    const t = todayKey();
    if (s.lastActive !== t) {
      const y = new Date(); y.setDate(y.getDate()-1);
      const yk = todayKey(y);
      const streak = s.lastActive === yk ? s.streak + 1 : (s.lastActive ? 1 : 1);
      setS(prev => ({ ...prev, streak, lastActive: t }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  const addXp = (xp:number, title:string, category:string) => {
    setS(prev => ({ ...prev, xp: prev.xp + xp, logs: [{ id: Math.random().toString(36).slice(2), title, category, xp, date: todayKey() }, ...prev.logs].slice(0, 200) }));
  };
  const toggleMission = (id:string) => {
    setS(prev => {
      const m = prev.missions.find(x => x.id === id);
      if (!m) return prev;
      const done = !m.done;
      return { ...prev, missions: prev.missions.map(x => x.id===id ? {...x, done} : x), xp: prev.xp + (done ? m.xp : -m.xp), logs: done ? [{ id: Math.random().toString(36).slice(2), title: m.title, category: m.category, xp: m.xp, date: todayKey() }, ...prev.logs] : prev.logs };
    });
  };
  const setMissions = (m: Mission[]) => setS(prev => ({ ...prev, missions: m }));
  const patch = (p: Partial<State>) => setS(prev => ({ ...prev, ...p }));
  const reset = () => { setS(DEFAULTS); localStorage.removeItem(KEY); };

  const level = useMemo(() => Math.floor(Math.sqrt(s.xp / 100)) + 1, [s.xp]);
  return <StoreCtx.Provider value={{ s, addXp, toggleMission, setMissions, patch, reset, level }}>{children}</StoreCtx.Provider>;
}

export function useStore() { const c = useContext(StoreCtx); if (!c) throw new Error("store"); return c; }
