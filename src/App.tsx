import React, { useCallback, useRef, useState } from 'react';
import { ShopScene } from './scene/ShopScene';
import { LandingOverlay } from './components/LandingOverlay';
import { ReferenceModal } from './components/ReferenceModal';
import { WalkthroughHUD } from './components/WalkthroughHUD';

type ViewMode = 'landing' | 'entering' | 'explore';

export default function App() {
  const [mode, setMode] = useState<ViewMode>('landing');
  const [modalOpen, setModalOpen] = useState(false);
  const [isPointerLocked, setIsPointerLocked] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleVisitShop = useCallback(() => {
    setModalOpen(false);
    setMode('entering');
  }, []);

  const handleEnterComplete = useCallback(() => {
    setMode('explore');
  }, []);

  const handleBackToOverview = useCallback(() => {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    setMode('landing');
  }, []);

  const handleRequestPointerLock = useCallback(() => {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    } else if (canvasRef.current) {
      canvasRef.current.requestPointerLock();
    }
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0E1B20]">
      {/* Live 3D Environment */}
      <ShopScene
        mode={mode}
        onEnterComplete={handleEnterComplete}
        onPointerLockChange={setIsPointerLocked}
        canvasRef={canvasRef}
      />

      {/* Minimal HUD shown during active walkthrough */}
      <WalkthroughHUD
        visible={mode === 'explore'}
        isPointerLocked={isPointerLocked}
        onBackToOverview={handleBackToOverview}
        onRequestPointerLock={handleRequestPointerLock}
      />

      {/* Entry Screen / Landing Page */}
      <LandingOverlay
        visible={mode === 'landing'}
        onVisitShop={handleVisitShop}
        onViewReference={() => setModalOpen(true)}
      />

      {/* Full-Resolution Reference Image & Blueprint Lightbox Modal */}
      <ReferenceModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
