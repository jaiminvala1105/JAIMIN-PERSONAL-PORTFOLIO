import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    color: 'from-purple-600 to-purple-400',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Tailwind CSS', 'WordPress'],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    color: 'from-cyan-600 to-cyan-400',
    skills: ['Node.js', 'Python', 'Django', 'REST APIs', 'Firebase Auth', 'Firestore', 'Firebase Hosting'],
  },
  {
    title: 'Database',
    icon: '🗄️',
    color: 'from-green-600 to-green-400',
    skills: ['SQL', 'MySQL'],
  },
  {
    title: 'Tools & Design',
    icon: '🛠️',
    color: 'from-orange-600 to-orange-400',
    skills: ['VS Code', 'Git', 'GitHub', 'Figma'],
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl">
            Technologies I work with to build modern, scalable web applications.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={cardVariants}
              className="glass rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-lg`}>
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-badge px-3 py-1.5 rounded-lg text-sm font-medium text-slate-300 glass border border-white/10 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
