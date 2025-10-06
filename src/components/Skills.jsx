import React from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
  { title: 'Frontend', skills: ['React', 'Tailwind', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'] },
  { title: 'Backend', skills: ['MongoDB', 'Google Firebase', 'Nodejs', 'Expressjs', 'MySQL'] },
  { title: 'Tools', skills: ['Git', 'Github', 'Postman', 'JIRA', 'VS Code', 'Vite', 'Framer Motion'] },
];

export default function Skills() {
  const particles = Array.from({ length: 8 });

  return (
    <section id="skills" className="py-16 px-6 bg-gray-900 rounded-xl my-8 relative overflow-hidden">
      {/* Floating background particles */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 bg-blue-500 rounded-full opacity-20"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * 50 - 25, 0],
            x: [0, Math.random() * 50 - 25, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 6 + Math.random() * 4,
            ease: 'easeInOut',
            repeatType: 'mirror',
          }}
        />
      ))}

      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-12 text-center text-white"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Skills
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8">
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.title}
            className="p-6 border border-gray-700 rounded-xl bg-gray-800 shadow-lg cursor-pointer hover:scale-105 hover:rotate-1 hover:shadow-2xl transition-transform"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
          >
            <h3 className="font-semibold mb-4 text-xl text-white">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill, i) => (
                <motion.li
                  key={skill}
                  className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm shadow-sm cursor-default hover:scale-110 transition-transform"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 + idx * 0.2 }}
                  whileHover={{ scale: 1.2 }}
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
