import { useEffect, useState } from 'react'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

const roles = [
  'AI/ML Engineer',
  'AI Automation Engineer',
  'RAG Systems Builder',
  'AI Agent Developer',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-6 max-w-6xl mx-auto pt-20"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">

        {/* LEFT */}
        <div className="flex-1">

          <div className="animate-fade-up" style={{ animationDelay: '0.1s', opacity: 0, animationFillMode: 'forwards' }}>
            <p className="font-mono text-accent text-sm mb-6 tracking-widest">
              &gt; hello, world
            </p>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: '0.25s', opacity: 0, animationFillMode: 'forwards' }}>
            <h1 className="text-5xl md:text-7xl font-light text-text mb-4 leading-tight tracking-tight">
              Ayesha<br />
              <span className="font-medium">Ahmed</span>
            </h1>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
            <div className="flex items-center gap-2 h-10 mb-8">
              <span className="font-mono text-xl md:text-2xl text-accent">{displayed}</span>
              <span className="w-0.5 h-6 bg-accent animate-blink" />
            </div>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: '0.55s', opacity: 0, animationFillMode: 'forwards' }}>
            <p className="text-text-dim text-lg max-w-xl leading-relaxed mb-10 font-light">
              Final-year IT student building RAG pipelines, LLM-powered agents, and
              full-stack AI applications. Passionate about turning research into real products.
            </p>
          </div>

          <div
            className="animate-fade-up flex items-center gap-4"
            style={{ animationDelay: '0.7s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <a
              href="mailto:ayeshaahmed2900@gmail.com"
              className="px-6 py-2.5 bg-accent text-bg text-sm font-medium rounded-sm hover:bg-accent/90 transition-colors font-mono"
            >
              get in touch
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="px-6 py-2.5 border border-border text-text-dim text-sm font-mono rounded-sm hover:border-accent hover:text-accent transition-colors"
            >
              view work
            </a>
          </div>

          <div
            className="animate-fade-up flex items-center gap-5 mt-12"
            style={{ animationDelay: '0.85s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <a
              href="https://github.com/ayeshaahmed29"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/ayesha-ahmed00"
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:ayeshaahmed2900@gmail.com"
              className="text-muted hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

        </div>
        {/* END LEFT */}

        {/* RIGHT — profile photo */}
        <div
          className="animate-fade-up flex-shrink-0 flex justify-center md:justify-end"
          style={{ animationDelay: '0.5s', opacity: 0, animationFillMode: 'forwards' }}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-accent opacity-20 blur-2xl scale-110" />
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-accent rounded-tl-sm" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-accent rounded-br-sm" />
            <img
              src="/profile.jpeg"
              alt="Ayesha Ahmed"
              className="relative w-60 h-60 md:w-80 md:h-80 object-cover rounded-2xl border border-accent/30 hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
        {/* END RIGHT */}

      </div>

      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted hover:text-accent transition-colors animate-bounce hidden md:block"
        aria-label="Scroll down"
      >
        <ArrowDown size={18} />
      </button>

    </section>
  )
}