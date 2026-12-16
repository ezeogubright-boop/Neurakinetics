import React, { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';

type FontValue =
  | string
  | {
      fontFamily?: string;
      fontWeight?: number | string;
      fontSize?: number | string;
      fontStyle?: string;
      letterSpacing?: string | number;
      lineHeight?: string | number;
      textAlign?: 'left' | 'center' | 'right';
    };

type SpotlightTextProps = {
  text: string;
  font?: FontValue;
  brightColor?: string;
  dimColor?: string;
  maskSize?: number;
  intensity?: number;
  transition?: any;
  style?: React.CSSProperties;
  className?: string;
};

function resolveFont(font: FontValue | undefined): React.CSSProperties {
  if (!font) return {};
  if (typeof font === 'string') return { fontFamily: font };
  return font as React.CSSProperties;
}

export default function SpotlightText({
  text = 'NeuralKinetics',
  font,
  brightColor = '#000000',
  dimColor = '#ffffff',
  maskSize = 180,
  intensity = 10,
  transition = { type: 'tween', duration: 0.3, ease: 'easeInOut' },
  style,
  className,
}: SpotlightTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const interactive = !prefersReducedMotion;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const maskX = useMotionValue(0);
  const maskY = useMotionValue(0);
  const maskSizeMV = useMotionValue(0);

  const core = Math.max(10, Math.min(100, intensity));
  const maskImage = useMotionTemplate`radial-gradient(circle ${maskSizeMV}px at ${maskX}px ${maskY}px, black, black ${core}%, transparent 100%)`;

  useEffect(() => {
    if (!interactive) return;
    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = (contentRef.current ?? el).getBoundingClientRect();
      maskX.set(e.clientX - rect.left);
      maskY.set(e.clientY - rect.top);
    };

    const onEnter = () => {
      animate(maskSizeMV, maskSize, transition);
    };

    const onLeave = () => {
      animate(maskSizeMV, 0, transition);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [interactive, maskSize, transition, maskX, maskY, maskSizeMV]);

  useEffect(() => {
    if (interactive) return;
    const el = contentRef.current;
    const w = el?.clientWidth ?? 720;
    const h = el?.clientHeight ?? 240;
    maskX.set(w / 2);
    maskY.set(h / 2);
    maskSizeMV.set(maskSize);
  }, [interactive, maskSize, maskX, maskY, maskSizeMV]);

  const fontStyles = resolveFont(font);

  const textTypography: React.CSSProperties = {
    margin: 0,
    boxSizing: 'border-box',
    width: '100%',
    fontFamily:
      (fontStyles.fontFamily as string) ||
      'var(--font-family), system-ui, -apple-system, sans-serif',
    ...fontStyles,
    whiteSpace: 'nowrap',
    userSelect: 'none',
  };

  const rootStyle: React.CSSProperties = {
    ...style,
    position: 'relative',
    boxSizing: 'border-box',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  };

  return (
    <div ref={containerRef} className={className} style={rootStyle}>
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          width: '100%',
          textAlign: (fontStyles.textAlign as any) || 'center',
        }}
      >
        {/* BASE layer (bottom): White text */}
        <div
          aria-label={text}
          style={{
            ...textTypography,
            position: 'relative',
            color: dimColor,
            WebkitTextStroke: dimColor === '#ffffff' ? '1px rgba(0, 0, 0, 0.12)' : undefined,
            textShadow: dimColor === '#ffffff' ? '0 2px 12px rgba(0, 0, 0, 0.08)' : undefined,
          }}
        >
          {text}
        </div>

        {/* OVERLAY layer (top): Black text revealed inside circular spotlight */}
        <motion.div
          aria-hidden
          style={{
            ...textTypography,
            position: 'absolute',
            top: 0,
            left: 0,
            color: brightColor,
            pointerEvents: 'none',
            WebkitMaskImage: maskImage,
            maskImage: maskImage,
            WebkitMaskSize: '100%',
            maskSize: '100%',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
          }}
        >
          {text}
        </motion.div>
      </div>
    </div>
  );
}
