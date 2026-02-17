'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FiX, FiExternalLink, FiTrendingUp, FiTarget, FiClock } from 'react-icons/fi';

const caseStudies = [
  {
    id: 1,
    title: 'TechStart E-Commerce Revolution',
    category: 'E-Commerce',
    client: 'TechStart Inc.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    challenge: 'TechStart needed a modern e-commerce platform to compete with established players.',
    solution: 'Built a custom e-commerce solution with advanced filtering, real-time inventory, and seamless checkout.',
    results: ['40% increase in conversions', '60% faster page load', '25% reduction in cart abandonment'],
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    metrics: { growth: '+40%', timeline: '3 months', roi: '300%' },
  },
  {
    id: 2,
    title: 'Healthcare App Digital Transformation',
    category: 'Healthcare',
    client: 'MedCare Plus',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    challenge: 'Patient engagement was low with traditional appointment booking systems.',
    solution: 'Developed a comprehensive healthcare app with teleconsultation, appointment scheduling, and health tracking.',
    results: ['85% patient engagement increase', '50% reduction in no-shows', '4.8 app store rating'],
    tags: ['React Native', 'Firebase', 'WebRTC', 'HIPAA'],
    metrics: { growth: '+85%', timeline: '6 months', roi: '250%' },
  },
  {
    id: 3,
    title: 'FinTech Dashboard Analytics',
    category: 'FinTech',
    client: 'InvestSmart',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    challenge: 'Users struggled to understand complex investment data and make informed decisions.',
    solution: 'Created an intuitive analytics dashboard with real-time data visualization and AI-powered insights.',
    results: ['92% user satisfaction', '35% increase in investments', '60% more time on platform'],
    tags: ['Vue.js', 'D3.js', 'Python', 'AWS'],
    metrics: { growth: '+35%', timeline: '4 months', roi: '400%' },
  },
];

const categories = ['All', 'E-Commerce', 'Healthcare', 'FinTech', 'Education', 'Entertainment'];

export default function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedStudy, setSelectedStudy] = useState(null);

  const filteredStudies =
    activeCategory === 'All'
      ? caseStudies
      : caseStudies.filter((s) => s.category === activeCategory);

  return (
    <>
      <section id="case-studies" className="py-24 bg-white">
        <div className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-wider uppercase">Success Stories</span>
            <h2 className="text-4xl font-serif font-bold text-primary mt-3 mb-6">
              Case Studies
            </h2>
            <p className="text-secondary text-lg">
              Explore how we've helped businesses transform their digital presence and achieve remarkable results.
            </p>
          </motion.div>

          {/* Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-bg text-secondary hover:bg-primary hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Case Studies Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStudies.map((study, i) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedStudy(study)}
                className="bg-bg rounded-2xl overflow-hidden cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-accent text-white text-xs font-medium rounded-full">
                    {study.category}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-secondary mb-2">{study.client}</p>
                  <h3 className="text-xl font-serif font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                    {study.title}
                  </h3>
                  <div className="flex gap-4 mb-4">
                    <div className="flex items-center gap-1 text-sm text-secondary">
                      <FiTrendingUp className="text-green-500" />
                      {study.metrics.growth} growth
                    </div>
                    <div className="flex items-center gap-1 text-sm text-secondary">
                      <FiClock className="text-blue-500" />
                      {study.metrics.timeline}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {study.tags.slice(0, 3).map((tag, j) => (
                      <span key={j} className="px-2 py-1 bg-white text-xs text-secondary rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full my-8 overflow-hidden"
            >
              <div className="relative h-64 md:h-80">
                <img
                  src={selectedStudy.image}
                  alt={selectedStudy.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedStudy(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                >
                  <FiX />
                </button>
                <div className="absolute bottom-6 left-6 px-4 py-2 bg-accent text-white text-sm font-medium rounded-full">
                  {selectedStudy.category}
                </div>
              </div>

              <div className="p-8">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-2">
                  {selectedStudy.title}
                </h2>
                <p className="text-secondary mb-6">{selectedStudy.client}</p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { label: 'Growth', value: selectedStudy.metrics.growth, icon: <FiTrendingUp /> },
                    { label: 'Timeline', value: selectedStudy.metrics.timeline, icon: <FiClock /> },
                    { label: 'ROI', value: selectedStudy.metrics.roi, icon: <FiTarget /> },
                  ].map((metric, i) => (
                    <div key={i} className="bg-bg rounded-xl p-4 text-center">
                      <div className="text-accent mb-2 flex justify-center">{metric.icon}</div>
                      <div className="text-2xl font-bold text-primary">{metric.value}</div>
                      <div className="text-sm text-secondary">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="font-semibold text-primary mb-3">The Challenge</h3>
                    <p className="text-secondary">{selectedStudy.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-3">The Solution</h3>
                    <p className="text-secondary">{selectedStudy.solution}</p>
                  </div>
                </div>

                {/* Results */}
                <div className="mb-8">
                  <h3 className="font-semibold text-primary mb-4">Key Results</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedStudy.results.map((result, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm"
                      >
                        {result}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedStudy.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 border border-gray-200 text-secondary text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="w-full py-4 bg-primary text-white font-semibold rounded-xl hover:bg-accent transition-colors flex items-center justify-center gap-2">
                  View Live Project <FiExternalLink />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
