import { useScrollFade } from '../hooks/useScrollFade'
import { Mail, Github, Linkedin, MapPin } from 'lucide-react'

export default function Contact() {
  const ref = useScrollFade()

  return (
    <section id="contact" className="py-28 px-6 max-w-5xl mx-auto">
      <div ref={ref} className="section-fade">
        <p className="font-mono text-accent text-xs tracking-widest mb-3">05. contact</p>
        <h2 className="text-3xl font-light text-text mb-4">Get In Touch</h2>
        <p className="text-text-dim font-light max-w-md mb-12 leading-relaxed">
          I'm currently open to internships, junior roles, and interesting AI/ML projects.
          Whether you have a question or just want to say hi — my inbox is open.
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-xl">
          <a
            href="mailto:ayeshaahmed2900@gmail.com"
            className="flex items-center gap-4 p-4 border border-border rounded-sm hover:border-accent/50 transition-colors group"
          >
            <div className="w-9 h-9 border border-border rounded-sm flex items-center justify-center text-muted group-hover:text-accent group-hover:border-accent/50 transition-colors">
              <Mail size={16} />
            </div>
            <div>
              <p className="font-mono text-xs text-muted mb-0.5">email</p>
              <p className="text-text text-sm">ayeshaahmed2900@gmail.com</p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/ayesha-ahmed00"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 p-4 border border-border rounded-sm hover:border-accent/50 transition-colors group"
          >
            <div className="w-9 h-9 border border-border rounded-sm flex items-center justify-center text-muted group-hover:text-accent group-hover:border-accent/50 transition-colors">
              <Linkedin size={16} />
            </div>
            <div>
              <p className="font-mono text-xs text-muted mb-0.5">linkedin</p>
              <p className="text-text text-sm">Ayesha Ahmed</p>
            </div>
          </a>

          <a
            href="https://github.com/ayeshaahmed29"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 p-4 border border-border rounded-sm hover:border-accent/50 transition-colors group"
          >
            <div className="w-9 h-9 border border-border rounded-sm flex items-center justify-center text-muted group-hover:text-accent group-hover:border-accent/50 transition-colors">
              <Github size={16} />
            </div>
            <div>
              <p className="font-mono text-xs text-muted mb-0.5">github</p>
              <p className="text-text text-sm">github.com/ayeshaahmed29</p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-4 border border-border rounded-sm">
            <div className="w-9 h-9 border border-border rounded-sm flex items-center justify-center text-muted">
              <MapPin size={16} />
            </div>
            <div>
              <p className="font-mono text-xs text-muted mb-0.5">location</p>
              <p className="text-text text-sm">Lahore, Pakistan</p>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border flex items-center justify-between">
          <span className="font-mono text-xs text-muted">© 2025 Ayesha Ahmed</span>
          <span className="font-mono text-xs text-muted">built with React + Vite</span>
        </div>
      </div>
    </section>
  )
}