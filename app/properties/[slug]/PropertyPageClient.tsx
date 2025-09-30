'use client'

import { useState } from 'react'
import PropertyDetail from '@/components/PropertyDetail'
import ContactModal from '@/components/ContactModal'
import ChatWidget from '@/components/ChatWidget'
import { Property } from '@/lib/properties'

interface PropertyPageClientProps {
  property: Property
}

export default function PropertyPageClient({ property }: PropertyPageClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <main className="min-h-screen">
      <PropertyDetail 
        property={property} 
        onBookNow={openModal}
      />
      <ContactModal 
        isOpen={isModalOpen} 
        onClose={closeModal}
      />
      <ChatWidget onClick={openModal} />
    </main>
  )
}
