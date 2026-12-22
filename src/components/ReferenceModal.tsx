import React, { useEffect, useState } from 'react';
import { Image, Map, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

interface ReferenceModalProps {
  open: boolean;
  onClose: () => void;
}

export const ReferenceModal: React.FC<ReferenceModalProps> = ({ open, onClose }) => {
  const [tab, setTab] = useState<'render' | 'blueprint'>('render');
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    setZoom(1);
  }, [tab, open]);

  if (!open) return null;

  const src = tab === 'render' ? '/3d-model.jpeg' : '/floor-plan.jpeg';
  const title =
    tab === 'render'
      ? 'Isometric 3D Reference Render'
      : "2D Architectural Floor Plan — 25'-0\" × 20'-0\" (500 sq ft)";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[86vh] flex flex-col rounded-2xl overflow-hidden bg-[#0E1E24] border border-white/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-white/5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('render')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                tab === 'render'
                  ? 'bg-[#2296A4] text-white shadow'
                  : 'bg-white/10 text-white/75 hover:bg-white/15'
              }`}
            >
              <Image className="w-3.5 h-3.5" />
              3D Model Render
            </button>
            <button
              type="button"
              onClick={() => setTab('blueprint')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                tab === 'blueprint'
                  ? 'bg-[#F07C60] text-white shadow'
                  : 'bg-white/10 text-white/75 hover:bg-white/15'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              2D Floor Plan
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
              title="Zoom out"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="min-w-[46px] text-center text-xs font-mono text-white/80">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
              title="Zoom in"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              title="Reset zoom"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <div className="w-px h-5 bg-white/15 mx-1" />
            <button
              type="button"
              onClick={onClose}
              title="Close"
              className="p-2 rounded-lg bg-white/10 hover:bg-[#F07C60]/80 text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Image Viewport */}
        <div className="flex-1 overflow-auto flex items-center justify-center bg-[#0A1418] p-4">
          <img
            src={src}
            alt={title}
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'center center',
            }}
            className="max-w-full max-h-full object-contain rounded-lg transition-transform duration-150 select-none"
            draggable={false}
          />
        </div>

        {/* Footer Caption */}
        <div className="px-5 py-2.5 bg-white/5 border-t border-white/10 flex items-center justify-between text-xs text-white/65">
          <span>{title}</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
};
