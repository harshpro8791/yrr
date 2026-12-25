"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Pause, Square, Volume2, Waves, Timer } from "lucide-react";
import { Bar } from "./widgets";

// ── 40Hz binaural waves via WebAudio (left 200Hz + right 240Hz = 40Hz gamma beat) ──
export function FocusWaves({ onPlay }: { onPlay?: () => void }) {
  const [playing, setPlaying] = useState(false);
  const [preset, setPreset] = useState("40");
  const [volume, setVolume] = useState(0.5);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ oscL: OscillatorNode; oscR: OscillatorNode; gain: GainNode } | null>(null);

  const presets: Record<string, { label: string; left: number; right: number; desc: string }> = {
    "40": { label: "40Hz Gamma", left: 200, right: 240, desc: "Deep focus & alertness" },
    "10": { label: "10Hz Alpha", left: 200, right: 210, desc: "Calm & relaxed focus" },
    "6": { label: "6Hz Theta", left: 200, right: 206, desc: "Meditation & creativity" },
  };

  const stop = () => {
    if (nodesRef.current && ctxRef.current) {
      try { nodesRef.current.oscL.stop(); nodesRef.current.oscR.stop(); nodesRef.current.gain.disconnect(); } catch {}
      nodesRef.current = null;
    }
    setPlaying(false);
  };

  const start = () => {
    stop();
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!ctxRef.current) ctxRef.current = new AC();
      const ctx = ctxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const p = presets[preset];
      const gain = ctx.createGain(); gain.gain.value = volume * 0.15;
      const merger = ctx.createChannelMerger(2);
      const oscL = ctx.createOscillator(); oscL.type = "sine"; oscL.frequency.value = p.left;
      const oscR = ctx.createOscillator(); oscR.type = "sine"; oscR.frequency.value = p.right;
      const gL = ctx.createGain(); const gR = ctx.createGain();
      oscL.connect(gL); gL.connect(merger, 0, 0);
      oscR.connect(gR); gR.connect(merger, 0, 1);
      merger.connect(gain); gain.connect(ctx.destination);
      oscL.start(); oscR.start();
      nodesRef.current = { oscL, oscR, gain };
      setPlaying(true); onPlay?.();
    } catch {}
  };

  useEffect(() => { if (nodesRef.current) nodesRef.current.gain.gain.value = volume * 0.15; }, [volume]);
  useEffect(() => () => stop(), []);

  return (
    <div className="rounded-2xl border border-neutral-200 p-4">
      <div className="flex items-center gap-2"><Waves className="h-5 w-5" /><h3 className="font-black">Brain waves (40Hz)</h3>{playing && <span className="ml-auto flex items-center gap-1 text-xs font-bold text-green-600"><span className="blink h-2 w-2 rounded-full bg-green-500" /> Playing</span>}</div>
      <p className="mt-1 text-xs text-neutral-500">Headphones recommended. Real WebAudio-generated binaural beats — left ear {presets[preset].left}Hz, right ear {presets[preset].right}Hz.</p>
      <div className="mt-3 flex flex-wrap gap-2">{Object.entries(presets).map(([k, p]) => <button key={k} onClick={() => { setPreset(k); if (playing) setTimeout(start, 50); }} className={`rounded-full px-4 py-2 text-sm font-bold ${preset === k ? "bg-black text-white" : "border border-neutral-300"}`}>{p.label}</button>)}</div>
      <p className="mt-2 text-xs font-bold text-neutral-500">{presets[preset].desc}</p>
      <div className="mt-3 flex items-center gap-3"><Volume2 className="h-4 w-4 shrink-0" /><input type="range" min={0} max={100} value={volume * 100} onChange={e => setVolume(parseInt(e.target.value) / 100)} className="w-full accent-black" /></div>
      <div className="mt-3 flex gap-2">
        {playing ? <button onClick={stop} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black py-3 font-bold text-white"><Pause className="h-4 w-4" /> Stop waves</button>
        : <button onClick={start} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black py-3 font-bold text-white"><Play className="h-4 w-4" /> Play {presets[preset].label}</button>}
      </div>
      <p className="mt-2 text-[11px] text-neutral-400">For focus & relaxation only — not medical treatment. Keep volume comfortable.</p>
    </div>
  );
}

// ── Focus timer (Pomodoro) ──
export function FocusTimer({ onDone }: { onDone?: (minutes: number) => void }) {
  const [mins, setMins] = useState(25);
  const [left, setLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft(v => {
      if (v <= 1) { setRunning(false); setDone(true); onDone?.(mins); return 0; }
      return v - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [running, mins, onDone]);
  const pick = (m: number) => { setMins(m); setLeft(m * 60); setRunning(false); setDone(false); };
  const mm = Math.floor(left / 60), ss = String(left % 60).padStart(2, "0");
  const pct = ((mins * 60 - left) / (mins * 60)) * 100;
  return (
    <div className="rounded-2xl border border-neutral-200 p-4">
      <div className="flex items-center gap-2"><Timer className="h-5 w-5" /><h3 className="font-black">Focus timer</h3></div>
      <div className="mt-3 flex gap-2">{[25, 50, 90].map(m => <button key={m} onClick={() => pick(m)} className={`flex-1 rounded-xl border py-2 text-sm font-bold ${mins === m ? "border-black bg-black text-white" : "border-neutral-300"}`}>{m} min</button>)}</div>
      <p className="mt-4 text-center text-5xl font-black tabular-nums">{mm}:{ss}</p>
      <div className="mt-3"><Bar value={pct} /></div>
      <div className="mt-3 flex gap-2">
        <button onClick={() => { if (done) { setLeft(mins * 60); setDone(false); } setRunning(r => !r); }} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black py-3 font-bold text-white">{running ? <><Pause className="h-4 w-4" /> Pause</> : <><Play className="h-4 w-4" /> {done ? "Restart" : "Start focus"}</>}</button>
        <button onClick={() => { setLeft(mins * 60); setRunning(false); setDone(false); }} className="flex items-center gap-1 rounded-full border border-neutral-300 px-4 py-3 font-bold"><Square className="h-4 w-4" /> Reset</button>
      </div>
      {done && <p className="mt-2 text-center text-sm font-black">🎉 Focus session complete! Take a 5-min break.</p>}
      <p className="mt-2 text-xs text-neutral-400">Technique: work in full focus, then rest. No phone during the timer.</p>
    </div>
  );
}
