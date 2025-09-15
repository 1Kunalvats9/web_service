"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

interface BrandLoaderProps {
  onComplete: () => void
}

export default function BrandLoader({ onComplete }: BrandLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const brandRef = useRef<HTMLDivElement>(null)
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    const brand = brandRef.current
    const letters = letterRefs.current

    if (!container || !brand || letters.length === 0) return

    // Set initial states
    gsap.set(letters, {
      y: 120,
      opacity: 0,
      rotationX: 90,
      rotationY: 15,
      transformOrigin: "50% 50% -50px",
      filter: "blur(10px)"
    })

    gsap.set(brand, {
      scale: 0.6,
      opacity: 0,
      filter: "blur(20px)"
    })

    // Create timeline
    const tl = gsap.timeline({
      onComplete: () => {
        // Add subtle breathing animation
        gsap.to(letters, {
          scale: 1.02,
          duration: 2,
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.1
        })
        
        // Start exit animation after a brief pause
        setTimeout(() => {
          exitAnimation()
        }, 2000)
      }
    })

    // Entry animation with more sophisticated easing
    tl.to(brand, {
      scale: 1,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.8,
      ease: "power4.out"
    })
    .to(letters, {
      y: 0,
      opacity: 1,
      rotationX: 0,
      rotationY: 0,
      filter: "blur(0px)",
      duration: 2,
      stagger: 0.12,
      ease: "power4.out"
    }, "-=1.2")

    const exitAnimation = () => {
      const exitTl = gsap.timeline({
        onComplete: () => {
          setIsVisible(false)
          onComplete()
        }
      })

      // Kill the breathing animation
      gsap.killTweensOf(letters)

      exitTl.to(letters, {
        y: -80,
        opacity: 0,
        rotationX: -90,
        rotationY: -15,
        scale: 0.8,
        filter: "blur(15px)",
        duration: 1.5,
        stagger: 0.08,
        ease: "power4.in"
      })
      .to(brand, {
        scale: 1.2,
        opacity: 0,
        filter: "blur(25px)",
        duration: 1.8,
        ease: "power4.in"
      }, "-=1.0")
      .to(container, {
        opacity: 0,
        scale: 1.05,
        duration: 1.5,
        ease: "power3.inOut"
      }, "-=0.8")
    }

    return () => {
      tl.kill()
    }
  }, [onComplete])

  if (!isVisible) return null

  const brandName = "AGENCY"
  const letters = brandName.split("")

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 h-1 w-1 bg-white/30 rounded-full animate-pulse" />
        <div className="absolute top-3/4 right-1/3 h-1 w-1 bg-white/20 rounded-full animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/4 h-1 w-1 bg-white/25 rounded-full animate-pulse delay-2000" />
        <div className="absolute bottom-1/4 left-1/3 h-1 w-1 bg-white/15 rounded-full animate-pulse delay-500" />
      </div>

      <div
        ref={brandRef}
        className="relative px-4 sm:px-6 md:px-8"
      >
        <div className="flex flex-wrap justify-center gap-1 sm:gap-2">
          {letters.map((letter, index) => (
            <span
              key={index}
              ref={(el) => {
                letterRefs.current[index] = el
              }}
              className="inline-block text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extralight tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] text-white"
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d",
                textShadow: "0 0 30px rgba(255,255,255,0.3)"
              }}
            >
              {letter}
            </span>
          ))}
        </div>
        
        {/* Enhanced glow effects */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/30 via-white/20 to-white/30 blur-xl sm:blur-2xl scale-110 sm:scale-125" />
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-white/10 via-white/5 to-white/10 blur-2xl sm:blur-3xl scale-125 sm:scale-150" />
        
        {/* Subtle border glow */}
        <div className="absolute -inset-2 sm:-inset-4 border border-white/10 rounded-lg blur-sm" />
      </div>
    </div>
  )
}
