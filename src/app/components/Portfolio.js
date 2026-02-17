'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    category: 'Web Design',
    title: 'E-Commerce Platform',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    description: 'A modern e-commerce platform with seamless user experience.',
  },
  {
    id: 2,
    category: 'Branding',
    title: 'Tech Startup Identity',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    description: 'Complete brand identity for an innovative tech startup.',
  },
  {
    id: 3,
    category: 'App Design',
    title: 'Finance Mobile App',
    image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800',
    description: 'Intuitive finance tracking app with beautiful UI.',
  },
  {
    id: 4,
    category: 'Marketing',
    title: 'Brand Campaign',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    description: 'Multi-channel marketing campaign with high ROI.',
  },
  {
    id: 5,
    category: 'Web Design',
    title: 'Restaurant Website',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    description: 'Elegant website for a fine dining restaurant.',
  },
  {
    id: 6,
    category: 'Development',
    title: 'SaaS Dashboard',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    description: 'Comprehensive dashboard for SaaS analytics.',
  },
];

const categories = ['All', 'Web Design', 'Branding', 'App Design', 'Marketing', 'Development'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <section id="portfolio" className="py-24 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-wider uppercase">Portfolio</span>
            <h2 className="text-4xl font-serif font-bold text-primary mt-3 mb-6">
              Selected Work
            </h2>
            <p className="text-secondary text-lg">
              Explore our latest projects and see how we have helped businesses transform their digital presence.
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

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedProject(project)}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-lg"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-accent text-sm font-medium mb-2">{project.category}</span>
                    <h3 className="text-white text-xl font-serif font-bold">{project.title}</h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-medium rounded-full hover:bg-accent transition-colors"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden"
            >
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-80 object-cover"
              />
              <div className="p-8">
                <span className="text-accent text-sm font-medium">{selectedProject.category}</span>
                <h3 className="text-2xl font-serif font-bold text-primary mt-2 mb-4">
                  {selectedProject.title}
                </h3>
                <p className="text-secondary">{selectedProject.description}</p>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="mt-6 px-6 py-2 bg-primary text-white rounded-full hover:bg-accent transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
