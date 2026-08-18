'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number; // delay in ms between elements
  duration?: number; // duration in seconds per element
  ease?: string | number[];
  splitType?: 'chars' | 'words' | 'lines';
  from?: {
    opacity?: number;
    y?: number;
    x?: number;
    scale?: number;
    rotate?: number;
    filter?: string;
  };
  to?: {
    opacity?: number;
    y?: number;
    x?: number;
    scale?: number;
    rotate?: number;
    filter?: string;
  };
  threshold?: number;
  rootMargin?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  onLetterAnimationComplete?: () => void;
  highlightWord?: string;
  highlightClassName?: string;
  trigger?: boolean;
}

export function SplitText({
  text,
  className = '',
  delay = 40,
  duration = 0.6,
  ease = [0.22, 1, 0.36, 1], // snappy cubic bezier
  splitType = 'chars',
  from = { opacity: 0, y: 30 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  textAlign = 'center',
  tag = 'p',
  onLetterAnimationComplete,
  highlightWord,
  highlightClassName = 'text-gold-400 italic',
  trigger,
}: SplitTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: threshold });
  const shouldAnimate = trigger !== undefined ? trigger : isInView;

  const Component = (tag || 'p') as React.ElementType;

  // Split text by lines first (handling both actual newlines and escaped \n), then words
  const lines = text.split(/\\n|\n|\r\n/);
  let charIndexCounter = 0;

  return (
    <Component
      ref={ref}
      className={`split-parent inline-block ${className}`}
      style={{ textAlign, willChange: 'transform, opacity' }}
    >
      {lines.map((line, lineIndex) => {
        const words = line.trim().split(/\s+/).filter(Boolean);

        return (
          <span key={lineIndex} className="inline-block w-full">
            {words.map((word, wordIndex) => {
              const isHighlight =
                highlightWord &&
                word.toLowerCase().includes(highlightWord.toLowerCase());

              if (splitType === 'words') {
                const currentIndex = charIndexCounter++;
                return (
                  <motion.span
                    key={wordIndex}
                    className={`inline-block whitespace-nowrap ${
                      isHighlight ? highlightClassName : ''
                    }`}
                    initial={from}
                    animate={shouldAnimate ? to : from}
                    transition={{
                      duration,
                      ease,
                      delay: (currentIndex * delay) / 1000,
                    }}
                    onAnimationComplete={() => {
                      if (
                        lineIndex === lines.length - 1 &&
                        wordIndex === words.length - 1
                      ) {
                        onLetterAnimationComplete?.();
                      }
                    }}
                  >
                    {word}
                    {wordIndex < words.length - 1 && '\u00A0'}
                  </motion.span>
                );
              }

              // Split by characters
              const chars = Array.from(word);
              return (
                <span
                  key={wordIndex}
                  className={`inline-block whitespace-nowrap ${
                    isHighlight ? highlightClassName : ''
                  }`}
                >
                  {chars.map((char, charIdx) => {
                    const currentGlobalIndex = charIndexCounter++;
                    return (
                      <motion.span
                        key={charIdx}
                        className="inline-block"
                        initial={from}
                        animate={shouldAnimate ? to : from}
                        transition={{
                          duration,
                          ease,
                          delay: (currentGlobalIndex * delay) / 1000,
                        }}
                        onAnimationComplete={() => {
                          if (
                            lineIndex === lines.length - 1 &&
                            wordIndex === words.length - 1 &&
                            charIdx === chars.length - 1
                          ) {
                            onLetterAnimationComplete?.();
                          }
                        }}
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                  {wordIndex < words.length - 1 && (
                    <span className="inline-block">&nbsp;</span>
                  )}
                </span>
              );
            })}
          </span>
        );
      })}
    </Component>
  );
}

export default SplitText;
