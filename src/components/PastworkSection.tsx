"use client"

import React, { useMemo, useRef } from 'react'
import gsap from "gsap"
import { ScrollTrigger } from 'gsap/all'
import {useGSAP} from "@gsap/react"

export type PastworkItem = {
  title: string
  image: string
}

interface PastworkSectionProps {
  items?: PastworkItem[]
  className?: string
}

export const demoPastworkItems: PastworkItem[] = [
  {
    title: 'Ecommerce Redesign — Luxe Essentials',
    image: '/modern-grid-layout-2.png',
  },
  {
    title: 'Analytics Dashboard — Quantum Metrics',
    image: '/bg.png',
  },
  {
    title: 'Portfolio Microsite — Aurora Studio',
    image: '/window.svg',
  },
]

const PastworkSection: React.FC<PastworkSectionProps> = ({ items, className }) => {
  const containerRef = useRef<HTMLDivElement | null>(null)

  const safeItems = useMemo(() => (items && items.length > 0 ? items.filter(Boolean) : demoPastworkItems), [items])

  useGSAP(() => {
    if (!containerRef.current || safeItems.length === 0) return
    gsap.registerPlugin(ScrollTrigger)

    const section = containerRef.current
    const slides = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-slide]'))
    const titles = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-title]'))
    const revealOverlay = section.querySelector('[data-reveal-overlay]') as HTMLElement | null
    const revealSquare = section.querySelector('[data-reveal-square]') as HTMLElement | null

    // Initial states
    gsap.set(slides, { opacity: 0, scale: 1.15, yPercent: 8, force3D: true, willChange: 'transform, opacity' })
    gsap.set(slides[0], { opacity: 1, scale: 1.0, yPercent: 0, force3D: true })
    gsap.set(titles, { opacity: 0, x: -60, filter: 'blur(6px)' })
    if (titles[0]) gsap.set(titles[0], { opacity: 1, x: 0, filter: 'blur(0px)' })

    // One-time reveal when section approaches viewport
    if (revealOverlay && revealSquare) {
      gsap.set(revealSquare, { scale: 0.6, opacity: 1 })
      gsap.set(revealOverlay, { opacity: 1, pointerEvents: 'none' })

      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          once: true,
        },
      })
      intro
        .to(revealSquare, { scale: 6, duration: 1.2, ease: 'expo.out' }, 0)
        .to(revealOverlay, { opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.2)
        .set(revealOverlay, { display: 'none' })
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: {
        trigger: section,
        start: 'bottom bottom',
        end: '+=' + Math.max(1, slides.length) * 100 + '%',
        pin: true,
        pinType:"fixed",
        scrub: 1,
        snap: slides.length > 1 ? { snapTo: 1 / (slides.length - 1), duration: { min: 0.2, max: 0.6 }, ease: 'power1.inOut' } : undefined,
      },
    })

    slides.forEach((_, i) => {
      if (i === 0) return
      const prevSlide = slides[i - 1]
      const prevTitle = titles[i - 1]
      const currentSlide = slides[i]
      const currentTitle = titles[i]

      // Transition to next slide
      tl.to(prevSlide, { opacity: 0, scale: 1.02, duration: 0.9, ease: 'power2.in', force3D: true }, ">-0.1")
        .fromTo(
          currentSlide,
          { opacity: 0, scale: 1.15, yPercent: 8 },
          { opacity: 1, scale: 1.0, yPercent: 0, duration: 1.4, ease: 'expo.out', force3D: true },
          "<0.0"
        )

      // Title out then in
      if (prevTitle) {
        tl.to(prevTitle, { opacity: 0, x: 20, duration: 0.5, ease: 'power2.in' }, "<0.2")
      }
      if (currentTitle) {
        tl.fromTo(
          currentTitle,
          { opacity: 0, x: -60, filter: 'blur(6px)' },
          { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.9, ease: 'expo.out' },
          "<0.05"
        )
      }
    })

    return () => {
      tl.kill()
    }
  }, [safeItems])

  return (
    <section
      ref={containerRef}
      className={[
        'relative w-full overflow-hidden bg-black',
        'min-h-[110vh] h-[110dvh]',
        'before:absolute before:inset-0 before:pointer-events-none before:bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.15),rgba(0,0,0,0.6))]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Intro reveal overlay */}
      <div
        data-reveal-overlay
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black"
        aria-hidden
      >
        <div
          data-reveal-square
          className="h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64 bg-black rounded-md shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
          style={{ willChange: 'transform, opacity' }}
        />
      </div>

      {/* Slides */}
      {safeItems.map((item, index) => (
        <div
          key={index}
          data-slide
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${item.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Optional luxe gradient overlay per slide */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />
        </div>
      ))}

      {/* Title overlay bottom-right */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-6 sm:p-10">
        {safeItems.map((item, index) => (
          <h3
            key={index}
            data-title
            className="absolute right-0 bottom-20 sm:bottom-12 mr-2 sm:mr-4 max-w-[45vw] text-right text-white font-semibold tracking-tight text-2xl sm:text-4xl md:text-5xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
            style={{
              textShadow: '0 6px 30px rgba(0,0,0,0.35)',
              willChange: 'transform, opacity',
            }}
          >
            {item.title}
          </h3>
        ))}
      </div>
    </section>
  )
}

export default PastworkSection
