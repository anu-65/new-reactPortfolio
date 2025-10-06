import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const blobs = [
    { size: 5, color: 'bg-blue-400', top: '10%', left: '20%', duration: 3 },
    { size: 4, color: 'bg-purple-400', top: '70%', left: '75%', duration: 4 },
    { size: 6, color: 'bg-pink-400', top: '50%', left: '30%', duration: 3.5 },
    { size: 3, color: 'bg-yellow-400', top: '30%', left: '80%', duration: 5 },
    { size: 4, color: 'bg-green-400', top: '80%', left: '40%', duration: 4.5 },
  ]

  return (
    <section className="relative flex flex-col items-center text-center py-24 px-4">
      
      {/* Floating Avatar with Glow */}
      <motion.div 
        className="relative w-36 h-36 mb-6"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 rounded-full bg-blue-400 opacity-20 blur-3xl"></div>
        <img 
          src="https://tse4.mm.bing.net/th/id/OIP.bn7gvqQvbHR0Om5sH9sfYQHaE7?pid=Api&P=0&h=180" 
          alt="Anushka Singh"
          className="w-full h-full rounded-full border-4 border-blue-400 object-cover"
        />
      </motion.div>

      <motion.h1 
        className="text-5xl md:text-6xl font-extrabold mb-4" 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6 }}
      >
        Hi, I'm <span className="text-blue-400">Anushka Singh</span>
      </motion.h1>

      <p className="text-lg text-gray-300 max-w-2xl mb-8">
        I build scalable web apps with React, Node.js and modern tooling. I focus on clean UX and performance that converts visitors to customers.
      </p>

      <div className="flex gap-4">
        <a href="#projects" className="px-6 py-3 bg-blue-600 rounded-md hover:bg-blue-700">View Projects</a>
        <a href="#contact" className="px-6 py-3 border border-blue-600 rounded-md">Hire Me</a>
      </div>

      {/* Floating Blobs */}
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className={`absolute ${blob.color} rounded-full`}
          style={{ width: `${blob.size}rem`, height: `${blob.size}rem`, top: blob.top, left: blob.left, opacity: 0.6, filter: 'blur(10px)' }}
          animate={{
            y: [0, -20, 0],
            x: [0, 15, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: blob.duration,
            ease: "easeInOut",
            repeatType: "mirror"
          }}
        />
      ))}
    </section>
  )
}
