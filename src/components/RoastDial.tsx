import { useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { STAGES } from '../theme';

const MIN_A = -135;
const MAX_A = 135;
const C = 180; // centre of the 360×360 viewBox

const toAngle = (v: number) => MIN_A + (v / 100) * (MAX_A - MIN_A);
const polar = (deg: number, r: number) => {
  const rad = (deg * Math.PI) / 180;
  return [C + r * Math.sin(rad), C - r * Math.cos(rad)] as const;
};

type Props = { value: number; onChange: (v: number, fromDrag: boolean) => void; label: string };

export function RoastDial({ value, onChange, label }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);

  const fromPointer = (e: PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    let a = (Math.atan2(dx, -dy) * 180) / Math.PI; // 0 = up, clockwise positive
    if (a > MAX_A || a < MIN_A) a = Math.abs(a - MAX_A) < Math.abs(a - MIN_A) ? MAX_A : MIN_A;
    onChange(((a - MIN_A) / (MAX_A - MIN_A)) * 100, true);
  };

  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 4;
    const map: Record<string, number> = {
      ArrowRight: value + step, ArrowUp: value + step, ArrowLeft: value - step, ArrowDown: value - step,
      PageUp: value + 20, PageDown: value - 20, Home: 0, End: 100,
    };
    if (e.key in map) {
      e.preventDefault();
      onChange(Math.min(100, Math.max(0, map[e.key])), false);
    }
  };

  const angle = toAngle(value);
  const ticks = Array.from({ length: 37 }, (_, i) => MIN_A + (i * (MAX_A - MIN_A)) / 36);
  const [ax, ay] = polar(MIN_A, 150);
  const [bx, by] = polar(angle, 150);
  const large = angle - MIN_A > 180 ? 1 : 0;

  return (
    <div className="dial-wrap">
      <svg
        ref={svgRef}
        className="dial"
        viewBox="0 0 360 360"
        role="slider"
        tabIndex={0}
        aria-label="Roast level"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value)}
        aria-valuetext={label}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as Element).setPointerCapture?.(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {/* track and progress arc */}
        <path d={`M${ax} ${ay} A150 150 0 1 1 ${polar(MAX_A, 150)[0]} ${polar(MAX_A, 150)[1]}`} className="dial-track" />
        {value > 0.5 && <path d={`M${ax} ${ay} A150 150 0 ${large} 1 ${bx} ${by}`} className="dial-progress" />}
        {ticks.map((t, i) => {
          const [x1, y1] = polar(t, i % 6 === 0 ? 124 : 130);
          const [x2, y2] = polar(t, 138);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={i % 6 === 0 ? 'tick tick-major' : 'tick'} />;
        })}
        {/* the knob */}
        <g className="knob" style={{ transform: `rotate(${angle}deg)`, transformOrigin: '180px 180px' }}>
          <circle cx={C} cy={C} r={104} className="knob-face" />
          <circle cx={C} cy={C} r={92} className="knob-ring" />
          {Array.from({ length: 24 }, (_, i) => {
            const [x1, y1] = polar(i * 15, 98);
            const [x2, y2] = polar(i * 15, 104);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="knurl" />;
          })}
          <line x1={C} y1={C - 84} x2={C} y2={C - 52} className="knob-pointer" />
        </g>
        <text x={C} y={C + 6} className="dial-readout" textAnchor="middle">
          {label}
        </text>
        <text x={C} y={C + 30} className="dial-hint" textAnchor="middle">
          drag to roast
        </text>
      </svg>
      <div className="stage-buttons" role="group" aria-label="Jump to a roast">
        {STAGES.map((s) => (
          <button key={s.name} className={label === s.name ? 'chip on' : 'chip'} onClick={() => onChange(s.value, false)} aria-pressed={label === s.name}>
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
