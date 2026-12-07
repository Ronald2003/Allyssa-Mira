import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

export default function DocumentModal({ doc, onClose }) {
  useEffect(() => {
    if (!doc) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140A22]/85 p-3 sm:p-6 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-purple-200/30 bg-white shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-900/10 bg-[#F7F3FC] px-4 py-3 sm:px-6">
          <h3 className="font-display text-base sm:text-lg font-semibold text-[#1C102B]">
            {doc.title}
          </h3>
          <div className="flex items-center gap-2">
            {doc.downloadUrl && (
              <a
                href={doc.downloadUrl}
                download={doc.downloadName || true}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#5B21B6] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#4C1D95]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </a>
            )}
            {doc.externalUrl && (
              <a
                href={doc.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-900/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5B21B6] transition hover:bg-[#EFE7FA]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open in New Tab</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close document preview"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-900/15 bg-white text-[#1C102B] transition hover:bg-[#EFE7FA] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded Frame */}
        <div className="relative flex-1 bg-[#EFE7FA]">
          <iframe
            src={doc.previewUrl}
            title={doc.title}
            allow="autoplay; fullscreen"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
