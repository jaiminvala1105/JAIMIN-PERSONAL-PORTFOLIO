import { motion } from 'framer-motion'
import { HiDownload } from 'react-icons/hi'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { useEffect, useRef } from 'react'

const socials = [
  { icon: <FaGithub />, href: 'https://github.com/jaiminvala1105', label: 'GitHub' },
  { icon: <FaLinkedin />, href: 'https://linkedin.com/in/jaiminvala', label: 'LinkedIn' },
  { icon: <FaEnvelope />, href: 'mailto:jaiminvala1111@gmail.com', label: 'Email' },
]

const roles = ['Full Stack Developer', 'React Developer', 'UI/UX Enthusiast', 'BCA Graduate']

export default function Hero() {
  const roleRef = useRef(null)

  useEffect(() => {
    let i = 0, j = 0, deleting = false
    const interval = setInterval(() => {
      const current = roles[i]
      if (!deleting) {
        if (roleRef.current) roleRef.current.textContent = current.slice(0, j + 1)
        j++
        if (j === current.length) { deleting = true; setTimeout(() => {}, 1200) }
      } else {
        if (roleRef.current) roleRef.current.textContent = current.slice(0, j - 1)
        j--
        if (j === 0) { deleting = false; i = (i + 1) % roles.length }
      }
    }, deleting ? 60 : 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-700/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 flex flex-col lg:flex-row items-center gap-16">
        {/* Text content */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/30 text-purple-300 text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Available for opportunities
          </motion.div>

          <h1 className="text-5xl lg:text-7xl font-black mb-4 leading-tight">
            Hi, I'm{' '}
            <span className="gradient-text">Jaiminkumar</span>
            <br />
            <span className="text-white">Vala</span>
          </h1>

          <div className="text-xl lg:text-2xl text-slate-400 mb-4 h-8 font-code">
            <span ref={roleRef} className="text-cyan-400" />
            <span className="animate-pulse text-purple-400">|</span>
          </div>

          <div className="flex items-start gap-2 mb-6 max-w-xl">
            <span className="text-purple-400 text-2xl leading-none mt-0.5">"</span>
            <p className="text-slate-400 italic text-sm leading-relaxed">
              Software Developer — Without a doubt, a good developer is honest with their code.
            </p>
            <span className="text-purple-400 text-2xl leading-none self-end">"</span>
          </div>

          <p className="text-slate-400 text-lg max-w-xl mb-8 leading-relaxed">
            Enthusiastic BCA graduate passionate about building real-world tech solutions.
            I craft beautiful, performant web experiences with modern technologies.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10">
            <a
              href="#projects"
              className="px-8 py-3 rounded-full font-semibold bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-purple-500/25"
            >
              View My Work
            </a>
            <a
              href="/Jaimin Resume.pdf"
              download
              className="px-8 py-3 rounded-full font-semibold glass border border-purple-500/40 text-slate-200 hover:border-purple-400 transition-all hover:scale-105 flex items-center gap-2"
            >
              <HiDownload /> Download Resume
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-full font-semibold glass border border-white/10 text-slate-400 hover:border-white/30 transition-all hover:scale-105"
            >
              Contact Me
            </a>
          </div>

          {/* Socials */}
          <div className="flex gap-4 justify-center lg:justify-start">
            {socials.map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-purple-400 hover:border-purple-500/50 transition-all hover:scale-110 text-lg"
                aria-label={label}
              >
                {icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Avatar / Code card */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-72 h-72 lg:w-96 lg:h-96">
            {/* Rotating ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/30 animate-spin" style={{ animationDuration: '20s' }} />
            <div className="absolute inset-4 rounded-full border border-cyan-500/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />

            {/* Avatar circle */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-700 via-purple-900 to-slate-900 flex items-center justify-center glow-purple overflow-hidden">
              <div className="text-center">
                <div className="text-7xl mb-2">👨‍💻</div>
                <div className="font-code text-xs text-purple-300">const dev = "JV"</div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-4 glass border border-purple-500/30 rounded-xl px-3 py-2 text-xs font-semibold text-purple-300"
            >
              ⚛️ React.js
            </motion.div>
            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{ repeat: Infinity, duration: 3.5 }}
              className="absolute -bottom-4 -left-4 glass border border-cyan-500/30 rounded-xl px-3 py-2 text-xs font-semibold text-cyan-300"
            >
              🔥 Firebase
            </motion.div>
            <motion.div
              animate={{ x: [-5, 5, -5] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute top-1/2 -right-8 glass border border-green-500/30 rounded-xl px-3 py-2 text-xs font-semibold text-green-300"
            >
              🎨 Tailwind
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span>Scroll down</span>
        <div className="w-px h-8 bg-gradient-to-b from-purple-500 to-transparent" />
      </motion.div>
    </section>
  )
}
