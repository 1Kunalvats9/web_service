import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const HumanoidSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  // More responsive timing function with shorter duration
  const cardStyle = {
    height: '60vh',
    maxHeight: '600px',
    borderRadius: '20px',
    transition: 'transform 0.5s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
    willChange: 'transform, opacity'
  };

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    if (!sectionRef.current || !card1Ref.current || !card2Ref.current || !card3Ref.current) return;

    // Set initial states for a clean entry
    gsap.set(card1Ref.current, { y: 160, opacity: 0, scale: 0.98 });
    gsap.set(card2Ref.current, { y: 240, opacity: 0, scale: 0.985 });
    gsap.set(card3Ref.current, { y: 320, opacity: 0, scale: 1 });

    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=250%",
        scrub: true,
        pin: true,
        anticipatePin: 1
      }
    });

    // Card 1 comes in and settles near top of stack
    tl.to(card1Ref.current, { y: 40, opacity: 1, duration: 0.6 }, 0);

    // Card 2 then slides up underneath slightly lower than card 1
    tl.to(card2Ref.current, { y: 100, opacity: 1, duration: 0.6 }, ">+=0.15");

    // Card 3 slides up and settles below card 2
    tl.to(card3Ref.current, { y: 160, opacity: 1, duration: 0.6 }, ">+=0.15");

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  // GSAP controls visibility/position; keep z-index stacking by order

  return (
    <div 
      ref={sectionRef} 
      className="relative"
    >
      <section className="w-full h-screen py-10 md:py-16 overflow-hidden bg-white" id="why-humanoid">
        <div className="container px-6 lg:px-8 mx-auto h-full flex flex-col">
          <div className="mb-2 md:mb-3">
            <div className="flex items-center gap-4 mb-2 md:mb-2 pt-8 sm:pt-6 md:pt-4">
              <div className="pulse-chip opacity-0 animate-fade-in" style={{
                animationDelay: "0.1s"
              }}>
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-pulse-500 text-white mr-2">02</span>
                <span>Humanoid</span>
              </div>
            </div>
            
            <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-1 md:mb-2">
              Why Humanoid
            </h2>
          </div>
          
          <div ref={cardsContainerRef} className="relative flex-1 perspective-1000">
            {/* First Card */}
            <div 
              ref={card1Ref}
              className={`absolute inset-0 overflow-hidden shadow-xl`} 
              style={{
                ...cardStyle,
                zIndex: 10,
                transform: `translateY(0px) scale(1)`
              }}
            >
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage:
                    `radial-gradient(60% 100% at 10% 10%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.0) 60%),` +
                    `radial-gradient(60% 100% at 90% 20%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.0) 55%),` +
                    `conic-gradient(from 180deg at 50% 50%, rgba(255,255,255,0.06), rgba(0,0,0,0.00) 60%, rgba(255,255,255,0.06)),` +
                    `linear-gradient(125deg, #FDE68A 0%, #FDBA74 35%, #FB923C 70%, #F59E0B 100%)`,
                  backgroundBlendMode: 'screen, screen, overlay, normal'
                }}
              ></div>
              <div
                className="absolute inset-0 z-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    `radial-gradient(2px 2px at 10% 10%, #000 50%, transparent 51%),` +
                    `radial-gradient(2px 2px at 50% 30%, #000 50%, transparent 51%),` +
                    `radial-gradient(2px 2px at 80% 70%, #000 50%, transparent 51%)`,
                  backgroundSize: '20px 20px'
                }}
              ></div>
              
              <div className="absolute top-4 right-4 z-20">
                <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white">
                  <span className="text-sm font-medium">Websites that perform</span>
                </div>
              </div>
              
              <div className="relative z-10 p-5 sm:p-6 md:p-8 h-full flex items-center">
                <div className="max-w-lg">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-display text-white font-bold leading-tight mb-4">
                    Launch a high‑converting website that loads fast and ranks
                  </h3>
                  <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-4">
                    Go from idea to live in weeks, not months. SEO‑ready, mobile‑first, and optimized for conversions so you get more leads and sales.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-white text-sm">Website Development</span>
                    <span className="px-3 py-1 rounded-full bg-white/15 text-white text-sm">Performance & SEO</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Second Card */}
            <div 
              ref={card2Ref}
              className={`absolute inset-0 overflow-hidden shadow-xl`} 
              style={{
                ...cardStyle,
                zIndex: 20,
                transform: `translateY(0px) scale(1)`
              }}
            >
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage:
                    `radial-gradient(60% 100% at 20% 20%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.0) 60%),` +
                    `radial-gradient(50% 80% at 80% 10%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.0) 55%),` +
                    `conic-gradient(from 90deg at 50% 50%, rgba(255,255,255,0.06), rgba(0,0,0,0.00) 60%, rgba(255,255,255,0.06)),` +
                    `linear-gradient(125deg, #FFF59E 0%, #FDE68A 28%, #FBBF24 55%, #F59E0B 78%, #EA580C 100%)`,
                  backgroundBlendMode: 'screen, screen, overlay, normal'
                }}
              ></div>
              <div
                className="absolute inset-0 z-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    `linear-gradient(90deg, rgba(255,255,255,0.10) 1px, transparent 1px),` +
                    `linear-gradient(0deg, rgba(255,255,255,0.10) 1px, transparent 1px)`,
                  backgroundSize: '28px 28px'
                }}
              ></div>
              
              <div className="absolute top-4 right-4 z-20">
                <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white">
                  <span className="text-sm font-medium">Grow demand</span>
                </div>
              </div>
              
              <div className="relative z-10 p-5 sm:p-6 md:p-8 h-full flex items-center">
                <div className="max-w-lg">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-display text-white font-bold leading-tight mb-4">
                    2–5× ROI with data‑driven digital marketing and paid ads
                  </h3>
                  <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-4">
                    We plan, launch, and optimize campaigns that find your ideal customers, reduce CPA, and scale what works.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-white text-sm">Digital Marketing</span>
                    <span className="px-3 py-1 rounded-full bg-white/15 text-white text-sm">Meta & Google Ads</span>
                    <span className="px-3 py-1 rounded-full bg-white/15 text-white text-sm">Analytics & CRO</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Third Card */}
            <div 
              ref={card3Ref}
              className={`absolute inset-0 overflow-hidden shadow-xl`} 
              style={{
                ...cardStyle,
                zIndex: 30,
                transform: `translateY(0px) scale(1)`
              }}
            >
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage:
                    `radial-gradient(60% 100% at 15% 15%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.0) 60%),` +
                    `radial-gradient(50% 80% at 85% 25%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.0) 55%),` +
                    `conic-gradient(from 45deg at 50% 50%, rgba(255,255,255,0.06), rgba(0,0,0,0.00) 60%, rgba(255,255,255,0.06)),` +
                    `linear-gradient(125deg, #FFE08A 0%, #FCD34D 25%, #F59E0B 55%, #D97706 80%, #B45309 100%)`,
                  backgroundBlendMode: 'screen, screen, overlay, normal'
                }}
              ></div>
              <div
                className="absolute inset-0 z-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    `linear-gradient(135deg, rgba(255,255,255,0.12) 8%, rgba(255,255,255,0.0) 8%),` +
                    `linear-gradient(315deg, rgba(255,255,255,0.10) 10%, rgba(255,255,255,0.0) 10%)`,
                  backgroundSize: '22px 22px, 18px 18px',
                  backgroundBlendMode: 'overlay'
                }}
              ></div>
              
              <div className="absolute top-4 right-4 z-20">
                <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white">
                  <span className="text-sm font-medium">Create demand</span>
                </div>
              </div>
              
              <div className="relative z-10 p-5 sm:p-6 md:p-8 h-full flex items-center">
                <div className="max-w-lg">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-display text-white font-bold leading-tight mb-4">
                    Turn scrollers into customers with thumb‑stopping videos
                  </h3>
                  <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-4">
                    Story‑driven edits, platform‑native formats, and hooks that keep people watching. Your brand, unmistakable.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-white text-sm">Video Editing</span>
                    <span className="px-3 py-1 rounded-full bg-white/15 text-white text-sm">UGC & Shorts</span>
                    <span className="px-3 py-1 rounded-full bg-white/15 text-white text-sm">Brand Story</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HumanoidSection;