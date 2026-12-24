import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import EDIT_VIDEO from '../assets/VIDEO/claude-gemini.mp4';

interface EasterEggProps {
  onClose: () => void;
}

export default function EasterEgg({ onClose }: EasterEggProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = 0.6;
    video.play().catch((err: DOMException) => {
      // Browser refused to autoplay with sound: play muted, the controls allow unmuting.
      if (err.name !== 'NotAllowedError') return;
      video.muted = true;
      video.controls = true;
      video.play().catch(() => {});
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Claude × Gemini edit"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[9000] flex items-center justify-center backdrop-blur-md"
      style={{
        background:
          'radial-gradient(circle at 30% 50%, rgba(217,119,87,0.22), transparent 55%),' +
          'radial-gradient(circle at 70% 50%, rgba(66,133,244,0.22), transparent 55%),' +
          'rgba(9,9,9,0.88)',
      }}
    >
      <motion.video
        ref={videoRef}
        src={EDIT_VIDEO}
        playsInline
        onEnded={onClose}
        onClick={e => e.stopPropagation()}
        initial={{ scale: 0.85, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="aspect-[9/16] rounded-lg bg-black"
        style={{ width: 'min(92vw, calc(92dvh * 9 / 16))', boxShadow: '-24px 0 90px rgba(217,119,87,0.28), 24px 0 90px rgba(66,133,244,0.28)' }}
      />

      <button
        onClick={onClose}
        className="absolute top-5 right-5 p-2 font-label text-[10px] tracking-[0.3em] text-[#e8e5df]/60 hover:text-[#e8e5df] transition-colors md:cursor-none"
      >
        CLOSE ✕
      </button>
    </motion.div>
  );
}
