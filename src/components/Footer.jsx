import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { FaReact } from 'react-icons/fa'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-slate-400 text-sm font-medium">Jaiminkumar Vala · Full Stack Developer</p>

        <div className="flex gap-4">
          {[
            { icon: <FaGithub />, href: 'https://github.com/jaiminvala1105' },
            { icon: <FaLinkedin />, href: 'https://linkedin.com/in/jaiminvala' },
            { icon: <FaEnvelope />, href: 'mailto:jaiminvala1111@gmail.com' },
          ].map(({ icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-purple-400 hover:border-purple-500/40 transition-all"
            >
              {icon}
            </a>
          ))}
        </div>


      </div>
    </footer>
  )
}
