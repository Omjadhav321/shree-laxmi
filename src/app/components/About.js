'use client';

import { motion } from 'framer-motion';

export default function About() {
  const values = [
    { icon: '&#9733;', title: 'Excellence', desc: 'We strive for perfection in every project' },
    { icon: '&#9992;', title: 'Innovation', desc: 'Cutting-edge solutions for modern challenges' },
    { icon: '&#10084;', title: 'Passion', desc: 'We love what we do and it shows' },
    { icon: '&#9878;', title: 'Integrity', desc: 'Honest and transparent relationships' },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">About Us</span>
          <h2 className="text-4xl font-serif font-bold text-primary mt-3 mb-6">
            We Create With Purpose
          </h2>
          <p className="text-secondary text-lg">
            Shree Laxmi is a creative agency dedicated to delivering exceptional digital experiences.
            We partner with brands to create meaningful connections that resonate with audiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-accent/10 rounded-3xl" />
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
              alt="Our Team"
              className="relative rounded-3xl shadow-xl w-full h-[500px] object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-serif font-bold text-primary mb-6">
              Our Story
            </h3>
            <p className="text-secondary mb-6">
              Founded with a vision to transform the digital landscape, Shree Laxmi has grown into a
              full-service creative agency. Our team of designers, developers, and strategists work
              together to bring your vision to life.
            </p>
            <p className="text-secondary mb-8">
              We believe in the power of collaboration and the magic that happens when creativity
              meets technology. Every project is a new opportunity to create something extraordinary.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 bg-bg rounded-xl hover:bg-accent/5 transition-colors cursor-pointer"
                >
                  <div className="text-2xl text-accent mb-2" dangerouslySetInnerHTML={{ __html: value.icon }} />
                  <h4 className="font-semibold text-primary mb-1">{value.title}</h4>
                  <p className="text-sm text-secondary">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
