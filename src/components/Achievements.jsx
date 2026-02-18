import { motion } from 'framer-motion'
import { FaTrophy, FaHeart, FaLanguage } from 'react-icons/fa'

const achievements = [
  {
    icon: '🏆',
    title: 'Blind Coding Competition',
    desc: 'Advanced to the 3rd round of a Blind Coding Competition, competing without screen visibility. Demonstrated strong logical thinking, syntax accuracy, and coding proficiency under pressure.',
  },
  {
    icon: '🎓',
    title: 'Academic Excellence',
    desc: 'Achieved CGPA of 8.67 in Bachelor of Computer Application at Silver Oak University, reflecting consistent dedication and academic performance.',
  },
]

const hobbies = [
  { icon: '💻', label: 'Coding & Problem-Solving' },
  { icon: '🏋️', label: 'Fitness & Sports' },
  { icon: '📚', label: 'Reading Tech Books' },
  { icon: '📝', label: 'Knowledge Documentation' },
]

const languages = [
  { lang: 'Gujarati', level: 'Native', pct: 100 },
  { lang: 'Hindi', level: 'Fluent', pct: 90 },
  { lang: 'English', level: 'Professional', pct: 80 },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black section-title">
            Achievements &amp; <span className="gradient-text">More</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Achievements */}
          <div className="lg:col-span-2 space-y-4">
            {achievements.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 border border-white/10 hover:border-yellow-500/30 transition-all duration-300 flex gap-4"
              >
                <div className="text-4xl flex-shrink-0">{a.icon}</div>
                <div>
                  <h3 className="text-white font-bold mb-2">{a.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{a.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Hobbies */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass rounded-2xl p-6 border border-white/10"
            >
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <FaHeart className="text-red-400" /> Hobbies &amp; Interests
              </h3>
              <div className="flex flex-wrap gap-3">
                {hobbies.map((h) => (
                  <span
                    key={h.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-sm text-slate-300 hover:border-purple-500/40 transition-colors"
                  >
                    <span>{h.icon}</span> {h.label}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 border border-white/10 h-fit"
          >
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <FaLanguage className="text-cyan-400 text-xl" /> Languages Known
            </h3>
            <div className="space-y-5">
              {languages.map((l) => (
                <div key={l.lang}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300 font-medium">{l.lang}</span>
                    <span className="text-slate-500">{l.level}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
