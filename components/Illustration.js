// Original abstract business illustration (SVG) — no external image dependency.
export default function Illustration({ variant = "network", className = "" }) {
  if (variant === "growth") {
    return (
      <svg viewBox="0 0 480 360" className={className} role="img" aria-label="Abstract illustration of business growth">
        <rect width="480" height="360" rx="20" fill="#F4F6F9" />
        <g stroke="#10243A" strokeOpacity="0.08">
          {[60, 120, 180, 240, 300].map((y) => (
            <line key={y} x1="40" x2="440" y1={y} y2={y} />
          ))}
        </g>
        {[
          [70, 220, 80],
          [140, 190, 110],
          [210, 160, 140],
          [280, 120, 180],
          [350, 80, 220],
        ].map(([x, y, h], i) => (
          <rect key={i} x={x} y={300 - h} width="48" height={h} rx="6" fill={i === 4 ? "#2563EB" : "#10243A"} fillOpacity={i === 4 ? 1 : 0.85 - i * 0.1} />
        ))}
        <path d="M80 210 L165 170 L235 140 L305 100 L385 58" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 8" />
        <circle cx="385" cy="58" r="8" fill="#2563EB" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 480 360" className={className} role="img" aria-label="Abstract illustration of a global business network">
      <rect width="480" height="360" rx="20" fill="#10243A" />
      <g fill="none" stroke="#fff" strokeOpacity="0.12">
        <circle cx="240" cy="180" r="70" />
        <circle cx="240" cy="180" r="120" />
        <circle cx="240" cy="180" r="165" />
        <ellipse cx="240" cy="180" rx="70" ry="165" />
        <line x1="75" x2="405" y1="180" y2="180" />
      </g>
      <g stroke="#60A5FA" strokeWidth="1.5" strokeOpacity="0.7">
        <line x1="240" y1="180" x2="120" y2="100" />
        <line x1="240" y1="180" x2="370" y2="110" />
        <line x1="240" y1="180" x2="150" y2="270" />
        <line x1="240" y1="180" x2="360" y2="260" />
        <line x1="120" y1="100" x2="150" y2="270" />
        <line x1="370" y1="110" x2="360" y2="260" />
      </g>
      {[
        [120, 100],
        [370, 110],
        [150, 270],
        [360, 260],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9" fill="#fff" stroke="#2563EB" strokeWidth="4" />
      ))}
      <circle cx="240" cy="180" r="16" fill="#2563EB" />
      <circle cx="240" cy="180" r="28" fill="none" stroke="#2563EB" strokeOpacity="0.4" />
    </svg>
  );
}
