'use client';

import { motion } from 'framer-motion';
import { FiCheck, FiX, FiStar, FiArrowRight } from 'react-icons/fi';
import { useState } from 'react';

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses just getting started',
    price: '$999',
    period: 'one-time',
    popular: false,
    features: [
      { name: '5-page website', included: true },
      { name: 'Responsive design', included: true },
      { name: 'Contact form', included: true },
      { name: 'Basic SEO', included: true },
      { name: 'Social media links', included: true },
      { name: '30-day support', included: true },
      { name: 'Custom functionality', included: false },
      { name: 'E-commerce integration', included: false },
      { name: 'CMS access', included: false },
    ],
  },
  {
    name: 'Professional',
    description: 'Ideal for growing businesses needing more features',
    price: '$2,499',
    period: 'one-time',
    popular: true,
    features: [
      { name: '10-page website', included: true },
      { name: 'Responsive design', included: true },
      { name: 'Contact form + booking', included: true },
      { name: 'Advanced SEO', included: true },
      { name: 'Social media integration', included: true },
      { name: '60-day support', included: true },
      { name: 'Custom functionality', included: true },
      { name: 'E-commerce integration', included: false },
      { name: 'CMS access', included: true },
    ],
  },
  {
    name: 'Enterprise',
    description: 'Complete solution for large businesses',
    price: '$4,999',
    period: 'one-time',
    popular: false,
    features: [
      { name: 'Unlimited pages', included: true },
      { name: 'Responsive design', included: true },
      { name: 'Advanced forms & booking', included: true },
      { name: 'Premium SEO & Analytics', included: true },
      { name: 'Full social integration', included: true },
      { name: '90-day support', included: true },
      { name: 'Custom functionality', included: true },
      { name: 'Full e-commerce', included: true },
      { name: 'Full CMS access', included: true },
    ],
  },
];

const addOns = [
  { name: 'Logo Design', price: '$299', description: 'Professional logo with variations' },
  { name: 'Copywriting', price: '$499', description: 'Professional content writing' },
  { name: 'Photography', price: '$599', description: 'Professional product photography' },
  { name: 'SEO Package', price: '$399/mo', description: 'Monthly SEO optimization' },
  { name: 'Maintenance', price: '$99/mo', description: 'Monthly maintenance & updates' },
  { name: 'Speed Optimization', price: '$299', description: 'Improve site speed scores' },
];

const faqs = [
  { question: 'What payment methods do you accept?', answer: 'We accept bank transfers, credit/debit cards, PayPal, and Stripe. For large projects, we offer flexible payment plans.' },
  { question: 'How long does a typical project take?', answer: 'Timeline varies by project size: Starter (2-3 weeks), Professional (4-6 weeks), Enterprise (8-12 weeks).' },
  { question: 'Do you offer revisions?', answer: 'Yes! Starter includes 2 rounds, Professional includes 4 rounds, and Enterprise includes unlimited revisions.' },
  { question: 'Is hosting included?', answer: 'Hosting is not included in the base price, but we can recommend and set up affordable hosting solutions for you.' },
  { question: 'What happens after the project is complete?', answer: 'We provide detailed documentation and offer ongoing support packages for any future changes or updates you need.' },
];

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">Pricing</span>
          <h2 className="text-4xl font-serif font-bold text-primary mt-3 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-secondary text-lg">
            Choose the perfect package for your business needs. No hidden fees.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`relative bg-bg rounded-2xl p-8 ${
                plan.popular ? 'ring-2 ring-accent shadow-xl scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-accent text-white text-sm font-medium rounded-full flex items-center gap-1">
                  <FiStar /> Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">{plan.name}</h3>
                <p className="text-secondary text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-secondary">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className={`mt-1 ${feature.included ? 'text-green-500' : 'text-gray-300'}`}>
                      {feature.included ? <FiCheck className="w-5 h-5" /> : <FiX className="w-5 h-5" />}
                    </span>
                    <span className={feature.included ? 'text-secondary' : 'text-gray-400'}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? 'bg-primary text-white hover:bg-accent'
                    : 'bg-white text-primary hover:bg-primary hover:text-white border-2 border-primary'
                }`}
              >
                Get Started <FiArrowRight className="inline ml-2" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Add-ons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-2xl font-serif font-bold text-primary text-center mb-12">
            Popular Add-ons
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addOns.map((addOn, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-bg rounded-xl hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-semibold text-primary">{addOn.name}</h4>
                  <span className="text-accent font-bold">{addOn.price}</span>
                </div>
                <p className="text-secondary text-sm">{addOn.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-serif font-bold text-primary text-center mb-12">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-bg rounded-xl"
              >
                <h4 className="font-semibold text-primary mb-2">{faq.question}</h4>
                <p className="text-secondary text-sm">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-secondary mb-4">Not sure which plan is right for you?</p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-accent text-white font-semibold rounded-full hover:bg-primary transition-colors"
          >
            Get a Custom Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
