import React, { useRef, useState } from 'react';
import { cn } from '../../utils/cn';

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'gold' | 'cyan' | 'indigo' | 'emerald' | 'purple';
  badge?: string;
  tilt?: boolean;
}

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className,
  glowColor = 'gold',
  badge,
  tilt = true,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [tiltTransform, setTiltTransform] = useState({ rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });

    if (tilt && rect.width > 0 && rect.height > 0) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      setTiltTransform({
        rx: -(py * 4.5),
        ry: px * 4.5,
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTiltTransform({ rx: 0, ry: 0 });
  };

  const glowColorMap = {
    gold: 'rgba(245, 158, 11, 0.2)',
    cyan: 'rgba(56, 189, 248, 0.2)',
    indigo: 'rgba(99, 102, 241, 0.2)',
    emerald: 'rgba(16, 185, 129, 0.2)',
    purple: 'rgba(168, 85, 247, 0.2)',
  };

  const borderColorMap = {
    gold: 'group-hover:border-gold-500/45',
    cyan: 'group-hover:border-cyber-cyan/45',
    indigo: 'group-hover:border-cyber-indigo/45',
    emerald: 'group-hover:border-cyber-emerald/45',
    purple: 'group-hover:border-purple-500/45',
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered && tilt
          ? `perspective(900px) rotateX(${tiltTransform.rx}deg) rotateY(${tiltTransform.ry}deg) translateY(-4px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: isHovered ? 'transform 120ms ease-out, border-color 300ms ease, box-shadow 300ms ease' : 'transform 350ms ease-out, border-color 300ms ease, box-shadow 300ms ease',
        willChange: isHovered ? 'transform' : 'auto',
      }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/[0.11] bg-surface-200/85 p-5 sm:p-6 backdrop-blur-xl hover:shadow-[0_18px_50px_-12px_rgba(0,0,0,0.75)]',
        borderColorMap[glowColor],
        className
      )}
      {...props}
    >
      {/* Dynamic Cursor Light Cone */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: isHovered
            ? `radial-gradient(420px circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColorMap[glowColor]}, transparent 68%)`
            : '',
        }}
      />

      {/* Top subtle corner highlight */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {badge && (
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-400">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse" />
          {badge}
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
};
