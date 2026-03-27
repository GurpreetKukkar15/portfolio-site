"use client";
import { useEffect, useRef, useState, useCallback } from "react";

/* ─── Constants ──────────────────────────────────────────── */
const GRAVITY  = 0.30;
const BALL_R   = 15;
const BIN_W    = 72;
const BIN_OPEN = 10;   // vertical depth of the opening hitbox
const MAX_WIND = 0.18;

interface V2 { x: number; y: number }
type State = "idle" | "aiming" | "throwing" | "scored" | "missed";

/* ─── Helpers ────────────────────────────────────────────── */
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

function drawBall(ctx: CanvasRenderingContext2D, x: number, y: number, rot: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  // Shadow
  ctx.shadowColor = "rgba(0,0,0,0.12)";
  ctx.shadowBlur  = 8;
  ctx.shadowOffsetY = 3;

  // Body
  ctx.beginPath();
  ctx.arc(0, 0, BALL_R, 0, Math.PI * 2);
  ctx.fillStyle = "#EDE9E2";
  ctx.fill();
  ctx.strokeStyle = "#C8C3B8";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.shadowColor = "transparent";
  ctx.shadowBlur  = 0;
  ctx.shadowOffsetY = 0;

  // Crumple lines
  ctx.strokeStyle = "#B8B3A8";
  ctx.lineWidth   = 0.7;
  const lines = [
    [[-4, -10], [2, -3], [-6, 4]],
    [[5, -8],   [0, 2],  [7, 8]],
    [[-8, 2],   [-1, 6], [-5, 11]],
  ];
  lines.forEach((pts) => {
    ctx.beginPath();
    pts.forEach(([px, py], i) =>
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
    );
    ctx.stroke();
  });

  ctx.restore();
}

function drawBin(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  const tw = BIN_W, th = 54;

  ctx.save();
  ctx.translate(cx, cy);

  // Shadow
  ctx.shadowColor = "rgba(0,0,0,0.08)";
  ctx.shadowBlur  = 10;
  ctx.shadowOffsetY = 4;

  // Body (slightly tapered trapezoid)
  ctx.beginPath();
  ctx.moveTo(-tw / 2 + 4, 0);
  ctx.lineTo(tw / 2 - 4,  0);
  ctx.lineTo(tw / 2 - 1,  th);
  ctx.lineTo(-tw / 2 + 1, th);
  ctx.closePath();
  ctx.fillStyle   = "#F0EDE6";
  ctx.strokeStyle = "#0D0D0D";
  ctx.lineWidth   = 1.5;
  ctx.fill();
  ctx.stroke();

  ctx.shadowColor = "transparent";
  ctx.shadowBlur  = 0;

  // Lines on bin body
  ctx.strokeStyle = "#D8D4CC";
  ctx.lineWidth   = 1;
  for (let i = 1; i <= 3; i++) {
    const yy = (th / 4) * i;
    ctx.beginPath();
    ctx.moveTo(-tw / 2 + 4 + i * 0.5, yy);
    ctx.lineTo(tw / 2 - 4 - i * 0.5,  yy);
    ctx.stroke();
  }

  // Rim (opening edge)
  ctx.strokeStyle = "#0D0D0D";
  ctx.lineWidth   = 2.5;
  ctx.beginPath();
  ctx.moveTo(-tw / 2 - 2, 0);
  ctx.lineTo(tw / 2 + 2,  0);
  ctx.stroke();

  // Lid flap hint
  ctx.strokeStyle = "#0D0D0D";
  ctx.lineWidth   = 1.5;
  ctx.beginPath();
  ctx.moveTo(-tw / 2 + 4, 0);
  ctx.quadraticCurveTo(0, -8, tw / 2 - 4, 0);
  ctx.stroke();

  ctx.restore();
}

function drawArrow(ctx: CanvasRenderingContext2D, from: V2, to: V2) {
  ctx.save();
  ctx.strokeStyle = "#A8A49E";
  ctx.lineWidth   = 1.5;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function predictPath(bx: number, by: number, vx: number, vy: number, wind: number, steps = 55): V2[] {
  const pts: V2[] = [];
  let x = bx, y = by, dvx = vx, dvy = vy;
  for (let i = 0; i < steps; i++) {
    x += dvx; y += dvy; dvy += GRAVITY; dvx += wind;
    pts.push({ x, y });
    if (y > 2000) break;
  }
  return pts;
}

/* ─── Game Component ─────────────────────────────────────── */
export default function PaperTossGame({ onClose }: { onClose: () => void }) {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const stateRef   = useRef<State>("idle");
  const ballRef    = useRef<V2>({ x: 0, y: 0 });
  const velRef     = useRef<V2>({ x: 0, y: 0 });
  const binRef     = useRef<V2>({ x: 0, y: 0 });
  const windRef    = useRef(0);
  const rotRef     = useRef(0);
  const dragStart  = useRef<V2 | null>(null);
  const rafRef     = useRef(0);
  const scoreRef   = useRef(0);
  const streakRef  = useRef(0);
  const attemptRef = useRef(0);
  const msgRef     = useRef("");
  const msgAlpha   = useRef(0);

  const [score,   setScore]   = useState(0);
  const [attempt, setAttempt] = useState(0);

  /* ─── Init round ───────────────────────────────────────── */
  const initRound = useCallback((canvas: HTMLCanvasElement) => {
    const W = canvas.width, H = canvas.height;
    const spread    = W * 0.22;
    binRef.current  = { x: W / 2 + (Math.random() - 0.5) * spread, y: H * 0.18 };
    ballRef.current = { x: W / 2 + (Math.random() - 0.5) * 30,      y: H * 0.82 };
    velRef.current  = { x: 0, y: 0 };
    windRef.current = (Math.random() - 0.5) * 2 * MAX_WIND;
    stateRef.current = "idle";
    rotRef.current   = 0;
    dragStart.current = null;
  }, []);

  /* ─── Draw frame ───────────────────────────────────────── */
  const draw = useCallback((canvas: HTMLCanvasElement, dragCur?: V2) => {
    const ctx = canvas.getContext("2d")!;
    const W   = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = "#F7F5F0";
    ctx.fillRect(0, 0, W, H);

    // Wind indicator
    const wind = windRef.current;
    const wDir  = wind > 0 ? "→" : "←";
    const wStrg = Math.abs(wind / MAX_WIND);
    ctx.save();
    ctx.font        = "12px Inter, sans-serif";
    ctx.fillStyle   = "#A8A49E";
    ctx.textAlign   = "left";
    ctx.fillText(`Wind ${wDir}  ${wStrg < 0.3 ? "light" : wStrg < 0.7 ? "moderate" : "strong"}`, 16, H - 14);
    ctx.restore();

    // Score
    ctx.save();
    ctx.font        = "12px Inter, sans-serif";
    ctx.fillStyle   = "#6B6B6B";
    ctx.textAlign   = "right";
    ctx.fillText(`${scoreRef.current} / ${attemptRef.current}`, W - 16, H - 14);
    ctx.restore();

    // Bin
    drawBin(ctx, binRef.current.x, binRef.current.y);

    // Trajectory preview while aiming
    if (stateRef.current === "aiming" && dragStart.current && dragCur) {
      const factor = 0.09;
      const vx = (dragCur.x - dragStart.current.x) * factor;
      const vy = (dragCur.y - dragStart.current.y) * factor;
      const pts = predictPath(ballRef.current.x, ballRef.current.y, vx, vy, wind);
      ctx.save();
      ctx.strokeStyle = "#C8C3B8";
      ctx.lineWidth   = 1.2;
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Aim arrow
      drawArrow(ctx, dragStart.current, dragCur);
    }

    // Ball
    drawBall(ctx, ballRef.current.x, ballRef.current.y, rotRef.current);

    // Message
    if (msgAlpha.current > 0) {
      ctx.save();
      ctx.globalAlpha = msgAlpha.current;
      ctx.font        = "600 22px Inter, sans-serif";
      ctx.fillStyle   = "#0D0D0D";
      ctx.textAlign   = "center";
      ctx.fillText(msgRef.current, W / 2, H / 2);
      ctx.restore();
      msgAlpha.current = Math.max(0, msgAlpha.current - 0.025);
    }

    // "Swipe to throw" hint
    if (stateRef.current === "idle") {
      ctx.save();
      ctx.font      = "13px Inter, sans-serif";
      ctx.fillStyle = "#A8A49E";
      ctx.textAlign = "center";
      ctx.fillText("swipe to throw", W / 2, ballRef.current.y + 38);
      ctx.restore();
    }
  }, []);

  /* ─── Physics loop ─────────────────────────────────────── */
  const loop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (stateRef.current === "throwing") {
      ballRef.current.x += velRef.current.x;
      ballRef.current.y += velRef.current.y;
      velRef.current.y  += GRAVITY;
      velRef.current.x  += windRef.current;
      rotRef.current    += velRef.current.x * 0.06;

      const bx = ballRef.current.x, by = ballRef.current.y;
      const bin = binRef.current;

      // Hit check — ball centre enters bin opening
      const inX = Math.abs(bx - bin.x) < BIN_W / 2 - BALL_R * 0.4;
      const inY = by > bin.y - BIN_OPEN && by < bin.y + BIN_OPEN + 4;

      if (inX && inY) {
        stateRef.current  = "scored";
        scoreRef.current++;
        streakRef.current++;
        setScore(scoreRef.current);
        msgRef.current    = streakRef.current >= 3 ? `${streakRef.current}x STREAK!` : "Nice shot!";
        msgAlpha.current  = 1;
        setTimeout(() => { initRound(canvas); setAttempt(a => a + 1); attemptRef.current++; }, 900);
      } else if (by > canvas.height + 40 || bx < -60 || bx > canvas.width + 60) {
        stateRef.current  = "missed";
        streakRef.current = 0;
        msgRef.current    = "Missed";
        msgAlpha.current  = 1;
        setTimeout(() => { initRound(canvas); setAttempt(a => a + 1); attemptRef.current++; }, 700);
      }
    }
    draw(canvas);
    rafRef.current = requestAnimationFrame(loop);
  }, [draw, initRound]);

  /* ─── Mount / resize ───────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current!;
    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initRound(canvas);
    };
    resize();
    window.addEventListener("resize", resize);
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [loop, initRound]);

  /* ─── Input helpers ────────────────────────────────────── */
  const getPos = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement): V2 => {
    const rect = canvas.getBoundingClientRect();
    const src  = "touches" in e ? (e as React.TouchEvent).touches[0] || (e as React.TouchEvent).changedTouches[0] : (e as React.MouseEvent);
    return { x: src.clientX - rect.left, y: src.clientY - rect.top };
  };

  const onDown = (e: React.MouseEvent | React.TouchEvent) => {
    if (stateRef.current !== "idle") return;
    e.preventDefault();
    const pos = getPos(e, canvasRef.current!);
    dragStart.current    = pos;
    stateRef.current     = "aiming";
  };

  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (stateRef.current !== "aiming") return;
    e.preventDefault();
    const pos = getPos(e, canvasRef.current!);
    draw(canvasRef.current!, pos);
  };

  const onUp = (e: React.MouseEvent | React.TouchEvent) => {
    if (stateRef.current !== "aiming" || !dragStart.current) return;
    e.preventDefault();
    const pos    = getPos(e, canvasRef.current!);
    const factor = 0.09;
    velRef.current  = {
      x: (pos.x - dragStart.current.x) * factor,
      y: (pos.y - dragStart.current.y) * factor,
    };
    stateRef.current  = "throwing";
    dragStart.current = null;
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-bg">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
        <div>
          <span className="text-sm font-normal text-ink">Paper Toss</span>
          <span className="ml-3 text-xs text-lo font-light">— a nod to the MR project</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-xs text-dim font-light tabular-nums">
            Score: <span className="text-ink font-normal">{score}</span>
            &nbsp;/ Throws: <span className="text-ink font-normal">{attempt}</span>
          </span>
          <button onClick={onClose} className="btn-ghost py-1.5 px-4 text-xs">Close</button>
        </div>
      </div>

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="flex-1 w-full touch-none cursor-crosshair"
        onMouseDown={onDown}
        onMouseMove={onMove}
        onMouseUp={onUp}
        onTouchStart={onDown}
        onTouchMove={onMove}
        onTouchEnd={onUp}
      />
    </div>
  );
}
