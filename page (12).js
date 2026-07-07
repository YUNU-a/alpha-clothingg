@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --ink: #17181c;
  --smoke: #6b6f76;
  --cloud: #f6f6f5;
  --line: #e7e7e4;
  --alpha: #f97c1b;
  --alpha-dark: #d9640a;
  --grad-alpha: linear-gradient(160deg, #f97c1b 20%, #2b2d33 95%);
}

html { scroll-behavior: smooth; }
body {
  @apply bg-white text-ink font-body antialiased;
  text-rendering: optimizeLegibility;
}

h1, h2, h3 { text-wrap: balance; }
p { text-wrap: pretty; }

/* ---- Signature gradient text (the α treatment) ---- */
.grad-text {
  background: var(--grad-alpha);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* ---- Outline display text for hero ---- */
.outline-text {
  color: transparent;
  -webkit-text-stroke: 2px var(--ink);
}
@media (max-width: 640px) {
  .outline-text { -webkit-text-stroke-width: 1.5px; }
}

/* ---- Buttons ---- */
.btn {
  @apply inline-flex items-center justify-center gap-2 font-semibold tracking-wide
         px-7 py-3.5 rounded-full transition-all duration-200 select-none
         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alpha;
  min-height: 44px;
}
.btn-primary { @apply bg-ink text-white hover:bg-alpha; }
.btn-accent  { @apply bg-alpha text-white hover:bg-alpha-dark; }
.btn-ghost   { @apply border border-line bg-white hover:border-ink; }

/* ---- Marquee strip ---- */
.marquee { overflow: hidden; white-space: nowrap; }
.marquee-track { display: inline-flex; gap: 3rem; padding-right: 3rem; animation: marquee 22s linear infinite; will-change: transform; }
@keyframes marquee { to { transform: translateX(-50%); } }

/* ---- Card hover ---- */
.product-card img { transition: transform .6s cubic-bezier(.16,1,.3,1); }
.product-card:hover img { transform: scale(1.05); }

/* ---- Inputs ---- */
.input {
  @apply w-full rounded-xl border border-line bg-white px-4 py-3 text-ink
         placeholder:text-smoke/70 focus:border-alpha focus:outline-none focus:ring-2 focus:ring-alpha/20;
}
.label { @apply mb-1.5 block text-sm font-medium text-ink; }

/* ---- Prose for legal pages ---- */
.legal h1 { @apply font-display text-3xl sm:text-4xl mb-2; }
.legal h2 { @apply font-display text-xl mt-10 mb-3; }
.legal p, .legal li { @apply text-[15px] leading-7 text-smoke; }
.legal ul { @apply list-disc pl-5 space-y-1.5; }
.legal strong { @apply text-ink; }

/* ---- Reveal default: visible; GSAP only enhances ---- */
[data-reveal] { opacity: 1; }

/* ---- Reduced motion ---- */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .marquee-track { animation: none; }
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
