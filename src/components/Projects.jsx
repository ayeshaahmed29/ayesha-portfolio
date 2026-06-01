import { useScrollFade } from '../hooks/useScrollFade'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: 'TalentRank AI',
    subtitle: 'Final Year Project',
    description:
      'Full-stack AI technical recruiter system. Scrapes GitHub, LinkedIn, and portfolio sites to extract candidate profiles, then uses AI-powered analysis to generate skills summaries and evaluation reports for technical hiring.',
    tags: ['React', 'FastAPI', 'LangChain', 'Web Scraping', 'AI Analysis'],
    featured: true,
  },
  {
    title: 'Chat with PDF',
    subtitle: 'Intelligent Q&A System',
    description:
      'RAG pipeline that chunks ~200 text segments per document and embeds them into a ChromaDB vector store. Users can query documents in natural language via a FastAPI backend powered by Google Gemini.',
    tags: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Google Gemini', 'PyPDF2'],
    featured: true,
  },
  {
    title: 'Lung Cancer Detection',
    subtitle: 'ML Classification System',
    description:
      'Machine learning pipeline for lung cancer detection using a Random Forest classifier, achieving 91% accuracy. Includes full data preprocessing, feature engineering, model training, and performance evaluation.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Random Forest'],
    featured: false,
  },
  {
    title: 'Sentiment Analysis',
    subtitle: 'NLP Model',
    description:
      'Movie review sentiment classifier built using NLP techniques to accurately categorize reviews as positive or negative. Developed during internship at DevelopersHub Corporation.',
    tags: ['Python', 'NLP', 'Scikit-learn', 'Pandas'],
    featured: false,
  },
]

export default function Projects() {
  const ref = useScrollFade()

  return (
    <section id="projects" className="py-28 px-6 max-w-5xl mx-auto">
      <div ref={ref} className="section-fade">
        <p className="font-mono text-accent text-xs tracking-widest mb-3">04. projects</p>
        <h2 className="text-3xl font-light text-text mb-12">Things I've Built</h2>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`p-6 border rounded-sm flex flex-col gap-4 hover:border-accent/40 transition-all duration-300 group ${
                project.featured ? 'border-border/80' : 'border-border'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  {project.featured && (
                    <span className="font-mono text-xs text-accent/60 mb-1 block">featured</span>
                  )}
                  <h3 className="text-text font-medium text-lg leading-tight">{project.title}</h3>
                  <p className="text-muted text-xs font-mono mt-0.5">{project.subtitle}</p>
                </div>
                <div className="flex gap-3 text-muted">
                  <button className="hover:text-accent transition-colors" aria-label="GitHub">
                    <Github size={16} />
                  </button>
                  <button className="hover:text-accent transition-colors" aria-label="External link">
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>

              <p className="text-text-dim text-sm leading-relaxed font-light flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 font-mono text-xs text-muted border border-border rounded-sm group-hover:border-accent/20 transition-colors"
                  >
                    {tag}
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