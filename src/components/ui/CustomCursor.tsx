import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const trailingRef = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const isCoarse =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      'ontouchstart' in window;

    if (isCoarse) {
      setIsTouchDevice(true);
      return;
    }

    setIsTouchDevice(false);

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };

      if (!visibleRef.current) {
        visibleRef.current = true;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (auraRef.current) auraRef.current.style.opacity = '1';
      }

      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a') ||
          target?.closest('button') ||
          target?.closest('input') ||
          target?.closest('select') ||
          target?.closest('textarea') ||
          target?.closest('.interactive') ||
          target?.getAttribute('role') === 'button'
      );
      setIsHovering(interactive);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (auraRef.current) auraRef.current.style.opacity = '0';
    };

    let rafId = 0;
    const smoothFollow = () => {
      trailingRef.current.x += (posRef.current.x - trailingRef.current.x) * 0.16;
      trailingRef.current.y += (posRef.current.y - trailingRef.current.y) * 0.16;

      if (auraRef.current) {
        auraRef.current.style.left = `${trailingRef.current.x}px`;
        auraRef.current.style.top = `${trailingRef.current.y}px`;
      }

      rafId = requestAnimationFrame(smoothFollow);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(smoothFollow);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Primary sharp cursor dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed z-50 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400 shadow-[0_0_10px_#f59e0b] transition-transform duration-100"
        style={{
          opacity: 0,
          left: '-100px',
          top: '-100px',
          transform: `translate(-50%, -50%) scale(${isHovering ? 2 : 1})`,
        }}
      />

      {/* Trailing luminous aura */}
      <div
        ref={auraRef}
        className="pointer-events-none fixed z-40 -translate-x-1/2 -translate-y-1/2 rounded-full border bg-gold-500/[0.04] transition-[width,height,border-color,box-shadow,opacity] duration-200 ease-out"
        style={{
          opacity: 0,
          left: '-100px',
          top: '-100px',
          width: isHovering ? '50px' : '32px',
          height: isHovering ? '50px' : '32px',
          borderColor: isHovering ? 'rgba(245, 158, 11, 0.65)' : 'rgba(56, 189, 248, 0.35)',
          boxShadow: isHovering
            ? '0 0 22px rgba(245, 158, 11, 0.28)'
            : '0 0 12px rgba(56, 189, 248, 0.14)',
        }}
      />
    </>
  );
};
