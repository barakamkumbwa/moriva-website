// "Mishipa ya dhahabu": kutoka kwenye nembo ya MORIVA (mlima wenye mishipa ya dhahabu = maliasili).
// Mistari ya dhahabu inayojichora kwenye hero. Ni mapambo tu (aria-hidden).

const paths = [
  "M-20 520 C 140 430, 260 470, 380 380 S 600 250, 760 290 S 1040 180, 1220 120 S 1420 60, 1500 30",
  "M-20 600 C 180 540, 300 560, 460 470 S 700 380, 880 400 S 1120 300, 1300 260 S 1460 210, 1500 200",
  "M200 640 C 320 560, 420 520, 520 430 S 640 300, 700 220",
  "M520 430 C 600 440, 700 470, 820 440",
  "M880 400 C 920 330, 1000 290, 1060 200 S 1140 90, 1200 40",
  "M-20 440 C 100 400, 180 330, 300 320",
  "M1060 640 C 1120 560, 1200 520, 1300 520 S 1440 470, 1500 430",
];

const nodes = [
  [380, 380],
  [760, 290],
  [520, 430],
  [880, 400],
  [1220, 120],
  [1300, 260],
];

export default function Veins({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1480 640"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          className="vein"
          strokeWidth={i < 2 ? 1.6 : 1}
          style={{ "--d": `${0.2 + i * 0.18}s` } as React.CSSProperties}
        />
      ))}
      {nodes.map(([cx, cy], i) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={3}
          className="fill-gold"
          style={{ animation: `fade-in 1s ease both ${1.6 + i * 0.2}s` }}
        />
      ))}
    </svg>
  );
}
