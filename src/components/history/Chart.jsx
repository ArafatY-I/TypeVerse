// Bars for each point; a null value means no practice then
export default function Chart({ title, points, unit = '', color = 'cyan', format = (v) => `${v}${unit}` }) {
  const max = Math.max(1, ...points.map((p) => p.value ?? 0));
  const step = 300 / points.length;
  const label = points.filter((p) => p.value !== null).map((p) => `${p.label}: ${format(p.value)}`).join(', ');

  return (
    <figure className={`chart ${color}`}>
      <figcaption>{title} <span className="hint">(highest {format(max)})</span></figcaption>
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label={`${title}. ${label}`}>
        {points.map((p, i) => p.value > 0 && (
          <rect key={p.label} x={i * step + step * 0.1} width={Math.min(step * 0.8, 40)}
            y={100 - (p.value / max) * 98} height={(p.value / max) * 98}>
            <title>{`${p.label}: ${format(p.value)}`}</title>
          </rect>
        ))}
      </svg>
      <div className="axis hint"><span>{points[0]?.label}</span><span>{points.at(-1)?.label}</span></div>
    </figure>
  );
}
