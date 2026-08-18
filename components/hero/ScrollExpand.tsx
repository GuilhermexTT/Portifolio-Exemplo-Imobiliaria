'use client';

import React, { useEffect, useRef, useState, ReactNode } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import './ScrollExpand.css';

export interface ScrollExpandState {
  isExpanded: boolean;
  progress: number;
}

export interface ScrollExpandProps {
  src: string;
  mobileSrc?: string;
  alt?: string;
  startWidth?: number;
  startHeight?: number;
  mobileStartWidth?: number;
  mobileStartHeight?: number;
  startRadius?: number;
  mobileStartRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  mobileMediaZoom?: number;
  scrollDistance?: number;
  mobileScrollDistance?: number;
  holdDistance?: number;
  mobileHoldDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  scrollHintText?: string;
  initialContent?: ReactNode | ((state: ScrollExpandState) => ReactNode);
  mobileInitialContent?: ReactNode | ((state: ScrollExpandState) => ReactNode);
  expandedContent?: ReactNode | ((state: ScrollExpandState) => ReactNode);
  className?: string;
}

export function ScrollExpand({
  src,
  mobileSrc,
  alt = 'Fotografia do Imóvel',
  startWidth: customStartWidth,
  startHeight: customStartHeight,
  mobileStartWidth,
  mobileStartHeight,
  startRadius: customStartRadius,
  mobileStartRadius,
  endRadius = 0,
  mediaZoom: customMediaZoom,
  mobileMediaZoom,
  scrollDistance: customScrollDistance,
  mobileScrollDistance,
  holdDistance: customHoldDistance,
  mobileHoldDistance,
  smoothing = 0.16,
  overlayScrim = 0.15,
  scrollHintText = 'Role para explorar',
  initialContent,
  mobileInitialContent,
  expandedContent,
  className = '',
}: ScrollExpandProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const initialContentRef = useRef<HTMLDivElement>(null);
  const mobileInitialContentRef = useRef<HTMLDivElement>(null);
  const expandedContentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Responsive defaults matching the specification
  const startWidth = isMobile ? (mobileStartWidth ?? 88) : (customStartWidth ?? 50);
  const startHeight = isMobile ? (mobileStartHeight ?? 58) : (customStartHeight ?? 48);
  const startRadius = isMobile ? (mobileStartRadius ?? 24) : (customStartRadius ?? 24);
  const mediaZoom = isMobile ? (mobileMediaZoom ?? 1.05) : (customMediaZoom ?? 1.12);
  const scrollDistance = isMobile ? (mobileScrollDistance ?? 0.80) : (customScrollDistance ?? 0.95);
  // Comfortable hold distance so user enjoys the full-screen hero before scrolling to the next section
  const holdDistance = isMobile ? (mobileHoldDistance ?? 0.12) : (customHoldDistance ?? 0.45);

  // Total scroll travel multiplier
  const totalTravel = scrollDistance + holdDistance;

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentProgress = 0;
    let targetProgress = 0;
    let animationFrameId: number;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = containerRef.current.offsetHeight;
      const windowHeight = window.innerHeight;

      // Scrolled distance inside the container
      const scrolled = -rect.top;
      const maxScroll = containerHeight - windowHeight;

      if (maxScroll <= 0) {
        targetProgress = 0;
        return;
      }

      const rawProgress = Math.max(0, Math.min(1, scrolled / maxScroll));
      targetProgress = rawProgress;
    };

    const updateStyles = () => {
      if (prefersReducedMotion) {
        currentProgress = targetProgress;
      } else {
        const diff = targetProgress - currentProgress;
        if (Math.abs(diff) < 0.0002) {
          currentProgress = targetProgress;
        } else {
          currentProgress += diff * smoothing;
        }
      }

      // Symmetrical expansion factor (0 to 1)
      const expansionThreshold = totalTravel > 0 ? scrollDistance / totalTravel : 1;
      const expandFactor = Math.min(1, Math.max(0, currentProgress / (expansionThreshold || 1)));

      // GPU-accelerated Clip-Path Calculations (No layout reflow or font glyph jitter)
      const insetX = (((100 - startWidth) / 2) * (1 - expandFactor)).toFixed(3);
      const insetY = (((100 - startHeight) / 2) * (1 - expandFactor)).toFixed(3);
      const radius = (startRadius + (endRadius - startRadius) * expandFactor).toFixed(2);
      const currentZoom = mediaZoom + (1.0 - mediaZoom) * expandFactor;

      // 1. Initial content ("Expanda seus horizontes") fades out symmetrically
      const initialOpacity = Math.max(0, Math.min(1, 1 - expandFactor * 2.2));
      const initialTranslateY = -expandFactor * 20;

      // 2. Expanded content ("Encontre os imóveis dos seus sonhos") fades in smoothly
      const expandedStart = isMobile ? 0.35 : 0.40;
      const expandedEnd = isMobile ? 0.75 : 0.85;
      let expandedOpacity = 0;
      if (expandFactor > expandedStart) {
        expandedOpacity = Math.min(1, Math.max(0, (expandFactor - expandedStart) / (expandedEnd - expandedStart)));
      }
      const expandedTranslateY = (1 - expandedOpacity) * 20;

      // 3. Scrim opacity
      const targetScrim = isMobile ? 0.75 : 0.65;
      const currentScrim = overlayScrim + (targetScrim - overlayScrim) * expandFactor;

      // 4. Scroll hint indicator (fades out very quickly on mobile: 0 - 10%)
      const hintOpacity = isMobile
        ? Math.max(0, Math.min(1, 1 - currentProgress * 12))
        : Math.max(0, Math.min(1, 1 - currentProgress * 6));

      // Apply direct GPU-accelerated DOM style updates
      if (frameRef.current) {
        const clipValue = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
        frameRef.current.style.clipPath = clipValue;
        (frameRef.current.style as any).webkitClipPath = clipValue;
      }

      if (mediaRef.current) {
        mediaRef.current.style.transform = `scale(${currentZoom.toFixed(4)}) translateZ(0)`;
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = currentScrim.toFixed(3);
      }

      if (initialContentRef.current) {
        initialContentRef.current.style.opacity = initialOpacity.toFixed(3);
        initialContentRef.current.style.transform = `translate3d(0, ${initialTranslateY.toFixed(2)}px, 0)`;
        initialContentRef.current.style.pointerEvents = initialOpacity < 0.05 ? 'none' : 'auto';
      }

      if (mobileInitialContentRef.current) {
        mobileInitialContentRef.current.style.opacity = initialOpacity.toFixed(3);
        mobileInitialContentRef.current.style.transform = `translate3d(0, ${initialTranslateY.toFixed(2)}px, 0)`;
        mobileInitialContentRef.current.style.pointerEvents = initialOpacity < 0.05 ? 'none' : 'auto';
      }

      if (expandedContentRef.current) {
        expandedContentRef.current.style.opacity = expandedOpacity.toFixed(3);
        expandedContentRef.current.style.transform = `translate3d(0, ${expandedTranslateY.toFixed(2)}px, 0)`;
        expandedContentRef.current.style.pointerEvents = expandedOpacity > 0.6 ? 'auto' : 'none';
      }

      if (hintRef.current) {
        hintRef.current.style.opacity = hintOpacity.toFixed(3);
        hintRef.current.style.transform = isMobile
          ? `translate3d(-50%, ${(currentProgress * 8).toFixed(2)}px, 0)`
          : `translate3d(-50%, ${(currentProgress * 15).toFixed(2)}px, 0)`;
      }

      const isCurrentlyExpanded = expandFactor >= 0.40;
      setIsExpanded((prev) => (prev !== isCurrentlyExpanded ? isCurrentlyExpanded : prev));

      animationFrameId = requestAnimationFrame(updateStyles);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    animationFrameId = requestAnimationFrame(updateStyles);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    isMobile,
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    totalTravel,
    smoothing,
    overlayScrim,
  ]);

  const initialInsetX = isMobile ? ((100 - (mobileStartWidth ?? 88)) / 2) : ((100 - (customStartWidth ?? 50)) / 2);
  const initialInsetY = isMobile ? ((100 - (mobileStartHeight ?? 58)) / 2) : ((100 - (customStartHeight ?? 48)) / 2);
  const initialRadius = isMobile ? (mobileStartRadius ?? 24) : (customStartRadius ?? 24);

  const renderContent = (content?: ReactNode | ((state: ScrollExpandState) => ReactNode)) => {
    if (!content) return null;
    if (typeof content === 'function') {
      return (content as (state: ScrollExpandState) => ReactNode)({ isExpanded, progress: 0 });
    }
    return content;
  };

  return (
    <section
      ref={containerRef}
      className={`scroll-expand-container ${className}`}
      style={{ height: `${(1 + totalTravel) * 100}vh` }}
    >
      {/* Sticky Viewport Stage */}
      <div ref={stickyRef} className="scroll-expand-sticky">
        {/* Mobile Initial Content (Outside & Above the frame) */}
        {(mobileInitialContent || initialContent) && (
          <div
            ref={mobileInitialContentRef}
            className="scroll-expand-mobile-header"
          >
            {renderContent(mobileInitialContent || initialContent)}
          </div>
        )}

        {/* Central Expanding Frame with GPU-accelerated clip-path */}
        <div className="scroll-expand-stage">
          <div
            ref={frameRef}
            className="scroll-expand-frame"
            style={{
              clipPath: `inset(${initialInsetY}% ${initialInsetX}% ${initialInsetY}% ${initialInsetX}% round ${initialRadius}px)`,
              WebkitClipPath: `inset(${initialInsetY}% ${initialInsetX}% ${initialInsetY}% ${initialInsetX}% round ${initialRadius}px)`,
            }}
          >
            <div ref={mediaRef} className="scroll-expand-media-wrapper">
              <Image
                src={src}
                alt={alt}
                fill
                priority
                sizes="100vw"
                className={`scroll-expand-media ${mobileSrc ? 'scroll-expand-media-desktop' : ''}`}
              />
              {mobileSrc && (
                <Image
                  src={mobileSrc}
                  alt={alt}
                  fill
                  priority
                  sizes="100vw"
                  className="scroll-expand-media scroll-expand-media-mobile"
                />
              )}
              <div ref={scrimRef} className="scroll-expand-scrim" />
            </div>

            {/* Desktop Initial Content: Expanda seus horizontes (Inside Frame) */}
            {initialContent && (
              <div
                ref={initialContentRef}
                className="scroll-expand-initial-content"
              >
                {renderContent(initialContent)}
              </div>
            )}
          </div>
        </div>

        {/* Expanded Full-Screen Content */}
        {expandedContent && (
          <div
            ref={expandedContentRef}
            className="scroll-expand-expanded-content"
          >
            {renderContent(expandedContent)}
          </div>
        )}

        {/* Scroll Hint Indicator */}
        <div ref={hintRef} className="scroll-expand-hint">
          <span>{scrollHintText}</span>
          <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-bounce text-gold-400" />
        </div>
      </div>
    </section>
  );
}
