'use client'

import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-serif font-bold text-primary">Luxe Interiors</h1>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="text-gray-700 hover:text-secondary transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-secondary transition-colors">About</a>
              <a href="#services" className="text-gray-700 hover:text-secondary transition-colors">Services</a>
              <a href="#portfolio" className="text-gray-700 hover:text-secondary transition-colors">Portfolio</a>
              <a href="#testimonials" className="text-gray-700 hover:text-secondary transition-colors">Testimonials</a>
              <a href="#contact" className="btn-primary">Contact</a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-secondary"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-secondary">Home</a>
            <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-secondary">About</a>
            <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-secondary">Services</a>
            <a href="#portfolio" className="block px-3 py-2 text-gray-700 hover:text-secondary">Portfolio</a>
            <a href="#testimonials" className="block px-3 py-2 text-gray-700 hover:text-secondary">Testimonials</a>
            <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-secondary">Contact</a>
          </div>
        </div>
      )}
    </nav>
  )
}
