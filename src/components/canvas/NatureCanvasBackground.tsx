import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Sparkles,
  Wind,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Sliders,
  ChevronDown,
  ChevronUp,
  SunMedium,
  Trees,
  Moon,
  Flame,
} from 'lucide-react';

export type NatureTheme = 'forest' | 'aurora' | 'sakura' | 'autumn';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  alpha: number;
  pulseSpeed: number;
  pulsePhase: number;
  color: string;
  glowColor: string;
  type: 'firefly' | 'spore' | 'leaf';
  rotation: number;
  rotSpeed: number;
}

interface NatureThemeConfig {
  name: string;
  icon: React.ReactNode;
  bgGradient: string;
  particleColors: string[];
  leafColors: string[];
  glowColor: string;
  description: string;
}

const THEME_CONFIGS: Record<NatureTheme, NatureThemeConfig> = {
  forest: {
    name: 'Bioluminescent Forest',
    icon: <Trees className="h-3.5 w-3.5 text-emerald-400" />,
    bgGradient: 'radial-gradient(ellipse at 50% 20%, rgba(16, 185, 129, 0.08) 0%, rgba(5, 150, 105, 0.03) 45%, rgba(3, 19, 13, 0) 80%)',
    particleColors: [
      'rgba(52, 211, 153, ',  // Emerald
      'rgba(110, 231, 183, ', // Mint
      'rgba(245, 158, 11, ',  // Amber gold
      'rgba(16, 185, 129, ',  // Forest green
    ],
    leafColors: ['#10b981', '#059669', '#34d399', '#f59e0b'],
    glowColor: 'rgba(16, 185, 129, 0.6)',
    description: 'Bioluminescent emerald fireflies, glowing botanical spores, and forest night breeze',
  },
  aurora: {
    name: 'Aurora Borealis Night',
    icon: <Moon className="h-3.5 w-3.5 text-cyan-400" />,
    bgGradient: 'radial-gradient(ellipse at 50% 15%, rgba(56, 189, 248, 0.09) 0%, rgba(99, 102, 241, 0.05) 50%, rgba(5, 7, 12, 0) 80%)',
    particleColors: [
      'rgba(56, 189, 248, ',  // Cyan
      'rgba(129, 140, 248, ', // Periwinkle
      'rgba(168, 85, 247, ',  // Violet
      'rgba(45, 212, 191, ',  // Teal
    ],
    leafColors: ['#38bdf8', '#818cf8', '#a855f7', '#2dd4bf'],
    glowColor: 'rgba(56, 189, 248, 0.6)',
    description: 'Luminous cyan & violet atmospheric auroral currents with celestial stellar drift',
  },
  sakura: {
    name: 'Sakura Blossom Breeze',
    icon: <SunMedium className="h-3.5 w-3.5 text-pink-400" />,
    bgGradient: 'radial-gradient(ellipse at 50% 20%, rgba(244, 114, 182, 0.08) 0%, rgba(251, 146, 60, 0.04) 50%, rgba(5, 7, 12, 0) 80%)',
    particleColors: [
      'rgba(244, 114, 182, ', // Rose pink
      'rgba(251, 113, 133, ', // Cherry
      'rgba(253, 186, 116, ', // Peach
      'rgba(254, 205, 211, ', // Petal white
    ],
    leafColors: ['#f472b6', '#fb7185', '#fda4af', '#fcd34d'],
    glowColor: 'rgba(244, 114, 182, 0.6)',
    description: 'Graceful rose-gold cherry petals tumbling in gentle spring thermal currents',
  },
  autumn: {
    name: 'Autumn Amber Grove',
    icon: <Flame className="h-3.5 w-3.5 text-amber-400" />,
    bgGradient: 'radial-gradient(ellipse at 50% 20%, rgba(245, 158, 11, 0.09) 0%, rgba(217, 119, 6, 0.04) 50%, rgba(5, 7, 12, 0) 80%)',
    particleColors: [
      'rgba(245, 158, 11, ',  // Amber gold
      'rgba(217, 119, 6, ',   // Deep orange
      'rgba(234, 88, 12, ',   // Rust
      'rgba(251, 191, 36, ',  // Marigold
    ],
    leafColors: ['#f59e0b', '#d97706', '#ea580c', '#fbbf24'],
    glowColor: 'rgba(245, 158, 11, 0.6)',
    description: 'Golden glowing maple foliage and warm twilight fireflies under an ember sky',
  },
};

export const NatureCanvasBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Nature Environment state
  const [theme, setTheme] = useState<NatureTheme>('forest');
  const [isRunning, setIsRunning] = useState(true);
  const [windSpeed, setWindSpeed] = useState<number>(1.0);
  const [particleDensity, setParticleDensity] = useState<number>(85);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isControlsOpen, setIsControlsOpen] = useState(false);

  // Audio synthesizer refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const windGainRef = useRef<GainNode | null>(null);
  const chimeTimerRef = useRef<number | null>(null);

  // Particle simulation state refs to maintain uninterrupted 60FPS animation loop
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, radius: 170, active: false });
  const animFrameRef = useRef<number | null>(null);
  const isRunningRef = useRef(isRunning);
  const windSpeedRef = useRef(windSpeed);
  const themeRef = useRef(theme);

  // Keep refs in sync with state
  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  useEffect(() => {
    windSpeedRef.current = windSpeed;
  }, [windSpeed]);

  useEffect(() => {
    themeRef.current = theme;
    // Re-initialize particle colors when theme changes
    const config = THEME_CONFIGS[theme];
    particlesRef.current.forEach((p) => {
      const colorBase = config.particleColors[Math.floor(Math.random() * config.particleColors.length)];
      p.color = colorBase;
      p.glowColor = config.glowColor;
    });
  }, [theme]);

  // Initialize Web Audio API Synth for subtle organic nature soundscape
  const toggleNatureAudio = useCallback(() => {
    if (isAudioPlaying) {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      if (chimeTimerRef.current) {
        window.clearInterval(chimeTimerRef.current);
        chimeTimerRef.current = null;
      }
      setIsAudioPlaying(false);
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioContextRef.current = ctx;

        // 1. Synthesize gentle organic wind noise (filtered pink/brownian noise)
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
          b6 = white * 0.115926;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        // Low-pass filter for wind rush sound
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(320, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.06, ctx.currentTime);
        windGainRef.current = gainNode;

        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);
        whiteNoise.start();

        // 2. Harmonic ambient chimes (soft pentatonic notes like nature wind chimes)
        const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]; // C D E G A C
        const playChime = () => {
          if (!audioContextRef.current || audioContextRef.current.state === 'closed') return;
          const note = notes[Math.floor(Math.random() * notes.length)];
          const osc = ctx.createOscillator();
          const chimeGain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(note, ctx.currentTime);

          chimeGain.gain.setValueAtTime(0.001, ctx.currentTime);
          chimeGain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.3);
          chimeGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.5);

          osc.connect(chimeGain);
          chimeGain.connect(ctx.destination);

          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 3.6);
        };

        chimeTimerRef.current = window.setInterval(() => {
          if (Math.random() > 0.4) playChime();
        }, 3800);

        setIsAudioPlaying(true);
      } catch (e) {
        console.warn('Audio synthesis disabled or blocked by browser policy:', e);
      }
    }
  }, [isAudioPlaying]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      if (chimeTimerRef.current) {
        window.clearInterval(chimeTimerRef.current);
      }
    };
  }, []);

  // Initialize and run Canvas Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      createParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const createParticles = () => {
      const config = THEME_CONFIGS[themeRef.current];
      const count = Math.min(
        Math.floor((width * height) / 14000) + Math.floor(particleDensity * 0.6),
        150
      );
      const list: Particle[] = [];

      for (let i = 0; i < count; i++) {
        const isLeaf = Math.random() < 0.22;
        const colorBase = isLeaf
          ? config.leafColors[Math.floor(Math.random() * config.leafColors.length)]
          : config.particleColors[Math.floor(Math.random() * config.particleColors.length)];

        const baseAlpha = Math.random() * 0.45 + 0.25;

        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.4) * 0.7,
          vy: isLeaf ? Math.random() * 0.8 + 0.4 : (Math.random() - 0.5) * 0.6,
          size: isLeaf ? Math.random() * 4.5 + 3.0 : Math.random() * 2.5 + 1.2,
          baseAlpha,
          alpha: baseAlpha,
          pulseSpeed: Math.random() * 0.04 + 0.015,
          pulsePhase: Math.random() * Math.PI * 2,
          color: colorBase,
          glowColor: config.glowColor,
          type: isLeaf ? 'leaf' : Math.random() > 0.4 ? 'firefly' : 'spore',
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.03,
        });
      }
      particlesRef.current = list;
    };

    createParticles();

    // Natural fluid wind angle
    let windAngle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Radial background aura according to theme
      const currentTheme = themeRef.current;
      const config = THEME_CONFIGS[currentTheme];

      // Draw subtle ambient glow
      const radial = ctx.createRadialGradient(
        width * 0.5,
        height * 0.25,
        20,
        width * 0.5,
        height * 0.35,
        width * 0.85
      );
      if (currentTheme === 'forest') {
        radial.addColorStop(0, 'rgba(16, 185, 129, 0.06)');
        radial.addColorStop(0.5, 'rgba(5, 150, 105, 0.025)');
        radial.addColorStop(1, 'rgba(2, 14, 9, 0)');
      } else if (currentTheme === 'aurora') {
        radial.addColorStop(0, 'rgba(56, 189, 248, 0.06)');
        radial.addColorStop(0.4, 'rgba(99, 102, 241, 0.03)');
        radial.addColorStop(1, 'rgba(5, 7, 12, 0)');
      } else if (currentTheme === 'sakura') {
        radial.addColorStop(0, 'rgba(244, 114, 182, 0.06)');
        radial.addColorStop(0.5, 'rgba(251, 146, 60, 0.02)');
        radial.addColorStop(1, 'rgba(15, 6, 12, 0)');
      } else {
        radial.addColorStop(0, 'rgba(245, 158, 11, 0.06)');
        radial.addColorStop(0.5, 'rgba(217, 119, 6, 0.025)');
        radial.addColorStop(1, 'rgba(12, 7, 3, 0)');
      }
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const isSimRunning = isRunningRef.current;
      const currentWind = windSpeedRef.current;

      // Update global wind cycle
      if (isSimRunning) {
        windAngle += 0.008 * currentWind;
      }
      const windForceX = Math.sin(windAngle) * 0.35 * currentWind;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (isSimRunning) {
          // Physics updates
          p.x += (p.vx + windForceX) * currentWind;
          p.y += p.vy * currentWind;
          p.rotation += p.rotSpeed * currentWind;

          // Harmonic bioluminescent pulse
          p.pulsePhase += p.pulseSpeed;
          p.alpha = p.baseAlpha + Math.sin(p.pulsePhase) * 0.22;

          // Screen wrap-around for endless drifting nature feel
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) {
            p.y = -10;
            p.x = Math.random() * width;
          }

          // Mouse interactive reaction: gentle bioluminescent excitation & soft repulsion
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < mouse.radius && dist > 0) {
              const repel = (1 - dist / mouse.radius) * 1.8;
              p.x += (dx / dist) * repel;
              p.y += (dy / dist) * repel;
              p.alpha = Math.min(1.0, p.alpha + 0.4);
            }
          }
        }

        // Draw particle based on type
        if (p.type === 'leaf') {
          // Draw falling natural leaf / petal
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0.15, Math.min(0.85, p.alpha));
          ctx.fill();
          ctx.restore();
        } else {
          // Firefly or Bio-Spore
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

          const colorString = p.color.endsWith(', ')
            ? `${p.color}${Math.max(0.1, Math.min(1, p.alpha))})`
            : p.color;

          ctx.fillStyle = colorString;
          ctx.shadowBlur = p.type === 'firefly' ? 12 : 6;
          ctx.shadowColor = config.glowColor;
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // Connect nearby bio-spores with delicate organic filaments
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          if (p.type === 'leaf' && p2.type === 'leaf') continue;

          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxConnect = 110;

          if (dist < maxConnect) {
            const lineAlpha = (1 - dist / maxConnect) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = currentTheme === 'forest'
              ? `rgba(52, 211, 153, ${lineAlpha})`
              : currentTheme === 'aurora'
              ? `rgba(56, 189, 248, ${lineAlpha})`
              : currentTheme === 'sakura'
              ? `rgba(244, 114, 182, ${lineAlpha})`
              : `rgba(245, 158, 11, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      // Mouse ripple effect if active
      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 45, 0, Math.PI * 2);
        ctx.fillStyle = config.glowColor.replace('0.6', '0.04');
        ctx.fill();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [particleDensity]);

  const activeThemeConfig = THEME_CONFIGS[theme];

  return (
    <>
      {/* Dynamic Background Canvas (softened opacity for crisp content legibility) */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-55"
        style={{
          background:
            theme === 'forest'
              ? '#030a07'
              : theme === 'aurora'
              ? '#05070f'
              : theme === 'sakura'
              ? '#0b050c'
              : '#0a0603',
          transition: 'background 0.8s ease',
        }}
        aria-hidden="true"
      />

      {/* Interactive Runnable Nature Controls Widget (Bottom Left so it never clashes with Toasts) */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex flex-col items-start">
        {/* Expanded Controller Window */}
        {isControlsOpen && (
          <div className="mb-3 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-white/15 bg-surface-200/95 p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-all duration-300">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <Trees className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                    Nature Ecosystem Lab
                  </h4>
                  <p className="font-mono text-[10px] text-emerald-400">
                    Live Dynamic Background Engine
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsControlsOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                title="Collapse controls"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            {/* Run / Pause Simulation Toggle */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-surface-300/80 p-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-2.5 w-2.5 relative">
                  {isRunning && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  )}
                  <span
                    className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                      isRunning ? 'bg-emerald-500' : 'bg-slate-500'
                    }`}
                  ></span>
                </span>
                <div>
                  <span className="font-mono text-xs font-semibold text-slate-200 block">
                    Simulation Physics
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {isRunning ? 'Running 60FPS Nature Drift' : 'Simulation Paused'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-mono font-semibold transition-all ${
                  isRunning
                    ? 'border border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                    : 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                }`}
              >
                {isRunning ? (
                  <>
                    <Pause className="h-3 w-3" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" />
                    <span>Run</span>
                  </>
                )}
              </button>
            </div>

            {/* Ecosystem Theme Presets */}
            <div className="mt-4">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block mb-2">
                Ecosystem Presets
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(THEME_CONFIGS) as NatureTheme[]).map((thm) => {
                  const cfg = THEME_CONFIGS[thm];
                  const isActive = theme === thm;
                  return (
                    <button
                      key={thm}
                      onClick={() => setTheme(thm)}
                      className={`flex items-center gap-2 rounded-xl p-2.5 text-left text-xs transition-all ${
                        isActive
                          ? 'border border-emerald-500/50 bg-emerald-500/15 text-white shadow-sm'
                          : 'border border-white/5 bg-surface-300/50 text-slate-300 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      {cfg.icon}
                      <span className="truncate font-medium">{cfg.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-1.5 text-[10px] text-slate-400 leading-tight">
                {activeThemeConfig.description}
              </p>
            </div>

            {/* Sliders: Wind Velocity & Firefly Density */}
            <div className="mt-4 space-y-3 pt-3 border-t border-white/10">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Wind className="h-3 w-3 text-cyan-400" />
                    <span>Wind Velocity</span>
                  </span>
                  <span className="text-emerald-400 font-semibold">{windSpeed.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.3"
                  max="2.5"
                  step="0.1"
                  value={windSpeed}
                  onChange={(e) => setWindSpeed(parseFloat(e.target.value))}
                  className="w-full h-1.5 rounded-lg bg-surface-100 accent-emerald-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3 text-amber-400" />
                    <span>Spore / Firefly Density</span>
                  </span>
                  <span className="text-emerald-400 font-semibold">{particleDensity}</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="140"
                  step="10"
                  value={particleDensity}
                  onChange={(e) => setParticleDensity(parseInt(e.target.value))}
                  className="w-full h-1.5 rounded-lg bg-surface-100 accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Ambient Nature Soundscape Toggle (Web Audio API Synthesizer) */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isAudioPlaying ? (
                  <Volume2 className="h-4 w-4 text-emerald-400 animate-pulse" />
                ) : (
                  <VolumeX className="h-4 w-4 text-slate-500" />
                )}
                <div>
                  <span className="font-mono text-xs text-slate-200 block">
                    Nature Soundscape
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {isAudioPlaying ? 'Wind & Chime Synth Active' : 'Calm / Muted'}
                  </span>
                </div>
              </div>

              <button
                onClick={toggleNatureAudio}
                className={`rounded-lg px-2.5 py-1 text-xs font-mono font-medium transition-all ${
                  isAudioPlaying
                    ? 'border border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
                    : 'border border-white/10 bg-surface-100 text-slate-400 hover:text-white'
                }`}
              >
                {isAudioPlaying ? 'Mute' : 'Synthesize'}
              </button>
            </div>
          </div>
        )}

        {/* Floating Quick Action Button */}
        <button
          onClick={() => setIsControlsOpen(!isControlsOpen)}
          className="group flex items-center gap-2 rounded-full border border-emerald-500/40 bg-surface-200/92 px-3 py-2 sm:px-3.5 sm:py-2 text-xs font-mono font-semibold text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.22)] backdrop-blur-xl hover:border-emerald-400 hover:bg-emerald-500/20 transition-all duration-200"
          title="Background Controls"
          aria-label="Toggle Background Controls"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <Trees className="h-4 w-4 text-emerald-400" />
          <span className="hidden sm:inline">Theme</span>
          <Sliders className="h-3.5 w-3.5 text-slate-400 group-hover:text-white transition-colors" />
          {isControlsOpen ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronUp className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </>
  );
};
