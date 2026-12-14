import { useEffect, useState } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { projects } from './Portfolio'
import Lightbox from './Lightbox'
import './PortfolioCase.css'

export default function PortfolioCase() {
  const { id } = useParams()
  const location = useLocation()
  const project = projects.find((p) => p.id === id)
  const [lightbox, setLightbox] = useState(null)

  const fromServices = location.state?.from === '/services' || location.state?.from === '/#services'
  const backTo = fromServices ? location.state.from : '/portfolio'
  const backLabel = fromServices ? 'Back to Services' : 'Back to Portfolio'

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id])

  if (!project) {
    return (
      <div style={{ padding: '120px 24px', textAlign: 'center' }}>
        <h2>Project not found</h2>
        <Link to="/portfolio">Back to Portfolio</Link>
      </div>
    )
  }

  return (
    <article className="case-study">
      {/* Hero */}
      <div className="cs-hero" style={{ '--cs-color': project.color, '--cs-accent': project.accent }}>
        {project.image ? (
          <img className="cs-hero-img" src={project.image} alt={project.title} />
        ) : (
          <div className="cs-hero-abstract">
            <div className="cs-shape cs-shape--1" />
            <div className="cs-shape cs-shape--2" />
          </div>
        )}
        <div className="cs-hero-overlay" />
      </div>

      {/* Body */}
      <div className="cs-body container">
        <Link to={backTo} className="cs-back" aria-label={backLabel}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          {backLabel}
        </Link>

        <div className={`cs-intro${(project.challenge || project.solution) ? ' cs-intro--split' : ''}`}>
          <div className="cs-header">
            <div className="cs-tags">
              {project.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <h1 className="cs-title">{project.title}</h1>
            {project.desc && <p className="cs-desc">{project.desc}</p>}
          </div>

          {(project.challenge || project.solution) && (
            <div className="cs-details">
            {project.challenge && (
              <div className="cs-section">
                <span className="cs-label">The Challenge</span>
                <p>{project.challenge}</p>
              </div>
            )}

            {project.solution && (
              <div className="cs-section">
                <span className="cs-label">The Solution</span>
                {project.solution.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
              </div>
            )}
            </div>
          )}
        </div>

        {project.gallery?.length > 0 && (
          <div className={[
            'cs-gallery',
            project.gallery.length >= 3 && 'cs-gallery--wide',
            project.gallery.length >= 4 && 'cs-gallery--dense',
          ].filter(Boolean).join(' ')}>
            <span className="cs-label">The Work</span>
            <div className="cs-gallery-grid">
              {project.gallery.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${project.title} – ${i + 1}`}
                  className="cs-gallery-img"
                  onClick={() => setLightbox(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setLightbox(i)}
                />
              ))}
            </div>
          </div>
        )}

        {lightbox !== null && (
          <Lightbox
            images={project.gallery.map((src, i) => ({ src, alt: `${project.title} – ${i + 1}` }))}
            index={lightbox}
            onChange={setLightbox}
            onClose={() => setLightbox(null)}
          />
        )}

        <div className="cs-cta">
          <h3>Have a project like this?</h3>
          <p>Let's bring your brand to life.</p>
          <Link to="/#quote" className="btn btn-dark">
            Request a Free Quote
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </div>
    </article>
  )
}
