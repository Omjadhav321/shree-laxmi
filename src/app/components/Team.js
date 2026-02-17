'use client';

import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiTwitter, FiInstagram } from 'react-icons/fi';

const teamMembers = [
  {
    name: 'Rahul Sharma',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    bio: 'Visionary leader with 15+ years of experience in digital transformation.',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    name: 'Priya Patel',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    bio: 'Award-winning designer with a passion for creating stunning visual experiences.',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    name: 'Amit Kumar',
    role: 'Lead Developer',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    bio: 'Full-stack expert specializing in React, Node.js, and cloud architecture.',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    name: 'Sneha Reddy',
    role: 'Marketing Head',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    bio: 'Digital marketing strategist with expertise in growth hacking and brand building.',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    name: 'Vikram Singh',
    role: 'UI/UX Designer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    bio: 'Detail-oriented designer focused on creating intuitive user experiences.',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
  {
    name: 'Ananya Gupta',
    role: 'Project Manager',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    bio: 'Certified PMP ensuring smooth project delivery and client satisfaction.',
    social: { linkedin: '#', twitter: '#', instagram: '#' },
  },
];

const departments = ['All', 'Leadership', 'Design', 'Development', 'Marketing'];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-bg">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">Our Team</span>
          <h2 className="text-4xl font-serif font-bold text-primary mt-3 mb-6">
            Meet the Experts
          </h2>
          <p className="text-secondary text-lg">
            Our talented team of designers, developers, and strategists work together to bring your vision to life.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <div className="flex gap-3">
                    <a href={member.social.linkedin} className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-accent transition-colors">
                      <FiLinkedin />
                    </a>
                    <a href={member.social.twitter} className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-accent transition-colors">
                      <FiTwitter />
                    </a>
                    <a href={member.social.instagram} className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-accent transition-colors">
                      <FiInstagram />
                    </a>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary">{member.name}</h3>
                <p className="text-accent font-medium mb-3">{member.role}</p>
                <p className="text-secondary text-sm">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-primary rounded-3xl p-12 text-white text-center"
        >
          <h3 className="text-3xl font-serif font-bold mb-4">Want to Join Our Team?</h3>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for digital innovation.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-accent text-white font-semibold rounded-full hover:bg-white hover:text-primary transition-colors"
          >
            View Open Positions
          </a>
        </motion.div>
      </div>
    </section>
  );
}
