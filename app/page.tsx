'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Properties from '@/components/Properties'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import ContactModal from '@/components/ContactModal'
import ChatWidget from '@/components/ChatWidget'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <main className="min-h-screen">
      <Header onBookNow={openModal} />
      <Hero onBookNow={openModal} />
      <About />
      <Properties />
      <FAQ />
      <Footer />
      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
      <ChatWidget onClick={openModal} />
    </main>
  )
}
