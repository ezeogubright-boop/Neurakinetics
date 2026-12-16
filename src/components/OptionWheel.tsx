import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useMotionValue, useSpring, animate } from 'motion/react';
import './OptionWheel.css';

const DEFAULT_ITEMS = [
  '01 Bionic Banking Card',
  '02 Adaptive Cognitive OS',
  '03 Zero-Latency Settlement',
  '04 Advanced Bionics Architecture',
  '05 Cognitive AI Research',
  '06 Contact & Security Protocol'
];

export interface OptionWheelProps {
  items?: string[];
  defaultSelected?: number;
  onChange?: (index: number, item: string) => void;
  onConfirm?: (index: number, item: string) => void;
  textColor?: string;
  activeColor?: string;
  side?: 'left' | 'right';
  fontSize?: number;
  spacing?: number;
  curve?: number;
  tilt?: number;
  blur?: number;
  fade?: number;
  minOpacity?: number;
  smoothing?: number;
  inset?: number;
  loop?: boolean;
  draggable?: boolean;
  soundUrl?: string;
  soundVolume?: number;
  className?: string;
}

export default function OptionWheel({
  items = DEFAULT_ITEMS,
  defaultSelected = 0,
  onChange,
  onConfirm,
  textColor = '#888888',
  activeColor = '#000000',
  side = 'left',
  fontSize = 1.4,
  spacing = 2.2,
  curve = 0.7,
  tilt = 7,
  blur = 1.2,
  fade = 0.3,
  minOpacity = 0.1,
  inset = 28,
  loop = false,
  draggable = true,
  soundUrl = '',
  soundVolume = 0.5,
  className = ''
}: OptionWheelProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cfgRef = useRef<Record<string, any>>({});
  const onChangeRef = useRef(onChange);
  const onConfirmRef = useRef(onConfirm);
  const selectedRef = useRef(defaultSelected);
  const wheelTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragRef = useRef<{ y: number; start: number; id: number } | null>(null);
  const dragMovedRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef('');
  const lastTickRef = useRef(0);
  const [selectedIndex, setSelectedIndex] = useState(defaultSelected);
  const [isDragging, setIsDragging] = useState(false);

  // Framer Motion Spring Physics
  const rawPos = useMotionValue(defaultSelected);
  const smoothPos = useSpring(rawPos, {
    stiffness: 280,
    damping: 28,
    mass: 0.6,
    restDelta: 0.0001
  });

  const remPx = typeof window !== 'undefined' ? parseFloat(getComputedStyle(document.documentElement).fontSize) || 16 : 16;

  onChangeRef.current = onChange;
  onConfirmRef.current = onConfirm;
  cfgRef.current = {
    count: items.length,
    items,
    rowH: Math.max(fontSize * spacing * remPx, 1),
    curve,
    tilt,
    blur,
    fade,
    minOpacity,
    side,
    loop,
    draggable,
    soundUrl,
    soundVolume
  };

  const playTick = useCallback(() => {
    const { soundUrl, soundVolume } = cfgRef.current;
    if (!soundUrl) return;
    const now = performance.now();
    if (now - lastTickRef.current < 70) return;
    lastTickRef.current = now;
    if (!audioRef.current || audioUrlRef.current !== soundUrl) {
      audioRef.current = new Audio(soundUrl);
      audioRef.current.preload = 'auto';
      audioUrlRef.current = soundUrl;
    }
    const audio = audioRef.current;
    audio.volume = Math.min(Math.max(soundVolume, 0), 1);
    audio.currentTime = 0;
    audio.play()?.catch(() => {});
  }, []);

  const updateLayout = useCallback((pos: number) => {
    const cfg = cfgRef.current;
    const els = itemRefs.current;
    const n = cfg.count;
    if (!n) return;
    const mirror = cfg.side === 'right' ? -1 : 1;
    const tiltRad = (cfg.tilt * Math.PI) / 180;
    const R = tiltRad > 0.0005 ? cfg.rowH / tiltRad : 0;

    for (let i = 0; i < n; i++) {
      const el = els[i];
      if (!el) continue;
      let d = i - pos;
      if (cfg.loop && n > 1) {
        d = ((d % n) + n) % n;
        if (d > n / 2) d -= n;
      }
      const dist = Math.abs(d);
      let x = 0;
      let y = d * cfg.rowH;
      let rot = 0;
      if (R > 0) {
        const ang = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, d * tiltRad));
        y = R * Math.sin(ang);
        x = -mirror * R * (1 - Math.cos(ang)) * cfg.curve;
        rot = (mirror * ang * 180) / Math.PI;
      }
      el.style.transform = `translate(${x.toFixed(2)}px, calc(${y.toFixed(2)}px - 50%)) rotate(${rot.toFixed(3)}deg)`;
      el.style.opacity = String(Math.max(cfg.minOpacity, 1 - dist * cfg.fade));
      el.style.filter = cfg.blur > 0 ? `blur(${(dist * cfg.blur).toFixed(2)}px)` : 'none';
      el.style.setProperty('--ow-p', Math.max(0, 1 - Math.min(dist, 1)).toFixed(4));
    }
  }, []);

  // Sync Framer Motion spring changes to DOM layout & selection updates
  useEffect(() => {
    const unsubscribe = smoothPos.on('change', (latestPos) => {
      updateLayout(latestPos);

      const cfg = cfgRef.current;
      if (cfg.count > 0) {
        const idx = ((Math.round(latestPos) % cfg.count) + cfg.count) % cfg.count;
        if (idx !== selectedRef.current) {
          selectedRef.current = idx;
          setSelectedIndex(idx);
          onChangeRef.current?.(idx, cfg.items[idx]);
          playTick();
        }
      }
    });

    // Initial render layout update
    updateLayout(smoothPos.get());

    return () => unsubscribe();
  }, [smoothPos, updateLayout, playTick]);

  const applyTarget = useCallback((targetVal: number, snap: boolean) => {
    const cfg = cfgRef.current;
    let v = targetVal;
    if (!cfg.loop) {
      v = Math.min(Math.max(v, 0), Math.max(cfg.count - 1, 0));
    }
    if (snap) {
      v = Math.round(v);
      animate(rawPos, v, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
        mass: 0.5
      });
    } else {
      rawPos.set(v);
    }
  }, [rawPos]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const cfg = cfgRef.current;
      const delta = e.deltaMode === 1 ? e.deltaY * 24 : e.deltaY;
      const step = delta / (cfg.rowH * 1.1);
      const currentTarget = rawPos.get();

      applyTarget(currentTarget + step, false);

      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(() => {
        applyTarget(rawPos.get(), true);
      }, 140);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
    };
  }, [rawPos, applyTarget]);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!cfgRef.current.draggable) return;
    dragRef.current = { y: e.clientY, start: rawPos.get(), id: e.pointerId };
    dragMovedRef.current = false;
    setIsDragging(true);
  }, [rawPos]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dy = e.clientY - drag.y;
    if (!dragMovedRef.current && Math.abs(dy) > 4) {
      dragMovedRef.current = true;
      rootRef.current?.setPointerCapture(drag.id);
    }
    if (dragMovedRef.current) {
      applyTarget(drag.start - dy / cfgRef.current.rowH, false);
    }
  }, [applyTarget]);

  const handlePointerEnd = useCallback(() => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setIsDragging(false);
    if (dragMovedRef.current) {
      applyTarget(rawPos.get(), true);
    }
  }, [rawPos, applyTarget]);

  const handleItemClick = useCallback((index: number) => {
    if (dragMovedRef.current) return;
    const cfg = cfgRef.current;
    const cur = rawPos.get();
    let d = index - (((Math.round(cur) % cfg.count) + cfg.count) % cfg.count);
    if (cfg.loop && cfg.count > 1) {
      if (d > cfg.count / 2) d -= cfg.count;
      else if (d < -cfg.count / 2) d += cfg.count;
    }
    applyTarget(cur + d, true);
    if (Math.abs(d) < 0.01 && onConfirmRef.current) {
      onConfirmRef.current(index, cfg.items[index]);
    }
  }, [rawPos, applyTarget]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    let delta: number | null = null;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') delta = -1;
    else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') delta = 1;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const cfg = cfgRef.current;
      const idx = selectedRef.current;
      if (onConfirmRef.current && cfg.items[idx]) {
        onConfirmRef.current(idx, cfg.items[idx]);
      }
      return;
    }

    if (delta == null) return;
    e.preventDefault();
    applyTarget(Math.round(rawPos.get()) + delta, true);
  }, [rawPos, applyTarget]);

  // Handle prop updates or items change
  const itemsKey = items.join('|||');

  useEffect(() => {
    rawPos.set(defaultSelected);
    smoothPos.jump(defaultSelected);
    updateLayout(defaultSelected);
  }, [defaultSelected, itemsKey, fontSize, spacing, curve, tilt, blur, fade, minOpacity, side, loop, rawPos, smoothPos, updateLayout]);

  useEffect(() => () => {
    audioRef.current?.pause();
  }, []);

  return (
    <div
      ref={rootRef}
      role="listbox"
      tabIndex={0}
      aria-label="Option wheel"
      className={`option-wheel${side === 'right' ? ' option-wheel--right' : ''}${isDragging ? ' option-wheel--dragging' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--ow-text-color': textColor,
        '--ow-active-color': activeColor,
        '--ow-font-size': `${fontSize}rem`,
        '--ow-inset': `${inset}px`
      } as React.CSSProperties}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onKeyDown={handleKeyDown}
    >
      <div className="option-wheel__indicator" />
      {items.map((label, index) => (
        <div
          key={`${label}-${index}`}
          ref={el => {
            itemRefs.current[index] = el;
            if (el) {
              updateLayout(smoothPos.get());
            }
          }}
          role="option"
          aria-selected={selectedIndex === index}
          className={`option-wheel__item cursor-target${selectedIndex === index ? ' option-wheel__item--selected' : ''}`}
          onClick={() => handleItemClick(index)}
        >
          {label}
        </div>
      ))}
    </div>
  );
}

