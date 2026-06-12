'use client';

import { useState, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/swiper-bundle.css';
import Image from 'next/image';
import Link from 'next/link';

const SLIDE_DELAY = 5500;

const slides = [
  {
    image: '/slide1.jpg',
    eyebrow: 'Featured Collection',
    title: "Zimbabwe's\nFinest Art",
    subtitle: 'Handcrafted with centuries of tradition by master artisans across the land.',
    cta: 'Shop Now',
    href: '/shop',
    accent: '#C4622D',
  },
  {
    image: '/slide2.jpg',
    eyebrow: 'Master Crafted',
    title: 'Authentic\nShona Sculptures',
    subtitle: 'Direct from master carvers in Harare — each piece a living story in stone.',
    cta: 'Explore Carvings',
    href: '/shop?category=carvings',
    accent: '#D4A017',
  },
  {
    image: '/slide3.png',
    eyebrow: 'Wearable Art',
    title: 'Traditional\nBeadwork',
    subtitle: 'Vibrant beadwork and textiles woven with colour, culture, and pride.',
    cta: 'Browse Collection',
    href: '/shop?category=necklaces',
    accent: '#2D5016',
  },
];

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const handleSlideChange = useCallback((swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex);
    setAnimKey((k) => k + 1);
  }, []);

  const current = slides[activeIndex];

  return (
    <section className="relative w-full h-[560px] md:h-[680px] overflow-hidden bg-dark">

      {/* ── Swiper (background images with fade) ── */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: SLIDE_DELAY, disableOnInteraction: false }}
        loop
        speed={1000}
        onSlideChange={handleSlideChange}
        className="absolute inset-0 w-full h-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={slide.image}>
            <div className="relative w-full h-full">
              <Image
                src={slide.image}
                alt={slide.eyebrow}
                fill
                className="object-cover"
                priority={i === 0}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ── Layered gradient overlays ── */}
      {/* Deep gradient from left so text is always readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/70 to-dark/10 z-10" />
      {/* Bottom vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent z-10" />

      {/* ── Decorative Zimbabwean chevron pattern ── */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 z-20"
        style={{ background: `linear-gradient(to bottom, transparent, ${current.accent}, transparent)` }}
      />
      <div
        className="absolute top-8 left-8 z-20 opacity-20 hidden md:block"
        style={{ color: current.accent }}
        aria-hidden
      >
        {/* Traditional geometric diamond pattern */}
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <rect x="40" y="2" width="26" height="26" transform="rotate(45 40 2)" stroke="currentColor" strokeWidth="1.5" />
          <rect x="40" y="20" width="18" height="18" transform="rotate(45 40 20)" stroke="currentColor" strokeWidth="1" />
          <rect x="40" y="35" width="10" height="10" transform="rotate(45 40 35)" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      {/* ── Slide content ── */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end md:justify-center pb-16 md:pb-0">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div key={animKey} className="max-w-xl">

            {/* Eyebrow label */}
            <div
              className="inline-flex items-center gap-2 mb-5 animate-[fadeSlideUp_0.5s_ease_forwards]"
              style={{ opacity: 0, animationDelay: '0.05s' } as React.CSSProperties}
            >
              <span
                className="w-6 h-px"
                style={{ backgroundColor: current.accent }}
              />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: current.accent }}>
                {current.eyebrow}
              </span>
            </div>

            {/* Main heading */}
            <h1
              className="text-5xl md:text-7xl font-black text-light leading-[1.05] mb-5 animate-[fadeSlideUp_0.55s_ease_forwards] whitespace-pre-line"
              style={{ opacity: 0, animationDelay: '0.15s' } as React.CSSProperties}
            >
              {current.title}
            </h1>

            {/* Subtitle */}
            <p
              className="text-light/70 text-base md:text-lg leading-relaxed mb-8 max-w-sm animate-[fadeSlideUp_0.55s_ease_forwards]"
              style={{ opacity: 0, animationDelay: '0.25s' } as React.CSSProperties}
            >
              {current.subtitle}
            </p>

            {/* CTA */}
            <div
              className="flex items-center gap-4 animate-[fadeSlideUp_0.55s_ease_forwards]"
              style={{ opacity: 0, animationDelay: '0.35s' } as React.CSSProperties}
            >
              <Link
                href={current.href}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg"
                style={{ backgroundColor: current.accent, color: '#FDF6EC' }}
              >
                {current.cta}
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
              <Link
                href="/shop"
                className="text-light/60 hover:text-light text-sm font-medium transition-colors underline underline-offset-4"
              >
                View all
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Slide counter + dots (bottom right) ── */}
      <div className="absolute bottom-8 right-8 z-30 flex flex-col items-end gap-3">
        {/* Slide number */}
        <div className="flex items-baseline gap-1.5">
          <span className="text-3xl font-black text-light/90 tabular-nums leading-none">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-light/30 text-sm font-light">
            / {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        {/* Vertical dot stack */}
        <div className="flex flex-col gap-1.5">
          {slides.map((_, i) => (
            <div
              key={i}
              className="transition-all duration-500 rounded-full"
              style={{
                width: i === activeIndex ? '3px' : '3px',
                height: i === activeIndex ? '24px' : '10px',
                backgroundColor: i === activeIndex ? current.accent : 'rgba(253,246,236,0.3)',
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Animated progress bar ── */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-light/10 z-30">
        <div
          key={`bar-${animKey}`}
          className="h-full animate-[progressBar_5.5s_linear_forwards]"
          style={{ backgroundColor: current.accent, width: '0%' } as React.CSSProperties}
        />
      </div>
    </section>
  );
}
