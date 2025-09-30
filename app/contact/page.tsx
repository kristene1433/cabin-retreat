'use client'

import { useState } from 'react'
import { ArrowLeft, MapPin, Phone, Mail, Clock, Home, Menu, X } from 'lucide-react'
import Link from 'next/link'

export default function ContactPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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
              <Link href="/contact" className="text-primary-600 font-medium text-sm tracking-wide">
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
                <Link href="/#properties" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200 text-left">
                  PROPERTY DETAILS
                </Link>
                <Link href="/#faq" className="text-dark-900 hover:text-primary-500 font-medium text-sm tracking-wide transition-colors duration-200 text-left">
                  FAQ
                </Link>
                <Link href="/contact" className="text-primary-600 font-medium text-sm tracking-wide text-left">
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

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-dark-900 mb-4">Contact Us</h1>
            <p className="text-lg text-gray-600">
              Get in touch with our team for any questions or assistance
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-dark-900 mb-6">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="(123) 456-7890"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option>General Inquiry</option>
                    <option>Booking Question</option>
                    <option>Property Information</option>
                    <option>Technical Support</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white px-6 py-4 rounded-lg font-semibold transition-colors duration-200"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-dark-900 mb-6">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-primary-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-1">Address</h4>
                      <p className="text-gray-600">
                        1234 Mountain View Drive<br />
                        Aspen, CO 81611
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <Phone className="w-6 h-6 text-primary-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-1">Phone</h4>
                      <a href="tel:+1234567890" className="text-gray-600 hover:text-primary-600 transition-colors">
                        (123) 456-7890
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <Mail className="w-6 h-6 text-primary-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-1">Email</h4>
                      <a href="mailto:info@cabinretreat.com" className="text-gray-600 hover:text-primary-600 transition-colors">
                        info@cabinretreat.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-primary-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-dark-900 mb-1">Business Hours</h4>
                      <p className="text-gray-600">
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 4:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-dark-900 mb-4">Quick Response</h3>
                <p className="text-gray-700">
                  We typically respond to all inquiries within 24 hours. For urgent matters, 
                  please call us directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
