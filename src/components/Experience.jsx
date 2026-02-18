import { motion } from 'framer-motion'
import { FaBriefcase, FaGraduationCap, FaShieldAlt } from 'react-icons/fa'

const experiences = [
  {
    type: 'internship',
    icon: <FaBriefcase />,
    iconBg: 'from-purple-600 to-purple-400',
    title: 'Full Stack Development Training',
    company: 'QSpiders Software Training Institute',
    period: 'July 2025 – January 2026',
    location: 'Ahmedabad, Gujarat',
    points: [
      'Completed training in HTML, CSS, JavaScript, Tailwind CSS, React.js, and Node.js',
      'Built responsive web applications using React.js and modern frontend practices',
      'Gained practical knowledge of OOP concepts, database design, and backend integration',
      'Developed mini-projects to apply full-stack skills in real-world scenarios',
    ],
  },
  {
    type: 'voluntary',
    icon: <FaShieldAlt />,
    iconBg: 'from-cyan-600 to-cyan-400',
    title: 'Assistant Sub Instructor (ASI)',
    company: 'Cadet Training Corps',
    period: 'Jan 2022 – Jan 2026',
    location: 'Ahmedabad, Gujarat',
    points: [
      'Designed and supervised military-inspired training programs for students',
      'Enhanced leadership, teamwork, and resilience among cadets',
      '4-year commitment demonstrating discipline and responsibility',
    ],
  },
  {
    type: 'education',
    icon: <FaGraduationCap />,
    iconBg: 'from-green-600 to-green-400',
    title: 'Bachelor of Computer Application',
    company: 'Silver Oak University',
    period: 'July 2022 – May 2025',
    location: 'Ahmedabad, Gujarat',
    points: [
      'CGPA: 8.67 — Consistently strong academic performance',
      'Focused on web technologies, databases, and software development',
      'Built multiple projects applying theoretical knowledge to real-world problems',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-700/10 rounded-full blur-3xl" />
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
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl">
            My journey through learning, training, and professional development.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-cyan-500 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex gap-6"
              >
                {/* Timeline icon */}
                <div className="flex-shrink-0 hidden md:flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.iconBg} flex items-center justify-center text-white text-lg shadow-lg`}>
                    {exp.icon}
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 glass rounded-2xl p-6 border border-white/10 hover:border-purple-500/30 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">{exp.title}</h3>
                      <p className="text-purple-400 font-semibold text-sm">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-code text-cyan-400 block">{exp.period}</span>
                      <span className="text-xs text-slate-500">{exp.location}</span>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-purple-400 mt-0.5 flex-shrink-0">▸</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
