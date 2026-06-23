import { useState, useRef, useCallback, useEffect } from "react";
import MuseMainFed from "../../../imports/MuseMainFed-1";
import Belly from "../../../imports/Belly-1";
import FoodChicken from "../../../imports/FoodChicken";
import FoodBurger from "../../../imports/FoodBurger";
import FoodCarrot from "../../../imports/FoodCarrot";
import FoodPizza from "../../../imports/FoodPizza";
import FoodEgg from "../../../imports/FoodEgg";
import FoodIcecream from "../../../imports/FoodIcecream";
import FoodWatermelon from "../../../imports/FoodWatermelon";
import FoodDonut from "../../../imports/FoodDonut";
import FoodCupcake from "../../../imports/FoodCupcake";

interface MuseFedMainProps {
  completedCount: number;
  foodIndex: number;
  onGoToArchive: () => void;
}

// MuseMainFed-1: Layer left=-39 top=89 w=1409 h=2759 — NO built-in belly
const FRAME_WIDTH = 1331;
const SCALE = 390 / FRAME_WIDTH;

// ─── Belly-1 overlay ───────────────────────────────────────────────────────
// Belly-1 viewBox is 1195×872. Display at a size that reads naturally on the
// belly-free muse body. The belly fills #E7FFF7 which contrasts well against
// the muse body #7CEFC9 — no colour override needed.
const BELLY_W  = 200;
const BELLY_H  = Math.round(BELLY_W * 872 / 1195); // ≈ 146
const BELLY_CX = 195;   // horizontally centred in 390 px column
const BELLY_CY = 460;   // vertically aligned with the muse's natural belly zone

// ─── Physics constraint ellipse ───────────────────────────────────────────
// Food item CENTER must stay inside this ellipse so the food always appears
// fully within the visible belly boundary.
// = belly visual half-dim − max-food half-dim (≈ 31 px)
const PHYS_RX = 68;  // (BELLY_W/2) * 0.9 − 31 ≈ 68
const PHYS_RY = 41;  // (BELLY_H/2) * 0.9 − 31 ≈ 34 → raised a bit for feel

// ─── Physics constants ─────────────────────────────────────────────────────
const AIR_FRICTION = 0.982;
const WALL_DAMPING  = 0.58;
const MAX_SPEED     = 14;
const MIN_SPEED     = 0.35;

const SCREEN_BG  = '#e7fff7';
const TEXT_DARK  = '#0A2E22';
const TEXT_DIM   = '#3A8A6A';
const BUTTON_BG  = '#1A3E34';
const BUTTON_TXT = '#E8F4F0';

const FOOD_COMPONENTS = [
  FoodChicken, FoodBurger, FoodCarrot, FoodPizza, FoodEgg,
  FoodIcecream, FoodWatermelon, FoodDonut, FoodCupcake,
];

const FOOD_DIMS: [number, number][] = [
  [240, 459],
  [383, 329],
  [197, 539],
  [390, 373],
  [350, 380],
  [296, 513],
  [510, 255],
  [389, 389],
  [305, 353],
];

const MAX_FOOD_PX = 62;

function getFoodSize(i: number): [number, number] {
  const [w, h] = FOOD_DIMS[i % FOOD_DIMS.length];
  if (w >= h) return [MAX_FOOD_PX, Math.round((h / w) * MAX_FOOD_PX)];
  return [Math.round((w / h) * MAX_FOOD_PX), MAX_FOOD_PX];
}

function constrainToEllipse(
  x: number, y: number,
  cx: number, cy: number,
  rx: number, ry: number,
): { x: number; y: number } {
  const nx = (x - cx) / rx;
  const ny = (y - cy) / ry;
  const dist = Math.sqrt(nx * nx + ny * ny);
  if (dist <= 1) return { x, y };
  return { x: cx + (nx / dist) * rx, y: cy + (ny / dist) * ry };
}

function reflectOffEllipse(
  vx: number, vy: number,
  px: number, py: number,
  cx: number, cy: number,
  rx: number, ry: number,
): { vx: number; vy: number } {
  const gx = (px - cx) / (rx * rx);
  const gy = (py - cy) / (ry * ry);
  const len = Math.sqrt(gx * gx + gy * gy);
  const nX = gx / len;
  const nY = gy / len;
  const dot = vx * nX + vy * nY;
  return {
    vx: (vx - 2 * dot * nX) * WALL_DAMPING,
    vy: (vy - 2 * dot * nY) * WALL_DAMPING,
  };
}

interface DraggableFoodProps {
  FoodComponent: React.ComponentType;
  fw: number;
  fh: number;
}

function DraggableFood({ FoodComponent, fw, fh }: DraggableFoodProps) {
  const posRef   = useRef({ x: BELLY_CX, y: BELLY_CY });
  const velRef   = useRef({ x: 0, y: 0 });
  const rafRef   = useRef<number | null>(null);
  const dragging = useRef(false);
  const lastPt   = useRef({ x: 0, y: 0 });
  const history  = useRef<Array<{ x: number; y: number; t: number }>>([]);

  const [displayPos, setDisplayPos] = useState({ x: BELLY_CX, y: BELLY_CY });

  const stopPhysics = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const physicsStep = useCallback(() => {
    let { x: vx, y: vy } = velRef.current;
    vx *= AIR_FRICTION;
    vy *= AIR_FRICTION;

    const nx = posRef.current.x + vx;
    const ny = posRef.current.y + vy;

    const dx = (nx - BELLY_CX) / PHYS_RX;
    const dy = (ny - BELLY_CY) / PHYS_RY;
    let fx = nx, fy = ny;

    if (Math.sqrt(dx * dx + dy * dy) > 1) {
      const clamped   = constrainToEllipse(nx, ny, BELLY_CX, BELLY_CY, PHYS_RX, PHYS_RY);
      const reflected = reflectOffEllipse(vx, vy, nx, ny, BELLY_CX, BELLY_CY, PHYS_RX, PHYS_RY);
      vx = reflected.vx;
      vy = reflected.vy;
      fx = clamped.x;
      fy = clamped.y;
    }

    posRef.current = { x: fx, y: fy };
    velRef.current = { x: vx, y: vy };
    setDisplayPos({ x: fx, y: fy });

    if (Math.sqrt(vx * vx + vy * vy) > MIN_SPEED) {
      rafRef.current = requestAnimationFrame(physicsStep);
    } else {
      rafRef.current = null;
    }
  }, []);

  useEffect(() => () => stopPhysics(), []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    stopPhysics();
    dragging.current = true;
    history.current  = [];
    lastPt.current   = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const now = Date.now();
    history.current.push({ x: e.clientX, y: e.clientY, t: now });
    history.current = history.current.filter(p => now - p.t < 80);

    const dx = e.clientX - lastPt.current.x;
    const dy = e.clientY - lastPt.current.y;
    lastPt.current = { x: e.clientX, y: e.clientY };

    const next = constrainToEllipse(
      posRef.current.x + dx,
      posRef.current.y + dy,
      BELLY_CX, BELLY_CY, PHYS_RX, PHYS_RY,
    );
    posRef.current = next;
    setDisplayPos(next);
  };

  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;

    const pts = history.current;
    if (pts.length >= 2) {
      const first = pts[0];
      const last  = pts[pts.length - 1];
      const dt    = (last.t - first.t) / 1000;
      if (dt > 0.001) {
        let vx = ((last.x - first.x) / dt) / 60;
        let vy = ((last.y - first.y) / dt) / 60;
        const speed = Math.sqrt(vx * vx + vy * vy);
        if (speed > MAX_SPEED) { vx = vx / speed * MAX_SPEED; vy = vy / speed * MAX_SPEED; }
        if (speed > MIN_SPEED) {
          velRef.current = { x: vx, y: vy };
          rafRef.current = requestAnimationFrame(physicsStep);
        }
      }
    }
    history.current = [];
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      style={{
        position: 'absolute',
        left: displayPos.x - fw / 2,
        top:  displayPos.y - fh / 2,
        width: fw,
        height: fh,
        cursor: 'grab',
        touchAction: 'none',
        userSelect: 'none',
        zIndex: 20,
        filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.18))',
      }}
    >
      <FoodComponent />
    </div>
  );
}

export function MuseFedMain({ completedCount, foodIndex, onGoToArchive }: MuseFedMainProps) {
  const safeIndex     = foodIndex % FOOD_COMPONENTS.length;
  const FoodComponent = FOOD_COMPONENTS[safeIndex];
  const [fw, fh]      = getFoodSize(safeIndex);

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: SCREEN_BG }}>
      {/* MuseMainFed-1 — muse body with NO built-in belly */}
      <div
        style={{
          position: 'absolute', top: 0, left: 0,
          width: `${FRAME_WIDTH}px`, height: '2900px',
          transform: `scale(${SCALE})`, transformOrigin: 'top left',
          pointerEvents: 'none',
        }}
      >
        <MuseMainFed />
      </div>

      {/* Belly-1 — sole belly visual, sized and positioned independently */}
      <div
        style={{
          position: 'absolute',
          left: BELLY_CX - BELLY_W / 2,
          top:  BELLY_CY - BELLY_H / 2,
          width: BELLY_W,
          height: BELLY_H,
          pointerEvents: 'none',
          zIndex: 6,
        }}
      >
        <Belly />
      </div>

      {/* Food — physics-driven slingshot bounce within the belly ellipse */}
      <DraggableFood FoodComponent={FoodComponent} fw={fw} fh={fh} />

      {/* Scrollable text + CTA */}
      <div
        style={{
          position: 'absolute', inset: 0,
          overflowY: 'auto', WebkitOverflowScrolling: 'touch',
          display: 'flex', flexDirection: 'column',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        <div style={{ height: '40vh', flexShrink: 0 }} />

        <div className="flex justify-between items-center" style={{ padding: '0 28px', flexShrink: 0 }}>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: '13px', color: TEXT_DARK, letterSpacing: '0.04em' }}>
            THE BRIEF
          </span>
          <span style={{ fontSize: '11px', color: TEXT_DIM }}>
            No. {completedCount.toString().padStart(3, '0')} done
          </span>
        </div>

        <p className="text-center" style={{ marginTop: '16px', fontSize: '10px', letterSpacing: '0.14em', color: TEXT_DIM, textTransform: 'uppercase', flexShrink: 0 }}>
          YOUR MUSE IS FED
        </p>

        {/* Spacer — belly bottom ≈ BELLY_CY + BELLY_H/2 ≈ 533 px */}
        <div style={{ flex: 1, minHeight: '200px' }} />

        <div style={{ padding: '0 28px', flexShrink: 0 }}>
          <div className="w-full text-center uppercase" style={{
            backgroundColor: BUTTON_BG, color: BUTTON_TXT,
            fontFamily: 'Anton, sans-serif', fontSize: '20px',
            padding: '16px', letterSpacing: '0.04em', borderRadius: '4px',
          }}>
            COME BACK TOMORROW
          </div>
        </div>

        <div className="text-center" style={{ marginTop: '12px', paddingBottom: '28px', flexShrink: 0 }}>
          <button onClick={onGoToArchive} style={{
            fontFamily: 'Inter, sans-serif', fontSize: '12px',
            color: '#C4A060', background: 'none', border: 'none',
            cursor: 'pointer', padding: '4px 0',
          }}>
            ↓ what it's eaten
          </button>
        </div>
      </div>
    </div>
  );
}
