import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  const skills = ['React', 'Node.js', 'Firebase', 'MongoDB', 'JavaScript', 'CSS', 'HTML'];

  return (
    <motion.section
      id="about"
      className="flex flex-col items-center justify-center py-16 px-6 text-center relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-6 relative">
        About Me
        <motion.span
          className="absolute -top-3 -right-6 text-blue-400 text-5xl"
          animate={{ rotate: [0, 20, -20, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          ✨
        </motion.span>
      </h2>

      <p className="text-gray-300 max-w-3xl mb-6 text-lg md:text-xl leading-relaxed">
        I'm a passionate <span className="text-blue-400 font-semibold">Full-Stack Developer</span> 
        with <span className="text-blue-400 font-semibold">6 months of hands-on experience</span> building modern web applications. 
        I specialize in creating <span className="text-blue-400 font-semibold">scalable and performant</span> solutions using React, Node.js, Firebase, and MongoDB. 
        I enjoy transforming complex problems into <span className="text-blue-400 font-semibold">clean, interactive user interfaces</span> 
        while ensuring smooth performance and great user experience.
      </p>

      <div className="flex flex-wrap justify-center gap-3 mt-4">
        {skills.map((skill, index) => (
          <motion.span
            key={index}
            className="px-4 py-2 bg-blue-600 text-white rounded-full shadow-md cursor-default"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.2, backgroundColor: '#60a5fa', transition: { duration: 0.3 } }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.section>
  );
}
