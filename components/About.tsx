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
                Welcome to Cabin Retreat, where mountain living meets modern comfort. We're passionate 
                about creating unforgettable experiences in some of the most beautiful locations nature 
                has to offer. Each of our handpicked properties is designed to be your perfect escape 
                from the everyday.
              </p>
              <p>
                From cozy forest hideaways to expansive lodges with panoramic mountain views, we've 
                curated a collection of unique retreats that celebrate the natural beauty of the 
                mountains. Every cabin is fully equipped with modern amenities while maintaining 
                the rustic charm that makes mountain living so special.
              </p>
              <p>
                We believe in the power of nature to restore, inspire, and create lasting memories. 
                Whether you're planning a romantic getaway, a family adventure, or a solo retreat, 
                we're here to help you find your perfect mountain home away from home.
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
