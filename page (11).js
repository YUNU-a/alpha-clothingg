'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { supabase } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MARQUEE = ['HEAVYWEIGHT COTTON', 'OVERSIZED FITS', 'FREE SHIPPING ₹999+', '7-DAY EASY RETURNS', 'DESIGNED IN INDIA'];

export default function Home() {
  const heroRef = useRef(null);
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .eq('is_featured', true)
      .limit(8)
      .then(({ data }) => setFeatured(data || []));
  }, []);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Intro: the α drops in, headline lines slide up, CTA fades
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero-alpha', { y: -80, opacity: 0, scale: 0.8, rotate: -12, duration: 1.1 })
      .from('.hero-line', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.6')
      .from('.hero-sub, .hero-cta', { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.4');

    // Ambient float on the α
    gsap.to('.hero-alpha', { y: 14, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });

    // Parallax drift as you scroll away
    gsap.to('.hero-alpha', {
      yPercent: 30, opacity: 0.25, ease: 'none',
      scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true }
    });
  }, { scope: heroRef });

  return (
    <>
      {/* ============ HERO ============ */}
      <section ref={heroRef} className="relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:pb-24">
          <div>
            <p className="hero-sub font-mono text-xs tracking-[0.25em] text-alpha">STREETWEAR · EST. INDIA</p>
            <h1 className="mt-4 font-display leading-[0.95]">
              <span className="block overflow-hidden"><span className="hero-line block text-[13vw] lg:text-[6.5rem]">WEAR THE</span></span>
              <span className="block overflow-hidden"><span className="hero-line outline-text block text-[13vw] lg:text-[6.5rem]">MINDSET.</span></span>
            </h1>
            <p className="hero-sub mt-6 max-w-md text-base leading-7 text-smoke">
              Heavyweight 240 GSM tees and oversized silhouettes, cut for the streets and built to outlast trends. This is Alpha Clothing.
            </p>
            <div className="hero-cta mt-8 flex flex-wrap gap-4">
              <Link href="/shop" className="btn btn-primary">Shop the drop</Link>
              <Link href="/shop?category=oversized-tees" className="btn btn-ghost">Oversized tees</Link>
            </div>
          </div>
          <div className="relative flex justify-center" aria-hidden="true">
            <span className="hero-alpha grad-text select-none font-display text-[42vw] leading-none lg:text-[20rem]">α</span>
          </div>
        </div>
      </section>

      {/* ============ MARQUEE ============ */}
      <div className="marquee border-b border-line bg-ink py-3 text-white" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="font-mono text-xs tracking-[0.2em]">
              <span className="mr-12 text-alpha">α</span>{t}
            </span>
          ))}
        </div>
      </div>

      {/* ============ FEATURED ============ */}
      <Reveal className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div data-reveal className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-alpha">THE DROP</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Featured pieces</h2>
          </div>
          <Link href="/shop" className="hidden text-sm font-medium text-smoke hover:text-alpha sm:block">View all →</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} p={p} />)}
          {featured.length === 0 && (
            <p className="col-span-full text-sm text-smoke">Products load from Supabase — run the schema.sql seed to see the demo drop.</p>
          )}
        </div>
        <Link href="/shop" className="btn btn-ghost mt-10 w-full sm:hidden">View all products</Link>
      </Reveal>

      {/* ============ BRAND STORY ============ */}
      <section className="border-y border-line bg-cloud">
        <Reveal className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-3">
          {[
            ['240 GSM', 'Heavyweight fabric', 'Dense, structured cotton that holds its shape wash after wash. No see-through tees, ever.'],
            ['7 DAYS', 'Easy returns', 'Changed your mind or need a size swap? Raise a return within 7 days of delivery — no questions asked.'],
            ['100%', 'Secure payments', 'UPI, cards and net banking via Razorpay with full encryption. Your money moves safely.']
          ].map(([stat, title, copy]) => (
            <div key={title} data-reveal>
              <p className="grad-text font-display text-4xl">{stat}</p>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-smoke">{copy}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ============ CTA ============ */}
      <Reveal className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <p data-reveal className="grad-text mx-auto font-display text-6xl sm:text-7xl" aria-hidden="true">α</p>
        <h2 data-reveal className="mx-auto mt-4 max-w-xl font-display text-3xl sm:text-4xl">Join the Alpha side.</h2>
        <p data-reveal className="mx-auto mt-4 max-w-md text-smoke">New drops land every month. Limited runs — once a size sells out, it's gone.</p>
        <div data-reveal className="mt-8">
          <Link href="/shop" className="btn btn-accent">Start shopping</Link>
        </div>
      </Reveal>
    </>
  );
}
