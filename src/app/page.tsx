"use client";
import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Search, Brain, Dumbbell, Trophy, Zap, Crown, PenTool, Sparkles, Target,
  BookOpen, Flower2, UtensilsCrossed, GraduationCap, Bot, BarChart3, User, Menu, X, Check,
  Flame, Clock, Star, ChevronRight, Play, Bookmark, Droplets, RefreshCw, Award, CalendarDays, Settings
} from "lucide-react";
import { StoreProvider, useStore, type Mission } from "@/lib/store";
import { DAILY_SKILLS, PSYCH_LESSONS, DETECTIVE_CASES, DETECTIVE_DRILLS, FITNESS_LEVELS, SPORTS_DRILLS, CHESS_PUZZLES, LIBRARY, SUBJECTS, DIET_TEMPLATES, ACHIEVEMENTS, skillForDate, todayKey, dayIndex, seededPick } from "@/lib/data";
import { Bar, Quiz, ReactionGame, MemoryGame, MathGame, LogicGame, PatternGame, ObservationGame, Piano, BreathingTimer, DoneBadge } from "@/components/widgets";
import { ChessBoard, PuzzleBoard } from "@/components/chess";
import { SUBJECT_CONTENT, LIBRARY_NOTES, CALLIGRAPHY_PATH, PIANO_PATH, FITNESS_MOVES, MARTIAL_MOVES, SPORTS_ACTIVITIES, PSYCH_EXTRA, PSYCH_SCENARIOS } from "@/lib/curriculum";
import { RepCounter, HoldTimer, AgilityGame, JumpCounter, FocusCatch, SprintIntervals } from "@/components/training";
import { FocusWaves, FocusTimer } from "@/components/focus";

type View = "dashboard"|"detective"|"psychology"|"fitness"|"sports"|"mind"|"chess"|"creative"|"skill"|"missions"|"library"|"meditation"|"diet"|"subjects"|"coach"|"progress"|"profile"|"focus"|"diary";

const NAV: { id: View; label: string; icon: React.ElementType; group: string }[] = [
  { id:"dashboard", label:"Dashboard", icon: LayoutDashboard, group:"Academy" },
  { id:"missions", label:"Daily Missions", icon: Target, group:"Academy" },
  { id:"skill", label:"Daily New Skill", icon: Sparkles, group:"Academy" },
  { id:"detective", label:"Detective Academy", icon: Search, group:"Training" },
  { id:"psychology", label:"Psychology", icon: Brain, group:"Training" },
  { id:"fitness", label:"Fitness & Martial Arts", icon: Dumbbell, group:"Training" },
  { id:"sports", label:"Sports Academy", icon: Trophy, group:"Training" },
  { id:"mind", label:"Mind Training", icon: Zap, group:"Training" },
  { id:"chess", label:"Chess Academy", icon: Crown, group:"Training" },
  { id:"creative", label:"Creative Skills", icon: PenTool, group:"Training" },
  { id:"library", label:"Personal Library", icon: BookOpen, group:"Learning" },
  { id:"subjects", label:"All-Subject Mastery", icon: GraduationCap, group:"Learning" },
  { id:"meditation", label:"Meditation Academy", icon: Flower2, group:"Wellbeing" },
  { id:"diet", label:"Diet Planner", icon: UtensilsCrossed, group:"Wellbeing" },
  { id:"coach", label:"Assistant AI", icon: Bot, group:"Wellbeing" },
  { id:"focus", label:"Focus Mode", icon: Zap, group:"Wellbeing" },
  { id:"diary", label:"Personal Diary", icon: PenTool, group:"Wellbeing" },
  { id:"progress", label:"Progress & Reports", icon: BarChart3, group:"Wellbeing" },
  { id:"profile", label:"Profile & Settings", icon: User, group:"Wellbeing" },
];

function genMissions(date: string): Mission[] {
  const d = new Date(date + "T12:00:00"); const seed = dayIndex(d);
  const skill = skillForDate(d);
  const psych = seededPick(PSYCH_LESSONS, seed);
  const caseC = seededPick(DETECTIVE_CASES, seed, 1);
  const drill = seededPick(DETECTIVE_DRILLS, seed, 2);
  const sport = seededPick(SPORTS_DRILLS, seed, 3);
  const puzzle = seededPick(CHESS_PUZZLES, seed, 4);
  const book = seededPick(LIBRARY, seed, 5);
  const lvl = FITNESS_LEVELS.beginner;
  return [
    { id:`${date}-det`, category:"Detective", title:`Detective mission: ${drill.title}`, desc: drill.desc, xp:30, done:false, date },
    { id:`${date}-case`, category:"Detective", title:`Solve: ${caseC.title}`, desc:`${caseC.level} case · ${caseC.minutes} min`, xp:40, done:false, date },
    { id:`${date}-psy`, category:"Psychology", title:`Lesson: ${psych.title}`, desc:`${psych.level} · ${psych.minutes} min`, xp:30, done:false, date },
    { id:`${date}-fit`, category:"Fitness", title:"Physical drill: Morning routine", desc: lvl.routine.slice(0,3).join(" · "), xp:30, done:false, date },
    { id:`${date}-mind`, category:"Mind", title:"Mind game: 10-minute brain session", desc:"Play any game in Mind Training", xp:25, done:false, date },
    { id:`${date}-chess`, category:"Chess", title:`Chess challenge: ${puzzle.title}`, desc:`${puzzle.level} puzzle`, xp:30, done:false, date },
    { id:`${date}-cre`, category:"Creative", title:"Creative exercise: 10-min practice", desc:"Calligraphy or piano — your choice", xp:20, done:false, date },
    { id:`${date}-skill`, category:"New Skill", title:`New skill: ${skill.title}`, desc: skill.assignment.slice(0,80)+"…", xp:40, done:false, date },
    { id:`${date}-read`, category:"Reading", title:`Read: ${book.title}`, desc:`${book.subject} · 15 pages`, xp:25, done:false, date },
    { id:`${date}-med`, category:"Meditation", title:"Meditation: 5-minute session", desc:"Breathing awareness + mindfulness", xp:20, done:false, date },
  ];
}

function Onboarding() {
  const { patch } = useStore();
  const [name, setName] = useState("");
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm">
      <div className="rise my-auto w-full max-w-md rounded-3xl bg-white p-5 text-center shadow-2xl sm:p-8">
        <img src="/images/logo.png" alt="MASTERY logo" className="mx-auto h-20 w-20 rounded-3xl border border-neutral-200 object-cover sm:h-24 sm:w-24" />
        <p className="mt-3 text-2xl font-black tracking-[0.2em]">MASTERY</p>
        <p className="mt-1 text-xs font-bold uppercase tracking-widest text-neutral-400">Life Mastery Academy</p>
        <div className="mt-5 rounded-2xl bg-black p-4 text-white">
          <p className="font-black">✓ No login. No password. No Google.</p>
          <p className="mt-1 text-sm text-white/70">Bas naam likho aur training shuru karo. Progress auto-save hota hai.</p>
        </div>
        <input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&patch({name:name.trim()||"Student", onboarded:true})} placeholder="Apna naam likho (e.g. Aarav)" className="mt-4 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-center font-semibold outline-none focus:border-black" />
        <button onClick={()=>patch({name:name.trim()||"Student", onboarded:true})} className="mt-3 w-full rounded-full bg-black py-3.5 font-black text-white">Enter Academy →</button>
        <button onClick={()=>patch({name:"Student", onboarded:true})} className="mt-2 w-full py-2 text-sm font-bold text-neutral-500 underline">Skip — just start training</button>
      </div>
    </div>
  );
}

function Shell() {
  const { s, level, patch } = useStore();
  const [view, setView] = useState<View>("dashboard");
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState("");
  const today = todayKey();
  const todays = s.missions.filter(m => m.date === today);
  const doneCount = todays.filter(m => m.done).length;
  const pct = todays.length ? Math.round((doneCount / todays.length) * 100) : 0;
  const skill = skillForDate(new Date());
  const xpInLevel = s.xp - Math.pow(level-1, 2) * 100;
  const xpForNext = Math.pow(level, 2) * 100 - Math.pow(level-1, 2) * 100;

  const go = (v: View) => { setView(v); setMobile(false); window.scrollTo({ top: 0 }); };

  const filteredNav = NAV.filter(n => n.label.toLowerCase().includes(query.toLowerCase()));
  const bottomNav: { id: View; label: string; icon: React.ElementType }[] = [
    { id:"dashboard", label:"Home", icon: LayoutDashboard },
    { id:"missions", label:"Missions", icon: Target },
    { id:"skill", label:"Skill", icon: Sparkles },
    { id:"coach", label:"Coach", icon: Bot },
    { id:"progress", label:"Progress", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      {!s.onboarded && <Onboarding />}
      {/* Mobile topbar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-neutral-200 bg-white/90 px-3 py-2 backdrop-blur lg:hidden">
        <button onClick={()=>setMobile(true)} aria-label="Menu" className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200"><Menu className="h-5 w-5" /></button>
        <div className="flex items-center gap-2"><img src="/images/logo.png" alt="MASTERY logo" className="h-8 w-8 rounded-lg border border-neutral-200 object-cover" /><p className="text-sm font-black tracking-widest">MASTERY</p></div>
        <button onClick={()=>go("progress")} className="flex items-center gap-1 rounded-full bg-black px-3 py-1.5 text-xs font-bold text-white"><Star className="h-3 w-3" /> {s.xp}</button>
      </header>

      {/* Mobile drawer */}
      {mobile && <div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-black/40" onClick={()=>setMobile(false)} /><aside className="absolute left-0 top-0 flex h-full w-[85vw] max-w-72 flex-col bg-black p-5 text-white"><div className="flex items-center justify-between"><div className="flex items-center gap-2"><img src="/images/logo.png" alt="MASTERY logo" className="h-10 w-10 rounded-xl bg-white object-cover" /><p className="font-black tracking-widest">MASTERY</p></div><button onClick={()=>setMobile(false)} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20"><X className="h-5 w-5" /></button></div><nav className="no-scrollbar mt-6 flex-1 space-y-1 overflow-y-auto pb-4">{NAV.map(n => <button key={n.id} onClick={()=>go(n.id)} className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${view===n.id?"bg-white text-black":"text-white/70 hover:bg-white/10"}`}><n.icon className="h-4 w-4 shrink-0" />{n.label}</button>)}</nav></aside></div>}

      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-black p-5 text-white lg:flex">
          <div className="flex items-center gap-3"><img src="/images/logo.png" alt="MASTERY logo" className="h-12 w-12 rounded-2xl bg-white object-cover" /><div><p className="text-lg font-black tracking-[0.2em]">MASTERY</p><p className="text-[10px] uppercase tracking-widest text-white/50">Life Mastery Academy</p></div></div>
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search sections…" className="mt-5 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm outline-none placeholder:text-white/40" />
          <nav className="no-scrollbar mt-4 flex-1 space-y-4 overflow-y-auto">
            {["Academy","Training","Learning","Wellbeing"].map(g => (
              <div key={g}><p className="mb-1 px-2 text-[10px] font-bold uppercase tracking-widest text-white/40">{g}</p>
                {filteredNav.filter(n=>n.group===g).map(n => <button key={n.id} onClick={()=>go(n.id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition ${view===n.id?"bg-white text-black":"text-white/70 hover:bg-white/10 hover:text-white"}`}><n.icon className="h-4 w-4 shrink-0" />{n.label}{n.id==="missions"&&todays.length>0&&<span className="ml-auto rounded-full bg-white/20 px-2 py-0.5 text-[10px]">{doneCount}/{todays.length}</span>}</button>)}
              </div>
            ))}
          </nav>
          <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center justify-between"><p className="text-sm font-bold">{s.name}</p><span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-black">LVL {level}</span></div>
            <div className="mt-2"><Bar value={xpInLevel} max={xpForNext} dark /></div>
            <p className="mt-1 text-[11px] text-white/60">{s.xp} XP · {s.streak}-day streak</p>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-6xl px-3 py-4 pb-24 sm:px-6 sm:py-6 lg:px-8 lg:pb-8">
            {view==="dashboard" && <Dashboard go={go} pct={pct} todays={todays} skill={skill} />}
            {view==="missions" && <MissionsView />}
            {view==="skill" && <SkillView />}
            {view==="detective" && <DetectiveView />}
            {view==="psychology" && <PsychologyView />}
            {view==="fitness" && <FitnessView />}
            {view==="sports" && <SportsView />}
            {view==="mind" && <MindView />}
            {view==="chess" && <ChessView />}
            {view==="creative" && <CreativeView />}
            {view==="library" && <LibraryView />}
            {view==="subjects" && <SubjectsView />}
            {view==="meditation" && <MeditationView />}
            {view==="diet" && <DietView />}
            {view==="coach" && <CoachView />}
            {view==="focus" && <FocusView />}
            {view==="diary" && <DiaryView />}
            {view==="progress" && <ProgressView />}
            {view==="profile" && <ProfileView />}
          </div>
          <footer className="border-t border-neutral-200 px-6 py-6 pb-28 text-center text-xs text-neutral-400 lg:pb-6"><img src="/images/logo.png" alt="MASTERY logo" className="mx-auto mb-2 h-10 w-10 rounded-xl border border-neutral-200 object-cover" />MASTERY Academy · Train mind, body & character daily · All detective cases are fictional & educational</footer>
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="pb-safe fixed bottom-0 left-0 right-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur lg:hidden">
        <div className="grid grid-cols-6">
          {bottomNav.map(n => <button key={n.id} onClick={()=>go(n.id)} className={`flex flex-col items-center gap-0.5 py-2 text-[10px] font-bold ${view===n.id?"text-black":"text-neutral-400"}`}><n.icon className="h-5 w-5" />{n.label}</button>)}
          <button onClick={()=>setMobile(true)} className="flex flex-col items-center gap-0.5 py-2 text-[10px] font-bold text-neutral-400"><Menu className="h-5 w-5" />More</button>
        </div>
      </nav>
    </div>
  );
}

function PageHead({ title, sub, action }: { title: string; sub: string; action?: React.ReactNode }) {
  return <div className="rise mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-6"><div className="min-w-0"><h1 className="text-xl font-black tracking-tight sm:text-3xl">{title}</h1><p className="mt-1 text-xs text-neutral-500 sm:text-sm">{sub}</p></div>{action}</div>;
}
function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-neutral-200 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:rounded-3xl sm:p-5 ${className}`}>{children}</div>;
}
function Stat({ label, value, icon: Icon }: { label: string; value: string; icon: React.ElementType }) {
  return <div className="rounded-2xl border border-neutral-200 p-3 sm:p-4"><div className="flex items-center gap-1.5 text-neutral-400"><Icon className="h-4 w-4 shrink-0" /><p className="truncate text-[10px] font-bold uppercase tracking-widest sm:text-[11px]">{label}</p></div><p className="mt-1 text-xl font-black sm:text-2xl">{value}</p></div>;
}

// ── Dashboard ──────────────────────────────────────────────────────────
function Dashboard({ go, pct, todays, skill }: { go: (v: View)=>void; pct: number; todays: Mission[]; skill: typeof DAILY_SKILLS[0] }) {
  const { s, level, toggleMission, addXp } = useStore();
  const today = todayKey();
  const medToday = s.medSessions.filter(m=>m.date===today).reduce((a,b)=>a+b.minutes,0);
  const water = s.water[today] ?? 0;
  const weekLogs = s.logs.filter(l => { const d = new Date(l.date+"T12:00:00"); const now = new Date(); return (now.getTime()-d.getTime())/86400000 < 7; });
  const weekXp = weekLogs.reduce((a,b)=>a+b.xp,0);
  const catXp = (c:string) => s.logs.filter(l=>l.category===c).reduce((a,b)=>a+b.xp,0);
  return (
    <div className="rise">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
        <div className="min-w-0"><p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">{new Date().toLocaleDateString("en-IN",{weekday:"long", day:"numeric", month:"long", year:"numeric"})}</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-4xl">Good day, {s.name}.</h1><p className="mt-1 text-xs text-neutral-500 sm:text-sm">Level {level} · {s.streak}-day streak · {pct}% of today's missions complete</p></div>
        <button onClick={()=>go("coach")} className="rounded-full bg-black px-4 py-2.5 text-sm font-bold text-white sm:px-5 sm:py-3">Ask your coach</button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm"><span className="font-black">✓ No login needed</span><span className="text-neutral-500">— app direct khulta hai, progress auto-save hota hai. Password/Google ka koi jhanjhat nahi.</span></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Total XP" value={String(s.xp)} icon={Star} />
        <Stat label="Streak" value={`${s.streak} days`} icon={Flame} />
        <Stat label="Missions today" value={`${pct}%`} icon={Target} />
        <Stat label="Week XP" value={String(weekXp)} icon={BarChart3} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between"><h2 className="font-black">Today's training schedule</h2><button onClick={()=>go("missions")} className="text-sm font-bold underline">All missions</button></div>
          <div className="mt-3"><Bar value={pct} /></div>
          <div className="mt-4 space-y-2">
            {todays.length===0 && <p className="text-sm text-neutral-500">No missions yet — open Daily Missions to generate today's set.</p>}
            {todays.slice(0,6).map(m => (
              <div key={m.id} className="flex items-center gap-3 rounded-2xl border border-neutral-100 p-3">
                <button onClick={()=>toggleMission(m.id)} className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${m.done?"border-black bg-black text-white":"border-neutral-300"}`}>{m.done&&<Check className="h-4 w-4" />}</button>
                <div className="min-w-0 flex-1"><p className={`truncate text-sm font-bold ${m.done?"line-through opacity-50":""}`}>{m.title}</p><p className="text-xs text-neutral-400">{m.category} · +{m.xp} XP</p></div>
                <DoneBadge done={m.done} />
              </div>
            ))}
          </div>
        </Card>
        <div className="space-y-4">
          <Card className="bg-black text-white">
            <p className="text-[11px] font-bold uppercase tracking-widest text-white/50">Today's new skill</p>
            <h3 className="mt-1 text-xl font-black">{skill.title}</h3>
            <p className="mt-1 line-clamp-3 text-sm text-white/70">{skill.intro}</p>
            <button onClick={()=>go("skill")} className="mt-3 rounded-full bg-white px-4 py-2 text-sm font-bold text-black">Start lesson →</button>
          </Card>
          <Card>
            <h3 className="font-black">Mastery by area</h3>
            {[["Mind",catXp("Mind")],["Fitness",catXp("Fitness")],["Chess",catXp("Chess")],["Detective",catXp("Detective")],["Psychology",catXp("Psychology")]].map(([l,v]) => (
              <div key={l as string} className="mt-3"><div className="flex justify-between text-xs font-bold"><span>{l}</span><span className="text-neutral-400">{v} XP</span></div><div className="mt-1"><Bar value={Math.min(100, (v as number)/5)} /></div></div>
            ))}
          </Card>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card><p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Meditation today</p><p className="mt-1 text-2xl font-black">{medToday} min</p><button onClick={()=>go("meditation")} className="mt-2 text-sm font-bold underline">Meditate →</button></Card>
        <Card><p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Water today</p><p className="mt-1 text-2xl font-black">{water}/8 glasses</p><button onClick={()=>go("diet")} className="mt-2 text-sm font-bold underline">Track →</button></Card>
        <Card><p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Reading target</p><p className="mt-1 text-2xl font-black">15 pages</p><button onClick={()=>go("library")} className="mt-2 text-sm font-bold underline">Open library →</button></Card>
        <Card><p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Diet plan</p><p className="mt-1 text-2xl font-black">{s.diet.plan ? "Ready" : "Not set"}</p><button onClick={()=>go("diet")} className="mt-2 text-sm font-bold underline">View plan →</button></Card>
      </div>

      <Card className="mt-4">
        <h3 className="font-black">Weekly performance report</h3>
        <div className="mt-3 grid grid-cols-7 gap-2">
          {Array.from({length:7},(_,i)=>{ const d=new Date(); d.setDate(d.getDate()-(6-i)); const k=todayKey(d); const xp=s.logs.filter(l=>l.date===k).reduce((a,b)=>a+b.xp,0); const max=Math.max(50,...Array.from({length:7},(_,j)=>{const dd=new Date();dd.setDate(dd.getDate()-(6-j));return s.logs.filter(l=>l.date===todayKey(dd)).reduce((a,b)=>a+b.xp,0);})); return <div key={i} className="text-center"><div className="mx-auto flex h-24 w-full max-w-[52px] items-end rounded-xl bg-neutral-100"><div className="w-full rounded-xl bg-black" style={{height:`${Math.max(6,(xp/max)*100)}%`}} /></div><p className="mt-1 text-[10px] font-bold text-neutral-400">{d.toLocaleDateString("en-IN",{weekday:"short"})}</p><p className="text-[11px] font-black">{xp}</p></div>; })}
        </div>
        <p className="mt-3 text-sm text-neutral-500">Total this week: <b className="text-black">{weekXp} XP</b> · {weekLogs.length} activities completed. Keep the streak alive — one mission at a time.</p>
      </Card>
    </div>
  );
}

// ── Missions ───────────────────────────────────────────────────────────
function MissionsView() {
  const { s, setMissions, toggleMission, addXp } = useStore();
  const today = todayKey();
  const [calDate, setCalDate] = useState(today);
  const todays = s.missions.filter(m=>m.date===today);
  const ensure = () => { if (todays.length===0) setMissions([...s.missions, ...genMissions(today)]); };
  useEffect(()=>{ ensure(); // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);
  const done = todays.filter(m=>m.done).length;
  const pct = todays.length ? Math.round(done/todays.length*100) : 0;
  const dayMissions = s.missions.filter(m=>m.date===calDate);
  const dates = Array.from({length:14},(_,i)=>{ const d=new Date(); d.setDate(d.getDate()-(13-i)); return todayKey(d); });
  return (
    <div className="rise">
      <PageHead title="Daily Missions & Drills" sub="A fresh set every day across all academies. Complete them to earn XP and level up." action={<button onClick={ensure} className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-bold text-white"><RefreshCw className="h-4 w-4" /> Regenerate</button>} />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between"><h2 className="font-black">Today · {done}/{todays.length} done</h2><span className="rounded-full bg-black px-3 py-1 text-xs font-bold text-white">{pct}%</span></div>
          <div className="mt-3"><Bar value={pct} /></div>
          <div className="mt-4 space-y-2">
            {todays.map(m => (
              <div key={m.id} className="flex items-center gap-3 rounded-2xl border border-neutral-100 p-3">
                <button onClick={()=>toggleMission(m.id)} className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${m.done?"border-black bg-black text-white":"border-neutral-300"}`}>{m.done&&<Check className="h-4 w-4" />}</button>
                <div className="min-w-0 flex-1"><p className={`text-sm font-bold ${m.done?"line-through opacity-50":""}`}>{m.title}</p><p className="text-xs text-neutral-400">{m.desc}</p></div>
                <span className="shrink-0 rounded-full bg-neutral-100 px-2 py-1 text-[11px] font-bold">+{m.xp} XP</span>
              </div>
            ))}
          </div>
          {pct===100 && todays.length>0 && <div className="mt-4 rounded-2xl bg-black p-4 text-center text-white"><p className="font-black">🎉 Perfect day! All missions complete.</p><p className="text-sm text-white/70">Bonus +50 XP for a flawless day.</p><button onClick={()=>addXp(50,"Perfect day bonus","General")} className="mt-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black">Claim bonus</button></div>}
        </Card>
        <Card>
          <h3 className="flex items-center gap-2 font-black"><CalendarDays className="h-4 w-4" /> Mission history</h3>
          <div className="mt-3 grid grid-cols-7 gap-1">{dates.map(d => { const ms=s.missions.filter(m=>m.date===d); const dn=ms.filter(m=>m.done).length; const full=ms.length>0&&dn===ms.length; return <button key={d} onClick={()=>setCalDate(d)} className={`rounded-lg border p-1.5 text-center ${calDate===d?"border-black bg-black text-white":"border-neutral-200"}`}><p className="text-[10px] font-bold">{new Date(d+"T12:00:00").getDate()}</p><p className={`text-[9px] ${full?"font-black":"opacity-60"}`}>{ms.length?`${dn}/${ms.length}`:"—"}</p></button>; })}</div>
          <p className="mt-3 text-sm font-bold">{calDate} · {dayMissions.filter(m=>m.done).length}/{dayMissions.length} done</p>
          <div className="mt-2 space-y-1">{dayMissions.map(m=><p key={m.id} className={`text-xs ${m.done?"line-through opacity-50":""}`}>{m.done?"✓":"○"} {m.title}</p>)}{dayMissions.length===0&&<p className="text-xs text-neutral-400">No missions recorded for this date.</p>}</div>
        </Card>
      </div>
    </div>
  );
}

// ── Daily Skill ────────────────────────────────────────────────────────
function SkillView() {
  const { s, patch, addXp } = useStore();
  const skill = skillForDate(new Date());
  const done = s.skillsDone.includes(skill.id);
  const [tab, setTab] = useState<"learn"|"quiz">("learn");
  return (
    <div className="rise">
      <PageHead title="Daily New Skill" sub={`Assigned automatically · ${todayKey()} · Never repeats until the full cycle completes`} />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-black px-3 py-1 text-xs font-bold text-white">{skill.tag}</span>{done&&<DoneBadge done />}</div>
          <h2 className="mt-3 text-2xl font-black">{skill.title}</h2>
          <p className="mt-1 text-neutral-600">{skill.intro}</p>
          <div className="mt-4 flex gap-2"><button onClick={()=>setTab("learn")} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="learn"?"bg-black text-white":"border border-neutral-300"}`}>Lesson</button><button onClick={()=>setTab("quiz")} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="quiz"?"bg-black text-white":"border border-neutral-300"}`}>Quiz</button></div>
          {tab==="learn" ? (
            <div className="mt-4 space-y-4">
              <div><h3 className="font-black">Complete explanation</h3>{skill.explain.map((e,i)=><p key={i} className="mt-1 text-sm leading-relaxed text-neutral-600">{e}</p>)}</div>
              <div><h3 className="font-black">Practical examples</h3>{skill.examples.map((e,i)=><p key={i} className="mt-1 rounded-xl bg-neutral-50 p-3 text-sm">💡 {e}</p>)}</div>
              <div className="rounded-2xl bg-black p-4 text-white"><h3 className="font-black">📝 Practical assignment</h3><p className="mt-1 text-sm text-white/80">{skill.assignment}</p></div>
              <button disabled={done} onClick={()=>{ patch({ skillsDone:[...s.skillsDone, skill.id] }); addXp(40, `Daily skill: ${skill.title}`, "New Skill"); }} className="w-full rounded-full bg-black py-3 font-bold text-white disabled:opacity-40">{done?"✓ Completed":"Mark lesson complete (+40 XP)"}</button>
            </div>
          ) : <div className="mt-4"><Quiz id={skill.id} quiz={skill.quiz} onDone={()=>{ if(!done){ patch({skillsDone:[...s.skillsDone, skill.id]}); } }} /></div>}
        </Card>
        <Card>
          <h3 className="font-black">Skill cycle ({DAILY_SKILLS.length} skills)</h3>
          <div className="mt-3 space-y-1">{DAILY_SKILLS.map(sk => { const isToday = sk.id===skill.id; const isDone = s.skillsDone.includes(sk.id); return <div key={sk.id} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${isToday?"bg-black text-white":"border border-neutral-100"}`}><span>{isDone?"✓":isToday?"●":"○"}</span><span className="flex-1 font-semibold">{sk.title}</span>{isToday&&<span className="text-[10px] font-bold uppercase">Today</span>}</div>; })}</div>
          <p className="mt-3 text-xs text-neutral-400">Completed: {s.skillsDone.length}/{DAILY_SKILLS.length} in this cycle.</p>
        </Card>
      </div>
    </div>
  );
}

// ── Detective ──────────────────────────────────────────────────────────
function DetectiveView() {
  const { s, patch, addXp } = useStore();
  const [caseId, setCaseId] = useState(DETECTIVE_CASES[0].id);
  const [sel, setSel] = useState<number|null>(null);
  const [revealed, setRevealed] = useState(false);
  const [drill, setDrill] = useState<string>("observation");
  const c = DETECTIVE_CASES.find(x=>x.id===caseId)!;
  const solved = s.casesDone.includes(c.id);
  return (
    <div className="rise">
      <PageHead title="Detective Training Academy" sub="Observation · Memory · Logic · Deduction — all fictional, educational & lawful." />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap gap-2">{DETECTIVE_CASES.map(x=><button key={x.id} onClick={()=>{setCaseId(x.id); setSel(null); setRevealed(false);}} className={`rounded-full px-4 py-2 text-sm font-bold ${caseId===x.id?"bg-black text-white":"border border-neutral-300"}`}>{x.title} {s.casesDone.includes(x.id)&&"✓"}</button>)}</div>
          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-neutral-400">{c.level} · {c.minutes} min · Fictional case</p>
          <p className="mt-3 leading-relaxed text-neutral-700">{c.story}</p>
          <h3 className="mt-4 font-black">Evidence & clues</h3>
          <ul className="mt-2 space-y-1">{c.clues.map((cl,i)=><li key={i} className="rounded-xl bg-neutral-50 p-3 text-sm">🔍 {cl}</li>)}</ul>
          <h3 className="mt-4 font-black">{c.question}</h3>
          <div className="mt-2 space-y-2">{c.options.map((o,i)=><button key={i} disabled={sel!==null} onClick={()=>{ setSel(i); if(i===c.answer && !solved){ patch({casesDone:[...s.casesDone,c.id]}); addXp(40,`Case solved: ${c.title}`,"Detective"); } }} className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-semibold ${sel!==null?(i===c.answer?"border-black bg-black text-white":i===sel?"border-red-300 bg-red-50":"opacity-50"):"border-neutral-200 hover:border-black"}`}>{o}</button>)}</div>
          {sel!==null && <div className="mt-3 rounded-2xl bg-neutral-50 p-4 text-sm"><b>{sel===c.answer?"✓ Correct deduction!":"✗ Not quite."}</b> {c.explain}<button onClick={()=>setRevealed(true)} className="mt-2 block text-sm font-bold underline">View full solution</button>{revealed&&<p className="mt-1 text-neutral-600">{c.explain}</p>}</div>}
        </Card>
        <div className="space-y-4">
          <Card>
            <h3 className="font-black">Training drills</h3>
            <div className="mt-2 flex flex-wrap gap-1">{DETECTIVE_DRILLS.map(d=><button key={d.id} onClick={()=>setDrill(d.game)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${drill===d.game?"bg-black text-white":"border border-neutral-300"}`}>{d.title}</button>)}</div>
            <div className="mt-3">
              {drill==="observation" && <ObservationGame onScore={(ok)=>ok&&addXp(20,"Observation drill","Detective")} />}
              {drill==="memory" && <MemoryGame onScore={(n)=>n>=3&&addXp(20,"Memory challenge","Detective")} />}
              {drill==="logic" && <LogicGame onScore={(ok)=>ok&&addXp(20,"Logic puzzle","Detective")} />}
              {drill==="pattern" && <PatternGame onScore={(ok)=>ok&&addXp(20,"Pattern recognition","Detective")} />}
            </div>
          </Card>
          <Card>
            <h3 className="font-black">Detective levels</h3>
            {[["Beginner","Observation & memory drills"],["Intermediate","Logic grids & pattern recognition"],["Advanced","Full case deduction"]].map(([l,d])=><div key={l} className="mt-2 rounded-xl bg-neutral-50 p-3"><p className="text-sm font-bold">{l}</p><p className="text-xs text-neutral-500">{d}</p></div>)}
            <p className="mt-3 text-xs text-neutral-400">Cases solved: {s.casesDone.length}/{DETECTIVE_CASES.length}. All scenarios are fictional and focus on lawful, ethical investigation.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ── Psychology ─────────────────────────────────────────────────────────
function PsychologyView() {
  const { s, patch, addXp } = useStore();
  const ALL = [...PSYCH_LESSONS, ...PSYCH_EXTRA];
  const [id, setId] = useState(PSYCH_LESSONS[0].id);
  const [tab, setTab] = useState<"lesson"|"quiz">("lesson");
  const [scen, setScen] = useState(0);
  const [scenSel, setScenSel] = useState<number|null>(null);
  const l = ALL.find(x=>x.id===id)!;
  const done = s.lessonsDone.includes(l.id);
  const sc = PSYCH_SCENARIOS[scen];
  return (
    <div className="rise">
      <PageHead title="Psychology & Human Behaviour" sub="Real knowledge + level-up quizzes + manipulation scenarios. Pass quizzes to level up." />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <h3 className="font-black">Lessons ({s.lessonsDone.length}/{ALL.length} done)</h3>
          <div className="mt-3 max-h-[500px] space-y-1 overflow-y-auto pr-1">{ALL.map(x=><button key={x.id} onClick={()=>{setId(x.id); setTab("lesson");}} className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold ${id===x.id?"bg-black text-white":"border border-neutral-100 hover:border-black"}`}><span>{s.lessonsDone.includes(x.id)?"✓":"○"}</span><span className="flex-1">{x.title}</span><span className="text-[10px] opacity-60">{x.level}</span></button>)}</div>
          <p className="mt-3 text-xs text-neutral-400">Levels: Beginner → Intermediate → Advanced. Complete lessons + quizzes to grow.</p>
        </Card>
        <Card className="lg:col-span-2">
          <div className="flex items-center gap-2"><h2 className="text-xl font-black">{l.title}</h2>{done&&<DoneBadge done />}</div>
          <p className="text-xs text-neutral-400">{l.level} · {l.minutes} min read</p>
          <div className="mt-3 flex gap-2"><button onClick={()=>setTab("lesson")} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="lesson"?"bg-black text-white":"border border-neutral-300"}`}>📖 Lesson</button><button onClick={()=>setTab("quiz")} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="quiz"?"bg-black text-white":"border border-neutral-300"}`}>🎯 Level-up quiz</button></div>
          {tab==="lesson" ? <div className="mt-4 space-y-3">{l.body.map((b,i)=><p key={i} className="rounded-xl bg-neutral-50 p-4 text-sm leading-relaxed">{b}</p>)}<button disabled={done} onClick={()=>{patch({lessonsDone:[...s.lessonsDone,l.id]}); addXp(30,`Psychology: ${l.title}`,"Psychology");}} className="w-full rounded-full bg-black py-3 font-bold text-white disabled:opacity-40">{done?"✓ Completed":"Mark complete (+30 XP)"}</button></div>
          : <div className="mt-4"><Quiz id={l.id} quiz={l.quiz} onDone={()=>{ if(!done) patch({lessonsDone:[...s.lessonsDone,l.id]}); }} /></div>}
          <div className="mt-4 rounded-2xl border border-neutral-200 p-4">
            <div className="flex items-center justify-between"><h3 className="font-black">🧠 Manipulation scenario {scen+1}/{PSYCH_SCENARIOS.length}</h3><button onClick={()=>{setScen((scen+1)%PSYCH_SCENARIOS.length); setScenSel(null);}} className="text-xs font-bold underline">Next scenario</button></div>
            <p className="mt-1 text-sm text-neutral-600">{sc.text}</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">{sc.options.map((o,i)=><button key={i} disabled={scenSel!==null} onClick={()=>{setScenSel(i); if(i===sc.answer) addXp(15,"Scenario solved","Psychology");}} className={`rounded-xl border px-3 py-2 text-left text-sm font-semibold ${scenSel!==null?(i===sc.answer?"border-black bg-black text-white":i===scenSel?"border-red-300 bg-red-50":"opacity-50"):"border-neutral-200 hover:border-black"}`}>{o}</button>)}</div>
            {scenSel!==null && <p className="mt-2 text-sm"><b>{scenSel===sc.answer?"✓ Correct! ":"✗ Not quite. "}</b>{sc.explain}</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Fitness ────────────────────────────────────────────────────────────
function FitnessView() {
  const { s, patch, addXp } = useStore();
  const [tab, setTab] = useState<"fitness"|"martial">("fitness");
  const [lvl, setLvl] = useState("Beginner");
  const [move, setMove] = useState(FITNESS_MOVES[0]);
  const [mmove, setMmove] = useState(MARTIAL_MOVES[0]);
  const moves = tab==="fitness" ? FITNESS_MOVES : MARTIAL_MOVES;
  const filtered = moves.filter(m=>m.level===lvl);
  const cur = tab==="fitness" ? move : mmove;
  const setCur = tab==="fitness" ? setMove : setMmove;
  const reps = parseInt(cur.sets.match(/\d+/)?.[0] ?? "10");
  return (
    <div className="rise">
      <PageHead title="Physical Fitness & Martial Arts" sub="0 se pro tak — actual moves with form steps, rep counters & hold timers." />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap gap-2">
            <button onClick={()=>{setTab("fitness"); setMove(FITNESS_MOVES[0]);}} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="fitness"?"bg-black text-white":"border border-neutral-300"}`}>🏋️ Fitness Moves</button>
            <button onClick={()=>{setTab("martial"); setMmove(MARTIAL_MOVES[0]);}} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="martial"?"bg-black text-white":"border border-neutral-300"}`}>🥋 Martial Arts</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">{["Beginner","Intermediate","Advanced"].map(l=><button key={l} onClick={()=>{setLvl(l); const f=moves.find(m=>m.level===l); if(f) setCur(f);}} className={`rounded-full px-4 py-2 text-sm font-bold ${lvl===l?"bg-black text-white":"border border-neutral-300"}`}>{l}</button>)}</div>
          <div className="mt-3 flex flex-wrap gap-1">{filtered.map(m=><button key={m.name} onClick={()=>setCur(m)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${cur.name===m.name?"bg-black text-white":"border border-neutral-300"}`}>{m.name}</button>)}</div>
          <div className="mt-4 rounded-2xl bg-neutral-50 p-4">
            <h3 className="font-black">{cur.name} <span className="ml-2 rounded-full bg-black px-2 py-0.5 text-[10px] text-white">{cur.level}</span></h3>
            <p className="mt-1 text-sm font-bold text-neutral-500">{cur.sets}</p>
            <ol className="mt-2 space-y-1">{cur.steps.map((st,i)=><li key={i} className="text-sm"><b>{i+1}.</b> {st}</li>)}</ol>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {cur.timer ? <HoldTimer seconds={cur.timer} label={`${cur.name} hold`} onDone={()=>addXp(15,`${cur.name} done`,"Fitness")} />
            : <RepCounter target={reps} label={`${cur.name} — ${cur.sets}`} onDone={()=>addXp(15,`${cur.name} done`,"Fitness")} />}
            <div className="rounded-2xl border border-neutral-200 p-4">
              <p className="text-sm font-bold">Form checklist</p>
              {["Breathe steadily","Start slow, master form first","Stop if anything hurts","Rest 60s between sets"].map(x=><p key={x} className="mt-1 text-sm">✓ {x}</p>)}
              <p className="mt-2 text-xs text-neutral-400">Level up: master Beginner → Intermediate → Advanced. Pro = perfect form at Advanced.</p>
            </div>
          </div>
        </Card>
        <div className="space-y-4">
          <Card>
            <h3 className="font-black">Martial arts safety</h3>
            <p className="mt-1 text-sm text-neutral-600">Safe fundamentals only. Advanced techniques require a qualified instructor.</p>
            <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs">⚠️ Never practice strikes, locks, or sparring without a qualified instructor. Stop if anything hurts. This section teaches awareness, fitness, and safe basics only.</p>
            <p className="mt-2 text-sm">Progression: Stances → Blocks → Punches → Kicks → Flows → Kata. Each level needs perfect form before the next.</p>
          </Card>
          <Card><h3 className="font-black">Fitness XP</h3><p className="mt-1 text-2xl font-black">{s.logs.filter(l=>l.category==="Fitness").reduce((a,b)=>a+b.xp,0)} XP</p><p className="text-sm text-neutral-500">Complete moves with counters & timers to grow strength, mobility & discipline.</p></Card>
        </div>
      </div>
    </div>
  );
}

// ── Sports ─────────────────────────────────────────────────────────────
function SportsView() {
  const { s, addXp } = useStore();
  const [act, setAct] = useState("reaction");
  const [best, setBest] = useState<number|null>(null);
  const [bestAgility, setBestAgility] = useState<number|null>(null);
  return (
    <div className="rise">
      <PageHead title="Sports Training Academy" sub="Actual interactive training — no tick-marking. Train speed, agility, balance & focus." />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap gap-2">{SPORTS_ACTIVITIES.map(a=><button key={a.id} onClick={()=>setAct(a.id)} className={`rounded-full px-4 py-2 text-sm font-bold ${act===a.id?"bg-black text-white":"border border-neutral-300"}`}>{a.title}</button>)}</div>
          <p className="mt-2 text-sm text-neutral-500">{SPORTS_ACTIVITIES.find(a=>a.id===act)?.desc}</p>
          <div className="mt-4">
            {act==="reaction" && <div><ReactionGame onScore={(ms)=>{ setBest(ms); if(ms<350) addXp(20,"Fast reaction","Sports"); }} />{best&&<p className="mt-2 text-sm font-bold">Best: {best} ms {best<250?"· Elite!":best<350?"· Great!":"· Keep training!"}</p>}</div>}
            {act==="agility" && <div><AgilityGame onDone={(ms)=>{ setBestAgility(ms); addXp(20,"Agility sequence","Sports"); }} />{bestAgility&&<p className="mt-2 text-sm font-bold">Best: {(bestAgility/1000).toFixed(1)}s {bestAgility<8000?"· Lightning!":bestAgility<15000?"· Great!":"· Keep training!"}</p>}</div>}
            {act==="balance" && <HoldTimer seconds={30} label="Single-leg balance hold (30s)" onDone={()=>addXp(20,"Balance hold 30s","Sports")} />}
            {act==="jumps" && <JumpCounter target={10} onDone={()=>addXp(20,"10 explosive jumps","Sports")} />}
            {act==="catch" && <FocusCatch onDone={(ms)=>ms<500&&addXp(20,"Focus catch","Sports")} />}
            {act==="sprint" && <SprintIntervals onDone={()=>addXp(25,"Sprint intervals","Sports")} />}
          </div>
        </Card>
        <Card>
          <h3 className="font-black">Sports progress</h3>
          <p className="mt-2 text-sm">Reaction best: <b>{best?`${best} ms`:"—"}</b></p>
          <p className="text-sm">Agility best: <b>{bestAgility?`${(bestAgility/1000).toFixed(1)}s`:"—"}</b></p>
          <p className="text-sm">Sports XP: <b>{s.logs.filter(l=>l.category==="Sports").reduce((a,b)=>a+b.xp,0)}</b></p>
          <div className="mt-3"><Bar value={best?Math.max(0,100-(best-150)/3):0} /></div>
          <p className="mt-3 text-xs text-neutral-400">Daily: 1 reaction round + 1 agility round + 1 balance hold. Progressive levels unlock as your times improve.</p>
          <h4 className="mt-4 font-black">Technique tips</h4>
          {["Reaction: watch the center, don't guess — wait for the change.","Agility: eyes up, not down at your feet.","Balance: fix your gaze on one point.","Jumps: land soft, knees out — quality over count."].map(x=><p key={x} className="mt-1 rounded-xl bg-neutral-50 p-3 text-sm">💡 {x}</p>)}
        </Card>
      </div>
    </div>
  );
}

// ── Mind ───────────────────────────────────────────────────────────────
function MindView() {
  const { addXp, patch, s } = useStore();
  const [game, setGame] = useState("memory");
  const [best, setBest] = useState(s.mindBest);
  const games = [["memory","Memory Sequence"],["math","Mental Mathematics"],["logic","Logical Reasoning"],["pattern","Pattern Recognition"],["reaction","Reaction & Attention"],["observation","Observation Game"]];
  return (
    <div className="rise">
      <PageHead title="Mind Training Academy" sub="Memory · Focus · Patience · Observation · Problem-solving" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap gap-2">{games.map(([id,l])=><button key={id} onClick={()=>setGame(id)} className={`rounded-full px-4 py-2 text-sm font-bold ${game===id?"bg-black text-white":"border border-neutral-300"}`}>{l}</button>)}</div>
          <div className="mt-4">
            {game==="memory" && <MemoryGame onScore={(n)=>{ if(n>=4){ addXp(30,"Memory level 4","Mind"); patch({mindBest:Math.max(best,n)}); setBest(Math.max(best,n)); } }} />}
            {game==="math" && <MathGame onScore={(n)=>{ if(n>=7) addXp(30,"Mental math 7+","Mind"); }} />}
            {game==="logic" && <LogicGame onScore={(ok)=>ok&&addXp(15,"Logic solved","Mind")} />}
            {game==="pattern" && <PatternGame onScore={(ok)=>ok&&addXp(15,"Pattern found","Mind")} />}
            {game==="reaction" && <ReactionGame onScore={(ms)=>ms<300&&addXp(20,"Sharp reaction","Mind")} />}
            {game==="observation" && <ObservationGame onScore={(ok)=>ok&&addXp(20,"Observation win","Mind")} />}
          </div>
        </Card>
        <div className="space-y-4">
          <Card><h3 className="font-black">Your brain stats</h3><p className="mt-2 text-sm">Best memory level: <b>{best}</b></p><p className="text-sm">Mind XP: <b>{s.logs.filter(l=>l.category==="Mind").reduce((a,b)=>a+b.xp,0)}</b></p><p className="mt-2 text-xs text-neutral-400">Daily mental exercise: 10 minutes of any game + 5 minutes of mindfulness.</p></Card>
          <Card><h3 className="font-black">Daily mental exercises</h3>{["10-min brain game","5-min mindfulness","Mental math × 10","Memory list of 10 items","Focus: single-task 25 min"].map(x=><p key={x} className="mt-1 rounded-xl bg-neutral-50 p-2 text-sm">🧠 {x}</p>)}</Card>
        </div>
      </div>
    </div>
  );
}

// ── Chess ──────────────────────────────────────────────────────────────
function ChessView() {
  const { patch, s, addXp } = useStore();
  const [puzzle, setPuzzle] = useState(CHESS_PUZZLES[0]);
  const [tab, setTab] = useState<"play"|"puzzles"|"learn">("play");
  const [solved, setSolved] = useState<string[]>([]);
  return (
    <div className="rise">
      <PageHead title="Chess Academy" sub="Rules · Openings · Tactics · Endgames — play the AI & solve puzzles" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex gap-2"><button onClick={()=>setTab("play")} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="play"?"bg-black text-white":"border border-neutral-300"}`}>Play vs AI</button><button onClick={()=>setTab("puzzles")} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="puzzles"?"bg-black text-white":"border border-neutral-300"}`}>Tactical puzzles</button><button onClick={()=>setTab("learn")} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="learn"?"bg-black text-white":"border border-neutral-300"}`}>Learn</button></div>
          <div className="mt-4">
            {tab==="play" && <ChessBoard onWin={()=>{ patch({chessWins:s.chessWins+1}); addXp(50,"Chess game won","Chess"); }} />}
            {tab==="puzzles" && <div><div className="mb-3 flex flex-wrap gap-2">{CHESS_PUZZLES.map(p=><button key={p.id} onClick={()=>setPuzzle(p)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${puzzle.id===p.id?"bg-black text-white":"border border-neutral-300"}`}>{p.title} {solved.includes(p.id)&&"✓"}</button>)}</div><p className="mb-2 text-sm font-bold">{puzzle.title} · {puzzle.level}</p><PuzzleBoard fen={puzzle.fen} solution={puzzle.solution} onSolved={()=>{ if(!solved.includes(puzzle.id)){ setSolved([...solved,puzzle.id]); addXp(30,`Puzzle: ${puzzle.title}`,"Chess"); } }} /><p className="mt-2 rounded-xl bg-neutral-50 p-3 text-sm"><b>Hint:</b> {puzzle.hint}<br/><b>Why:</b> {puzzle.explain}</p></div>}
            {tab==="learn" && <div className="space-y-3">{[["How pieces move","King: 1 square any direction. Queen: straight + diagonal. Rook: straight. Bishop: diagonal. Knight: L-shape (jumps!). Pawn: forward, captures diagonally."],["Opening principles","Control the center with pawns & knights. Develop pieces early. Castle to protect your king. Don't bring the queen out too early."],["Checkmate patterns","Back rank mate, smothered mate, ladder mate, queen+king mate. Learn to spot trapped kings."],["Endgame training","King + rook vs king: cut off the king, then mate on the edge. King + queen: drive the king to the corner."],["Positional understanding","Good squares, weak squares, open files, and pawn structure matter more than material in quiet positions."]].map(([t,b])=><div key={t} className="rounded-2xl border border-neutral-100 p-4"><h3 className="font-black">{t}</h3><p className="mt-1 text-sm text-neutral-600">{b}</p></div>)}</div>}
          </div>
        </Card>
        <Card>
          <h3 className="font-black">Chess progress</h3>
          <p className="mt-2 text-sm">Games won: <b>{s.chessWins}</b></p>
          <p className="text-sm">Puzzles solved: <b>{solved.length}/{CHESS_PUZZLES.length}</b></p>
          <p className="text-sm">Chess XP: <b>{s.logs.filter(l=>l.category==="Chess").reduce((a,b)=>a+b.xp,0)}</b></p>
          <div className="mt-3"><Bar value={solved.length/CHESS_PUZZLES.length*100} /></div>
          <p className="mt-3 text-xs text-neutral-400">Daily challenge: solve 1 puzzle + play 1 game. Performance tracking updates automatically.</p>
        </Card>
      </div>
    </div>
  );
}

// ── Creative ───────────────────────────────────────────────────────────
function CreativeView() {
  const { patch, s, addXp } = useStore();
  const [tab, setTab] = useState<"calligraphy"|"piano">("calligraphy");
  const [stage, setStage] = useState(0);
  const [ctab, setCtab] = useState<"learn"|"quiz">("learn");
  const [text, setText] = useState("Mastery");
  const [played, setPlayed] = useState(0);
  const path = tab==="calligraphy" ? CALLIGRAPHY_PATH : PIANO_PATH;
  const cur = path[stage];
  return (
    <div className="rise">
      <PageHead title="Creative Skills Academy" sub="0 se hero tak — step-by-step paths with lessons, practice & quizzes" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex gap-2"><button onClick={()=>{setTab("calligraphy"); setStage(0);}} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="calligraphy"?"bg-black text-white":"border border-neutral-300"}`}>✍️ Calligraphy</button><button onClick={()=>{setTab("piano"); setStage(0);}} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="piano"?"bg-black text-white":"border border-neutral-300"}`}>🎹 Piano</button></div>
          <div className="mt-3 flex flex-wrap gap-1">{path.map((p,i)=><button key={p.stage} onClick={()=>{setStage(i); setCtab("learn");}} className={`rounded-full px-3 py-1.5 text-xs font-bold ${stage===i?"bg-black text-white":"border border-neutral-300"}`}>{p.stage}</button>)}</div>
          <div className="mt-4 flex gap-2"><button onClick={()=>setCtab("learn")} className={`rounded-full px-4 py-2 text-sm font-bold ${ctab==="learn"?"bg-black text-white":"border border-neutral-300"}`}>📖 Lesson</button><button onClick={()=>setCtab("quiz")} className={`rounded-full px-4 py-2 text-sm font-bold ${ctab==="quiz"?"bg-black text-white":"border border-neutral-300"}`}>🎯 Quiz</button></div>
          {ctab==="learn" ? <div className="mt-3 space-y-2">{cur.learn.map((p,i)=><p key={i} className="rounded-xl bg-neutral-50 p-3 text-sm leading-relaxed">{p}</p>)}<div className="rounded-2xl bg-black p-4 text-white"><p className="font-black">✍️ Practice task</p><p className="mt-1 text-sm text-white/80">{cur.practice}</p></div></div>
          : <div className="mt-3"><Quiz id={`${tab}-${stage}`} quiz={cur.quiz} onDone={()=>addXp(20,`${tab} stage ${stage+1} quiz`,"Creative")} /></div>}
          {tab==="calligraphy" ? (
            <div className="mt-4">
              <input value={text} onChange={e=>setText(e.target.value)} className="w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-black" placeholder="Type a word to practice…" />
              <div className="mt-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-center"><p className="text-4xl font-black italic sm:text-5xl" style={{fontFamily:"Georgia, serif"}}>{text || "Aa"}</p><p className="mt-1 text-xs text-neutral-400">Trace slowly · even spacing · smooth joins</p></div>
              <div className="mt-3 grid grid-cols-3 gap-2">{["Aa Bb Cc","Dd Ee Ff","Gg Hh Ii"].map(x=><div key={x} className="rounded-xl border border-neutral-100 p-3 text-center text-lg font-bold">{x}</div>)}</div>
              <button onClick={()=>{ patch({calligraphy:s.calligraphy+1}); addXp(15,"Calligraphy practice","Creative"); }} className="mt-3 w-full rounded-full bg-black py-3 font-bold text-white">Log practice (+15 XP)</button>
            </div>
          ) : (
            <div className="mt-4"><Piano onPlay={()=>setPlayed(p=>p+1)} /><button onClick={()=>{ patch({pianoPractice:s.pianoPractice+1}); addXp(15,"Piano practice","Creative"); }} className="mt-3 w-full rounded-full bg-black py-3 font-bold text-white">Log practice session (+15 XP)</button><p className="mt-2 text-xs text-neutral-400">Notes played: {played} · Sessions: {s.pianoPractice}</p></div>
          )}
        </Card>
        <Card>
          <h3 className="font-black">Your creative journey</h3>
          <div className="mt-3 space-y-3">
            <div><div className="flex justify-between text-xs font-bold"><span>Calligraphy</span><span>{s.calligraphy} sessions</span></div><div className="mt-1"><Bar value={Math.min(100,s.calligraphy*10)} /></div></div>
            <div><div className="flex justify-between text-xs font-bold"><span>Piano</span><span>{s.pianoPractice} sessions</span></div><div className="mt-1"><Bar value={Math.min(100,s.pianoPractice*10)} /></div></div>
          </div>
          <h4 className="mt-4 font-black">Roadmap</h4>
          <p className="mt-1 text-sm text-neutral-600">Calligraphy: Tools → Strokes → Letters → Styles → Composition. Piano: Keyboard → Rhythm → Scale → Chords → Song. Complete one stage daily — 15 minutes is enough.</p>
          <h4 className="mt-4 font-black">Assignments</h4>
          {["Write your name in 3 calligraphy styles","Play the C major scale 5 times without stopping","Write a 4-line poem in your best handwriting","Play Ode to Joy and record yourself"].map(x=><p key={x} className="mt-1 rounded-xl bg-neutral-50 p-3 text-sm">✍️ {x}</p>)}
        </Card>
      </div>
    </div>
  );
}

// ── Library ────────────────────────────────────────────────────────────
function LibraryView() {
  const { s, patch, addXp } = useStore();
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<string|null>(null);
  const [note, setNote] = useState("");
  const subjects = ["All", ...Array.from(new Set(LIBRARY.map(b=>b.subject)))];
  const list = LIBRARY.filter(b=>filter==="All"||b.subject===filter);
  const speak = (text:string) => { try { const u = new SpeechSynthesisUtterance(text); u.rate=0.95; speechSynthesis.speak(u); } catch {} };
  const savedNotes = Object.entries(s.notes).filter(([,v])=>v.trim());
  return (
    <div className="rise">
      <PageHead title="Personal Library" sub="Books, audiobooks & video lessons — organized by subject & difficulty" />
      {savedNotes.length>0 && <Card className="mb-4"><h3 className="font-black">📝 My saved notes ({savedNotes.length})</h3><div className="mt-2 space-y-2">{savedNotes.map(([bid,txt])=>{ const bk=LIBRARY.find(b=>b.id===bid); return <button key={bid} onClick={()=>{setOpen(bid); setNote(txt);}} className="w-full rounded-xl bg-neutral-50 p-3 text-left hover:border hover:border-black"><p className="text-sm font-bold">{bk?.title ?? bid}</p><p className="line-clamp-2 text-sm text-neutral-500">{txt}</p></button>; })}</div></Card>}
      <div className="mb-4 flex flex-wrap gap-2">{subjects.map(x=><button key={x} onClick={()=>setFilter(x)} className={`rounded-full px-4 py-2 text-sm font-bold ${filter===x?"bg-black text-white":"border border-neutral-300"}`}>{x}</button>)}</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(b => { const prog = s.bookProgress[b.id] ?? 0; const bm = s.bookmarks.includes(b.id); const expanded = open===b.id; return (
          <Card key={b.id} className="flex flex-col">
            <div className="flex items-start justify-between gap-2"><span className="rounded-full bg-neutral-100 px-2 py-1 text-[10px] font-bold">{b.subject} · {b.level}</span><button onClick={()=>patch({bookmarks: bm? s.bookmarks.filter(x=>x!==b.id):[...s.bookmarks,b.id]})}><Bookmark className={`h-5 w-5 ${bm?"fill-black":""}`} /></button></div>
            <h3 className="mt-2 font-black">{b.title}</h3><p className="text-sm text-neutral-500">{b.author} · {b.pages} pages</p>
            <p className="mt-2 line-clamp-3 flex-1 text-sm text-neutral-600">{b.summary}</p>
            <div className="mt-3"><div className="flex justify-between text-xs font-bold"><span>Reading progress</span><span>{prog}%</span></div><div className="mt-1"><Bar value={prog} /></div>
            <input type="range" min={0} max={100} value={prog} onChange={e=>{ const v=parseInt(e.target.value); patch({bookProgress:{...s.bookProgress,[b.id]:v}, readHistory: s.readHistory.includes(b.id)?s.readHistory:[...s.readHistory,b.id]}); if(v>=50&&prog<50) addXp(30,`Reading: ${b.title}`,"Reading"); }} className="mt-2 w-full accent-black" /></div>
            <div className="mt-3 flex gap-2">
              <button onClick={()=>{ setOpen(expanded?null:b.id); setNote(s.notes[b.id]??""); }} className="flex-1 rounded-full bg-black py-2.5 text-sm font-bold text-white">{expanded?"✕ Band karo":"📝 Notes kholo"}{s.notes[b.id]?" ✓":""}</button>
              {b.audio&&<button onClick={()=>speak(`${b.title} by ${b.author}. ${b.summary}`)} className="inline-flex items-center gap-1 rounded-full border border-neutral-300 px-3 py-2.5 text-sm font-bold"><Play className="h-4 w-4" /> Audio</button>}
            </div>
            {expanded && <div className="mt-3 space-y-3 border-t border-neutral-100 pt-3">
              {LIBRARY_NOTES[b.id] && <div className="rounded-2xl bg-neutral-50 p-3">
                <p className="text-xs font-black">📝 Academy notes (pre-filled)</p>
                {LIBRARY_NOTES[b.id].ideas.map((x,i)=><p key={i} className="mt-1 text-xs">• {x}</p>)}
                <p className="mt-2 rounded-xl bg-black p-2 text-xs italic text-white">“{LIBRARY_NOTES[b.id].quote}”</p>
                {LIBRARY_NOTES[b.id].questions.map((x,i)=><p key={i} className="mt-1 text-xs">❓ {x}</p>)}
              </div>}
              <textarea value={note} onChange={e=>setNote(e.target.value)} rows={3} placeholder="Apne notes likho…" className="w-full rounded-2xl border border-neutral-300 p-3 text-sm outline-none focus:border-black" />
              <button onClick={()=>patch({notes:{...s.notes,[b.id]:note}})} className="w-full rounded-full bg-black py-2.5 text-sm font-bold text-white">Save notes</button>
            </div>}
            <p className="mt-2 text-[11px] text-neutral-400">{b.source}</p>
          </Card>); })}
      </div>

      <Card className="mt-4">
        <h3 className="font-black">🎬 Video learning — play dabao, video chalega</h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">{[["Big Buck Bunny — animation & storytelling","aqz-KE-bpKQ"],["Sintel — creative film study","it82FjvaK8g"],["Tears of Steel — sci-fi short","R6MlUcmOul8"]].map(([t,vid])=><div key={t}>
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-neutral-200 bg-black">
            <iframe src={`https://www.youtube.com/embed/${vid}?rel=0`} title={t} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="h-full w-full" />
          </div>
          <p className="mt-1 text-xs font-bold">{t}</p></div>)}</div>
        <p className="mt-2 text-xs text-neutral-400">Blender open movies (CC-BY, free to use) via YouTube. Play dabao — turant chalega. Reading history: {s.readHistory.length} books opened.</p>
      </Card>
    </div>
  );
}

// ── Subjects ───────────────────────────────────────────────────────────
function SubjectsView() {
  const { s, patch, addXp } = useStore();
  const [id, setId] = useState(SUBJECTS[0].id);
  const [ch, setCh] = useState(0);
  const [tab, setTab] = useState<"learn"|"quiz">("learn");
  const sub = SUBJECTS.find(x=>x.id===id)!;
  const chapters = SUBJECT_CONTENT[id] ?? [];
  const prog = s.subjectProgress[id] ?? 0;
  const doneChapters = Math.round(prog / 100 * chapters.length);
  const cur = chapters[ch];
  const levelName = prog>=75?"Master":prog>=50?"Practitioner":prog>=25?"Learner":"Explorer";
  return (
    <div className="rise">
      <PageHead title="All-Subject Mastery" sub="Real lessons + level-up quizzes. Pass the quiz to earn XP and grow mastery." />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
          {SUBJECTS.map(x => { const p = s.subjectProgress[x.id] ?? 0; return (
            <button key={x.id} onClick={()=>{setId(x.id); setCh(0); setTab("learn");}} className={`rounded-3xl border p-5 text-left transition ${id===x.id?"border-black bg-black text-white":"border-neutral-200 hover:border-black"}`}>
              <div className="flex items-center justify-between"><span className="text-2xl font-black">{x.icon}</span><span className="text-xs font-bold">{p}%</span></div>
              <h3 className="mt-2 font-black">{x.title}</h3><p className={`text-sm ${id===x.id?"text-white/60":"text-neutral-500"}`}>{x.desc}</p>
              <div className="mt-3"><Bar value={p} dark={id===x.id} /></div>
              <p className={`mt-1 text-[11px] font-bold ${id===x.id?"text-white/60":"text-neutral-400"}`}>{p>=75?"Master":p>=50?"Practitioner":p>=25?"Learner":"Explorer"} · {Math.round(p/100*6)}/6 chapters</p>
            </button>); })}
        </div>
        <Card>
          <h3 className="font-black">{sub.title} · Level: {levelName}</h3>
          <div className="mt-3 flex flex-wrap gap-1">{chapters.map((c,i)=><button key={c.title} onClick={()=>{setCh(i); setTab("learn");}} className={`rounded-full px-3 py-1.5 text-xs font-bold ${ch===i?"bg-black text-white":"border border-neutral-300"}`}>{i+1}. {c.title} {i<doneChapters?"✓":""}</button>)}</div>
          {cur && <div className="mt-4">
            <div className="flex gap-2"><button onClick={()=>setTab("learn")} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="learn"?"bg-black text-white":"border border-neutral-300"}`}>📖 Lesson</button><button onClick={()=>setTab("quiz")} className={`rounded-full px-4 py-2 text-sm font-bold ${tab==="quiz"?"bg-black text-white":"border border-neutral-300"}`}>🎯 Level-up quiz</button></div>
            {tab==="learn" ? <div className="mt-3 space-y-2">{cur.learn.map((p,i)=><p key={i} className="rounded-xl bg-neutral-50 p-3 text-sm leading-relaxed">{p}</p>)}<button onClick={()=>setTab("quiz")} className="w-full rounded-full bg-black py-3 font-bold text-white">Now take the quiz →</button></div>
            : <div className="mt-3"><Quiz id={`${id}-${ch}`} quiz={cur.quiz} onDone={()=>{ if (ch >= doneChapters) { const np = Math.min(100, prog + Math.ceil(100/chapters.length)); patch({subjectProgress:{...s.subjectProgress,[id]:np}}); addXp(30,`${sub.title}: ${cur.title}`,"Learning"); } }} /></div>}
          </div>}
          <div className="mt-4"><div className="flex justify-between text-xs font-bold"><span>Mastery</span><span>{prog}%</span></div><div className="mt-1"><Bar value={prog} /></div><p className="mt-2 text-xs text-neutral-400">0–25% Explorer · 25–50% Learner · 50–75% Practitioner · 75–100% Master. Pass quizzes to level up — no free ticks!</p></div>
        </Card>
      </div>
    </div>
  );
}

// ── Meditation ─────────────────────────────────────────────────────────
function MeditationView() {
  const { s, patch, addXp } = useStore();
  const [mins, setMins] = useState(5);
  const today = todayKey();
  const total = s.medSessions.reduce((a,b)=>a+b.minutes,0);
  const week = s.medSessions.filter(m=>{ const d=new Date(m.date+"T12:00:00"); return (new Date().getTime()-d.getTime())/86400000<7; }).reduce((a,b)=>a+b.minutes,0);
  return (
    <div className="rise">
      <PageHead title="Meditation Academy" sub="Guided breathing · Mindfulness · Focus · Patience" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap gap-2">{[1,3,5,10,15].map(m=><button key={m} onClick={()=>setMins(m)} className={`rounded-full px-4 py-2 text-sm font-bold ${mins===m?"bg-black text-white":"border border-neutral-300"}`}>{m} min</button>)}</div>
          <BreathingTimer minutes={mins} onDone={()=>{ patch({medSessions:[...s.medSessions,{date:today,minutes:mins}]}); addXp(25,`Meditation ${mins} min`,"Meditation"); }} />
          <div className="grid gap-2 sm:grid-cols-3">{[["Breathing awareness","Follow the breath — in for 4, out for 4"],["Mindfulness","Notice sounds, body, thoughts — without judging"],["Focus meditation","Pick one object (breath, sound) and return to it"]].map(([t,d])=><div key={t} className="rounded-2xl bg-neutral-50 p-4"><p className="font-black">{t}</p><p className="mt-1 text-sm text-neutral-500">{d}</p></div>)}</div>
        </Card>
        <Card>
          <h3 className="font-black">Consistency</h3>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center"><div className="rounded-2xl bg-neutral-50 p-3"><p className="text-xl font-black">{total}</p><p className="text-[10px] font-bold uppercase text-neutral-400">Total min</p></div><div className="rounded-2xl bg-neutral-50 p-3"><p className="text-xl font-black">{week}</p><p className="text-[10px] font-bold uppercase text-neutral-400">This week</p></div><div className="rounded-2xl bg-neutral-50 p-3"><p className="text-xl font-black">{s.medSessions.length}</p><p className="text-[10px] font-bold uppercase text-neutral-400">Sessions</p></div></div>
          <h4 className="mt-4 font-black">Recent sessions</h4>
          <div className="mt-2 space-y-1">{s.medSessions.slice(-7).reverse().map((m,i)=><p key={i} className="text-sm">🧘 {m.date} · {m.minutes} min</p>)}{s.medSessions.length===0&&<p className="text-sm text-neutral-400">No sessions yet. Start your first one.</p>}</div>
        </Card>
      </div>
    </div>
  );
}

// ── Diet ───────────────────────────────────────────────────────────────
function DietView() {
  const { s, patch, addXp } = useStore();
  const [form, setForm] = useState({ age: s.diet.age, activity: s.diet.activity, pref: s.diet.pref, allergies: s.diet.allergies, home: s.diet.home });
  const [plan, setPlan] = useState<Record<string,string>|null>(s.diet.plan);
  const today = todayKey();
  const water = s.water[today] ?? 0;
  const generate = () => {
    const seed = dayIndex(new Date());
    const t = DIET_TEMPLATES[form.pref==="veg"?"veg":"nonveg"];
    const p: Record<string, string> = { breakfast: seededPick(t.breakfast, seed), lunch: seededPick(t.lunch, seed, 1), snack: seededPick(t.snack, seed, 2), dinner: seededPick(t.dinner, seed, 3) };
    if (form.allergies.trim()) { const a = form.allergies.toLowerCase(); Object.keys(p).forEach(k=>{ if (p[k].toLowerCase().includes(a)) p[k] = p[k] + " (allergy-safe alternative: swap the flagged item)"; }); }
    setPlan(p); patch({ diet: { ...form, plan: p, date: today } }); addXp(20,"Diet plan generated","Diet");
  };
  const edit = (k:string, v:string) => { if(!plan) return; const np = {...plan, [k]:v}; setPlan(np); patch({ diet: { ...form, plan: np, date: today } }); };
  return (
    <div className="rise">
      <PageHead title="Intelligent Daily Diet Planner" sub="Balanced, affordable & personalized — never crash diets or medical advice" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <h3 className="font-black">Your profile</h3>
          <label className="mt-3 block text-xs font-bold uppercase tracking-widest text-neutral-400">Age</label>
          <input type="number" value={form.age} onChange={e=>setForm({...form, age: parseInt(e.target.value)||20})} className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-black" />
          <label className="mt-3 block text-xs font-bold uppercase tracking-widest text-neutral-400">Activity level</label>
          <select value={form.activity} onChange={e=>setForm({...form, activity:e.target.value})} className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2"><option>Light</option><option>Moderate</option><option>Active</option><option>Athlete</option></select>
          <label className="mt-3 block text-xs font-bold uppercase tracking-widest text-neutral-400">Preference</label>
          <div className="mt-1 flex gap-2"><button onClick={()=>setForm({...form,pref:"veg"})} className={`flex-1 rounded-xl border py-2 text-sm font-bold ${form.pref==="veg"?"border-black bg-black text-white":"border-neutral-300"}`}>Vegetarian</button><button onClick={()=>setForm({...form,pref:"nonveg"})} className={`flex-1 rounded-xl border py-2 text-sm font-bold ${form.pref==="nonveg"?"border-black bg-black text-white":"border-neutral-300"}`}>Non-veg</button></div>
          <label className="mt-3 block text-xs font-bold uppercase tracking-widest text-neutral-400">Allergies / restrictions</label>
          <input value={form.allergies} onChange={e=>setForm({...form, allergies:e.target.value})} placeholder="e.g. peanuts, dairy" className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-black" />
          <label className="mt-3 block text-xs font-bold uppercase tracking-widest text-neutral-400">Food available at home</label>
          <input value={form.home} onChange={e=>setForm({...form, home:e.target.value})} placeholder="e.g. rice, dal, eggs, oats" className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-black" />
          <button onClick={generate} className="mt-4 w-full rounded-full bg-black py-3 font-bold text-white">Generate today's plan</button>
          <p className="mt-3 rounded-xl bg-neutral-50 p-3 text-xs text-neutral-500">⚠️ This is general nutrition education, not medical advice. Consult a doctor/dietitian for medical conditions. No fasting, crash diets, or unverified supplements are recommended.</p>
        </Card>
        <Card className="lg:col-span-2">
          <h3 className="font-black">Today's balanced plan {plan&&<span className="text-xs font-normal text-neutral-400">· tap any meal to edit</span>}</h3>
          {!plan && <p className="mt-3 text-sm text-neutral-500">Fill your profile and generate a plan. It will include breakfast, lunch, snacks, dinner + water reminders.</p>}
          {plan && <div className="mt-3 space-y-3">{([["breakfast","🌅 Breakfast"],["lunch","☀️ Lunch"],["snack","🍎 Evening snack"],["dinner","🌙 Dinner"]] as const).map(([k,l])=><div key={k} className="rounded-2xl border border-neutral-100 p-4"><p className="text-xs font-bold uppercase tracking-widest text-neutral-400">{l}</p><input value={plan[k]} onChange={e=>edit(k,e.target.value)} className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm font-semibold outline-none focus:border-black" /></div>)}</div>}
          <div className="mt-4 rounded-2xl bg-black p-4 text-white">
            <div className="flex items-center justify-between"><p className="flex items-center gap-2 font-black"><Droplets className="h-4 w-4" /> Water reminders</p><span className="rounded-full bg-white px-3 py-1 text-xs font-black text-black">{water}/8</span></div>
            <div className="mt-2"><Bar value={water/8*100} dark /></div>
            <div className="mt-3 flex gap-2"><button onClick={()=>patch({water:{...s.water,[today]:Math.min(12,water+1)}})} className="flex-1 rounded-full bg-white py-2 text-sm font-bold text-black">+ Add glass</button><button onClick={()=>patch({water:{...s.water,[today]:0}})} className="rounded-full border border-white/40 px-4 py-2 text-sm font-bold">Reset</button></div>
            <p className="mt-2 text-xs text-white/60">Tip: drink a glass on waking, before meals, and every 2 hours. Aim for 8 glasses (more if active).</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Focus Mode ─────────────────────────────────────────────────────────
function FocusView() {
  const { s, patch, addXp } = useStore();
  const today = todayKey();
  const todayMins = s.focusSessions.filter(m=>m.date===today).reduce((a,b)=>a+b.minutes,0);
  const totalMins = s.focusSessions.reduce((a,b)=>a+b.minutes,0);
  return (
    <div className="rise">
      <PageHead title="Focus Mode" sub="40Hz brain waves + deep-work timer. Headphones on, phone away." />
      <div className="grid gap-4 lg:grid-cols-2">
        <FocusWaves />
        <FocusTimer onDone={(m)=>{ patch({focusSessions:[...s.focusSessions,{date:today,minutes:m}]}); addXp(30,`Focus session ${m} min`,"Focus"); }} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <Stat label="Today" value={`${todayMins}m`} icon={Clock} />
        <Stat label="Total" value={`${totalMins}m`} icon={Zap} />
        <Stat label="Sessions" value={String(s.focusSessions.length)} icon={Target} />
      </div>
      <Card className="mt-4">
        <h3 className="font-black">Deep-work protocol</h3>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">{[["1. Setup","Play 40Hz waves, phone in another room, water ready."],["2. Focus","One task only. If mind wanders, return to the task — that IS the training."],["3. Rest","5-min break after each session. Walk, stretch, breathe."]].map(([t,d])=><div key={t} className="rounded-2xl bg-neutral-50 p-4"><p className="font-black">{t}</p><p className="mt-1 text-sm text-neutral-500">{d}</p></div>)}</div>
      </Card>
    </div>
  );
}

// ── Personal Diary ─────────────────────────────────────────────────────
function DiaryView() {
  const { s, patch, addXp } = useStore();
  const today = todayKey();
  const [text, setText] = useState(s.diary[today]?.text ?? "");
  const [mood, setMood] = useState(s.diary[today]?.mood ?? "😊");
  const [search, setSearch] = useState("");
  const [openDate, setOpenDate] = useState<string|null>(null);
  const entries = Object.entries(s.diary).sort((a,b)=>b[0].localeCompare(a[0]));
  const filtered = entries.filter(([d,e])=>!search || e.text.toLowerCase().includes(search.toLowerCase()) || d.includes(search));
  const moods = ["😊","😌","🔥","😤","😴","🤔"];
  const save = () => { if(!text.trim()) return; patch({diary:{...s.diary,[today]:{text:text.trim(),mood}}}); addXp(15,"Diary entry","Diary"); };
  return (
    <div className="rise">
      <PageHead title="Personal Diary" sub="Roz likho — thoughts, wins, lessons. Private, sirf tumhare liye." />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="font-black">Aaj ki entry · {today}</h3>
          <div className="mt-3 flex flex-wrap gap-2">{moods.map(m=><button key={m} onClick={()=>setMood(m)} className={`flex h-12 w-12 items-center justify-center rounded-2xl border text-2xl ${mood===m?"border-black bg-black":"border-neutral-200"}`}>{m}</button>)}</div>
          <textarea value={text} onChange={e=>setText(e.target.value)} rows={6} placeholder="Aaj kya seekha? Kya jeeta? Kya kal better karoge?..." className="mt-3 w-full rounded-2xl border border-neutral-300 p-4 text-sm leading-relaxed outline-none focus:border-black" />
          <button onClick={save} className="mt-3 w-full rounded-full bg-black py-3 font-bold text-white">Save entry (+15 XP)</button>
          <p className="mt-2 text-xs text-neutral-400">{entries.length} entries total · likhne se memory aur clarity badhti hai</p>
        </Card>
        <Card>
          <h3 className="font-black">Past entries</h3>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search entries…" className="mt-2 w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black" />
          <div className="mt-3 max-h-[400px] space-y-2 overflow-y-auto pr-1">
            {filtered.map(([d,e])=><button key={d} onClick={()=>setOpenDate(openDate===d?null:d)} className="w-full rounded-2xl border border-neutral-100 p-3 text-left hover:border-black"><div className="flex items-center justify-between"><span className="text-sm font-bold">{d}</span><span className="text-xl">{e.mood}</span></div><p className="mt-1 line-clamp-2 text-sm text-neutral-500">{e.text}</p>{openDate===d&&<p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{e.text}</p>}</button>)}
            {filtered.length===0&&<p className="text-sm text-neutral-400">Abhi koi entry nahi. Aaj ki pehli entry likho!</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── Coach ──────────────────────────────────────────────────────────────
function CoachView() {
  const { s, patch } = useStore();
  const [msgs, setMsgs] = useState<{role:string;content:string}[]>(s.coach.length? s.coach : [{role:"coach",content:"Namaste! Main hoon Assistant AI — tumhara AI training partner. Tumhara XP, streak aur missions dekh ke main plan banata hoon. Kuch bhi pucho: today's plan, break suggestion, ya kya improve karna hai."}]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const today = todayKey();
  const todays = s.missions.filter(m=>m.date===today);
  const done = todays.filter(m=>m.done).length;
  const catCount = (c:string)=>s.logs.filter(l=>l.category===c).length;
  const weak = [["Mind",catCount("Mind")],["Fitness",catCount("Fitness")],["Chess",catCount("Chess")],["Detective",catCount("Detective")],["Psychology",catCount("Psychology")]].sort((a,b)=>(a[1] as number)-(b[1] as number)).slice(0,2).map(x=>x[0]);
  const send = async (text?: string) => {
    const msg = (text ?? input).trim(); if(!msg) return;
    setInput(""); setLoading(true);
    const next = [...msgs, {role:"user",content:msg}]; setMsgs(next);
    try {
      const res = await fetch("/api/coach",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:msg,xp:s.xp,streak:s.streak,missionsDone:done,missionsTotal:todays.length,weakAreas:weak})});
      const data = await res.json();
      const reply = data.reply ?? "Keep going — one mission at a time.";
      const updated = [...next, {role:"coach",content:reply}]; setMsgs(updated); patch({coach:updated.slice(-30)});
    } catch { setMsgs([...next,{role:"coach",content:"Connection issue. Your offline plan: finish today's easiest mission first, then rest 10 minutes."}]); }
    setLoading(false);
  };
  return (
    <div className="rise">
      <PageHead title="Assistant AI" sub="Tumhara personal AI training partner · progress analyze karta hai · plan banata hai" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex h-[60vh] max-h-[520px] min-h-[380px] flex-col sm:h-[420px]">
            <div className="mb-3 flex items-center gap-3 border-b border-neutral-100 pb-3">
              <img src="/images/logo.png" alt="Assistant AI" className="h-11 w-11 rounded-2xl border border-neutral-200 object-cover" />
              <div><p className="font-black">Assistant AI</p><p className="flex items-center gap-1 text-xs text-green-600"><span className="blink h-2 w-2 rounded-full bg-green-500" /> Online — ready to train</p></div>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {msgs.map((m,i)=><div key={i} className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${m.role==="user"?"ml-auto bg-black text-white":"bg-neutral-100"}`}><p className="mb-1 text-[10px] font-bold uppercase tracking-widest opacity-60">{m.role==="user"?"You":"Assistant AI"}</p>{m.content}</div>)}
              {loading&&<p className="text-sm text-neutral-400"><span className="blink">●</span> Assistant AI soch raha hai…</p>}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">{["Give me today's plan","I need a break","What should I improve?","Motivate me"].map(q=><button key={q} onClick={()=>send(q)} className="rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-bold hover:border-black">{q}</button>)}</div>
            <div className="mt-2 flex gap-2"><input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask your coach…" className="flex-1 rounded-full border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black" /><button onClick={()=>send()} className="rounded-full bg-black px-6 font-bold text-white">Send</button></div>
          </div>
        </Card>
        <div className="space-y-4">
          <Card><h3 className="font-black">Coach analysis</h3><p className="mt-2 text-sm">Streak: <b>{s.streak} days</b></p><p className="text-sm">Today: <b>{done}/{todays.length}</b> missions</p><p className="text-sm">Weak areas: <b>{weak.join(", ")}</b></p><p className="mt-2 text-xs text-neutral-400">Difficulty auto-adjusts: struggling areas get easier drills; strong areas get harder challenges.</p></Card>
          <Card><h3 className="font-black">Weekly report (coach)</h3><p className="mt-2 text-sm text-neutral-600">You earned <b>{s.logs.filter(l=>{const d=new Date(l.date+"T12:00:00");return (new Date().getTime()-d.getTime())/86400000<7;}).reduce((a,b)=>a+b.xp,0)} XP</b> this week across {new Set(s.logs.filter(l=>{const d=new Date(l.date+"T12:00:00");return (new Date().getTime()-d.getTime())/86400000<7;}).map(l=>l.category)).size} areas. {s.streak>=3?"Streak is strong — keep it alive with one mission daily.":"Build consistency: even 1 mission a day keeps the streak."}</p></Card>
          <Card><h3 className="font-black">Coach kaise kaam karta hai</h3><p className="mt-2 text-sm leading-relaxed text-neutral-600">Coach <b>bina kisi key ke</b> kaam karta hai — tumhara XP, streak aur missions dekh ke smart plan banata hai. Koi login, koi password, koi API key nahi chahiye. Bas use karo, training shuru karo. 💪</p></Card>
        </div>
      </div>
    </div>
  );
}

// ── Progress ───────────────────────────────────────────────────────────
function ProgressView() {
  const { s, level } = useStore();
  const week = Array.from({length:7},(_,i)=>{ const d=new Date(); d.setDate(d.getDate()-(6-i)); const k=todayKey(d); return {label:d.toLocaleDateString("en-IN",{weekday:"short"}), xp:s.logs.filter(l=>l.date===k).reduce((a,b)=>a+b.xp,0), n:s.logs.filter(l=>l.date===k).length}; });
  const max = Math.max(50, ...week.map(w=>w.xp));
  const monthXp = s.logs.filter(l=>{const d=new Date(l.date+"T12:00:00");return (new Date().getTime()-d.getTime())/86400000<30;}).reduce((a,b)=>a+b.xp,0);
  const cats = Array.from(new Set(s.logs.map(l=>l.category)));
  const unlocked = ACHIEVEMENTS.filter(a => a.id==="first" ? s.logs.length>0 : a.id==="streak3" ? s.streak>=3 : a.id==="streak7" ? s.streak>=7 : a.id==="detective" ? s.casesDone.length>0 : a.id==="chess1" ? s.chessWins>0||s.logs.some(l=>l.category==="Chess") : a.id==="mind10" ? s.mindBest>=4 : a.id==="meditate" ? s.medSessions.length>0 : a.id==="reader" ? Object.values(s.bookProgress).some(v=>v>=50) : a.id==="scholar" ? s.skillsDone.length>0 : a.id==="athlete" ? s.logs.some(l=>l.category==="Sports") : a.id==="master1000" ? s.xp>=1000 : a.id==="master5000" ? s.xp>=5000 : false);
  return (
    <div className="rise">
      <PageHead title="Progress & Gamification" sub="XP · Levels · Streaks · Badges · Weekly & monthly reports" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4"><Stat label="Level" value={String(level)} icon={Award} /><Stat label="Total XP" value={String(s.xp)} icon={Star} /><Stat label="Streak" value={`${s.streak}d`} icon={Flame} /><Stat label="Activities" value={String(s.logs.length)} icon={Check} /></div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card><h3 className="font-black">Weekly report</h3><div className="mt-3 flex h-40 items-end gap-2">{week.map((w,i)=><div key={i} className="flex flex-1 flex-col items-center gap-1"><span className="text-[11px] font-black">{w.xp}</span><div className="flex h-28 w-full items-end rounded-xl bg-neutral-100"><div className="w-full rounded-xl bg-black" style={{height:`${Math.max(5,w.xp/max*100)}%`}} /></div><span className="text-[10px] font-bold text-neutral-400">{w.label}</span></div>)}</div><p className="mt-2 text-sm text-neutral-500">Monthly XP: <b className="text-black">{monthXp}</b></p></Card>
        <Card><h3 className="font-black">Skill-wise progress</h3>{cats.length===0&&<p className="mt-2 text-sm text-neutral-500">No activity yet. Complete a mission to start your graph.</p>}{cats.map(c=>{ const xp=s.logs.filter(l=>l.category===c).reduce((a,b)=>a+b.xp,0); return <div key={c} className="mt-3"><div className="flex justify-between text-xs font-bold"><span>{c}</span><span className="text-neutral-400">{xp} XP</span></div><div className="mt-1"><Bar value={Math.min(100,xp/5)} /></div></div>; })}</Card>
      </div>
      <Card className="mt-4"><h3 className="font-black">Achievement badges ({unlocked.length}/{ACHIEVEMENTS.length})</h3><div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{ACHIEVEMENTS.map(a=>{ const has=unlocked.some(u=>u.id===a.id); return <div key={a.id} className={`rounded-2xl border p-4 ${has?"border-black bg-black text-white":"border-neutral-200 opacity-60"}`}><Award className="h-6 w-6" /><p className="mt-2 font-black">{a.title}</p><p className={`text-xs ${has?"text-white/60":"text-neutral-400"}`}>{a.desc}</p>{a.xp>0&&<p className="mt-1 text-xs font-bold">+{a.xp} XP</p>}</div>; })}</div></Card>
      <Card className="mt-4"><h3 className="font-black">Achievement history</h3><div className="mt-2 max-h-64 space-y-1 overflow-y-auto">{s.logs.slice(0,30).map(l=><div key={l.id} className="flex items-center justify-between rounded-xl bg-neutral-50 px-3 py-2 text-sm"><span className="font-semibold">{l.title}</span><span className="text-xs text-neutral-400">{l.date} · +{l.xp} XP</span></div>)}{s.logs.length===0&&<p className="text-sm text-neutral-400">Your earned XP history will appear here.</p>}</div></Card>
    </div>
  );
}

// ── Profile ────────────────────────────────────────────────────────────
function ProfileView() {
  const { s, patch, reset, addXp } = useStore();
  const [name, setName] = useState(s.name); const [goal, setGoal] = useState(s.goal); const [saved, setSaved] = useState(false);
  const [syncMsg, setSyncMsg] = useState("");
  const syncDb = async () => {
    setSyncMsg("Syncing…");
    try {
      await fetch("/api/profile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,goal,xp:s.xp,streak:s.streak})});
      await fetch("/api/progress",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category:"General",title:"Profile sync",xp:0,date:todayKey()})});
      setSyncMsg("✓ Synced to database.");
    } catch { setSyncMsg("Database sync unavailable — progress is safely stored on this device."); }
  };
  return (
    <div className="rise">
      <PageHead title="Profile & Settings" sub="Your identity, goals, and data" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-black">Profile</h3>
          <label className="mt-3 block text-xs font-bold uppercase tracking-widest text-neutral-400">Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-black" />
          <label className="mt-3 block text-xs font-bold uppercase tracking-widest text-neutral-400">Goal</label>
          <input value={goal} onChange={e=>setGoal(e.target.value)} className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-black" />
          <button onClick={()=>{patch({name,goal}); setSaved(true); addXp(5,"Profile updated","General"); setTimeout(()=>setSaved(false),2000);}} className="mt-4 w-full rounded-full bg-black py-3 font-bold text-white">{saved?"✓ Saved":"Save profile"}</button>
          <button onClick={syncDb} className="mt-2 w-full rounded-full border border-neutral-300 py-3 font-bold">Sync to database</button>
          {syncMsg&&<p className="mt-2 text-sm text-neutral-500">{syncMsg}</p>}
        </Card>
        <Card>
          <h3 className="font-black">Data & offline</h3>
          <p className="mt-2 text-sm text-neutral-600">Progress saves automatically on this device (offline-ready for downloaded lessons). Use database sync to back up.</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center"><div className="rounded-2xl bg-neutral-50 p-3"><p className="text-xl font-black">{s.xp}</p><p className="text-[10px] font-bold uppercase text-neutral-400">XP</p></div><div className="rounded-2xl bg-neutral-50 p-3"><p className="text-xl font-black">{s.logs.length}</p><p className="text-[10px] font-bold uppercase text-neutral-400">Activities</p></div></div>
          <button onClick={()=>{ if(confirm("Reset all progress? This cannot be undone.")) reset(); }} className="mt-4 w-full rounded-full border border-red-200 py-3 font-bold text-red-600">Reset all progress</button>
          <p className="mt-3 text-xs text-neutral-400">Login system: <b>none</b> — no password, no Google sign-in. Everything is open; progress saves automatically on this device. Dark mode: coming soon.</p>
        </Card>
      </div>
    </div>
  );
}

export default function Page() {
  return <StoreProvider><Shell /></StoreProvider>;
}
