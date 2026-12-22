import React from 'react';
import { ArrowLeft, MousePointerClick } from 'lucide-react';

interface WalkthroughHUDProps {
  visible: boolean;
  isPointerLocked: boolean;
  onBackToOverview: () => void;
  onRequestPointerLock: () => void;
}

export const WalkthroughHUD: React.FC<WalkthroughHUDProps> = ({
  visible,
  isPointerLocked,
  onBackToOverview,
  onRequestPointerLock,
}) => {
  return (
    <div
      className={`fixed inset-0 z-10 pointer-events-none transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Top-Left Minimal Brand Badge & Back to Overview */}
      <div className="absolute top-4 left-4 flex items-center gap-2.5 pointer-events-auto">
        <button
          type="button"
          onClick={onBackToOverview}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-xs sm:text-sm font-medium text-white hover:bg-white/20 transition"
        >
          <ArrowLeft className="w-4 h-4 text-[#69CDD4]" />
          <span>Back to Overview</span>
        </button>
      </div>

      {/* Top-Right Compact Title */}
      <div className="absolute top-4 right-4 hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-pill">
        <span className="font-splash text-sm font-bold text-[#5BCAD3]">SPLASH</span>
        <span className="font-splash text-sm font-bold text-[#F59277]">PRO-SHOP</span>
      </div>

      {/* Subtle Center Crosshair Dot when in Pointer Lock */}
      {isPointerLocked && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-white/80 shadow-[0_0_6px_rgba(0,0,0,0.65)]" />
        </div>
      )}

      {/* Bottom Minimal Navigation Hint Bar */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3 pointer-events-auto">
        <div className="px-4 py-2 rounded-full glass-pill text-xs font-medium text-white/90 whitespace-nowrap">
          <span className="text-[#85DCE2] font-semibold">WASD</span> / Arrows to Move
          <span className="mx-2 text-white/35">&bull;</span>
          <span className="text-[#F5A38C] font-semibold">Drag</span> / Mouse to Look
        </div>

        <button
          type="button"
          onClick={onRequestPointerLock}
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-pill text-xs font-medium text-white/90 hover:bg-white/20 transition whitespace-nowrap"
        >
          <MousePointerClick className="w-3.5 h-3.5 text-[#F2CE6E]" />
          <span>{isPointerLocked ? 'ESC to Release Mouse' : 'Lock Mouse'}</span>
        </button>
      </div>
    </div>
  );
};
