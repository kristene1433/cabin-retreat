'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, MapPin, Bed, Bath, Square, Wifi, Car, Utensils, Mountain, Trees, Coffee, Waves, Home, Menu, X } from 'lucide-react'
import { Property } from '@/lib/properties'

interface PropertyDetailProps {
  property: Property
  onBookNow: () => void
}

const amenityIcons: { [key: string]: any } = {
  'WiFi': Wifi,
  'Hot Tub': Waves,
  'Fireplace': Coffee,
  'Full Kitchen': Utensils,
  'Mountain Views': Mountain,
  'Hiking Trails': Trees,
  'Parking': Car,
  'Pet Friendly': Trees,
  'Forest Views': Trees,
  'Hiking Access': Trees,
  'Deck': Square,
  'BBQ Grill': Utensils,
}

export default function PropertyDetail({ property, onBookNow }: PropertyDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-primary-50">
      {/* Header with Navigation */}
      <header className="bg-white shadow-sm">
        <div className="container-custom px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-playfair text-2xl font-bold text-dark-900">
                  CABIN RETREAT
                </h1>
                <p className="text-sm text-gray-600 tracking-wider">
                  MOUNTAIN HOMES
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/#home" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200">
                HOME
              </Link>
              <Link href="/#about" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200">
                ABOUT US
              </Link>
              <Link href="/#properties" className="text-primary-600 font-medium text-sm tracking-wide">
                PROPERTY DETAILS
              </Link>
              <Link href="/#faq" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200">
                FAQ
              </Link>
              <Link href="/contact" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200">
                CONTACT
              </Link>
              <Link href="/booking" className="btn-primary text-sm">
                BOOK NOW
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-dark-900" />
              ) : (
                <Menu className="w-6 h-6 text-dark-900" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
              <nav className="flex flex-col space-y-4 pt-4">
                <Link href="/#home" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200 text-left">
                  HOME
                </Link>
                <Link href="/#about" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200 text-left">
                  ABOUT US
                </Link>
                <Link href="/#properties" className="text-primary-600 font-medium text-sm tracking-wide text-left">
                  PROPERTY DETAILS
                </Link>
                <Link href="/#faq" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200 text-left">
                  FAQ
                </Link>
                <Link href="/contact" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200 text-left">
                  CONTACT
                </Link>
                <Link href="/booking" className="btn-primary text-sm w-full mt-4 block text-center">
                  BOOK NOW
                </Link>
              </nav>
            </div>
          )}

        </div>
      </header>

      {/* Hero Section */}
      <div className="relative h-[60vh] lg:h-[70vh] min-h-[400px] max-h-[800px]">
        <Image
          src={property.images[selectedImageIndex]}
          alt={property.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl lg:text-5xl font-bold mb-2">{property.name}</h1>
          <p className="text-lg lg:text-xl">{property.description}</p>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="bg-white py-8">
        <div className="container-custom px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {property.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`relative h-32 md:h-40 lg:h-48 rounded-xl overflow-hidden transition-all duration-300 shadow-lg ${
                  selectedImageIndex === index 
                    ? 'ring-4 ring-primary-500 scale-105 shadow-2xl' 
                    : 'hover:scale-105 hover:shadow-xl'
                }`}
              >
                <Image
                  src={image}
                  alt={`${property.name} view ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                />
                <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Property Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Basic Info */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-dark-900 mb-6">Property Details</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3">
                  <Bed className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-600">Bedrooms</p>
                    <p className="text-lg font-semibold">{property.bedrooms}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Bath className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-600">Bathrooms</p>
                    <p className="text-lg font-semibold">{property.bathrooms}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Square className="w-6 h-6 text-primary-500" />
                  <div>
                    <p className="text-sm text-gray-600">Square Feet</p>
                    <p className="text-lg font-semibold">{property.sqft.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-dark-900 mb-4 flex items-center">
                <MapPin className="w-5 h-5 text-primary-500 mr-2" />
                Location
              </h3>
              <p className="text-gray-700">
                {property.address}<br />
                {property.city}, {property.state} {property.zip}
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-dark-900 mb-6">Amenities</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {property.amenities.map((amenity) => {
                  const IconComponent = amenityIcons[amenity] || Square
                  return (
                    <div key={amenity} className="flex items-center space-x-3">
                      <IconComponent className="w-5 h-5 text-primary-500" />
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-dark-900 mb-6">What Makes This Special</h3>
              <div className="space-y-6">
                {property.features.map((feature, index) => (
                  <div key={index}>
                    <h4 className="text-lg font-semibold text-dark-900 mb-2">{feature.title}</h4>
                    <p className="text-gray-700">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-8 shadow-lg sticky top-8">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  ${property.pricePerNight}
                </div>
                <p className="text-gray-600">per night</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Cleaning fee</span>
                  <span className="font-semibold">$50</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Service fee</span>
                  <span className="font-semibold">$25</span>
                </div>
                <div className="flex justify-between py-2 text-lg font-bold">
                  <span>Total</span>
                  <span>${property.pricePerNight + 75}</span>
                </div>
              </div>

              <Link
                href="/booking"
                className="w-full btn-primary text-lg py-4 block text-center"
              >
                Book Now
              </Link>

              <p className="text-center text-sm text-gray-600 mt-4">
                Free cancellation up to 24 hours before check-in
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
