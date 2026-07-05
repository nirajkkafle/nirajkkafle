import { getCar } from '../data/catalog'
import type { CarDesign } from '../types'

interface DesignGalleryProps {
  designs: CarDesign[]
  onLoad: (design: CarDesign) => void
  onDelete: (id: string) => void
}

export function DesignGallery({ designs, onLoad, onDelete }: DesignGalleryProps) {
  if (designs.length === 0) {
    return (
      <div className="design-gallery empty">
        <h2>Saved Designs</h2>
        <p className="muted">No designs saved yet. Build something and save it above.</p>
      </div>
    )
  }

  return (
    <div className="design-gallery">
      <h2>Saved Designs</h2>
      <ul>
        {designs.map((design) => {
          const car = getCar(design.carId)
          return (
            <li key={design.id} className="design-item">
              <button type="button" className="design-item-main" onClick={() => onLoad(design)}>
                <span className="swatch-dot" style={{ backgroundColor: design.color }} />
                <span className="design-info">
                  <span className="design-name">{design.name}</span>
                  <span className="design-meta">
                    {car ? `${car.make} ${car.model}` : 'Unknown car'}
                  </span>
                </span>
              </button>
              <button
                type="button"
                className="design-delete"
                onClick={() => onDelete(design.id)}
                aria-label={`Delete ${design.name}`}
              >
                ✕
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
