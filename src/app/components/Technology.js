'use client';

import { motion } from 'framer-motion';
import {
  FiCode, FiLayout, FiDatabase, FiCloud, FiSmartphone, FiSecurity,
  FiChevronRight, FiLayers, FiServer, FiLock
} from 'react-icons/fi';

const technologies = {
  frontend: {
    icon: <FiLayout />,
    title: 'Frontend Development',
    items: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    description: 'Creating stunning, responsive user interfaces with modern frameworks and smooth animations.',
  },
  backend: {
    icon: <FiServer />,
    title: 'Backend Development',
    items: ['Node.js', 'Express.js', 'Python', 'REST APIs', 'GraphQL', 'WebSockets'],
    description: 'Building robust, scalable server-side solutions with secure authentication.',
  },
  database: {
    icon: <FiDatabase />,
    title: 'Database Management',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Supabase'],
    description: 'Efficient data storage, retrieval, and management solutions.',
  },
  mobile: {
    icon: <FiSmartphone />,
    title: 'Mobile Development',
    items: ['React Native', 'Flutter', 'PWA', 'iOS', 'Android'],
    description: 'Cross-platform mobile applications with native performance.',
  },
  cloud: {
    icon: <FiCloud />,
    title: 'Cloud & DevOps',
    items: ['AWS', 'Google Cloud', 'Azure', 'Vercel', 'Docker', 'CI/CD'],
    description: 'Cloud infrastructure and deployment automation for seamless scaling.',
  },
  security: {
    icon: <FiLock />,
    title: 'Security & Performance',
    items: ['SSL/TLS', 'JWT Auth', 'Rate Limiting', 'Caching', 'SEO Optimization'],
    description: 'Enterprise-grade security and blazing-fast performance optimization.',
  },
};

const tools = [
  { name: 'VS Code', category: 'Editor' },
  { name: 'Git', category: 'Version Control' },
  { name: 'Figma', category: 'Design' },
  { name: 'Postman', category: 'Testing' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Jira', category: 'Project' },
  { name: 'Slack', category: 'Communication' },
  { name: 'Analytics', category: 'Monitoring' },
];

export default function Technology() {
  return (
    <section id="technology" className="py-24 bg-bg">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">Our Tech Stack</span>
          <h2 className="text-4xl font-serif font-bold text-primary mt-3 mb-6">
            Powered by Modern Technology
          </h2>
          <p className="text-secondary text-lg">
            We use cutting-edge technologies and industry best practices to deliver high-quality, scalable solutions.
          </p>
        </motion.div>

        {/* Tech Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {Object.entries(technologies).map(([key, tech], i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent text-xl">
                  {tech.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-primary">{tech.title}</h3>
              </div>
              <p className="text-secondary text-sm mb-6">{tech.description}</p>
              <div className="flex flex-wrap gap-2">
                {tech.items.map((item, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 bg-bg text-secondary text-sm rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools & Platforms */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-primary rounded-3xl p-12 text-white mb-20"
        >
          <h3 className="text-2xl font-serif font-bold text-center mb-8">Tools & Platforms We Use</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {tools.map((tool, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
              >
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <FiCode className="text-accent" />
                </div>
                <div>
                  <div className="font-medium">{tool.name}</div>
                  <div className="text-xs text-white/60">{tool.category}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <span className="text-accent text-sm font-semibold tracking-wider uppercase">Our Process</span>
            <h3 className="text-3xl font-serif font-bold text-primary mt-3 mb-6">
              From Concept to Deployment
            </h3>
            <p className="text-secondary mb-8">
              Our development process combines agile methodology with industry best practices to ensure timely delivery without compromising quality.
            </p>

            <div className="space-y-4">
              {[
                { step: '01', title: 'Discovery & Planning', desc: 'Understanding requirements and creating roadmap' },
                { step: '02', title: 'Design & Prototyping', desc: 'Creating wireframes and design mockups' },
                { step: '03', title: 'Development', desc: 'Agile coding with regular client updates' },
                { step: '04', title: 'Testing & QA', desc: 'Comprehensive testing across devices' },
                { step: '05', title: 'Deployment', desc: 'Smooth deployment and monitoring' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer group"
                >
                  <div className="w-10 h-10 bg-accent text-white rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-primary group-hover:text-accent transition-colors">{item.title}</h4>
                    <p className="text-sm text-secondary">{item.desc}</p>
                  </div>
                  <FiChevronRight className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-accent/10 rounded-3xl" />
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800"
              alt="Development Process"
              className="relative rounded-3xl shadow-xl w-full h-[500px] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
