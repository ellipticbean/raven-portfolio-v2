// Little glowing dots drifting over the forest background (dark theme only).
// Pure CSS, positions are fixed so the server and browser render the same thing.

const flies = [
  [6, 22, 11, 0], [14, 64, 14, 3], [21, 38, 9, 6], [29, 82, 13, 1],
  [37, 15, 12, 8], [44, 55, 10, 4], [52, 90, 15, 2], [59, 30, 11, 7],
  [66, 70, 13, 5], [73, 12, 9, 9], [80, 48, 14, 3], [87, 78, 12, 1],
  [93, 26, 10, 6], [11, 92, 13, 4], [48, 8, 12, 10], [70, 95, 11, 2],
];

export default function Fireflies() {
  return (
    <div className="fireflies" aria-hidden="true">
      {flies.map(([left, top, duration, delay], i) => (
        <span
          key={i}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            animationDuration: `${duration}s, ${duration / 3}s`,
            animationDelay: `-${delay}s, -${delay / 2}s`,
          }}
        />
      ))}
    </div>
  );
}
