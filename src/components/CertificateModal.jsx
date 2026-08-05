import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  X, 
  Download, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  Maximize2,
  Award,
  Sparkles
} from 'lucide-react';

export default function CertificateModal({ document: docData, onClose }) {
  if (!docData) return null;

  const pages = docData.pages || [];
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [touchStartDist, setTouchStartDist] = useState(null);

  const containerRef = useRef(null);
  const currentPage = pages[currentPageIndex] || pages[0];
  const hasMultiplePages = pages.length > 1;

  // Reset zoom & pan when page changes
  useEffect(() => {
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
  }, [currentPageIndex]);

  // Lock body scroll when modal is active
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Keyboard navigation & shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasMultiplePages && currentPageIndex > 0) {
        setCurrentPageIndex((prev) => prev - 1);
      } else if (e.key === 'ArrowRight' && hasMultiplePages && currentPageIndex < pages.length - 1) {
        setCurrentPageIndex((prev) => prev + 1);
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      } else if (e.key === '0') {
        handleResetZoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, hasMultiplePages, currentPageIndex, pages.length]);

  // Zoom actions
  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.3, 3.5));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => {
      const next = Math.max(prev - 0.3, 1);
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleToggleZoom = () => {
    if (zoomLevel > 1) {
      handleResetZoom();
    } else {
      setZoomLevel(2.0);
    }
  };

  // Mouse wheel zoom
  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      setZoomLevel((prev) => Math.min(prev + 0.15, 3.5));
    } else {
      setZoomLevel((prev) => {
        const next = Math.max(prev - 0.15, 1);
        if (next === 1) setPosition({ x: 0, y: 0 });
        return next;
      });
    }
  };

  // Mouse drag handlers (for panning when zoomed in)
  const handleMouseDown = (e) => {
    if (zoomLevel <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = useCallback((e) => {
    if (!isDragging || zoomLevel <= 1) return;
    e.preventDefault();
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  }, [isDragging, dragStart, zoomLevel]);

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch drag & pinch zoom handlers for mobile
  const handleTouchStart = (e) => {
    if (e.touches.length === 1 && zoomLevel > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y,
      });
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setTouchStartDist(dist);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 1 && isDragging && zoomLevel > 1) {
      setPosition({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y,
      });
    } else if (e.touches.length === 2 && touchStartDist) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const factor = dist / touchStartDist;
      setZoomLevel((prev) => Math.min(Math.max(prev * factor, 1), 3.5));
      setTouchStartDist(dist);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setTouchStartDist(null);
  };

  const prevPage = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex((prev) => prev - 1);
    }
  };

  const nextPage = () => {
    if (currentPageIndex < pages.length - 1) {
      setCurrentPageIndex((prev) => prev + 1);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0A0A0E]/90 backdrop-blur-xl animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div 
        className="relative w-full max-w-5xl h-[92vh] bg-[#121218] rounded-3xl border border-[#ffffff15] shadow-2xl overflow-hidden flex flex-col my-auto transition-all duration-300 transform scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="px-5 py-4 bg-[#181822]/90 backdrop-blur-md border-b border-[#ffffff15] flex flex-wrap items-center justify-between gap-3 z-30">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#6C5CE7]/15 rounded-xl border border-[#6C5CE7]/30 text-[#A29BFE]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 id="cert-modal-title" className="font-serif-editorial text-lg sm:text-xl font-bold text-white leading-tight">
                {docData.title}
              </h2>
              <p className="text-xs text-[#A0A0B0] flex items-center gap-1.5 font-medium">
                <span>{docData.institution}</span>
                <span className="text-[#6C5CE7]">•</span>
                <span className="inline-flex items-center gap-1 text-[#10B981]">
                  <Sparkles className="w-3 h-3" /> Official Document
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Download PDF Button */}
            {docData.pdfUrl && (
              <a
                href={docData.pdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-[#6C5CE7] hover:bg-[#5B4BC4] text-white text-xs font-semibold rounded-xl flex items-center gap-2 transition-all shadow-md active:scale-95"
                title="Download original PDF"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download PDF</span>
              </a>
            )}

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#242430] hover:bg-[#323242] text-[#D0D0E0] hover:text-white transition-colors border border-[#ffffff10]"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Document Lightbox Viewport */}
        <div 
          ref={containerRef}
          className="relative flex-1 bg-[#0D0D12] overflow-hidden flex items-center justify-center select-none"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
        >
          {/* Certificate Image Canvas */}
          {currentPage && (
            <div
              className="relative max-w-full max-h-full flex items-center justify-center p-4 transition-transform duration-100 ease-out"
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${zoomLevel})`,
                transformOrigin: 'center center',
              }}
            >
              <img
                src={currentPage.imageUrl}
                alt={currentPage.title || docData.title}
                className="max-h-[75vh] w-auto h-auto object-contain rounded-xl shadow-2xl border border-[#ffffff10] pointer-events-none"
                onDoubleClick={handleToggleZoom}
              />
            </div>
          )}

          {/* Page Navigation Overlay Arrows (for multi-page transcripts) */}
          {hasMultiplePages && (
            <>
              <button
                onClick={prevPage}
                disabled={currentPageIndex === 0}
                className={`absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-2xl border backdrop-blur-md transition-all z-20 ${
                  currentPageIndex === 0
                    ? 'bg-[#181822]/40 text-white/20 border-white/5 cursor-not-allowed'
                    : 'bg-[#181822]/80 hover:bg-[#6C5CE7] text-white border-white/10 shadow-xl active:scale-95'
                }`}
                aria-label="Previous page"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={nextPage}
                disabled={currentPageIndex === pages.length - 1}
                className={`absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-2xl border backdrop-blur-md transition-all z-20 ${
                  currentPageIndex === pages.length - 1
                    ? 'bg-[#181822]/40 text-white/20 border-white/5 cursor-not-allowed'
                    : 'bg-[#181822]/80 hover:bg-[#6C5CE7] text-white border-white/10 shadow-xl active:scale-95'
                }`}
                aria-label="Next page"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Floating Glassmorphic Toolbar (Bottom) */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 px-4 py-2 bg-[#181822]/90 backdrop-blur-md border border-[#ffffff15] rounded-2xl shadow-2xl flex items-center gap-3 z-30">
            
            {/* Page Count Indicator */}
            {hasMultiplePages && (
              <div className="flex items-center gap-1.5 px-3 py-1 bg-[#242430] rounded-xl border border-[#ffffff10] text-xs text-[#D0D0E0] font-mono">
                <FileText className="w-3.5 h-3.5 text-[#6C5CE7]" />
                <span>Page {currentPageIndex + 1} of {pages.length}</span>
              </div>
            )}

            {/* Zoom Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleZoomOut}
                disabled={zoomLevel <= 1}
                className="p-2 rounded-xl hover:bg-[#242430] text-[#D0D0E0] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                title="Zoom Out (-)"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <button
                onClick={handleResetZoom}
                className="px-2.5 py-1 rounded-xl bg-[#242430] hover:bg-[#2C2C3C] text-xs font-mono text-[#A29BFE] transition-colors border border-[#ffffff10]"
                title="Reset Zoom (0)"
              >
                {Math.round(zoomLevel * 100)}%
              </button>

              <button
                onClick={handleZoomIn}
                disabled={zoomLevel >= 3.5}
                className="p-2 rounded-xl hover:bg-[#242430] text-[#D0D0E0] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                title="Zoom In (+)"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                onClick={handleToggleZoom}
                className="p-2 rounded-xl hover:bg-[#242430] text-[#D0D0E0] transition-colors ml-1"
                title={zoomLevel > 1 ? "Reset fit" : "Fit 200%"}
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
        
        {/* Footer Hint */}
        <div className="px-5 py-2.5 bg-[#181822]/90 border-t border-[#ffffff10] text-center text-[11px] text-[#A0A0B0] flex items-center justify-between">
          <span className="hidden sm:inline">Tip: Scroll mouse wheel or pinch to zoom • Drag to pan</span>
          <span className="mx-auto sm:mx-0 font-mono text-[#6C5CE7]">Press ESC to dismiss</span>
        </div>
      </div>
    </div>
  );
}
