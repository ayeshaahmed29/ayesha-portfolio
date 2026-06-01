import { useScrollFade } from '../hooks/useScrollFade'

const skillGroups = [
  {
    category: 'Languages',
    skills: ['Python', 'C', 'C++', 'HTML/CSS'],
  },
  {
    category: 'AI/ML & Frameworks',
    skills: ['LangChain', 'RAG', 'LLMs', 'LLM Fine-Tuning', 'PyTorch', 'TensorFlow', 'NLP', 'AutoGen', 'Hugging Face'],
  },
  {
    category: 'Agentic & Backend',
    skills: ['FastAPI', 'n8n', 'Make.com', 'Multi-Agent Workflows', 'Web Scraping', 'JSON-RPC/SSE'],
  },
  {
    category: 'Vector Databases',
    skills: ['ChromaDB', 'Pinecone', 'FAISS'],
  },
  {
    category: 'DevOps & Tools',
    skills: ['Git', 'GitHub', 'Linux/Unix', 'CI/CD', 'Power BI', 'Oracle', 'IBM SPSS'],
  },
  {
    category: 'Libraries',
    skills: ['Pandas', 'NumPy', 'Scikit-learn', 'PyPDF2'],
  },
]

export default function Skills() {
  const ref = useScrollFade()

  return (
    <section id="skills" className="py-28 px-6 max-w-5xl mx-auto">
      <div ref={ref} className="section-fade">
        <p className="font-mono text-accent text-xs tracking-widest mb-3">02. skills</p>
        <h2 className="text-3xl font-light text-text mb-12">Technical Stack</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="p-5 border border-border rounded-sm hover:border-accent/30 transition-colors duration-300 group"
            >
              <p className="font-mono text-xs text-accent mb-4 tracking-wider">{group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-surface text-text-dim text-xs font-mono border border-border rounded-sm group-hover:border-border/80 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}