import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const GIF_URL = "https://res.cloudinary.com/dbljbz7lj/image/upload/v1785503889/From_Klickpin.com-_Balanced_civic_discussion_ideas_for_people_who_love_beauty_today_for_community-minded_boards-pin-id-723883340080762710_mjajno.gif";

interface PreloaderProps {
  onEnter: () => void;
}

// Custom SVG Logo Component matching NeuralKinetics brand logo
function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-35 12 12)">
        <rect x="5.5" y="3.5" width="4" height="17" rx="2" fill="#000000" />
        <rect x="14.5" y="3.5" width="4" height="17" rx="2" fill="#000000" />
      </g>
    </svg>
  );
}

export default function Preloader({ onEnter }: PreloaderProps) {
  const [progress, setProgress] = useState(1);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Smooth progress counter simulation from 1% to 100%
    const startTime = performance.now();
    const duration = 2400; // 2.4 seconds loading sequence

    let animationFrameId: number;

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.floor(1 + (elapsed / duration) * 99));

      setProgress(pct);

      if (pct < 100) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        setIsReady(true);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <motion.div
      className="preloader-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
    >
      <div className="preloader-top-spacer" />

      {/* Main Center Area: Expanded GIF Animation with Centered NeuralKinetics Brand */}
      <div className="preloader-center">
        <motion.div
          className="preloader-gif-wrapper"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={GIF_URL}
            alt="NeuralKinetics Visual"
            className="preloader-gif"
          />
          <div className="preloader-center-brand">
            <LogoIcon />
            <span className="preloader-brand-name">NeuralKinetics</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Area: Counter & Enter Button */}
      <div className="preloader-footer">
        <div className="preloader-bottom-container">
          <AnimatePresence mode="wait">
            {!isReady ? (
              <motion.div
                key="counter"
                className="preloader-counter-block"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="preloader-progress-bar-bg">
                  <motion.div
                    className="preloader-progress-bar-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="preloader-counter-text">
                  <span className="preloader-counter-num">{progress.toString().padStart(3, '0')}%</span>
                  <span className="preloader-counter-label">Initializing Core Engine...</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="enter-btn"
                className="preloader-enter-block"
                initial={{ opacity: 0, y: 20, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  className="preloader-enter-btn cursor-target"
                  onClick={onEnter}
                  autoFocus
                >
                  <span>Enter NeuralKinetics</span>
                  <div className="preloader-btn-icon-wrapper">
                    <ArrowUpRight size={18} />
                  </div>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
