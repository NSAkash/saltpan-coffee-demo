// Bean temperature over time for a roast at level v (0–100).
// A simple illustrative curve: charge, turning point, then a slowing rise to the drop.
const W = 320;
const H = 150;
const T_MAX = 13; // minutes on the x axis
const Y_MIN = 80;
const Y_MAX = 235; // °C on the y axis
const FIRST_CRACK = 196;

const x = (t: number) => 28 + (t / T_MAX) * (W - 40);
const y = (temp: number) => H - 18 - ((temp - Y_MIN) / (Y_MAX - Y_MIN)) * (H - 30);

export function roastNumbers(v: number) {
  const end = 9 + v * 0.035; // minutes
  const temp = 197 + v * 0.29; // °C at drop
  return { end, temp };
}

function curve(v: number) {
  const { end, temp } = roastNumbers(v);
  const k = 0.2;
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = (i / 60) * end;
    let T: number;
    if (t < 1.2) T = 205 - 110 * Math.pow(t / 1.2, 0.55);
    else T = 95 + ((temp - 95) * (1 - Math.exp(-k * (t - 1.2)))) / (1 - Math.exp(-k * (end - 1.2)));
    pts.push(`${i ? 'L' : 'M'}${x(t).toFixed(1)} ${y(T).toFixed(1)}`);
  }
  return { d: pts.join(' '), end, temp };
}

export function RoastChart({ value }: { value: number }) {
  const { d, end, temp } = curve(value);
  const mins = Math.floor(end);
  const secs = Math.round((end - mins) * 60);
  return (
    <figure className="chart">
      <figcaption>
        <span>Roast curve</span>
        <strong>
          Dropped at {Math.round(temp)} °C after {mins} min {secs.toString().padStart(2, '0')} s
        </strong>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Bean temperature rises to ${Math.round(temp)} degrees over ${mins} minutes`}>
        {[100, 150, 200].map((t) => (
          <g key={t}>
            <line x1={28} x2={W - 8} y1={y(t)} y2={y(t)} className="grid" />
            <text x={0} y={y(t) + 4} className="axis">
              {t}°
            </text>
          </g>
        ))}
        <line x1={28} x2={W - 8} y1={y(FIRST_CRACK)} y2={y(FIRST_CRACK)} className="crack" />
        <text x={x(4.6)} y={y(FIRST_CRACK) - 5} className="axis">
          first crack
        </text>
        <path d={d} className="curve" />
        <circle cx={x(end)} cy={y(temp)} r={4.5} className="drop" />
        {[0, 4, 8, 12].map((t) => (
          <text key={t} x={x(t)} y={H - 2} className="axis" textAnchor="middle">
            {t}′
          </text>
        ))}
      </svg>
    </figure>
  );
}
