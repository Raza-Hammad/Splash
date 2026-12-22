import React from 'react';
import { ArrowRight, Compass, Eye, Maximize2, Ruler } from 'lucide-react';

interface LandingOverlayProps {
  visible: boolean;
  onVisitShop: () => void;
  onViewReference: () => void;
}

const ZONES = [
  'Kids Swimwear',
  'Casual & Activewear',
  'Swim Gear',
  'Central Island',
  'Fitting Room',
  'Reception / POS',
];

export const LandingOverlay: React.FC<LandingOverlayProps> = ({
  visible,
  onVisitShop,
  onViewReference,
}) => {
  return (
    <div
      className={`fixed inset-0 z-20 flex items-center justify-center p-5 sm:p-8 transition-all duration-700 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none scale-105'
      }`}
    >
      {/* Full-screen 3D_Model.jpeg backdrop with frosted-glass blur & dark gradient overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('/3d-model.jpeg')" }}
      />
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          background:
            'linear-gradient(135deg, rgba(11, 31, 39, 0.72) 0%, rgba(16, 44, 52, 0.56) 50%, rgba(12, 27, 34, 0.76) 100%)',
        }}
      />

      {/* Main Coastal Glass Card */}
      <div className="relative z-10 w-full max-w-2xl glass-panel rounded-3xl p-7 sm:p-10 text-center animate-fade-in-up">
        {/* Eyebrow pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium tracking-widest uppercase text-[#9DE1E5] mb-5">
          <Compass className="w-3.5 h-3.5" />
          Interactive 3D Virtual Walkthrough
        </div>

        {/* Shop Title matching Teal & Coral Brand Palette */}
        <h1 className="font-splash tracking-tight leading-none mb-2">
          <span className="block text-5xl sm:text-7xl font-bold text-[#49C5CE] drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
            SPLASH
          </span>
          <span className="block text-2xl sm:text-4xl font-bold text-[#F58F73] tracking-wider mt-1 drop-shadow-[0_3px_12px_rgba(0,0,0,0.35)]">
            PRO-SHOP
          </span>
        </h1>

        <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto mt-4 mb-6 leading-relaxed">
          Step inside our sunlit coastal swimwear &amp; sports boutique. Freely explore every aisle,
          open fitting room, activewear mural, and gear wall in real-time 3D.
        </p>

        {/* Concise Area Details Panel */}
        <div className="rounded-2xl bg-black/25 border border-white/15 p-4 sm:p-5 mb-7 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Ruler className="w-4 h-4 text-[#F2CE6E]" />
              <span>25&apos; &times; 20&apos;</span>
              <span className="text-white/40">|</span>
              <span className="text-[#8ADCE1]">500 sq ft</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-white/70">
              <Maximize2 className="w-3.5 h-3.5 text-[#F4A28C]" />
              <span>10&apos;-0&quot; Ceiling &bull; 4&apos;-0&quot; Walkways</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {ZONES.map((zone) => (
              <span
                key={zone}
                className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/15 text-white/90"
              >
                {zone}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onVisitShop}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-base text-white bg-gradient-to-r from-[#2296A4] to-[#2EB4BE] hover:from-[#1D828F] hover:to-[#27A2AC] shadow-[0_10px_28px_rgba(34,150,164,0.45)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Visit Shop Area</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </button>

          <button
            type="button"
            onClick={onViewReference}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white/95 bg-white/10 hover:bg-white/18 border border-white/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Eye className="w-4 h-4 text-[#F59B82]" />
            <span>View 3D Model</span>
          </button>
        </div>
      </div>
    </div>
  );
};
