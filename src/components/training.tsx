"use client";
import { useEffect, useRef, useState } from "react";
import { Minus, Plus, Play, RotateCcw, Timer } from "lucide-react";
import { Bar } from "./widgets";

export function RepCounter({ target, label, onDone }: { target: number; label: string; onDone?: () => void }) {
  const [count, setCount] = useState(0);
  const done = count >= target;
  return (
    <div className="rounded-2xl border border-neutral-200 p-4">
      <div className="flex items-center justify-between"><p className="text-sm font-bold">{label}</p><span className="text-2xl font-black">{count}<span className="text-sm text-neutral-400">/{target}</span></span></div>
      <div className="mt-2"><Bar value={(count / target) * 100} /></div>
      <div className="mt-3 flex gap-2">
        <button onClick={() => setCount(c => Math.max(0, c - 1))} className="rounded-full border border-neutral-300 p-3"><Minus className="h-4 w-4" /></button>
        <button onClick={() => { const n = count + 1; setCount(n); if (n === target) onDone?.(); }} className="flex-1 rounded-full bg-black py-3 font-bold text-white">+1 Rep</button>
        <button onClick={() => setCount(0)} className="rounded-full border border-neutral-300 p-3"><RotateCcw className="h-4 w-4" /></button>
      </div>
      {done && <p className="mt-2 text-center text-sm font-black">✓ Set complete! Rest, breathe, next set.</p>}
    </div>
  );
}

export function HoldTimer({ seconds, label, onDone }: { seconds: number; label: string; onDone?: () => void }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft(v => { if (v <= 1) { setRunning(false); onDone?.(); return 0; } return v - 1; }), 1000);
    return () => clearInterval(id);
  }, [running, onDone]);
  const pct = ((seconds - left) / seconds) * 100;
  return (
    <div className="rounded-2xl border border-neutral-200 p-4 text-center">
      <p className="text-sm font-bold">{label}</p>
      <p className="mt-1 text-4xl font-black tabular-nums">{left}s</p>
      <div className="mt-2"><Bar value={pct} /></div>
      <div className="mt-3 flex justify-center gap-2">
        <button onClick={() => setRunning(r => !r)} className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2 text-sm font-bold text-white"><Play className="h-4 w-4" /> {running ? "Pause" : "Start"}</button>
        <button onClick={() => { setLeft(seconds); setRunning(false); }} className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-bold">Reset</button>
      </div>
      {left === 0 && <p className="mt-2 text-sm font-black">✓ Hold complete! Great control.</p>}
    </div>
  );
}

export function AgilityGame({ onDone }: { onDone?: (ms: number) => void }) {
  const [nums, setNums] = useState<number[]>([]);
  const [next, setNext] = useState(1);
  const [start, setStart] = useState(0);
  const [time, setTime] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const shuffle = () => {
    const arr = Array.from({ length: 9 }, (_, i) => i + 1);
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    setNums(arr); setNext(1); setTime(null); setRunning(true); setStart(Date.now());
  };
  useEffect(() => { shuffle(); }, []);
  const tap = (n: number) => {
    if (!running || n !== next) return;
    if (next === 9) { const ms = Date.now() - start; setTime(ms); setRunning(false); onDone?.(ms); }
    else setNext(next + 1);
  };
  return (
    <div className="rounded-2xl border border-neutral-200 p-4">
      <div className="flex items-center justify-between"><p className="text-sm font-bold">Tap 1 → 9 in order</p>{time && <span className="rounded-full bg-black px-3 py-1 text-xs font-bold text-white">{(time / 1000).toFixed(1)}s</span>}</div>
      <p className="mt-1 text-xs text-neutral-400">Next: <b className="text-black">{next}</b> · Wrong taps are ignored — speed + accuracy!</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {nums.map(n => <button key={n} onClick={() => tap(n)} className={`rounded-xl border py-5 text-xl font-black transition ${n < next ? "border-black bg-black text-white" : n === next ? "border-black bg-neutral-100" : "border-neutral-200 hover:border-black"}`}>{n}</button>)}
      </div>
      <button onClick={shuffle} className="mt-3 w-full rounded-full bg-black py-2 text-sm font-bold text-white">New round</button>
    </div>
  );
}

export function JumpCounter({ target, onDone }: { target: number; onDone?: () => void }) {
  const [count, setCount] = useState(0);
  return (
    <div className="rounded-2xl border border-neutral-200 p-4 text-center">
      <p className="text-sm font-bold">Jump & tap below each landing</p>
      <p className="mt-1 text-4xl font-black">{count}<span className="text-base text-neutral-400">/{target}</span></p>
      <div className="mt-2"><Bar value={(count / target) * 100} /></div>
      <button onClick={() => { const n = count + 1; setCount(n); if (n === target) onDone?.(); }} className="mt-3 w-full rounded-full bg-black py-3 font-bold text-white">Landed! +1</button>
      <button onClick={() => setCount(0)} className="mt-2 text-xs font-bold text-neutral-400 underline">Reset</button>
      {count >= target && <p className="mt-2 text-sm font-black">✓ Explosive power done!</p>}
    </div>
  );
}

export function FocusCatch({ onDone }: { onDone?: (ms: number) => void }) {
  const [phase, setPhase] = useState<"idle" | "show" | "hit">("idle");
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [ms, setMs] = useState(0);
  const t0 = useRef(0);
  const spawn = () => { setPos({ x: 10 + Math.random() * 80, y: 10 + Math.random() * 70 }); setPhase("show"); t0.current = performance.now(); };
  const hit = () => { const v = Math.round(performance.now() - t0.current); setMs(v); setPhase("hit"); onDone?.(v); };
  return (
    <div className="rounded-2xl border border-neutral-200 p-4">
      <p className="text-sm font-bold">Tap the target the instant it appears</p>
      <div className="relative mt-3 h-44 overflow-hidden rounded-xl bg-neutral-100">
        {phase === "show" && <button onClick={hit} style={{ left: `${pos.x}%`, top: `${pos.y}%` }} className="absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black text-xl text-white">●</button>}
        {phase === "idle" && <button onClick={spawn} className="absolute inset-0 flex items-center justify-center font-black">Tap to start</button>}
        {phase === "hit" && <button onClick={spawn} className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-2xl font-black">{ms} ms</span><span className="text-sm font-bold underline">Tap to retry</span></button>}
      </div>
    </div>
  );
}

export function SprintIntervals({ onDone }: { onDone?: () => void }) {
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<"work" | "rest" | "done">("rest");
  const [left, setLeft] = useState(20);
  useEffect(() => {
    if (phase === "done") return;
    const id = setInterval(() => setLeft(v => {
      if (v <= 1) {
        if (phase === "work") { setPhase("rest"); setLeft(20); }
        else { const nr = round + 1; setRound(nr); if (nr >= 5) { setPhase("done"); onDone?.(); } else { setPhase("work"); setLeft(10); } }
        return v;
      }
      return v - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [phase, round, onDone]);
  return (
    <div className="rounded-2xl border border-neutral-200 p-4 text-center">
      <p className="flex items-center justify-center gap-2 text-sm font-bold"><Timer className="h-4 w-4" /> Sprint intervals</p>
      <p className="mt-1 text-4xl font-black tabular-nums">{left}s</p>
      <p className="text-sm font-bold">{phase === "work" ? "🔥 MAX EFFORT!" : phase === "rest" ? "Rest & breathe" : "✓ Done!"}</p>
      <p className="text-xs text-neutral-400">Round {Math.min(round + 1, 5)} of 5 · 10s sprint / 20s rest</p>
      <button onClick={() => { setRound(0); setPhase("work"); setLeft(10); }} className="mt-3 rounded-full bg-black px-6 py-2 text-sm font-bold text-white">Start intervals</button>
    </div>
  );
}
