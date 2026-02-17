'use client';

import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useState, useEffect } from 'react';

const clientLogos = [
  { name: 'TechCorp', color: '#2563eb' },
  { name: 'Innovate', color: '#16a34a' },
  { name: 'Digital First', color: '#dc2626' },
  { name: 'CloudBase', color: '#7c3aed' },
  { name: 'SmartDev', color: '#0891b2' },
  { name: 'WebFlow', color: '#ea580c' },
  { name: 'DataPeak', color: '#4f46e5' },
  { name: 'NextGen', color: '#059669' },
];

export default function Clients() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(clientLogos.length / 4));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const visibleClients = clientLogos.slice(currentIndex * 4, (currentIndex + 1) * 4);

  return (
    <section id="clients" className="py-20 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">Trusted By</span>
          <h2 className="text-3xl font-serif font-bold text-primary mt-3">
            Our Clients
          </h2>
          <p className="text-secondary mt-4 max-w-2xl mx-auto">
            We've had the privilege of working with amazing clients across various industries.
          </p>
        </motion.div>

        {/* Logo Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {visibleClients.map((client, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex items-center justify-center p-8 bg-gray-50 rounded-2xl hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="text-center">
                  <div
                    className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl"
                    style={{ backgroundColor: client.color }}
                  >
                    {client.name.charAt(0)}
                  </div>
                  <span className="text-gray-600 font-medium group-hover:text-primary transition-colors">
                    {client.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: Math.ceil(clientLogos.length / 4) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentIndex === i ? 'bg-accent w-8' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-100"
        >
          {[
            { value: '150+', label: 'Projects Delivered' },
            { value: '50+', label: 'Happy Clients' },
            { value: '98%', label: 'Client Satisfaction' },
            { value: '30+', label: 'Countries Served' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-serif font-bold text-primary">{stat.value}</div>
              <div className="text-secondary text-sm mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
