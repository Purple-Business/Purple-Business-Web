import { formatCurrency } from './data';
import styles from './Statistics.module.css';

export function OrderHeatmapChart({
  points = [],
  metric = 'orders',
  hoveredIndex,
  onHoverIndex,
}) {
  const safePoints = Array.isArray(points) ? points : [];
  const width = 340;
  const height = 156;
  const padX = 16;
  const padTop = 18;
  const padBottom = 14;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const values = safePoints.map((pt) =>
    metric === 'revenue' ? pt?.revenue ?? 0 : pt?.orders ?? 0
  );
  const maxVal = values.length > 0 ? Math.max(...values, 0) : 0;

  const coords = safePoints.map((pt, idx) => {
    const x =
      safePoints.length <= 1
        ? padX + plotW / 2
        : padX + (idx / (safePoints.length - 1)) * plotW;
    const val = values[idx] ?? 0;
    const ratio = maxVal > 0 ? val / maxVal : 0;
    const y = padTop + plotH - ratio * plotH;
    return { x, y, pt, val, idx };
  });

  const linePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPoints =
    coords.length > 0
      ? `${coords[0].x.toFixed(1)},${(padTop + plotH).toFixed(1)} ${linePoints} ${coords[
          coords.length - 1
        ].x.toFixed(1)},${(padTop + plotH).toFixed(1)}`
      : '';

  const activeCoord =
    typeof hoveredIndex === 'number' && coords[hoveredIndex] ? coords[hoveredIndex] : null;

  return (
    <div className={styles.chartOuter}>
      {activeCoord && (
        <div className={styles.chartTooltip} role="status">
          <span>{activeCoord.pt.label || `Slot ${activeCoord.idx + 1}`}:</span>
          <strong>
            {metric === 'revenue'
              ? formatCurrency(activeCoord.val)
              : `${activeCoord.val} orders`}
          </strong>
        </div>
      )}

      <div className={styles.chartScrollBox}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={styles.heatmapSvg}
          role="img"
          aria-label="Order Volume Heatmap chart"
        >
          <defs>
            <linearGradient id="statsAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--stat-accent-purple)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--stat-accent-purple)" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Dashed horizontal reference gridlines */}
          {[0.25, 0.5, 0.75, 1].map((step) => {
            const gy = padTop + plotH * step;
            return (
              <line
                key={step}
                x1={padX}
                y1={gy}
                x2={width - padX}
                y2={gy}
                className={styles.gridLine}
              />
            );
          })}

          {coords.length === 0 || maxVal === 0 ? (
            <line
              x1={padX}
              y1={padTop + plotH}
              x2={width - padX}
              y2={padTop + plotH}
              className={styles.emptyAxisLine}
            />
          ) : (
            <>
              <polygon points={areaPoints} fill="url(#statsAreaGrad)" />
              <polyline
                fill="none"
                points={linePoints}
                className={styles.chartLine}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </>
          )}

          {coords.map((c) => {
            const isActive = hoveredIndex === c.idx;
            const showPeak = c.pt.isPeak || isActive;
            return (
              <g key={c.pt.id}>
                {showPeak && maxVal > 0 && (
                  <>
                    <circle cx={c.x} cy={c.y} r="7" className={styles.peakHalo} />
                    <circle cx={c.x} cy={c.y} r="4" className={styles.peakDot} />
                  </>
                )}
                <circle
                  cx={c.x}
                  cy={c.y}
                  r="14"
                  fill="transparent"
                  className={styles.hitTarget}
                  onMouseEnter={() => onHoverIndex(c.idx)}
                  onMouseLeave={() => onHoverIndex(null)}
                  onClick={() => onHoverIndex(isActive ? null : c.idx)}
                />
              </g>
            );
          })}
        </svg>

        {safePoints.length > 0 && (
          <div className={styles.chartAxisLabels}>
            {safePoints
              .filter((pt) => pt.label)
              .map((pt) => (
                <span
                  key={pt.id}
                  className={`${styles.axisLabel} ${
                    pt.label === '1:30 PM' || pt.label === '8:30 PM' || pt.isPeak
                      ? styles.axisLabelPeak
                      : ''
                  }`}
                >
                  {pt.label}
                </span>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
