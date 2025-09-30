'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

interface ContactProps {
  onBookNow: () => void
}

export default function Contact({ onBookNow }: ContactProps) {
  const contactRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (contactRef.current) {
      observer.observe(contactRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className="section-padding bg-primary-50">
      <div className="container-custom text-center">
        <div 
          ref={contactRef}
          className="fade-in"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-600 mb-8 tracking-wide">
            LOOKING FOR A BESPOKE PLACE TO STAY?
          </h2>
          <Link
            href="/booking"
            className="btn-primary text-lg px-8 py-4 inline-block"
          >
            BOOK YOUR STAY
          </Link>
        </div>
      </div>
    </section>
  )
}
