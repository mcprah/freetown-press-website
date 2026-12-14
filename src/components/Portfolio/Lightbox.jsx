import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import './Lightbox.css'

export default function Lightbox({ images, index, onChange, onClose }) {
  const count = images.length

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % count)
      if (e.key === 'ArrowLeft') onChange((index - 1 + count) % count)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, count, onChange, onClose])

  const step = (e, offset) => {
    e.stopPropagation()
    onChange((index + offset + count) % count)
  }

  // Portalled to <body> so transformed ancestors can't trap the fixed overlay.
  return createPortal(
    <div className="cs-lightbox" role="dialog" aria-modal="true" aria-label="Picture gallery" onClick={onClose}>
      <button className="cs-lb-close" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
      {count > 1 && (
        <>
          <button className="cs-lb-nav cs-lb-prev" aria-label="Previous" onClick={(e) => step(e, -1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button className="cs-lb-nav cs-lb-next" aria-label="Next" onClick={(e) => step(e, 1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </>
      )}
      <img
        src={images[index].src}
        alt={images[index].alt}
        className="cs-lb-img"
        onClick={(e) => e.stopPropagation()}
      />
      <span className="cs-lb-counter">{index + 1} / {count}</span>
    </div>,
    document.body,
  )
}
