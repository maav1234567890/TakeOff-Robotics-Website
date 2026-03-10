'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface HandwritingTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
}

export default function HandwritingText({
  text,
  className = '',
  delay = 0,
  duration = 0.10, // Faster reveal per letter
  stagger = 0.01   // Tighter gap between letters
}: HandwritingTextProps) {
  const letters = text.split('');
  const ref = useRef(null);
  
  // Adding useInView so it triggers when you scroll down to the Mission Statement
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
          animate={isInView ? { opacity: 1, clipPath: 'inset(0% 0 0 0)' } : {}}
          transition={{
            delay: delay + index * stagger,
            duration: duration,
            ease: "easeOut" // Changed from linear to easeOut for a smoother "pop"
          }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </span>
  );
}