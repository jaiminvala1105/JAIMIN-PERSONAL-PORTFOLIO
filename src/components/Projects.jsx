import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: 'Employee Management System',
    date: 'Dec 2025',
    emoji: '👥',
    gradient: 'from-purple-600 via-purple-700 to-indigo-800',
    tech: ['React.js', 'Firebase', 'Cloudinary', 'Tailwind CSS'],
    description:
      'A full-stack CRUD web app for managing employee records with secure authentication, role-based access, and real-time updates.',
    points: [
      'Built with React.js, Firebase Firestore, and Cloudinary for media management',
      'Role-based access control with secure Firebase Authentication',
      'Dynamic form validation, search, filter, sort, and audit logs',
      'Deployed on Firebase Hosting for live access and scalability',
    ],
    github: 'https://github.com/jaiminvala1105',
    live: 'https://crud-ems-eca3d.web.app/',
  },
  {
    title: 'PGVerif',
    date: 'Jan 2026',
    emoji: '🏠',
    gradient: 'from-cyan-600 via-teal-700 to-blue-800',
    tech: ['React', 'Firebase', 'Tailwind CSS', 'Framer Motion', 'Leaflet'],
    description:
      'A full-stack PG booking platform with advanced search, interactive maps, admin dashboard, and a ticket-based help center.',
    points: [
      'Advanced search, favorites, visit scheduling, and interactive Leaflet maps',
      'Secure Firebase authentication with real-time data handling',
      'Admin dashboard with profile management and ticket-based help center',
      'Responsive, animated UI with smooth navigation and scalable state management',
    ],
    github: 'https://github.com/jaiminvala1105',
    live: 'https://pg-verif.web.app/',
  },
  {
    title: 'JARVIS — Voice Assistant',
    date: 'Sep 2025',
    emoji: '🤖',
    gradient: 'from-red-700 via-orange-700 to-yellow-700',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    description:
      'An innovative voice-controlled assistant inspired by J.A.R.V.I.S. from the Iron Man series, allowing seamless interaction via voice commands.',
    points: [
      'Voice-controlled assistant with natural language command recognition',
      'Cutting-edge Web Speech API integration for real-time voice processing',
      'Responsive UI optimised for both mobile and desktop devices',
    ],
    github: 'https://github.com/jaiminvala1105',
    live: 'https://fantastic-medovik-bc92bc.netlify.app/',
  },
  {
    title: 'Custom Form Builder',
    date: '2025',
    emoji: '🧩',
    gradient: 'from-green-700 via-emerald-700 to-teal-700',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    description:
      'A complete drag-and-drop form builder with real-time preview and export capabilities, built with clean vanilla JavaScript — no libraries.',
    points: [
      'Drag-and-drop interface with real-time form preview',
      'Modular, library-free architecture powered by clean JavaScript',
      'Multi-step form support with persistent local storage',
      'Professional form designer with export capabilities',
    ],
    github: 'https://github.com/jaiminvala1105',
    live: 'https://customise-form-builder.netlify.app/',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12 },
  }),
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-700/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl">
            Real-world applications I've built from scratch using modern tech stacks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="glass rounded-3xl overflow-hidden border border-white/10 hover:border-purple-500/30 transition-all duration-300 group flex flex-col"
            >
              {/* Top gradient banner */}
              <div className={`bg-gradient-to-br ${project.gradient} p-6 flex items-start justify-between`}>
                <div>
                  <div className="text-4xl mb-3">{project.emoji}</div>
                  <h3 className="text-xl font-black text-white">{project.title}</h3>
                  <span className="text-white/60 text-xs font-code">{project.date}</span>
                </div>
                {/* Action buttons */}
                <div className="flex gap-2 mt-1">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-all"
                    title="GitHub"
                  >
                    <FaGithub size={16} />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-all"
                    title="Live Demo"
                  >
                    <FaExternalLinkAlt size={14} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 flex flex-col">
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">{project.description}</p>

                <ul className="space-y-1.5 mb-5 flex-1">
                  {project.points.map((pt, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="text-purple-400 mt-0.5 flex-shrink-0">▸</span>
                      {pt}
                    </li>
                  ))}
                </ul>

                {/* Tech badges + live arrow */}
                <div className="flex items-center justify-between gap-3 flex-wrap mt-auto pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-cyan-400 transition-colors group/link"
                  >
                    Live Demo
                    <FaExternalLinkAlt
                      size={11}
                      className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
