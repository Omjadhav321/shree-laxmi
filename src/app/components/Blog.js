'use client';

import { motion } from 'framer-motion';
import { FiCalendar, FiUser, FiArrowRight, FiClock } from 'react-icons/fi';
import { useState } from 'react';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI in Web Development',
    excerpt: 'How artificial intelligence is transforming the way we build and deploy websites.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    category: 'Technology',
    author: 'Amit Kumar',
    date: 'Feb 15, 2024',
    readTime: '5 min read',
    featured: true,
  },
  {
    id: 2,
    title: '10 UX Trends Shaping 2024',
    excerpt: 'Key user experience design trends that are redefining digital interactions.',
    image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800',
    category: 'Design',
    author: 'Priya Patel',
    date: 'Feb 10, 2024',
    readTime: '7 min read',
    featured: false,
  },
  {
    id: 3,
    title: 'Why Your Business Needs a Mobile App',
    excerpt: 'The strategic advantages of investing in a custom mobile application.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
    category: 'Business',
    author: 'Rahul Sharma',
    date: 'Feb 5, 2024',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: 4,
    title: 'SEO Best Practices for 2024',
    excerpt: 'Optimize your website for search engines with these proven strategies.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    category: 'Marketing',
    author: 'Sneha Reddy',
    date: 'Jan 28, 2024',
    readTime: '8 min read',
    featured: false,
  },
  {
    id: 5,
    title: 'The Rise of Headless CMS',
    excerpt: 'Why traditional CMS is being replaced by headless architecture.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
    category: 'Technology',
    author: 'Amit Kumar',
    date: 'Jan 20, 2024',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: 6,
    title: 'Building Brand Identity in Digital Age',
    excerpt: 'Strategies for creating a memorable brand presence online.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    category: 'Branding',
    author: 'Priya Patel',
    date: 'Jan 15, 2024',
    readTime: '5 min read',
    featured: false,
  },
];

const categories = ['All', 'Technology', 'Design', 'Business', 'Marketing', 'Branding'];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [featuredPost, ...regularPosts] = blogPosts.filter((post) =>
    activeCategory === 'All' ? true : post.category === activeCategory
  );

  const filteredPosts =
    activeCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <section id="blog" className="py-24 bg-bg">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">Latest Insights</span>
          <h2 className="text-4xl font-serif font-bold text-primary mt-3 mb-6">
            Our Blog
          </h2>
          <p className="text-secondary text-lg">
            Stay updated with the latest trends, tips, and insights from the world of digital innovation.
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
                  : 'bg-white text-secondary hover:bg-primary hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Featured Post */}
        {activeCategory === 'All' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-8 mb-12"
          >
            <div className="relative h-64 lg:h-full rounded-2xl overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-accent text-white text-xs font-medium rounded-full">
                Featured
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-4 text-sm text-secondary mb-4">
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full">{featuredPost.category}</span>
                <span className="flex items-center gap-1"><FiCalendar /> {featuredPost.date}</span>
                <span className="flex items-center gap-1"><FiClock /> {featuredPost.readTime}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">
                {featuredPost.title}
              </h3>
              <p className="text-secondary mb-6">{featuredPost.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <FiUser />
                  </div>
                  <span className="text-secondary">{featuredPost.author}</span>
                </div>
                <button className="flex items-center gap-2 text-accent font-medium hover:text-primary transition-colors">
                  Read More <FiArrowRight />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(activeCategory === 'All' ? regularPosts : filteredPosts.filter(p => p.id !== featuredPost?.id)).map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-accent text-white text-xs font-medium rounded-full">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-secondary mb-3">
                  <span className="flex items-center gap-1"><FiCalendar /> {post.date}</span>
                  <span className="flex items-center gap-1"><FiClock /> {post.readTime}</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-secondary text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary">{post.author}</span>
                  <button className="text-accent font-medium text-sm hover:text-primary transition-colors">
                    Read More
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 border-2 border-primary text-primary font-medium rounded-full hover:bg-primary hover:text-white transition-colors">
            Load More Articles
          </button>
        </motion.div>
      </div>
    </section>
  );
}
