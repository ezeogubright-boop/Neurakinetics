import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring, useMotionTemplate } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const CARD_DESIGNS = [
  {
    id: 'card-1',
    name: 'Obsidian Bionic',
    edition: '01',
    dotColor: '#1a1a1a',
    image: 'https://res.cloudinary.com/dbljbz7lj/image/upload/v1785497742/Card_1_kedggz.png',
  },
  {
    id: 'card-2',
    name: 'Titanium Quantum',
    edition: '02',
    dotColor: '#7a869a',
    image: 'https://res.cloudinary.com/dbljbz7lj/image/upload/v1785497741/Card_2_m6dklf.png',
  },
  {
    id: 'card-3',
    name: 'Amber Cybernetic',
    edition: '03',
    dotColor: '#d97706',
    image: 'https://res.cloudinary.com/dbljbz7lj/image/upload/v1785497740/Card_3_ixi0et.png',
  },
];

interface BionicCard3DTiltProps {
  currentBalance?: string;
}

export function BionicCard3DTilt({ currentBalance }: BionicCard3DTiltProps = {}) {
  const [cardIndex, setCardIndex] = useState(0);

  // Framer Motion 3D tilt motion values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Weighted, tactile springs for rotation with higher mass and damping
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [16, -16]), { stiffness: 180, damping: 35, mass: 1.4 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-16, 16]), { stiffness: 180, damping: 35, mass: 1.4 });

  // Glare overlay motion values matching physical weight
  const glareX = useSpring(useTransform(x, [-0.5, 0.5], [10, 90]), { stiffness: 180, damping: 35, mass: 1.4 });
  const glareY = useSpring(useTransform(y, [-0.5, 0.5], [10, 90]), { stiffness: 180, damping: 35, mass: 1.4 });
  const glareOpacity = useSpring(0, { stiffness: 180, damping: 35, mass: 1.4 });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 50%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    if (!width || !height) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const normalizedX = mouseX / width - 0.5;
    const normalizedY = mouseY / height - 0.5;

    x.set(normalizedX);
    y.set(normalizedY);
    glareOpacity.set(0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    glareOpacity.set(0);
  };

  const nextCard = () => {
    setCardIndex((prev) => (prev + 1) % CARD_DESIGNS.length);
  };

  const prevCard = () => {
    setCardIndex((prev) => (prev - 1 + CARD_DESIGNS.length) % CARD_DESIGNS.length);
  };

  const activeCard = CARD_DESIGNS[cardIndex];

  return (
    <div className="card-preview-container">
      {/* Side Carousel Control Wrapper */}
      <div className="card-carousel-wrapper">
        {/* Left Side Button */}
        <button
          className="card-side-btn left"
          onClick={prevCard}
          aria-label="Previous card style"
        >
          <ChevronLeft size={18} />
        </button>

        {/* 3D Perspective Stage */}
        <div
          className="card-perspective-stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            className="bionic-3d-card-frame"
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 200, damping: 30, mass: 1.3 }}
          >
            {/* Animated Card Image Switcher */}
            <AnimatePresence mode="wait">
              <motion.img
                key={activeCard.id}
                src={activeCard.image}
                alt={activeCard.name}
                className="bionic-card-img"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>

            {/* Dynamic Glare Overlay reacting to mouse tilt */}
            <motion.div
              className="card-glare-overlay"
              style={{
                opacity: glareOpacity,
                background: glareBg,
              }}
            />
          </motion.div>
        </div>

        {/* Right Side Button */}
        <button
          className="card-side-btn right"
          onClick={nextCard}
          aria-label="Next card style"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Style Switcher Indicators Bar */}
      <div className="card-style-switcher-bar">
        {CARD_DESIGNS.map((c, idx) => (
          <button
            key={c.id}
            className={`card-style-pill ${cardIndex === idx ? 'active' : ''}`}
            onClick={() => setCardIndex(idx)}
          >
            <span
              className="card-style-dot-color"
              style={{ backgroundColor: c.dotColor }}
            />
            <span>{c.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
