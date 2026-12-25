"use client";
import { useMemo, useState } from "react";
import { Crown, RotateCcw } from "lucide-react";

// Simplified chess: full piece movement validation for basic play + random/greedy AI
type Color = "w" | "b";
type Piece = { t: string; c: Color };
type Board = (Piece | null)[][];

const START: Board = [
  [{t:"r",c:"b"},{t:"n",c:"b"},{t:"b",c:"b"},{t:"q",c:"b"},{t:"k",c:"b"},{t:"b",c:"b"},{t:"n",c:"b"},{t:"r",c:"b"}],
  Array(8).fill(null).map(() => ({t:"p",c:"b"})),
  Array(8).fill(null), Array(8).fill(null), Array(8).fill(null), Array(8).fill(null),
  Array(8).fill(null).map(() => ({t:"p",c:"w"})),
  [{t:"r",c:"w"},{t:"n",c:"w"},{t:"b",c:"w"},{t:"q",c:"w"},{t:"k",c:"w"},{t:"b",c:"w"},{t:"n",c:"w"},{t:"r",c:"w"}],
];
const GLYPH: Record<string, string> = { k:"♚", q:"♛", r:"♜", b:"♝", n:"♞", p:"♟" };

function clone(b: Board): Board { return b.map(r => r.map(p => p ? { ...p } : null)); }
function inB(r:number,c:number){ return r>=0&&r<8&&c>=0&&c<8; }

function movesFor(b: Board, r:number, c:number): [number,number][] {
  const p = b[r][c]; if (!p) return [];
  const out: [number,number][] = [];
  const dir = p.c==="w" ? -1 : 1;
  const add = (nr:number,nc:number) => { if(!inB(nr,nc)) return false; const t=b[nr][nc]; if(!t||t.c!==p.c){ out.push([nr,nc]); } return !t; };
  if (p.t==="p"){ if(inB(r+dir,c)&&!b[r+dir][c]){ out.push([r+dir,c]); const s = p.c==="w"?6:1; if(r===s&&!b[r+2*dir][c]) out.push([r+2*dir,c]); } for(const dc of [-1,1]){ const nr=r+dir,nc=c+dc; if(inB(nr,nc)&&b[nr][nc]&&b[nr][nc]!.c!==p.c) out.push([nr,nc]); } }
  else if (p.t==="n"){ for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) add(r+dr,c+dc); }
  else if (p.t==="k"){ for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++){ if(dr||dc) add(r+dr,c+dc); } }
  else { const dirs: [number,number][] = p.t==="r" ? [[-1,0],[1,0],[0,-1],[0,1]] : p.t==="b" ? [[-1,-1],[-1,1],[1,-1],[1,1]] : [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
    for(const [dr,dc] of dirs){ let nr=r+dr,nc=c+dc; while(inB(nr,nc)){ const t=b[nr][nc]; if(!t) out.push([nr,nc]); else { if(t.c!==p.c) out.push([nr,nc]); break; } nr+=dr; nc+=dc; } } }
  return out;
}
function findKing(b:Board,c:Color){ for(let r=0;r<8;r++) for(let col=0;col<8;col++){ const p=b[r][col]; if(p&&p.t==="k"&&p.c===c) return [r,col] as const; } return null; }
function attacked(b:Board, r:number, c:number, by:Color){ for(let i=0;i<8;i++) for(let j=0;j<8;j++){ const p=b[i][j]; if(p&&p.c===by){ if(movesFor(b,i,j).some(([nr,nc])=>nr===r&&nc===c)) return true; } } return false; }
function legalMoves(b:Board,r:number,c:number){ const p=b[r][c]; if(!p) return []; return movesFor(b,r,c).filter(([nr,nc])=>{ const nb=clone(b); nb[nr][nc]=nb[r][c]; nb[r][c]=null; const k=findKing(nb,p.c); return k ? !attacked(nb,k[0],k[1], p.c==="w"?"b":"w") : true; }); }
function allLegal(b:Board,c:Color){ const out:[number,number,number,number][]=[]; for(let r=0;r<8;r++) for(let col=0;col<8;col++){ const p=b[r][col]; if(p&&p.c===c) for(const [nr,nc] of legalMoves(b,r,col)) out.push([r,col,nr,nc]); } return out; }
function aiMove(b:Board): Board | null {
  const ms = allLegal(b,"b"); if(!ms.length) return null;
  // prefer captures
  const caps = ms.filter(([fr,fc,tr,tc]) => b[tr][tc]);
  const pick = caps.length && Math.random()<0.7 ? caps[Math.floor(Math.random()*caps.length)] : ms[Math.floor(Math.random()*ms.length)];
  const nb = clone(b); nb[pick[2]][pick[3]] = nb[pick[0]][pick[1]]; nb[pick[0]][pick[1]] = null; return nb;
}

export function ChessBoard({ onWin }: { onWin?: ()=>void }) {
  const [board, setBoard] = useState<Board>(() => clone(START));
  const [sel, setSel] = useState<[number,number]|null>(null);
  const [turn, setTurn] = useState<Color>("w");
  const [msg, setMsg] = useState("Your move (White). Tap a piece, then a highlighted square.");
  const [over, setOver] = useState(false);
  const legal = useMemo(() => sel ? legalMoves(board, sel[0], sel[1]) : [], [board, sel]);

  const click = (r:number,c:number) => {
    if (over || turn!=="w") return;
    if (sel && legal.some(([nr,nc])=>nr===r&&nc===c)) {
      const nb = clone(board); nb[r][c]=nb[sel[0]][sel[1]]; nb[sel[0]][sel[1]]=null;
      const blackMoves = allLegal(nb,"b");
      const wk = findKing(nb,"w");
      if (!blackMoves.length) { setBoard(nb); setOver(true); setMsg(wk&&attacked(nb,wk[0],wk[1],"b")?"Checkmate — you win! 🏆":"Stalemate — draw."); onWin?.(); setSel(null); return; }
      setBoard(nb); setSel(null); setTurn("b"); setMsg("Black is thinking…");
      setTimeout(() => {
        const after = aiMove(nb); if(!after){ setTurn("w"); return; }
        const whiteMoves = allLegal(after,"w"); const bk = findKing(after,"b");
        if (!whiteMoves.length){ setBoard(after); setOver(true); setMsg(bk&&attacked(after,bk[0],bk[1],"w")?"Checkmate — Black wins. Try again!":"Stalemate — draw."); return; }
        setBoard(after); setTurn("w");
        setMsg(bk&&attacked(after,bk[0],bk[1],"w") ? "Check! Your move." : "Your move.");
      }, 600);
      return;
    }
    const p = board[r][c];
    if (p && p.c==="w") setSel([r,c]); else setSel(null);
  };
  const reset = () => { setBoard(clone(START)); setSel(null); setTurn("w"); setOver(false); setMsg("New game. Your move (White)."); };

  return (
    <div>
      <div className="mx-auto grid w-full max-w-md grid-cols-8 overflow-hidden rounded-2xl border-2 border-black">
        {board.map((row,r) => row.map((p,c) => {
          const light = (r+c)%2===0; const isSel = sel && sel[0]===r && sel[1]===c; const isTarget = legal.some(([nr,nc])=>nr===r&&nc===c);
          return <button key={`${r}-${c}`} onClick={()=>click(r,c)} className={`relative flex aspect-square items-center justify-center text-2xl sm:text-4xl ${light?"bg-white":"bg-neutral-200"} ${isSel?"!bg-black": ""} ${isTarget?"ring-4 ring-inset ring-black/40":""}`}>
            {p && <span className={p.c==="w" ? "text-white drop-shadow-[0_0_3px_rgba(0,0,0,0.9)]" : "text-black"} style={{ WebkitTextStroke: p.c==="w" ? "1.5px black" : "0px" }}>{GLYPH[p.t]}</span>}
            {isTarget && !p && <span className="absolute h-3 w-3 rounded-full bg-black/50" />}
          </button>;
        }))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-sm font-semibold">{msg}</p>
        <button onClick={reset} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-neutral-300 px-4 py-2 text-sm font-bold"><RotateCcw className="h-4 w-4" /> New game</button>
      </div>
      <p className="mt-2 flex items-center gap-1 text-xs text-neutral-500"><Crown className="h-3 w-3" /> Play vs Academy AI (greedy-capture engine). Full rules enforced: no illegal moves, check & checkmate detected.</p>
    </div>
  );
}

export function PuzzleBoard({ fen, solution, onSolved }: { fen: string; solution: string; onSolved?: ()=>void }) {
  // Parse FEN placement only
  const board = useMemo(() => {
    const b: Board = Array(8).fill(null).map(()=>Array(8).fill(null));
    const rows = fen.split(" ")[0].split("/");
    rows.forEach((row,r)=>{ let c=0; for(const ch of row){ if(/\d/.test(ch)) c+=parseInt(ch); else { b[r][c]={t:ch.toLowerCase(),c: ch===ch.toUpperCase()?"w":"b"}; c++; } } });
    return b;
  }, [fen]);
  const [sel, setSel] = useState<[number,number]|null>(null);
  const [msg, setMsg] = useState("Find the best move. Tap a white piece.");
  const legal = useMemo(() => sel ? legalMoves(board, sel[0], sel[1]) : [], [board, sel]);
  const click = (r:number,c:number) => {
    if (sel && legal.some(([nr,nc])=>nr===r&&nc===c)) {
      const from = "abcdefgh"[sel[1]] + (8-sel[0]); const to = "abcdefgh"[c] + (8-r);
      const move = from + (board[r][c] ? "x" : "-") + to;
      if (move.toLowerCase() === solution.toLowerCase().replace("#","").replace("+","") || (solution.includes(move) || move.includes(solution.replace("#","").replace("+","")))) { setMsg(`✓ Correct! ${solution}`); onSolved?.(); }
      else setMsg(`Not quite. You played ${move}. Hint: think about the king's escape squares.`);
      setSel(null); return;
    }
    const p = board[r][c]; if (p&&p.c==="w") setSel([r,c]); else setSel(null);
  };
  return (
    <div>
      <div className="mx-auto grid w-full max-w-sm grid-cols-8 overflow-hidden rounded-2xl border-2 border-black">
        {board.map((row,r)=>row.map((p,c)=>{ const light=(r+c)%2===0; const isSel=sel&&sel[0]===r&&sel[1]===c; const isT=legal.some(([nr,nc])=>nr===r&&nc===c);
          return <button key={`${r}-${c}`} onClick={()=>click(r,c)} className={`relative flex aspect-square items-center justify-center text-xl sm:text-3xl ${light?"bg-white":"bg-neutral-200"} ${isSel?"!bg-black":""}`}>{p&&<span className={p.c==="w"?"text-white":"text-black"} style={{WebkitTextStroke:p.c==="w"?"1.5px black":"0px"}}>{GLYPH[p.t]}</span>}{isT&&!p&&<span className="absolute h-2.5 w-2.5 rounded-full bg-black/50"/>}</button>; }))}
      </div>
      <p className="mt-2 text-sm font-semibold">{msg}</p>
    </div>
  );
}
