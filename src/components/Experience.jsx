import { useScrollFade } from '../hooks/useScrollFade'

const experiences = [
  {
    role: 'AI Intern',
    company: 'OptimusFox',
    period: 'June 2025 – July 2025',
    bullets: [
      'Built a Chat-with-PDF application using RAG architecture and LLMs for document querying and information retrieval.',
      'Developed scalable automation workflows using n8n to manage comment replies on Facebook, Instagram, and LinkedIn for businesses.',
      'Fine-tuned LLMs for domain-specific conversational AI pipelines.',
      'Gained hands-on experience with LangChain and text-to-speech generation systems.',
    ],
  },
  {
    role: 'AI/ML Intern',
    company: 'DevelopersHub Corporation',
    period: 'May 2025 – June 2025',
    bullets: [
      'Developed a Movie Review Sentiment Analysis model to classify sentiment using NLP techniques.',
      'Implemented Customer Segmentation using clustering algorithms for business analytics.',
    ],
  },
  {
    role: 'AI Training (5 days)',
    company: 'Infyma',
    period: '2025',
    bullets: [
      'Covered Feature Engineering, Ensemble Learning, and Reinforcement Learning concepts.',
    ],
  },
]

export default function Experience() {
  const ref = useScrollFade()

  return (
    <section id="experience" className="py-28 px-6 max-w-5xl mx-auto">
      <div ref={ref} className="section-fade">
        <p className="font-mono text-accent text-xs tracking-widest mb-3">03. experience</p>
        <h2 className="text-3xl font-light text-text mb-12">Where I've Worked</h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-border hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="md:pl-8 relative group">
                {/* Timeline dot */}
                <div className="absolute left-[-4.5px] top-1.5 w-2.5 h-2.5 border border-accent rounded-full bg-bg hidden md:block group-hover:bg-accent transition-colors duration-300" />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-3 gap-1">
                  <div>
                    <h3 className="text-text font-medium">{exp.role}</h3>
                    <p className="font-mono text-accent text-sm">{exp.company}</p>
                  </div>
                  <span className="font-mono text-xs text-muted shrink-0">{exp.period}</span>
                </div>

                <ul className="space-y-2">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="text-text-dim text-sm leading-relaxed flex gap-3">
                      <span className="text-accent mt-1 shrink-0 font-mono">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}