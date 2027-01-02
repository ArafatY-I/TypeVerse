// A simple drawing of two hands; the recommended fingers are filled in
const FINGER_SHAPES = [ // id, x, y, height
  ['lp', 10, 45, 55], ['lr', 34, 22, 75], ['lm', 58, 12, 85], ['li', 82, 25, 72],
  ['ri', 218, 25, 72], ['rm', 242, 12, 85], ['rr', 266, 22, 75], ['rp', 290, 45, 55],
];

export default function Hands({ active }) {
  const fill = (id) => (active.includes(id) ? 'on' : '');
  return (
    <svg className="hands" viewBox="0 0 320 150" aria-hidden="true">
      {FINGER_SHAPES.map(([id, x, y, height]) => (
        <rect key={id} className={fill(id)} x={x} y={y} width="20" height={height} rx="10" />
      ))}
      <rect x="10" y="88" width="92" height="55" rx="22" />
      <rect x="218" y="88" width="92" height="55" rx="22" />
      <rect className={fill('th')} x="100" y="94" width="48" height="20" rx="10" />
      <rect className={fill('th')} x="172" y="94" width="48" height="20" rx="10" />
    </svg>
  );
}
