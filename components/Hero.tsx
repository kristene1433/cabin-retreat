'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface HeroProps {
  onBookNow: () => void
}

export default function Hero({ onBookNow }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleParallax = () => {
      if (heroRef.current) {
        const scrolled = window.pageYOffset
        const rate = scrolled * -0.5
        heroRef.current.style.transform = `translateY(${rate}px)`
      }
    }

    window.addEventListener('scroll', handleParallax)
    return () => window.removeEventListener('scroll', handleParallax)
  }, [])

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div 
        ref={heroRef}
        className="absolute inset-0 w-full h-full"
      >
          <Image
            src="/images/hero-mountain.jpg"
            alt="Mountain cabin retreat"
            fill
            className="object-cover"
            priority
          />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-shadow leading-tight">
          FROM PEAK TO VALLEY...
          <br />
          CHOOSE YOUR ESCAPE
        </h2>
        <p className="text-lg md:text-xl mb-8 text-shadow-sm max-w-2xl mx-auto">
          Discover our mountain, forest, and lakeside properties.
        </p>
        <Link
          href="/booking"
          className="btn-secondary text-lg px-8 py-4 inline-block"
        >
          BOOK YOUR STAY
        </Link>
      </div>
    </section>
  )
}
