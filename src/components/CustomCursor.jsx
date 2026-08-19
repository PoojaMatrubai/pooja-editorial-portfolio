import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });

      const target = e.target.closest('[data-cursor]');
      if (target) {
        setIsHovered(true);
        setCursorText(target.getAttribute('data-cursor') || 'OPEN FILE ↗');
      } else {
        const isInteractive = e.target.closest('a, button, input, textarea, [role="button"]');
        if (isInteractive) {
          setIsHovered(true);
          setCursorText('');
        } else {
          setIsHovered(false);
          setCursorText('');
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isTouchDevice) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Chic Ring */}
      <div
        className={`fixed top-0 left-0 rounded-full border border-[#2D1E18]/40 transition-all duration-300 ease-out flex items-center justify-center -translate-x-1/2 -translate-y-1/2 ${
          isHovered
            ? 'w-20 h-20 bg-[#FAF7F2]/90 backdrop-blur-sm border-[#2D1E18] scale-110 shadow-lg'
            : 'w-7 h-7 bg-transparent'
        }`}
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {cursorText && (
          <span className="text-[10px] font-mono-tech font-bold uppercase tracking-wider text-[#2D1E18] text-center px-1">
            {cursorText}
          </span>
        )}
      </div>

      {/* Center Dot */}
      <div
        className={`fixed top-0 left-0 rounded-full bg-[#2D1E18] transition-transform duration-100 ease-out pointer-events-none -translate-x-1/2 -translate-y-1/2 ${
          isHovered ? 'w-2 h-2 opacity-0' : 'w-2 h-2 opacity-90'
        }`}
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
      />
    </div>
  );
}
