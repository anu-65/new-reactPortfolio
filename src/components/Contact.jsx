import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from 'emailjs-com'

export default function Contact() {
  const form = useRef()
  const [sending, setSending] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()
    setSending(true)

    emailjs
      .sendForm(
        'service_msxqmwi',
        'template_cw9dm4z',
        form.current,
        'W3zN-AhAcGOlfcsn6'
      )
      .then(() => {
        alert('✅ Message sent successfully!')
        setSending(false)
        form.current.reset()
      })
      .catch(() => {
        alert('❌ Failed to send message.')
        setSending(false)
      })
  }

  // Generate floating particles
  const particles = Array.from({ length: 10 })

  return (
    <section
      id="contact"
      className="relative flex justify-center items-center py-16 px-6 bg-gray-900 min-h-screen overflow-hidden"
    >
      {/* Floating background particles */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-blue-400 rounded-full opacity-30"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * 40 - 20, 0],
            x: [0, Math.random() * 40 - 20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + Math.random() * 3,
            ease: 'easeInOut',
            repeatType: 'mirror',
          }}
        />
      ))}

      <motion.form
        ref={form}
        onSubmit={sendEmail}
        className="relative z-10 w-full max-w-xl p-8 bg-gray-800 rounded-xl shadow-xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-white">Contact Me</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {['name', 'email'].map((field, idx) => (
            <motion.input
              key={field}
              name={field}
              placeholder={field === 'name' ? 'Your Name' : 'Your Email'}
              className="p-3 bg-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            />
          ))}
        </div>
        <motion.textarea
          name="message"
          rows="6"
          placeholder="Your Message"
          className="w-full p-3 mt-4 bg-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
        <motion.button
          type="submit"
          disabled={sending}
          className="mt-4 w-full px-6 py-3 bg-blue-600 rounded text-white font-semibold hover:bg-blue-700 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {sending ? 'Sending...' : 'Send Message'}
        </motion.button>
      </motion.form>
    </section>
  )
}
