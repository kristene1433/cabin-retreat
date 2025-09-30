'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export default function About() {
  const aboutRef = useRef<HTMLDivElement>(null)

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

    if (aboutRef.current) {
      observer.observe(aboutRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="section-padding bg-primary-50">
      <div className="container-custom">
        <div 
          ref={aboutRef}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center fade-in"
        >
          {/* Text Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm text-gray-600 tracking-widest uppercase mb-2">
                WELCOME TO
              </h3>
              <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-primary-600 mb-2">
                CABIN RETREAT
              </h2>
              <h4 className="text-2xl lg:text-3xl font-semibold text-dark-900 mb-6">
                MOUNTAIN HOMES
              </h4>
              <div className="w-16 h-1 bg-primary-500 rounded-full" />
            </div>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                At Cabin Retreat, we don't just offer a place to stay – we provide exceptional hospitality. 
                With three unique properties, we take pride in offering the best in comfort and style. 
                Each home is designed with thoughtful attention to detail, ensuring you have everything 
                you need for a relaxing stay.
              </p>
              <p>
                Our properties, located in prime mountain locations, offer both privacy and proximity to 
                everything you want and need. Whether you're seeking a serene forest escape, a mountain 
                retreat, or a cozy lodge surrounded by natural beauty, you'll find it here. More than 
                just a rental, we deliver personal service that makes you feel at home from the moment 
                you arrive.
              </p>
              <p>
                Experience the difference – stay with us and discover true hospitality.
              </p>
            </div>

            <div className="pt-4">
              <p className="font-playfair text-xl text-primary-600 italic">
                Alex and Jordan,
              </p>
              <p className="text-sm text-gray-600 tracking-widest uppercase">
                HOMEOWNERS
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/pine-ridge-lodge-2.jpg"
                alt="Cabin interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
