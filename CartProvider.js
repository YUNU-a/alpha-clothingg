'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Scroll-triggered reveal wrapper. Content is visible by default; GSAP only enhances. */
export default function Reveal({ children, y = 32, stagger = 0.08, className = '' }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = ref.current.querySelectorAll('[data-reveal]');
    if (!targets.length) return;
    gsap.from(targets, {
      y, opacity: 0, duration: 0.9, ease: 'power3.out', stagger,
      scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true }
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}
