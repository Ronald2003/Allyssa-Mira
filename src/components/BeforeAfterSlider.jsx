import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = 'Before',
  afterLabel = 'After',
}) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef(null);

  const updateFromClientX = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition(Math.round((x / rect.width) * 100));
  };

  return (
    <div className="space-y-2.5">
      <div
        ref={containerRef}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === 'touch') {
            updateFromClientX(e.clientX);
          }
        }}
        onClick={(e) => updateFromClientX(e.clientX)}
        className="relative aspect-[3/4] w-full max-w-md mx-auto select-none overflow-hidden rounded-lg border border-purple-900/15 bg-[#EFE7FA] shadow-md cursor-ew-resize touch-none"
      >
        {/* After (Right / Base layer) */}
        <img
          src={afterSrc}
          alt={afterLabel}
          draggable={false}
          className="h-full w-full object-cover"
        />

        {/* Before (Left / Clipped layer) */}
        <img
          src={beforeSrc}
          alt={beforeLabel}
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-lg bg-[#1C102B]/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-lg bg-[#5B21B6]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#5B21B6] text-white shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Slider Control */}
      <div className="mx-auto flex max-w-md items-center gap-3 px-1">
        <span className="text-xs font-medium text-[#6E5B85]">{beforeLabel}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare original photo and AI generated Ghibli illustration"
          className="h-1.5 flex-1 cursor-pointer accent-[#7E22CE]"
        />
        <span className="text-xs font-medium text-[#5B21B6]">{afterLabel}</span>
      </div>
    </div>
  );
}
