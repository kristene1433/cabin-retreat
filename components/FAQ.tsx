'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [showAll, setShowAll] = useState(false)

  const faqs = [
    {
      question: "What's included in my stay?",
      answer: "All our cabins come fully equipped with linens, towels, kitchen essentials, WiFi, and basic toiletries. Each property includes a detailed list of amenities in the property description. We also provide a welcome guide with local recommendations and emergency contacts."
    },
    {
      question: "What is your cancellation policy?",
      answer: "We offer free cancellation up to 24 hours before your check-in date. For cancellations within 24 hours, we provide a 50% refund. In case of weather emergencies or extenuating circumstances, we work with guests on a case-by-case basis to find the best solution."
    },
    {
      question: "Are pets allowed?",
      answer: "Yes! Both of our properties are pet-friendly. We welcome well-behaved dogs and cats. There's a small pet fee of $25 per pet per stay. Please let us know about your furry friends when booking so we can prepare accordingly."
    },
    {
      question: "What time is check-in and check-out?",
      answer: "Check-in is at 4:00 PM and check-out is at 11:00 AM. We offer flexible check-in/out times when possible - just let us know your needs when booking. Early check-in or late check-out may be available for an additional fee depending on availability."
    },
    {
      question: "Is there WiFi and cell service?",
      answer: "Yes, both properties have high-speed WiFi. Cell service varies by carrier - Verizon and AT&T typically have good coverage, while T-Mobile may have spotty service in some areas. We provide WiFi calling as a backup option."
    },
    {
      question: "What should I bring?",
      answer: "We provide most essentials, but we recommend bringing personal items, any special dietary foods, and outdoor gear for hiking or activities. Each cabin has a detailed packing list in the welcome guide. Don't forget your camera for the amazing mountain views!"
    },
    {
      question: "Are there grocery stores nearby?",
      answer: "Yes! There are several grocery stores within 15-30 minutes of both properties. The nearest town has a full-service grocery store, pharmacy, and local shops. We also provide a list of our favorite local restaurants and markets in your welcome guide."
    },
    {
      question: "What activities are available nearby?",
      answer: "Our properties are surrounded by hiking trails, fishing spots, and scenic overlooks. Popular activities include hiking, fishing, wildlife viewing, photography, and simply relaxing in nature. We provide detailed activity guides and trail maps for each property."
    },
    {
      question: "Is there parking available?",
      answer: "Yes, each property has dedicated parking for 2-3 vehicles. Parking is free and located close to the cabin entrance. We can accommodate additional vehicles with advance notice - just let us know when booking."
    },
    {
      question: "What if I have an emergency?",
      answer: "We provide 24/7 emergency contact information and have local contacts who can assist with urgent issues. Each property has a first aid kit and emergency supplies. For medical emergencies, call 911. We're always available to help ensure your stay is safe and enjoyable."
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-dark-900">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <div className="w-16 h-1 bg-primary-500 rounded-full mx-auto mb-8" />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to know about your mountain retreat experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {(showAll ? faqs : faqs.slice(0, 3)).map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="text-lg font-semibold text-dark-900 pr-4">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-primary-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {faqs.length > 3 && (
            <div className="text-center mt-8">
              <button
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                <span>{showAll ? 'Show Less' : `Show More (${faqs.length - 3} more questions)`}</span>
                {showAll ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
