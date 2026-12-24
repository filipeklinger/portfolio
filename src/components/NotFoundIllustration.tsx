/** Vértices do hexágono que forma o "0"; o de índice 1 é o nó que falta. */
const NODES = [
  [240, 32], [299, 66], [299, 134], [240, 168], [181, 134], [181, 66],
] as const;
const MISSING = 1;

/** "404" em que o zero é um grafo com um nó faltando: a página não encontrada. */
export default function NotFoundIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 200" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="not-found-digit" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#93c5fd" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      {[24, 342].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 0)`}
          d="M70 32 14 126h96M84 84v84"
          stroke="url(#not-found-digit)"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      {NODES.map(([x, y], index) => {
        const next = (index + 1) % NODES.length;
        const [nextX, nextY] = NODES[next];
        const isBroken = index === MISSING || next === MISSING;
        return (
          <line
            key={index}
            x1={x} y1={y} x2={nextX} y2={nextY}
            stroke={isBroken ? '#475569' : '#3b82f6'}
            strokeWidth="4"
            strokeDasharray={isBroken ? '4 8' : undefined}
            strokeLinecap="round"
          />
        );
      })}

      {NODES.map(([x, y], index) =>
        index === MISSING ? (
          <g key={index} className="animate-pulse origin-center [transform-box:fill-box]">
            <circle cx={x} cy={y} r="17" fill="#0f172a" stroke="#fb923c" strokeWidth="3" strokeDasharray="6 6" />
            <text x={x} y={y + 7} textAnchor="middle" fill="#fb923c" fontSize="20" fontWeight="700">?</text>
          </g>
        ) : (
          <circle key={index} cx={x} cy={y} r="12" fill="#0f172a" stroke="#60a5fa" strokeWidth="5" />
        ),
      )}
    </svg>
  );
}
