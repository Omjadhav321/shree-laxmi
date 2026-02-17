'use client';

import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-bg via-white to-accent/5">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-xs font-semibold tracking-wider uppercase rounded-full mb-6"
            >
              Creative Agency
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-7xl font-serif font-bold leading-tight text-primary mb-6"
            >
              We Craft{' '}
              <span className="text-accent relative">
                Digital
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-accent/30" viewBox="0 0 200 12" preserveAspectRatio="none">
                  <path d="M0,8 Q100,12 200,8" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
              </span>{' '}
              Experiences
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-secondary mb-8 max-w-lg"
            >
              Transforming ideas into elegant solutions. We build brands, websites, and digital products that make a lasting impact.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white font-medium rounded-full hover:bg-accent transition-all hover:shadow-lg hover:shadow-accent/25 group"
              >
                View Our Work
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-primary text-primary font-medium rounded-full hover:bg-primary hover:text-white transition-all"
              >
                Get in Touch
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex gap-12 mt-12 pt-8 border-t border-gray-200"
            >
              {[
                { value: '150+', label: 'Projects' },
                { value: '50+', label: 'Clients' },
                { value: '8+', label: 'Years' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl font-serif font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-secondary">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/20 rounded-3xl transform rotate-3" />
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800"
                alt="Creative Team"
                className="relative rounded-3xl shadow-2xl w-full object-cover h-[600px]"
              />
              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                    <span className="text-xl">&#10003;</span>
                  </div>
                  <div>
                    <div className="font-semibold text-primary">500+</div>
                    <div className="text-sm text-secondary">Projects Delivered</div>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-xl">&#9733;</span>
                  </div>
                  <div>
                    <div className="font-semibold text-primary">4.9/5</div>
                    <div className="text-sm text-secondary">Client Rating</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
