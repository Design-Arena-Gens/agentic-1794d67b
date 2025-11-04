'use client'

import { useState } from 'react'

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      title: 'Modern Penthouse',
      category: 'residential',
      description: 'Luxurious penthouse with minimalist design and stunning city views',
      color: 'from-blue-100 to-blue-200',
    },
    {
      title: 'Boutique Hotel',
      category: 'commercial',
      description: 'Elegant hotel lobby with contemporary European aesthetics',
      color: 'from-purple-100 to-purple-200',
    },
    {
      title: 'Family Home',
      category: 'residential',
      description: 'Warm and inviting family space with custom built-ins',
      color: 'from-green-100 to-green-200',
    },
    {
      title: 'Tech Startup Office',
      category: 'commercial',
      description: 'Dynamic workspace designed for creativity and collaboration',
      color: 'from-orange-100 to-orange-200',
    },
    {
      title: 'Coastal Villa',
      category: 'residential',
      description: 'Mediterranean-inspired retreat with ocean-view terraces',
      color: 'from-cyan-100 to-cyan-200',
    },
    {
      title: 'Restaurant & Bar',
      category: 'commercial',
      description: 'Sophisticated dining experience with mood lighting',
      color: 'from-pink-100 to-pink-200',
    },
  ]

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-heading">Our Portfolio</h2>
          <p className="section-subheading">
            Explore our recent projects showcasing exceptional design and craftsmanship
          </p>
        </div>

        <div className="flex justify-center mb-12 gap-4 flex-wrap">
          {['all', 'residential', 'commercial'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-secondary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <div className={`aspect-[4/3] bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-20 h-20 text-white/30" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/80 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white text-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View Project
                  </span>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-xl font-serif font-semibold text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
