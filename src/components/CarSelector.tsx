import { cars } from '../data/catalog'

interface CarSelectorProps {
  carId: string
  color: string
  onCarChange: (carId: string) => void
  onColorChange: (color: string) => void
}

const PRESET_COLORS = ['#c0392b', '#1c2833', '#1e8449', '#2874a6', '#f1c40f', '#e5e7eb', '#7d3c98']

export function CarSelector({ carId, color, onCarChange, onColorChange }: CarSelectorProps) {
  return (
    <div className="car-selector">
      <label className="field">
        <span>Make &amp; Model</span>
        <select value={carId} onChange={(e) => onCarChange(e.target.value)}>
          {cars.map((car) => (
            <option key={car.id} value={car.id}>
              {car.year} {car.make} {car.model}
            </option>
          ))}
        </select>
      </label>
      <div className="field">
        <span>Paint Color</span>
        <div className="color-swatches">
          {PRESET_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              className={`swatch${color === c ? ' active' : ''}`}
              style={{ backgroundColor: c }}
              onClick={() => onColorChange(c)}
              aria-label={`Paint color ${c}`}
            />
          ))}
          <input
            type="color"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            className="color-picker"
            aria-label="Custom paint color"
          />
        </div>
      </div>
    </div>
  )
}
