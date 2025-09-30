'use client'

import { useEffect, useRef } from 'react'
import { MapPin, Sofa, Wifi, Leaf, Home } from 'lucide-react'

export default function Features() {
  const featuresRef = useRef<HTMLDivElement>(null)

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

    if (featuresRef.current) {
      observer.observe(featuresRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: MapPin,
      title: 'Location, Location, Location',
      description: 'Enough said!',
    },
    {
      icon: Sofa,
      title: 'Comfort & Style',
      description: 'Well designed, comfy, with a bit of rustic charm.',
    },
    {
      icon: Wifi,
      title: 'Extras',
      description: 'You need it? We got it! Check our listings for a complete list of what we provide.',
    },
    {
      icon: Leaf,
      title: 'Sustainable',
      description: 'Earth friendly and people friendly products.',
    },
    {
      icon: Home,
      title: 'Hospitality',
      description: 'Happy guests make happy hosts!',
    },
  ]

  return (
    <section id="features" className="section-padding bg-dark-900 text-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            WHAT YOU CAN EXPECT
          </h2>
          <div className="w-16 h-1 bg-primary-500 rounded-full mx-auto mb-8" />
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We are committed to providing our guests with a stress free and enjoyable experience. 
            We are confident you will find everything you need to make your stay with us a pleasure.
          </p>
        </div>

        <div 
          ref={featuresRef}
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div
                key={feature.title}
                className={`bg-primary-50 p-6 rounded-2xl text-center card-hover fade-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-dark-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
