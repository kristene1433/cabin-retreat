'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Home } from 'lucide-react'
import { getAllProperties } from '@/lib/properties'

export default function Properties() {
  const propertiesRef = useRef<HTMLDivElement>(null)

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

    if (propertiesRef.current) {
      observer.observe(propertiesRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const properties = getAllProperties()

  return (
    <section id="properties" className="section-padding bg-dark-900 text-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            OUR PROPERTIES
          </h2>
          <div className="w-16 h-1 bg-primary-500 rounded-full mx-auto" />
        </div>

        <div 
          ref={propertiesRef}
          className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto"
        >
          {properties.length === 0 ? (
            <div className="col-span-2 text-center py-12">
              <p className="text-gray-400 text-lg">No properties available at the moment.</p>
            </div>
          ) : (
            properties.map((property, index) => (
              <div key={property.id} className="bg-white rounded-2xl overflow-hidden shadow-2xl border-2 border-primary-200">
                <Link
                  href={`/properties/${property.slug}`}
                  className="block"
                >
                {/* Property Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                        <Home className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-xs text-primary-600 font-semibold">
                        <div>CABIN RETREAT</div>
                        <div>MOUNTAIN HOMES</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {property.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {property.bedrooms} bed • {property.bathrooms} bath • {property.sqft} sq ft
                      </p>
                    </div>
                  </div>
                </div>

                {/* Property Image */}
                <div className="relative h-80 lg:h-96 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.alt}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute bottom-4 right-4 bg-white/90 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                    View Details →
                  </div>
                </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}