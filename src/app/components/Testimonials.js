'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Inc.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    content: 'Shree Laxmi transformed our digital presence completely. Their attention to detail and creative vision exceeded our expectations. The new website has increased our conversions by 40%.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Founder, GreenEats',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    content: 'Working with the team was a pleasure. They understood our vision from day one and delivered a stunning brand identity that resonates with our audience.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Davis',
    role: 'Marketing Director, StyleHub',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    content: 'The app they built for us is phenomenal. Clean design, smooth performance, and excellent support. Highly recommend for any digital project.',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Wilson',
    role: 'Owner, Cafe Milano',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    content: 'Our restaurant website gets compliments all the time. The online reservation system they implemented has streamlined our operations significantly.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="testimonials" className="py-24 bg-primary text-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">Testimonials</span>
          <h2 className="text-4xl font-serif font-bold mt-3 mb-6">
            What Clients Say
          </h2>
          <p className="text-gray-400 text-lg">
            Don't just take our word for it. Hear from our satisfied clients about their experience working with us.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => setActiveIndex(i)}
                className={`p-8 rounded-2xl cursor-pointer transition-all ${
                  activeIndex === i ? 'bg-white/10' : 'bg-transparent'
                }`}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-accent text-xl">&#9733;</span>
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  activeIndex === i ? 'bg-accent w-8' : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
