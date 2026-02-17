'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';

const faqs = [
  {
    question: 'What services does Shree Laxmi offer?',
    answer: 'We offer a comprehensive range of digital services including brand strategy, web design and development, mobile app development, digital marketing, e-commerce solutions, and UI/UX design.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary based on complexity. A simple landing page takes 1-2 weeks, while full website projects typically take 4-8 weeks. We provide detailed timelines during our initial consultation.',
  },
  {
    question: 'Do you offer ongoing maintenance and support?',
    answer: 'Yes! We offer various maintenance packages to keep your website running smoothly. Our team is available for updates, security patches, and feature additions as your business grows.',
  },
  {
    question: 'What is your pricing structure?',
    answer: 'We tailor our pricing to each project scope. We offer both fixed-price and retainer-based models. Contact us for a personalized quote based on your specific requirements.',
  },
  {
    question: 'Do you work with clients remotely?',
    answer: 'Absolutely! We work with clients worldwide. We use modern collaboration tools for communication, file sharing, and project management to ensure smooth collaboration regardless of location.',
  },
  {
    question: 'What is your revision policy?',
    answer: 'We include multiple revision rounds in our project scope to ensure you are completely satisfied. We work closely with you through each iteration until the final result meets your expectations.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-24 bg-bg">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">FAQ</span>
          <h2 className="text-4xl font-serif font-bold text-primary mt-3">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-primary text-lg">{faq.question}</span>
                <span className={`text-accent transition-transform ${openIndex === i ? 'rotate-180' : ''}`}>
                  {openIndex === i ? <FiMinus /> : <FiPlus />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-secondary">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
