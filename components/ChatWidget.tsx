'use client'

import { MessageCircle } from 'lucide-react'

interface ChatWidgetProps {
  onClick: () => void
}

export default function ChatWidget({ onClick }: ChatWidgetProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 w-14 h-14 bg-dark-900 text-white rounded-full shadow-lg hover:bg-dark-700 hover:scale-110 transition-all duration-300 flex items-center justify-center z-40"
      aria-label="Open contact form"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  )
}
