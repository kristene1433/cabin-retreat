'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Users, Home, Menu, X } from 'lucide-react'
import { getAllProperties } from '@/lib/properties'

export default function BookingPage() {
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [message, setMessage] = useState('')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const properties = getAllProperties()

  const calculateTotal = () => {
    if (!selectedProperty) return 0
    const property = properties.find(p => p.id === selectedProperty)
    if (!property) return 0
    
    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))
    
    const accommodationFare = property.pricePerNight * nights
    const cleaningFee = 170
    const occupancyTax = Math.round(accommodationFare * 0.06 * 100) / 100
    
    return accommodationFare + cleaningFee + occupancyTax
  }

  const total = calculateTotal()

  return (
    <div className="min-h-screen bg-gray-50">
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
              <Link href="/#properties" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200">
                PROPERTY DETAILS
              </Link>
              <Link href="/#faq" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200">
                FAQ
              </Link>
              <Link href="/contact" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200">
                CONTACT
              </Link>
              <Link href="/booking" className="text-primary-600 font-medium text-sm tracking-wide">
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
                <Link href="/#properties" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200 text-left">
                  PROPERTY DETAILS
                </Link>
                <Link href="/#faq" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200 text-left">
                  FAQ
                </Link>
                <Link href="/contact" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200 text-left">
                  CONTACT
                </Link>
                <Link href="/booking" className="text-primary-600 font-medium text-sm tracking-wide text-left">
                  BOOK NOW
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      <div className="container-custom py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-dark-900 mb-4">Choose Your Retreat</h1>
            <p className="text-lg text-gray-600">Select your perfect mountain getaway</p>
          </div>

          {/* Property Selection */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {properties.map((property) => (
              <div
                key={property.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg border-2 transition-all duration-300 cursor-pointer ${
                  selectedProperty === property.id
                    ? 'border-primary-500 ring-2 ring-primary-200'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
                onClick={() => setSelectedProperty(property.id)}
              >
                <div className="relative h-80 lg:h-96">
                  <Image
                    src={property.image}
                    alt={property.alt}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {selectedProperty === property.id && (
                    <div className="absolute top-4 right-4 bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Selected
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                      <Home className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-xs text-primary-600 font-semibold">
                      <div>CABIN RETREAT</div>
                      <div>MOUNTAIN HOMES</div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-dark-900 mb-2">{property.name}</h3>
                  <p className="text-gray-600 mb-4">
                    {property.bedrooms} bed • {property.bathrooms} bath • {property.sqft} sq ft
                  </p>
                  <p className="text-gray-700 mb-4">{property.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-primary-600">
                      ${property.pricePerNight}/night
                    </div>
                    <div className="text-sm text-gray-500">
                      {property.amenities.slice(0, 3).join(' • ')}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Booking Form */}
          {selectedProperty && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-dark-900 mb-6">Complete Your Booking</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                      <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                      <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="1"
                        max="8"
                        value={guests}
                        onChange={(e) => setGuests(parseInt(e.target.value))}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                      <Users className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests (Optional)</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      placeholder="Any special requests or notes for your stay..."
                    />
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-dark-900 mb-4">Booking Summary</h3>
                  
                  {selectedProperty && (
                    <>
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Accommodation</span>
                          <span className="font-medium">${properties.find(p => p.id === selectedProperty)?.pricePerNight}/night</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Cleaning Fee</span>
                          <span className="font-medium">$170</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Occupancy Tax</span>
                          <span className="font-medium">6%</span>
                        </div>
                        <div className="border-t pt-3">
                          <div className="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span className="text-primary-600">${total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200">
                        Complete Booking
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
