"use client";

import { useState, useRef, useCallback, useEffect, useSyncExternalStore } from "react";

/**
 * Subscribe to theme changes via MutationObserver
 */
function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { 
    attributes: true, 
    attributeFilter: ["class"] 
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false; // Default to light on server
}

/**
 * Draggable theme toggle with sunrise/sunset visual effect.
 * Supports mouse drag, touch drag, click toggle, and keyboard navigation.
 */
export default function ThemeToggle() {
  // Use external store for reactive theme state (avoids setState in useEffect)
  const isDark = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerSnapshot);
  
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startPosRef = useRef<number>(0);

  // Constants
  const TRACK_WIDTH = 48;
  const KNOB_SIZE = 22;
  const PADDING = 3;
  const MAX_OFFSET = TRACK_WIDTH - KNOB_SIZE - PADDING * 2;
  const DEADZONE = 8;

  // Track mount state for hydration (this is the recommended React pattern)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- necessary for hydration safety
    setIsMounted(true);
  }, []);

  const setTheme = useCallback((dark: boolean) => {
    const html = document.documentElement;
    if (dark) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, []);

  const getOffsetFromEvent = useCallback((clientX: number) => {
    if (!trackRef.current) return 0;
    const rect = trackRef.current.getBoundingClientRect();
    const relativeX = clientX - rect.left - KNOB_SIZE / 2;
    return Math.max(0, Math.min(MAX_OFFSET, relativeX));
  }, [MAX_OFFSET]);

  const handleDragMove = useCallback((clientX: number) => {
    const offset = getOffsetFromEvent(clientX);
    setDragOffset(offset);
  }, [getOffsetFromEvent]);

  const handleDragEnd = useCallback((clientX: number, wasDragged: boolean) => {
    isDraggingRef.current = false;
    
    if (wasDragged) {
      const offset = getOffsetFromEvent(clientX);
      const threshold = MAX_OFFSET * 0.35;
      const shouldBeDark = isDark ? offset > threshold : offset > MAX_OFFSET - threshold;
      setTheme(shouldBeDark);
    }
    
    setIsAnimating(true);
    setDragOffset(null);
    setTimeout(() => setIsAnimating(false), 300);
  }, [getOffsetFromEvent, MAX_OFFSET, setTheme, isDark]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    startPosRef.current = e.clientX;
    isDraggingRef.current = true;
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDraggingRef.current) return;
    
    const distance = Math.abs(e.clientX - startPosRef.current);
    if (distance > DEADZONE) {
      handleDragMove(e.clientX);
    }
  }, [handleDragMove]);

  const handleMouseUp = useCallback((e: MouseEvent) => {
    if (!isDraggingRef.current) return;
    
    const distance = Math.abs(e.clientX - startPosRef.current);
    const wasDragged = distance > DEADZONE && dragOffset !== null;
    
    if (!wasDragged) {
      setIsAnimating(true);
      setTheme(!isDark);
      setTimeout(() => setIsAnimating(false), 300);
    } else {
      handleDragEnd(e.clientX, true);
    }
    
    isDraggingRef.current = false;
    setDragOffset(null);
  }, [dragOffset, handleDragEnd, isDark, setTheme]);

  // Global mouse event listeners
  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  const handleTouchStart = (e: React.TouchEvent) => {
    startPosRef.current = e.touches[0].clientX;
    isDraggingRef.current = true;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    
    const distance = Math.abs(e.touches[0].clientX - startPosRef.current);
    if (distance > DEADZONE) {
      handleDragMove(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    
    const clientX = e.changedTouches[0].clientX;
    const distance = Math.abs(clientX - startPosRef.current);
    const wasDragged = distance > DEADZONE && dragOffset !== null;
    
    if (!wasDragged) {
      setIsAnimating(true);
      setTheme(!isDark);
      setTimeout(() => setIsAnimating(false), 300);
    } else {
      handleDragEnd(clientX, true);
    }
    
    isDraggingRef.current = false;
    setDragOffset(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsAnimating(true);
      setTheme(!isDark);
      setTimeout(() => setIsAnimating(false), 300);
    }
  };

  // Show placeholder until mounted (prevents hydration mismatch)
  if (!isMounted) {
    return <div className="w-12 h-7 rounded-full bg-muted" aria-hidden="true" />;
  }

  const knobPosition = dragOffset !== null 
    ? dragOffset 
    : (isDark ? MAX_OFFSET : 0);

  const progress = dragOffset !== null 
    ? dragOffset / MAX_OFFSET 
    : (isDark ? 1 : 0);

  const shouldAnimate = dragOffset === null || isAnimating;

  return (
    <div
      ref={trackRef}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      tabIndex={0}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      className="relative w-12 h-7 rounded-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:ring-primary touch-none"
      style={{
        background: `linear-gradient(to right, 
          rgb(${251 - progress * 201}, ${191 - progress * 141}, ${36 + progress * 64}), 
          rgb(${249 - progress * 219}, ${115 - progress * 85}, ${22 + progress * 78}))`,
        transition: shouldAnimate ? "background 0.3s ease" : "none",
      }}
    >
      <div
        className="absolute top-0.5 w-5.5 h-5.5 rounded-full cursor-pointer shadow-md"
        style={{
          transform: `translateX(${knobPosition}px)`,
          left: PADDING,
          background: progress < 0.5 
            ? `linear-gradient(135deg, #fef9c3, #fde047)` 
            : `linear-gradient(135deg, #e2e8f0, #94a3b8)`,
          boxShadow: progress < 0.5
            ? "0 2px 8px rgba(251, 191, 36, 0.4)"
            : "0 2px 8px rgba(0, 0, 0, 0.3)",
          transition: shouldAnimate 
            ? "transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease" 
            : "none",
        }}
      />
    </div>
  );
}
