import { useScrollFade } from '../hooks/useScrollFade'

export default function About() {
  const ref = useScrollFade()

  return (
    <section id="about" className="py-28 px-6 max-w-5xl mx-auto">
      <div ref={ref} className="section-fade">
        <p className="font-mono text-accent text-xs tracking-widest mb-3">01. about</p>
        <h2 className="text-3xl font-light text-text mb-12">Who I Am</h2>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-3 space-y-5 text-text-dim leading-relaxed font-light">
            <p>
              I'm a recent graduate in Business & Information Technology at the
              University of the Punjab, Lahore, specializing in Information Technology — with a
              3.63 GPA and a deep focus on AI engineering.
            </p>
            <p>
              My work lives at the intersection of language models and real-world systems.
              I've built production-level RAG pipelines, fine-tuned LLMs for domain-specific tasks,
              and developed multi-agent automation workflows that handle real business operations.
            </p>
            <p>
              I'm driven by one question: how can AI go from a demo to something that actually works
              for people? That drives every project I build.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            {[
              { label: 'Location', value: 'Lahore, Pakistan' },
              { label: 'Degree', value: 'B.S. IT — University of Punjab' },
              { label: 'GPA', value: '3.63 / 4.0' },
              { label: 'Status', value: 'Recent Graduate (2026)' },
              { label: 'Focus', value: 'LLMs · RAG · Agents' },
              { label: 'Email', value: 'ayeshaahmed2900@gmail.com' },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-3 items-start py-2 border-b border-border">
                <span className="font-mono text-xs text-muted w-20 shrink-0 pt-0.5">{label}</span>
                <span className="text-sm text-text">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}