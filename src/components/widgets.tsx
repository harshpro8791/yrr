"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Lock, Play, RotateCcw, Trophy } from "lucide-react";
import type { QuizQ } from "@/lib/data";
import { useStore } from "@/lib/store";

export function Bar({ value, max = 100, dark = false }: { value: number; max?: number; dark?: boolean }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return <div className={`h-2 w-full rounded-full ${dark ? "bg-white/20" : "bg-neutral-200"}`}><div className={`h-2 rounded-full transition-all duration-500 ${dark ? "bg-white" : "bg-black"}`} style={{ width: `${pct}%` }} /></div>;
}

export function Quiz({ quiz, onDone, id }: { quiz: QuizQ[]; onDone?: () => void; id: string }) {
  const { addXp } = useStore();
  const [i, setI] = useState(0); const [sel, setSel] = useState<number | null>(null); const [score, setScore] = useState(0); const [finished, setFinished] = useState(false);
  const q = quiz[i];
  if (finished) return (
    <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 text-center">
      <Trophy className="mx-auto h-8 w-8" />
      <p className="mt-2 text-lg font-bold">Score: {score}/{quiz.length}</p>
      <p className="text-sm text-neutral-500">{score === quiz.length ? "Perfect! Mastery growing." : score >= quiz.length/2 ? "Good work. Review the explanations." : "Keep going — re-read and retry."}</p>
      <button onClick={() => { setI(0); setSel(null); setScore(0); setFinished(false); }} className="mt-3 inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-semibold text-white"><RotateCcw className="h-4 w-4" /> Retry quiz</button>
    </div>
  );
  return (
    <div className="rounded-2xl border border-neutral-200 p-5">
      <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Question {i+1} of {quiz.length}</p>
      <p className="mt-2 font-semibold">{q.q}</p>
      <div className="mt-3 space-y-2">
        {q.options.map((o, idx) => {
          const isSel = sel === idx; const correct = idx === q.answer;
          let cls = "border-neutral-200 hover:border-black";
          if (sel !== null) cls = correct ? "border-black bg-black text-white" : isSel ? "border-red-300 bg-red-50" : "border-neutral-200 opacity-60";
          return <button key={idx} disabled={sel!==null} onClick={() => { setSel(idx); if (idx===q.answer) setScore(v=>v+1); }} className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${cls}`}>{o}</button>;
        })}
      </div>
      {sel !== null && <div className="mt-3 rounded-xl bg-neutral-50 p-3 text-sm"><span className="font-bold">{sel===q.answer ? "✓ Correct. " : "✗ Not quite. "}</span>{q.why}
        <button onClick={() => { if (i+1>=quiz.length){ setFinished(true); addXp(30, "Quiz completed", "Learning"); onDone?.(); } else { setI(i+1); setSel(null); } }} className="mt-2 block w-full rounded-full bg-black py-2 text-sm font-bold text-white">{i+1>=quiz.length ? "See result" : "Next question"}</button>
      </div>}
    </div>
  );
}

export function ReactionGame({ onScore }: { onScore?: (ms:number)=>void }) {
  const [phase, setPhase] = useState<"idle"|"wait"|"go"|"done">("idle");
  const [ms, setMs] = useState(0); const t0 = useRef(0); const timer = useRef<ReturnType<typeof setTimeout>|null>(null);
  const start = () => { setPhase("wait"); timer.current = setTimeout(() => { t0.current = performance.now(); setPhase("go"); }, 800 + Math.random()*2200); };
  const click = () => { if (phase==="wait"){ if(timer.current) clearTimeout(timer.current); setPhase("idle"); } else if (phase==="go"){ const v = Math.round(performance.now()-t0.current); setMs(v); setPhase("done"); onScore?.(v); } };
  return (
    <div>
      <button onClick={phase==="idle"||phase==="done" ? start : click} className={`flex h-36 w-full flex-col items-center justify-center rounded-2xl border-2 text-lg font-black transition sm:h-40 ${phase==="go" ? "border-black bg-black text-white" : phase==="wait" ? "border-neutral-300 bg-neutral-100 text-neutral-500" : "border-black bg-white"}`}>
        {phase==="idle" && "Tap to start"} {phase==="wait" && "Wait for GO…"} {phase==="go" && "GO! Tap now!"} {phase==="done" && `${ms} ms — tap to retry`}
      </button>
      <p className="mt-2 text-xs text-neutral-500">Reaction time: faster is better. Average human ≈ 250ms.</p>
    </div>
  );
}

export function MemoryGame({ onScore }: { onScore?: (n:number)=>void }) {
  const [seq, setSeq] = useState<number[]>([]); const [input, setInput] = useState<number[]>([]); const [showing, setShowing] = useState(false); const [round, setRound] = useState(0); const [msg, setMsg] = useState("Press start to play.");
  const start = () => { const s = [Math.floor(Math.random()*9)]; setSeq(s); setInput([]); setRound(1); setShowing(true); setMsg("Watch the sequence…"); setTimeout(()=>{ setShowing(false); setMsg("Your turn — repeat it."); }, 900); };
  const press = (n:number) => { if (showing) return; const next = [...input, n]; setInput(next);
    if (next[next.length-1] !== seq[next.length-1]) { setMsg(`Wrong! You reached level ${round}. Press start to retry.`); onScore?.(round); return; }
    if (next.length === seq.length) { const ns = [...seq, Math.floor(Math.random()*9)]; setSeq(ns); setInput([]); setRound(ns.length); setShowing(true); setMsg(`Level ${round} complete! Watch…`); setTimeout(()=>{ setShowing(false); setMsg("Your turn."); }, 900); }
  };
  return (
    <div>
      <p className="mb-3 text-sm font-semibold">Level {round} · Sequence: {showing ? seq.join(" → ") : seq.length ? seq.length + " numbers" : "—"}</p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">{[0,1,2,3,4,5,6,7,8].map(n => <button key={n} onClick={()=>press(n)} className="min-h-[52px] rounded-xl border border-neutral-200 py-4 text-lg font-black hover:border-black hover:bg-black hover:text-white transition">{n}</button>)}</div>
      <div className="mt-3 flex items-center justify-between"><p className="text-sm text-neutral-500">{msg}</p><button onClick={start} className="rounded-full bg-black px-4 py-2 text-sm font-bold text-white">Start</button></div>
    </div>
  );
}

export function MathGame({ onScore }: { onScore?: (n:number)=>void }) {
  const gen = () => { const a = 3+Math.floor(Math.random()*40), b = 3+Math.floor(Math.random()*20); return { a, b, op: Math.random()>0.5 ? "+" : "×", ans: 0 }; };
  const [q, setQ] = useState(gen); const [val, setVal] = useState(""); const [score, setScore] = useState(0); const [count, setCount] = useState(0); const [fb, setFb] = useState("");
  const ans = q.op==="+" ? q.a+q.b : q.a*q.b;
  const check = () => { if (parseInt(val)===ans){ setScore(s=>s+1); setFb("✓ Correct!"); } else setFb(`✗ Answer was ${ans}`); setCount(c=>c+1); setQ(gen()); setVal(""); if (count+1>=10) onScore?.(score + (parseInt(val)===ans?1:0)); };
  return (
    <div className="rounded-2xl border border-neutral-200 p-5">
      <p className="text-3xl font-black">{q.a} {q.op} {q.b} = ?</p>
      <div className="mt-3 flex gap-2"><input value={val} onChange={e=>setVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&check()} type="number" placeholder="Answer" className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-black" /><button onClick={check} className="rounded-xl bg-black px-5 font-bold text-white">Check</button></div>
      <p className="mt-2 text-sm text-neutral-500">Score {score}/{count} {fb}</p>
    </div>
  );
}

export function LogicGame({ onScore }: { onScore?: (ok:boolean)=>void }) {
  const puzzles = [
    { text:"Three boxes: red, blue, green. Red is not next to blue. Green is in the middle. Which box is on the left?", options:["Red","Blue","Green"], answer:0, why:"Green middle → red & blue on sides, red not next to blue means red left, blue right." },
    { text:"A is taller than B. B is taller than C. Who is shortest?", options:["A","B","C"], answer:2, why:"A > B > C, so C is shortest." },
    { text:"All Bloops are Razzies. All Razzies are Lazzies. Are all Bloops Lazzies?", options:["Yes","No","Maybe"], answer:0, why:"Transitivity: Bloops → Razzies → Lazzies." },
  ];
  const [i, setI] = useState(0); const [sel, setSel] = useState<number|null>(null); const p = puzzles[i];
  return (
    <div className="rounded-2xl border border-neutral-200 p-5">
      <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Logic {i+1}/{puzzles.length}</p>
      <p className="mt-2 font-semibold">{p.text}</p>
      <div className="mt-3 space-y-2">{p.options.map((o,idx)=><button key={idx} disabled={sel!==null} onClick={()=>{setSel(idx); onScore?.(idx===p.answer);}} className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-medium ${sel!==null ? (idx===p.answer?"border-black bg-black text-white":"opacity-50") : "border-neutral-200 hover:border-black"}`}>{o}</button>)}</div>
      {sel!==null && <div className="mt-3 text-sm"><p>{p.why}</p><button onClick={()=>{setI((i+1)%puzzles.length); setSel(null);}} className="mt-2 rounded-full bg-black px-4 py-2 text-sm font-bold text-white">Next puzzle</button></div>}
    </div>
  );
}

export function PatternGame({ onScore }: { onScore?: (ok:boolean)=>void }) {
  const puzzles = [
    { seq:"2, 4, 8, 16, ?", options:["20","24","32"], answer:2, why:"Each doubles: ×2." },
    { seq:"3, 6, 11, 18, ?", options:["25","27","29"], answer:1, why:"+3, +5, +7, +9 → 27." },
    { seq:"1, 1, 2, 3, 5, ?", options:["6","8","7"], answer:1, why:"Fibonacci: add previous two → 8." },
  ];
  const [i, setI] = useState(0); const [sel, setSel] = useState<number|null>(null); const p = puzzles[i];
  return (
    <div className="rounded-2xl border border-neutral-200 p-5">
      <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Pattern {i+1}/{puzzles.length}</p>
      <p className="mt-2 text-2xl font-black tracking-wide">{p.seq}</p>
      <div className="mt-3 flex gap-2">{p.options.map((o,idx)=><button key={idx} disabled={sel!==null} onClick={()=>{setSel(idx); onScore?.(idx===p.answer);}} className={`flex-1 rounded-xl border px-4 py-3 font-black ${sel!==null ? (idx===p.answer?"border-black bg-black text-white":"opacity-50") : "border-neutral-200 hover:border-black"}`}>{o}</button>)}</div>
      {sel!==null && <div className="mt-3 text-sm"><p>{p.why}</p><button onClick={()=>{setI((i+1)%puzzles.length); setSel(null);}} className="mt-2 rounded-full bg-black px-4 py-2 text-sm font-bold text-white">Next</button></div>}
    </div>
  );
}

export function ObservationGame({ onScore }: { onScore?: (ok:boolean)=>void }) {
  const [phase, setPhase] = useState<"show"|"hide"|"done">("show"); const [sel, setSel] = useState<number|null>(null);
  const items = ["🔑 Key","📚 Book","☕ Cup","✏️ Pen","🕰 Clock","🔦 Torch"];
  const hidden = 3;
  return (
    <div className="rounded-2xl border border-neutral-200 p-5">
      <p className="font-semibold">Memorize these 6 items for 10 seconds…</p>
      <div className="mt-3 grid grid-cols-3 gap-2">{items.map((it,idx)=><div key={idx} className={`rounded-xl border py-4 text-center text-sm font-bold ${phase==="show"?"border-black bg-black text-white":"border-neutral-200"}`}>{phase==="show"?it:"?"}</div>)}</div>
      {phase==="show" && <button onClick={()=>{setPhase("hide"); setTimeout(()=>setPhase("done"), 100);}} className="mt-3 w-full rounded-full bg-black py-2 text-sm font-bold text-white">I've memorized — test me</button>}
      {phase!=="show" && <div className="mt-3"><p className="text-sm font-semibold">Which item was NOT in the list?</p><div className="mt-2 grid grid-cols-2 gap-2">{["🔑 Key","📱 Phone","☕ Cup","🕰 Clock"].map((o,idx)=><button key={idx} disabled={sel!==null} onClick={()=>{setSel(idx); onScore?.(idx===1);}} className={`rounded-xl border px-3 py-3 text-sm font-bold ${sel!==null?(idx===1?"border-black bg-black text-white":"opacity-50"):"border-neutral-200 hover:border-black"}`}>{o}</button>)}</div>{sel!==null && <p className="mt-2 text-sm">{sel===1?"✓ Correct — phone was never shown.":"✗ The phone was not in the list."} <button onClick={()=>{setPhase("show"); setSel(null);}} className="ml-2 underline font-bold">Retry</button></p>}</div>}
    </div>
  );
}

export function Piano({ onPlay }: { onPlay?: ()=>void }) {
  const [active, setActive] = useState<string|null>(null);
  const notes = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
  const play = (n:string) => {
    setActive(n); onPlay?.();
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const freq: Record<string, number> = { C:261.63, "C#":277.18, D:293.66, "D#":311.13, E:329.63, F:349.23, "F#":369.99, G:392, "G#":415.3, A:440, "A#":466.16, B:493.88 };
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.frequency.value = freq[n]; o.type = "triangle"; g.gain.setValueAtTime(0.25, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.8);
    } catch {}
    setTimeout(()=>setActive(null), 300);
  };
  return (
    <div>
      <div className="no-scrollbar flex gap-1 overflow-x-auto pb-1">{notes.map(n => <button key={n} onClick={()=>play(n)} className={`min-w-[44px] flex-1 rounded-b-lg border py-10 text-xs font-black transition ${n.includes("#") ? "bg-black text-white border-black" : "bg-white border-neutral-300"} ${active===n?"!bg-neutral-400 !text-black":""}`}>{n}</button>)}</div>
      <p className="mt-2 text-xs text-neutral-500">Tap keys to hear notes. Practice the C major scale: C D E F G A B C.</p>
    </div>
  );
}

export function BreathingTimer({ minutes, onDone }: { minutes: number; onDone?: ()=>void }) {
  const [left, setLeft] = useState(minutes*60); const [running, setRunning] = useState(false); const [phase, setPhase] = useState("Breathe in");
  useEffect(() => { if (!running) return; const id = setInterval(() => setLeft(v => { if (v<=1){ setRunning(false); onDone?.(); return 0; } return v-1; }), 1000); return () => clearInterval(id); }, [running, onDone]);
  useEffect(() => { const c = Math.floor(left) % 8; setPhase(c<4 ? "Breathe in…" : "Breathe out…"); }, [left]);
  const mm = Math.floor(left/60), ss = String(left%60).padStart(2,"0");
  return (
    <div className="flex flex-col items-center py-4 sm:py-6">
      <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
        <div className={`absolute inset-0 rounded-full border-2 border-black ${running?"breathe-ring":""}`} />
        <div className="flex h-26 w-26 items-center justify-center rounded-full bg-black text-center text-white sm:h-32 sm:w-32"><div><p className="text-xl font-black sm:text-2xl">{mm}:{ss}</p><p className="text-xs opacity-80">{phase}</p></div></div>
      </div>
      <div className="mt-5 flex gap-2">
        <button onClick={()=>setRunning(r=>!r)} className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white"><Play className="h-4 w-4" /> {running ? "Pause" : "Start"}</button>
        <button onClick={()=>{setLeft(minutes*60); setRunning(false);}} className="rounded-full border border-neutral-300 px-5 py-3 text-sm font-bold">Reset</button>
      </div>
    </div>
  );
}

export function DoneBadge({ done }: { done: boolean }) {
  return done ? <span className="inline-flex items-center gap-1 rounded-full bg-black px-3 py-1 text-xs font-bold text-white"><Check className="h-3 w-3" /> Done</span> : <span className="inline-flex items-center gap-1 rounded-full border border-neutral-300 px-3 py-1 text-xs font-bold text-neutral-500"><Lock className="h-3 w-3" /> Pending</span>;
}
