// Tiny dependency-free SVG charts driven by real data points.
// values: number[]   labels: string[] (same length, shown on hover + x-axis)

function AxisLabels({ labels }) {
  if (!labels.length) return null;
  const mid = labels[Math.floor(labels.length / 2)];
  return (
    <div className="d-flex justify-content-between small text-muted mt-1">
      <span>{labels[0]}</span>
      <span>{mid}</span>
      <span>{labels[labels.length - 1]}</span>
    </div>
  );
}

export function LineChart({ values, labels = [], unit = "", color = "var(--bs-danger)", height = 170 }) {
  const w = 400, h = height, pad = 4;
  const max = Math.max(...values), min = Math.min(...values);
  const n = values.length;
  const x = (i) => (n === 1 ? w / 2 : pad + (i * (w - 2 * pad)) / (n - 1));
  const y = (v) => h - pad - ((v - min) / (max - min || 1)) * (h - 2 * pad);
  const pts = values.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const step = w / n;
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none" role="img">
        <polygon points={`${x(0)},${h} ${pts} ${x(n - 1)},${h}`} fill={color} fillOpacity="0.12" />
        <polyline points={pts} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        {values.map((v, i) => (
          <rect key={i} x={i * step} y="0" width={step} height={h} fill="transparent">
            <title>{`${labels[i] ?? i}: ${v}${unit}`}</title>
          </rect>
        ))}
      </svg>
      <AxisLabels labels={labels} />
    </div>
  );
}

export function BarChart({ values, labels = [], unit = "", color = "var(--bs-danger)", height = 170 }) {
  const w = 400, h = height;
  const max = Math.max(...values) || 1;
  const step = w / values.length;
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} preserveAspectRatio="none" role="img">
        {values.map((v, i) => {
          const bh = (v / max) * (h - 4);
          return (
            <rect key={i} x={i * step + step * 0.2} y={h - bh} width={step * 0.6} height={bh} fill={color}>
              <title>{`${labels[i] ?? i}: ${v}${unit}`}</title>
            </rect>
          );
        })}
      </svg>
      <AxisLabels labels={labels} />
    </div>
  );
}