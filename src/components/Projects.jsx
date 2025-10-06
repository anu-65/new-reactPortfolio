import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'WhyteFarms CRM',
    desc: 'The platform manages a database of over 67,000 customers, supports real-time inventory tracking, order management, subscription plans, delivery scheduling, and automated notifications. Features include user authentication, admin dashboards, analytics, customer interaction logs, and seamless payment integration. The website reflects the brand\'s ethos of purity, no preservatives, and direct-to-consumer distribution, ensuring a smooth and engaging experience for both customers and the business team.',
    tech: 'React, Bootstrap, Bitwise, Firebase-Firestore, Firebase-cloud Function, Real-time Database, Authentication, PayU-Payment Gateway',
    live: 'https://crm.whytefarms.com/',
  },
  {
    title: 'WhyteFarms',
    desc: 'React + Firebase A fully live client website for a dairy business, delivering farm-fresh milk and dairy products (paneer, curd, etc.) directly from their 25-acre farm. The site reflects their ethos of purity, no preservatives, and direct-to-consumer distribution',
    tech: 'React, Firebase, Bootstrap, Bitwise',
    live: 'https://whytefarms.com/',
  },
  {
    title: 'GlassCart',
    desc: 'React + MongoDB 3D Try On button, cart & wishlist integration (UI level)',
    tech: 'React, MongoDB, Bootstrap',
    repo: 'https://www.linkedin.com/in/anushka-singh-8838b3267?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-6">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-12 text-center text-white"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 30, rotate: -1 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            whileHover={{ scale: 1.05, rotate: 1, transition: { duration: 0.3 } }}
            className="p-6 bg-gray-900 border border-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition-all"
          >
            <h3 className="text-2xl font-semibold mb-3 text-white">{p.title}</h3>
            <p className="text-gray-300 mb-4">{p.desc}</p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {p.tech.split(',').map((t, idx) => (
                <motion.span
                  key={idx}
                  className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm cursor-default hover:bg-blue-500"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {t.trim()}
                </motion.span>
              ))}
            </div>

            {/* Links */}
            <div className="flex gap-4 flex-wrap">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline hover:text-blue-300 font-medium break-all"
                >
                  {p.live.replace(/^https?:\/\//, '')} {/* Display URL without protocol */}
                </a>
              )}
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 underline hover:text-gray-300 font-medium"
                >
                  GitHub
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
