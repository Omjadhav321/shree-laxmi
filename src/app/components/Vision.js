'use client';

import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiHeart, FiZap, FiGlobe, FiAward } from 'react-icons/fi';

export default function Vision() {
  const visionPoints = [
    {
      icon: <FiEye />,
      title: 'Our Vision',
      description: 'To be the leading digital transformation partner for businesses worldwide, empowering them with innovative solutions that drive growth and create lasting impact.',
    },
    {
      icon: <FiTarget />,
      title: 'Our Mission',
      description: 'Deliver exceptional digital experiences through creative excellence, technical expertise, and unwavering commitment to client success.',
    },
    {
      icon: <FiHeart />,
      title: 'Our Values',
      items: ['Integrity & Transparency', 'Innovation & Excellence', 'Client-Centric Approach', 'Collaborative Partnership'],
    },
  ];

  const milestones = [
    { year: '2016', title: 'Founded', description: 'Started with a vision to transform digital landscape' },
    { year: '2018', title: '100 Projects', description: 'Reached milestone of 100 completed projects' },
    { year: '2020', title: 'Team Growth', description: 'Expanded to a team of 25+ creative professionals' },
    { year: '2024', title: 'Global Reach', description: 'Serving clients across 30+ countries' },
  ];

  return (
    <section id="vision" className="py-24 bg-white">
      <div className="container">
        {/* Vision Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">Our Vision</span>
          <h2 className="text-4xl font-serif font-bold text-primary mt-3 mb-6">
            Building Tomorrow's Digital Landscape
          </h2>
          <p className="text-secondary text-lg">
            We envision a world where every business, regardless of size, has access to world-class digital solutions that transform their vision into reality.
          </p>
        </motion.div>

        {/* Vision Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {visionPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 bg-bg rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent text-2xl mb-6">
                {point.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-4">{point.title}</h3>
              {point.description && (
                <p className="text-secondary">{point.description}</p>
              )}
              {point.items && (
                <ul className="space-y-3 mt-4">
                  {point.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-secondary text-sm">
                      <span className="w-2 h-2 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>

        {/* Milestones Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-primary rounded-3xl p-12 text-white"
        >
          <h3 className="text-3xl font-serif font-bold text-center mb-12">Our Journey</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {milestones.map((milestone, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                {i < milestones.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-1/2 w-full h-0.5 bg-white/20" />
                )}
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                  <span className="text-sm font-bold">{milestone.year}</span>
                </div>
                <h4 className="font-semibold text-lg mb-2">{milestone.title}</h4>
                <p className="text-white/60 text-sm">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Future Goals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <span className="text-accent text-sm font-semibold tracking-wider uppercase">Looking Ahead</span>
            <h3 className="text-3xl font-serif font-bold text-primary mt-3 mb-6">
              Shaping the Future of Digital Innovation
            </h3>
            <p className="text-secondary mb-8">
              Our commitment to excellence drives us to constantly push boundaries and explore new horizons in digital transformation. We believe in creating sustainable, future-proof solutions that adapt to evolving technologies.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <FiGlobe />, label: 'Global Expansion' },
                { icon: <FiAward />, label: 'Industry Recognition' },
                { icon: <FiZap />, label: 'AI Integration' },
                { icon: <FiTarget />, label: '1000+ Projects' },
              ].map((goal, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-bg rounded-xl">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
                    {goal.icon}
                  </div>
                  <span className="font-medium text-primary">{goal.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-accent/10 rounded-3xl" />
            <img
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800"
              alt="Future Vision"
              className="relative rounded-3xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
