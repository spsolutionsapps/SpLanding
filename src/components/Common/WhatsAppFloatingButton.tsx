'use client'
import React from 'react'
import { Icon } from '@iconify/react'

export default function WhatsAppFloatingButton() {
  return (
    <a
      href="https://wa.me/5491125657495"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20ba5a] hover:scale-110 active:scale-95 transition-all duration-300 group"
      aria-label="Hablemos por WhatsApp"
    >
      <Icon icon="mdi:whatsapp" className="w-8 h-8 transition-transform duration-300 group-hover:rotate-12" />
    </a>
  )
}
