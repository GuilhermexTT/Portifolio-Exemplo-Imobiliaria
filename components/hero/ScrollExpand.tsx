'use client';

import React, { useEffect, useRef, useState, ReactNode } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import './ScrollExpand.css';

export interface ScrollExpandProps {
  src: string;
  mobileSrc?: string;
  alt?: string;
  startWidth?: number;
  startHeight?: number;
  mobileStartWidth?: number;
  mobileStartHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  scrollHintText?: string;
  initialContent?: ReactNode;
  expandedContent?: ReactNode;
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
  endRadius = 0,
  mediaZoom: customMediaZoom,
  scrollDistance: customScrollDistance,
  holdDistance: customHoldDistance,
  smoothing = 0.09,
  overlayScrim = 0.15,
  scrollHintText = 'Role para explorar',
  initialContent,
  expandedContent,
  className = '',
}: ScrollExpandProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const initialContentRef = useRef<HTMLDivElement>(null);
  const expandedContentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);

  // Responsive defaults matching the specification
  const startWidth = isMobile ? (mobileStartWidth ?? 90) : (customStartWidth ?? 50);
  const startHeight = isMobile ? (mobileStartHeight ?? 52) : (customStartHeight ?? 48);
  const startRadius = isMobile ? 20 : (customStartRadius ?? 24);
  const mediaZoom = isMobile ? 1.06 : (customMediaZoom ?? 1.12);
  const scrollDistance = customScrollDistance ?? (isMobile ? 0.85 : 0.72);
  // Ample hold distance so the user experiences the full-screen hero locked in place
  const holdDistance = customHoldDistance ?? (isMobile ? 0.45 : 0.55);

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
        currentProgress += (targetProgress - currentProgress) * smoothing;
      }

      // Expansion phase normalized (0 to 1 over scrollDistance / totalTravel)
      const expansionThreshold = scrollDistance / totalTravel;
      const expandFactor = Math.min(1, currentProgress / expansionThreshold);

      // Interpolations for frame
      const currentWidth = startWidth + (100 - startWidth) * expandFactor;
      const currentHeight = startHeight + (100 - startHeight) * expandFactor;
      const currentRadius = startRadius + (endRadius - startRadius) * expandFactor;
      const currentZoom = mediaZoom + (1.0 - mediaZoom) * expandFactor;

      // 1. Initial content ("Expanda seus horizontes") accompanies expansion and fades out
      const initialOpacity = Math.max(0, 1 - expandFactor * 1.5);
      const initialTranslateY = -expandFactor * 15;

      // 2. Expanded content ("Encontre o imóvel dos seus sonhos") fades in as it completes expansion
      // Starts fading in at 65% expansion, full opacity at 95% expansion and throughout hold phase
      const expandedStart = 0.65;
      let expandedOpacity = 0;
      if (expandFactor > expandedStart) {
        expandedOpacity = Math.min(1, (expandFactor - expandedStart) / (1 - expandedStart));
      }
      const expandedTranslateY = (1 - expandedOpacity) * 30;

      // 3. Scrim opacity increases as image fills screen for text contrast
      const targetScrim = 0.65;
      const currentScrim = overlayScrim + (targetScrim - overlayScrim) * expandFactor;

      // 4. Scroll hint fades out immediately upon initial scroll
      const hintOpacity = Math.max(0, 1 - currentProgress * 8);

      // Apply direct DOM style updates
      if (frameRef.current) {
        frameRef.current.style.width = `${currentWidth}vw`;
        frameRef.current.style.height = `${currentHeight}vh`;
        frameRef.current.style.height = `${currentHeight}svh`;
        frameRef.current.style.borderRadius = `${currentRadius}px`;
      }

      if (mediaRef.current) {
        mediaRef.current.style.transform = `scale(${currentZoom})`;
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = `${currentScrim}`;
      }

      if (initialContentRef.current) {
        initialContentRef.current.style.opacity = `${initialOpacity}`;
        initialContentRef.current.style.transform = `translateY(${initialTranslateY}px)`;
        initialContentRef.current.style.pointerEvents = initialOpacity < 0.1 ? 'none' : 'auto';
      }

      if (expandedContentRef.current) {
        expandedContentRef.current.style.opacity = `${expandedOpacity}`;
        expandedContentRef.current.style.transform = `translateY(${expandedTranslateY}px)`;
        expandedContentRef.current.style.pointerEvents = expandedOpacity > 0.6 ? 'auto' : 'none';
      }

      if (hintRef.current) {
        hintRef.current.style.opacity = `${hintOpacity}`;
        hintRef.current.style.transform = `translateX(-50%) translateY(${currentProgress * 15}px)`;
      }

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

  return (
    <section
      ref={containerRef}
      className={`scroll-expand-container ${className}`}
      style={{ height: `${(1 + totalTravel) * 100}vh` }}
    >
      {/* Sticky Viewport Stage */}
      <div ref={stickyRef} className="scroll-expand-sticky">
        {/* Central Expanding Frame */}
        <div className="scroll-expand-stage">
          <div
            ref={frameRef}
            className="scroll-expand-frame"
            style={{
              width: `${startWidth}vw`,
              height: `${startHeight}vh`,
              borderRadius: `${startRadius}px`,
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

            {/* 1. Initial Content: Expanda seus horizontes (Inside the expanding frame at the top) */}
            {initialContent && (
              <div
                ref={initialContentRef}
                className="scroll-expand-initial-content"
              >
                {initialContent}
              </div>
            )}
          </div>
        </div>

        {/* 2. Expanded Full-Screen Content: Encontre o imóvel dos seus sonhos */}
        {expandedContent && (
          <div
            ref={expandedContentRef}
            className="scroll-expand-expanded-content"
          >
            {expandedContent}
          </div>
        )}

        {/* 4. Scroll Hint Indicator */}
        <div ref={hintRef} className="scroll-expand-hint">
          <span className="tracking-[0.25em]">{scrollHintText}</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-gold-400" />
        </div>
      </div>
    </section>
  );
}
