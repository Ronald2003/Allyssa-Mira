import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function LightboxModal({ items, index, onClose, onChangeIndex }) {
  useEffect(() => {
    if (index === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((index + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((index - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [index, items, onClose, onChangeIndex]);

  if (index === null || !items[index]) return null;
  const current = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || 'Image viewer'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140A22]/90 p-4 backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((index - 1 + items.length) % items.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((index + 1) % items.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] max-w-5xl flex-col items-center"
      >
        <img
          src={current.src}
          alt={current.alt}
          className="max-h-[78vh] w-auto rounded-lg object-contain shadow-2xl ring-1 ring-white/20"
        />
        <div className="mt-3 flex items-center gap-3 text-center text-sm text-purple-100">
          <span>{current.caption || current.alt}</span>
          {items.length > 1 && (
            <span className="rounded-lg bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-pink-200">
              {index + 1} / {items.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
