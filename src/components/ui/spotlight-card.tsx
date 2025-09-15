"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { ReactNode, useRef, useState, useEffect } from "react"

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
  spotlightColor?: string
  spotlightSize?: number
  spotlightOpacity?: number
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(255, 215, 0, 0.1)",
  spotlightSize = 200,
  spotlightOpacity = 0.3,
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null)
  const [isFocused, setIsFocused] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)
  const [cardHeight, setCardHeight] = useState(0)

  // Update card height when content changes (for expanded FAQ cards)
  useEffect(() => {
    const updateHeight = () => {
      if (divRef.current) {
        setCardHeight(divRef.current.offsetHeight)
      }
    }
    
    updateHeight()
    
    // Use ResizeObserver to detect content changes
    const resizeObserver = new ResizeObserver(updateHeight)
    if (divRef.current) {
      resizeObserver.observe(divRef.current)
    }
    
    return () => {
      resizeObserver.disconnect()
    }
  }, [children])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || isFocused) return

    const rect = divRef.current.getBoundingClientRect()
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const handleMouseLeave = () => {
    setOpacity(0)
    setIsFocused(false)
  }

  const handleMouseEnter = () => {
    setOpacity(1)
  }

  const handleFocus = () => {
    setIsFocused(true)
    setOpacity(1)
  }

  const handleBlur = () => {
    setIsFocused(false)
    setOpacity(0)
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cn(
        "relative overflow-hidden rounded-2xl border bg-white/50 backdrop-blur-sm",
        className
      )}
      {...props}
    >
      {/* Spotlight effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(${spotlightSize}px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
          minHeight: cardHeight > 0 ? `${cardHeight}px` : '100%',
        }}
      />
      
      {/* Content */}
      <div className="relative">
        {children}
      </div>
    </div>
  )
}
