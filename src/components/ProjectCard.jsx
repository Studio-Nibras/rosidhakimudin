import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  const open = (event) => {
    const card = event.currentTarget.closest('.project-card')
    const media = card?.querySelector('.project-media')
    if (media && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem('project-transition', JSON.stringify({ slug: project.slug, name: project.name }))
      sessionStorage.setItem('project-flip-state', JSON.stringify({ rect: media.getBoundingClientRect().toJSON() }))
    }
  }
  return <article className={`project-card project-card-${index + 1}`}>
    <Link to={`/work/${project.slug}`} className="project-link" onClick={open}>
      <div className={`project-media ${project.accent}`} style={{ backgroundImage: `linear-gradient(0deg, rgba(13,15,20,.48) 0%, transparent 58%), linear-gradient(90deg, rgba(13,15,20,.3) 0%, rgba(13,15,20,.04) 100%), url(${project.image})` }}>
        <span className="project-index">({project.number})</span><span className="project-open"><ArrowUpRight/></span>
        <span className="media-caption">SELECTED WORK / {project.year}</span>
      </div>
      <div className="project-meta"><div><span className="eyebrow">{project.category}</span><h3>{project.name}</h3><p>{project.tagline}</p></div><span className="project-year">{project.year} ↗</span></div>
    </Link>
  </article>
}
