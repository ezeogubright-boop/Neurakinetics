import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { Plus, Volume2, VolumeX, X, ArrowUpRight, Check, Sparkles, Shield, Cpu, Activity } from 'lucide-react';
import { BionicCard3DTilt } from './components/BionicCard3DTilt';
import TargetCursor from './components/TargetCursor';
import OptionWheel from './components/OptionWheel';
import Preloader from './components/Preloader';
import SpotlightText from './components/SpotlightText';

const EASE_CUSTOM = [0.16, 1, 0.3, 1];
const VIDEO_URL = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4";

// Reusable Bidirectional Stagger Container Variants
const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

// Reusable Bidirectional Item Reveal Variants
const fadeUpItemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: EASE_CUSTOM,
    },
  },
};

// Custom SVG Logo Component: two rotated rounded rectangles at -35deg
function LogoIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-35 12 12)">
        <rect x="5.5" y="3.5" width="4" height="17" rx="2" fill="#000000" />
        <rect x="14.5" y="3.5" width="4" height="17" rx="2" fill="#000000" />
      </g>
    </svg>
  );
}

// Custom 4-dot Grid SVG Icon Component
function GridDotsIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="3" cy="3" r="1.25" fill="#FFFFFF" />
      <circle cx="9" cy="3" r="1.25" fill="#FFFFFF" />
      <circle cx="3" cy="9" r="1.25" fill="#FFFFFF" />
      <circle cx="9" cy="9" r="1.25" fill="#FFFFFF" />
    </svg>
  );
}

const MENU_WHEEL_ITEMS = [
  { number: '01', label: 'Bionic Banking Card', modal: 'features' as const, desc: 'Next-gen cognitive payment hardware' },
  { number: '02', label: 'Adaptive Cognitive OS', modal: 'adaptive' as const, desc: 'Real-time neural feedback framework' },
  { number: '03', label: 'Zero-Latency Settlement', modal: 'howItWorks' as const, desc: 'Instant cryptographic transaction engine' },
  { number: '04', label: 'Advanced Bionics Architecture', modal: 'features' as const, desc: 'Distributed biometric security layer', tag: 'New' },
  { number: '05', label: 'Cognitive AI Research', modal: 'adaptive' as const, desc: 'Sub-millisecond AGI decision models', tag: 'AGI' },
  { number: '06', label: 'Contact & Security Protocol', modal: 'howItWorks' as const, desc: 'Encrypted communication channel' },
];

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedWheelIndex, setSelectedWheelIndex] = useState(0);
  const [activeModal, setActiveModal] = useState<'features' | 'howItWorks' | 'adaptive' | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState<'USD' | 'EUR' | 'JPY' | 'BTC' | 'AGI'>('USD');
  const [activeTab, setActiveTab] = useState<'security' | 'settlement' | 'mesh' | 'bio'>('security');
  const videoRef = useRef<HTMLVideoElement>(null);

  // Hook scroll progress for responsive scroll-aware triggers
  const { scrollYProgress } = useScroll();

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const currencyData = {
    USD: { symbol: '$', rate: '1.00 USD', balance: '$124,850.00' },
    EUR: { symbol: '€', rate: '0.92 EUR', balance: '€114,862.00' },
    JPY: { symbol: '¥', rate: '154.2 JPY', balance: '¥19,251,870' },
    BTC: { symbol: '₿', rate: '0.012 BTC', balance: '1.4820 BTC' },
    AGI: { symbol: '◈', rate: '320 AGI', balance: '39,952 AGI' },
  };

  return (
    <div className="page-wrapper">
      {/* Initial Preloader Screen */}
      <AnimatePresence>
        {showPreloader && (
          <Preloader onEnter={() => setShowPreloader(false)} />
        )}
      </AnimatePresence>

      {/* Target Cursor Component */}
      <TargetCursor
        targetSelector="button, a, .cursor-target, .bento-card, .btn-black-pill, .btn-white-pill, .tag-pill, .feature-tab"
        spinDuration={2}
        hideDefaultCursor={true}
        parallaxOn={true}
        cursorColor="#ffffff"
      />

      {/* Thin fixed scroll progress bar at very left side */}
      <motion.div
        className="scroll-progress-indicator"
        style={{ scaleY: scrollYProgress }}
      />

      {/* SECTION 1: FULL SCREEN HERO */}
      <section className="hero-container">
        {/* Background Video Centering Container */}
        <div className="video-container-outer">
          <motion.div
            className="video-background-wrapper"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease: EASE_CUSTOM }}
          >
            <video
              ref={videoRef}
              src={VIDEO_URL}
              autoPlay
              muted
              loop
              playsInline
              className="video-element"
            />
          </motion.div>
        </div>

        {/* Floating Video Sound Control Toggle */}
        <motion.button
          className="sound-toggle-btn"
          onClick={toggleSound}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6, ease: EASE_CUSTOM }}
          title={isMuted ? "Unmute Video Sound" : "Mute Video Sound"}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <span>{isMuted ? "Muted" : "Sound On"}</span>
        </motion.button>

        {/* Fixed Navbar (top) */}
        <motion.header
          className="navbar-container"
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE_CUSTOM }}
        >
          {/* Left Side */}
          <div className="nav-left">
            {/* Logo */}
            <button
              className="logo-group"
              onClick={() => setIsMenuOpen(true)}
              aria-label="NeuralKinetics Home"
            >
              <LogoIcon />
              <span className="brand-name">NeuralKinetics</span>
            </button>

            {/* Menu Button */}
            <motion.button
              className="menu-pill-btn"
              onClick={() => setIsMenuOpen(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Open Navigation Menu"
            >
              <div className="menu-circle-icon">
                <Plus size={12} strokeWidth={3} />
              </div>
              <span className="menu-btn-text">Menu</span>
            </motion.button>

            {/* Tags Pill (Desktop only) */}
            <div className="tags-pill-container">
              <span className="tags-label">Advanced Bionics</span>
              <div className="tags-divider" />
              <span className="tags-label">Cognitive AI</span>
            </div>
          </div>

          {/* Right Side */}
          <div className="nav-right">
            <motion.button
              className="adaptive-pill-container"
              onClick={() => setActiveModal('adaptive')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Adaptive Systems Status"
            >
              <div className="adaptive-icon-circle">
                <GridDotsIcon />
              </div>
              <span className="adaptive-label">Adaptive Systems</span>
            </motion.button>
          </div>
        </motion.header>

        {/* Footer Content (bottom, pinned over white fade gradient) */}
        <motion.footer
          className="footer-container"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          {/* Left Block */}
          <div className="footer-left-block">
            {/* Subtitle */}
            <motion.div
              className="subtitle-row"
              variants={fadeUpItemVariants}
            >
              <div className="subtitle-dot" />
              <span className="subtitle-text">Best digital banking card 2026</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="hero-heading"
              variants={fadeUpItemVariants}
            >
              One Card, Zero<br />Limits. Worldwide.
            </motion.h1>

            {/* Two Buttons */}
            <motion.div
              className="button-row"
              variants={fadeUpItemVariants}
            >
              <motion.button
                className="btn-black-pill"
                onClick={() => {
                  const sec = document.getElementById('architecture');
                  if (sec) sec.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                See Features
              </motion.button>

              <motion.button
                className="btn-outline-pill"
                onClick={() => setActiveModal('howItWorks')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                How It Works
              </motion.button>
            </motion.div>
          </div>

          {/* Right Block (Three tag pills) */}
          <motion.div
            className="footer-right-block"
            variants={fadeUpItemVariants}
          >
            <span className="tag-pill">Neuromorphic</span>
            <span className="tag-pill">AGI</span>
            <span className="tag-pill">Cybernetics</span>
          </motion.div>
        </motion.footer>
      </section>

      {/* SECTION 2: COGNITIVE ARCHITECTURE & BIONIC MATRIX */}
      <section className="section-two-container" id="architecture">
        <div className="section-inner">
          {/* Header Block */}
          <motion.div
            className="section-header-block"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >
            <motion.div className="section-eyebrow" variants={fadeUpItemVariants}>
              <div className="eyebrow-dot" />
              <span>NeuralKinetics // 02 Architecture</span>
            </motion.div>
            <motion.h2 className="section-main-title" variants={fadeUpItemVariants}>
              Cognitive AI Architecture & Quantum Card Infrastructure
            </motion.h2>
            <motion.p className="section-description" variants={fadeUpItemVariants}>
              Engineered at the intersection of biological identity verification, instantaneous multi-asset conversion, and distributed neuromorphic security for global transactions.
            </motion.p>
          </motion.div>

          {/* Feature Tabs Selector */}
          <motion.div
            className="feature-tabs-bar"
            variants={fadeUpItemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >
            {(['security', 'settlement', 'mesh', 'bio'] as const).map((tab) => (
              <button
                key={tab}
                className={`feature-tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'security' && 'Cognitive Security'}
                {tab === 'settlement' && 'Global Settlement'}
                {tab === 'mesh' && 'Neuromorphic Mesh'}
                {tab === 'bio' && 'Bio-Passkey Auth'}
              </button>
            ))}
          </motion.div>

          {/* Interactive Bento Grid */}
          <motion.div
            className="bento-grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
          >
            {/* Card 1: Bionic Cybernetic Card Interface */}
            <motion.div
              className="bento-card col-span-8"
              variants={fadeUpItemVariants}
            >
              <div>
                <div className="bento-card-header">
                  <div className="bento-icon-badge">
                    <Shield size={20} />
                  </div>
                  <span className="tag-pill" style={{ fontSize: '10px' }}>Active Matrix</span>
                </div>
                <h3 className="bento-card-title">Bionic Cybernetic Banking Card</h3>
                <p className="bento-card-text">
                  A matte-black tactile pass embedded with quantum-encrypted bio-signature chips and real-time multi-currency settlement.
                </p>

                {/* Currency Mode Selector */}
                <div style={{ display: 'flex', gap: '6px', marginTop: '16px', flexWrap: 'wrap' }}>
                  {(['USD', 'EUR', 'JPY', 'BTC', 'AGI'] as const).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => setSelectedCurrency(curr)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '9999px',
                        fontSize: '11px',
                        fontWeight: 600,
                        border: 'none',
                        backgroundColor: selectedCurrency === curr ? '#000' : '#ffffff',
                        color: selectedCurrency === curr ? '#fff' : '#000',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Physical 3D Bionic Card Preview & Switcher */}
              <BionicCard3DTilt currentBalance={currencyData[selectedCurrency].balance} />
            </motion.div>

            {/* Card 2: Real-time Neuromorphic Telemetry */}
            <motion.div
              className="bento-card col-span-4"
              variants={fadeUpItemVariants}
            >
              <div>
                <div className="bento-card-header">
                  <div className="bento-icon-badge">
                    <Activity size={20} />
                  </div>
                  <span className="tag-pill" style={{ fontSize: '10px' }}>Telemetry</span>
                </div>
                <h3 className="bento-card-title">Live System Performance</h3>
                <p className="bento-card-text">
                  Distributed cluster performance measured across 24 global edge node hubs.
                </p>

                <div className="telemetry-display-box">
                  <div>
                    <div className="telemetry-row">
                      <span className="telemetry-key">Mesh Latency</span>
                      <span className="telemetry-val">0.4 ms</span>
                    </div>
                    <div className="progress-bar-bg" style={{ marginTop: '6px' }}>
                      <div className="progress-bar-fill" style={{ width: '92%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="telemetry-row">
                      <span className="telemetry-key">Bio-Sync Fidelity</span>
                      <span className="telemetry-val">99.999%</span>
                    </div>
                    <div className="progress-bar-bg" style={{ marginTop: '6px' }}>
                      <div className="progress-bar-fill" style={{ width: '98%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="telemetry-row">
                      <span className="telemetry-key">Settlement Velocity</span>
                      <span className="telemetry-val">Instant</span>
                    </div>
                    <div className="progress-bar-bg" style={{ marginTop: '6px' }}>
                      <div className="progress-bar-fill" style={{ width: '100%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Biological Key Vault */}
            <motion.div
              className="bento-card col-span-4"
              variants={fadeUpItemVariants}
            >
              <div>
                <div className="bento-card-header">
                  <div className="bento-icon-badge">
                    <Cpu size={20} />
                  </div>
                  <span className="tag-pill" style={{ fontSize: '10px' }}>Vault</span>
                </div>
                <h3 className="bento-card-title">Bio-Cryptographic Vault</h3>
                <p className="bento-card-text">
                  Zero-knowledge proofs verify biological presence without revealing personal credentials.
                </p>
              </div>

              <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: '12px', backgroundColor: '#fff', fontSize: '12px' }}>
                  <span>Iris Pattern Hash</span>
                  <Check size={14} color="#10b981" />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: '12px', backgroundColor: '#fff', fontSize: '12px' }}>
                  <span>Neural Resonance Pass</span>
                  <Check size={14} color="#10b981" />
                </div>
              </div>
            </motion.div>

            {/* Card 4: Borderless Settlement Protocol */}
            <motion.div
              className="bento-card col-span-8"
              variants={fadeUpItemVariants}
            >
              <div>
                <div className="bento-card-header">
                  <div className="bento-icon-badge">
                    <ArrowUpRight size={20} />
                  </div>
                  <span className="tag-pill" style={{ fontSize: '10px' }}>Zero Limits</span>
                </div>
                <h3 className="bento-card-title">Global Liquidity Pipeline</h3>
                <p className="bento-card-text">
                  Automated routing across 180+ sovereign fiat corridors and decentralized digital assets with zero foreign exchange fees.
                </p>
              </div>

              <div style={{ marginTop: '28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#fff' }}>
                  <div style={{ fontSize: '11px', color: 'rgba(0,0,0,0.5)' }}>Corridors</div>
                  <div style={{ fontSize: '20px', fontWeight: 600, marginTop: '4px' }}>180+</div>
                </div>
                <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#fff' }}>
                  <div style={{ fontSize: '11px', color: 'rgba(0,0,0,0.5)' }}>Spread Markup</div>
                  <div style={{ fontSize: '20px', fontWeight: 600, marginTop: '4px' }}>0.00%</div>
                </div>
                <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: '#fff' }}>
                  <div style={{ fontSize: '11px', color: 'rgba(0,0,0,0.5)' }}>Finality</div>
                  <div style={{ fontSize: '20px', fontWeight: 600, marginTop: '4px' }}>&lt; 1 sec</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* CTA Banner inside Section 2 */}
          <motion.div
            className="cta-banner"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >
            <motion.div variants={fadeUpItemVariants}>
              <h3 className="cta-title">Ready for the Next Era of Borderless Liquidity?</h3>
              <p className="cta-sub">
                Request your NeuralKinetics bionic pass and join the global network.
              </p>
            </motion.div>
            <motion.div className="cta-button-group" variants={fadeUpItemVariants}>
              <button
                className="btn-white-pill"
                onClick={() => setActiveModal('howItWorks')}
              >
                Request Neural Pass
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* High-Fidelity White-Theme UI Footer spanning 100% viewport width */}
        <motion.footer
          className="secondary-footer"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
        >
          <div className="footer-inner">
            {/* Top Row: Contact / Email + Get Started Card */}
            <div className="footer-top-row">
              <motion.div className="footer-top-left" variants={fadeUpItemVariants}>
                <div className="footer-eyebrow-pill">
                  <span className="eyebrow-pill-dot" />
                  <span>Uncover the potency of NeuralKinetics at</span>
                </div>
                <a
                  href="mailto:Info@NeuralKinetics.com"
                  className="footer-email-link"
                >
                  Info@NeuralKinetics.com
                </a>
              </motion.div>

              <motion.div className="footer-get-started-card" variants={fadeUpItemVariants}>
                <span className="card-heading">Get Started</span>
                <motion.button
                  className="card-go-btn"
                  onClick={() => setActiveModal('howItWorks')}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span>Go</span>
                  <ArrowUpRight size={16} />
                </motion.button>
              </motion.div>
            </div>

            {/* Middle Row: Navigation Links + Office Info */}
            <div className="footer-middle-row">
              <motion.div className="footer-nav-col" variants={fadeUpItemVariants}>
                <button className="footer-nav-item" onClick={() => setActiveModal('features')}>
                  Products
                </button>
                <button className="footer-nav-item" onClick={() => setActiveModal('howItWorks')}>
                  Pricing
                </button>
                <button className="footer-nav-item" onClick={() => setIsMenuOpen(true)}>
                  Contact Us
                </button>
              </motion.div>

              <motion.div className="footer-office-col" variants={fadeUpItemVariants}>
                <h4 className="office-title">Office</h4>
                <address className="office-address">
                  8574 Cempaka<br />
                  Katamso, Sleman<br />
                  43452
                </address>
              </motion.div>
            </div>

            {/* Sub-Footer Row: Copyright & Legal Links */}
            <motion.div className="footer-legal-row" variants={fadeUpItemVariants}>
              <div className="footer-copyright">
                <LogoIcon />
                <span>© 2026 NeuralKinetics Inc. All rights reserved.</span>
              </div>
              <div className="footer-nav-links">
                <button onClick={() => setActiveModal('adaptive')}>System Status</button>
                <button onClick={() => setActiveModal('features')}>Security Audit</button>
                <button onClick={() => setIsMenuOpen(true)}>Privacy Protocol</button>
              </div>
            </motion.div>

            {/* Bottom Giant Brand Watermark with Spotlight Reveal */}
            <motion.div className="footer-brand-watermark cursor-target" variants={fadeUpItemVariants}>
              <SpotlightText
                text="NeuralKinetics"
                brightColor="#000000"
                dimColor="#ffffff"
                maskSize={240}
                intensity={10}
                font={{
                  fontFamily: 'var(--font-family), sans-serif',
                  fontWeight: 800,
                  fontSize: 'clamp(3rem, 13vw, 11rem)',
                  letterSpacing: '-0.04em',
                  lineHeight: '0.9',
                  textAlign: 'center',
                }}
              />
            </motion.div>
          </div>
        </motion.footer>
      </section>

      {/* Slide-In Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="menu-overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              className="menu-overlay-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.6, ease: EASE_CUSTOM }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="menu-panel-header">
                <div className="menu-panel-logo">
                  <LogoIcon />
                  <span className="brand-name" style={{ display: 'inline-block' }}>NeuralKinetics</span>
                </div>
                <button
                  className="menu-close-btn"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="menu-panel-body">
                <OptionWheel
                  items={MENU_WHEEL_ITEMS.map((item) => `${item.number}  ${item.label}`)}
                  defaultSelected={selectedWheelIndex}
                  onChange={(index) => setSelectedWheelIndex(index)}
                  onConfirm={(index) => {
                    const item = MENU_WHEEL_ITEMS[index];
                    if (item.modal) {
                      setIsMenuOpen(false);
                      setActiveModal(item.modal);
                    }
                  }}
                  textColor="#888888"
                  activeColor="#000000"
                  side="left"
                  fontSize={1.4}
                  spacing={2.2}
                  curve={0.7}
                  tilt={7}
                  blur={1.2}
                  fade={0.3}
                  smoothing={150}
                  inset={28}
                  draggable={true}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Modal Drawers */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: EASE_CUSTOM }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close-btn"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              {activeModal === 'features' && (
                <div>
                  <h2 className="modal-title">Card Features</h2>
                  <p className="modal-description">Engineered for borderless liquidity, biological authentication, and instant global conversion.</p>
                  <div className="modal-list">
                    <div className="modal-item">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Shield size={16} />
                        <span>Bio-Cryptographic Key Vault</span>
                      </div>
                      <Check size={16} />
                    </div>
                    <div className="modal-item">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Sparkles size={16} />
                        <span>Zero Foreign Exchange Fees</span>
                      </div>
                      <Check size={16} />
                    </div>
                    <div className="modal-item">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Cpu size={16} />
                        <span>Real-time AGI Risk Analysis</span>
                      </div>
                      <Check size={16} />
                    </div>
                  </div>
                </div>
              )}

              {activeModal === 'howItWorks' && (
                <div>
                  <h2 className="modal-title">How It Works</h2>
                  <p className="modal-description">Three simple steps to activate your borderless NeuralKinetics bionic card.</p>
                  <div className="modal-list">
                    <div className="modal-item">
                      <span>1. Synchronize Identity Matrix</span>
                      <span style={{ fontSize: '11px', opacity: 0.6 }}>30 Seconds</span>
                    </div>
                    <div className="modal-item">
                      <span>2. Issue Physical & Cybernetic Pass</span>
                      <span style={{ fontSize: '11px', opacity: 0.6 }}>Instant</span>
                    </div>
                    <div className="modal-item">
                      <span>3. Transact Anywhere Worldwide</span>
                      <span style={{ fontSize: '11px', opacity: 0.6 }}>Zero Limits</span>
                    </div>
                  </div>
                </div>
              )}

              {activeModal === 'adaptive' && (
                <div>
                  <h2 className="modal-title">Adaptive Systems Status</h2>
                  <p className="modal-description">Live telemetry across global Neuromorphic clusters.</p>
                  <div className="modal-list">
                    <div className="modal-item">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Activity size={16} />
                        <span>Neuromorphic Mesh Latency</span>
                      </div>
                      <span style={{ fontWeight: 600, fontSize: '12px' }}>0.4ms</span>
                    </div>
                    <div className="modal-item">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Cpu size={16} />
                        <span>Cognitive AI Sync</span>
                      </div>
                      <span style={{ color: '#10b981', fontWeight: 600, fontSize: '12px' }}>100% Operational</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

