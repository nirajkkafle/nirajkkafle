import { compatibleModsForCar, MOD_CATEGORY_LABELS } from '../data/catalog'
import type { ModCategory, SelectedMods } from '../types'

interface ModSidebarProps {
  carId: string
  selectedMods: SelectedMods
  onToggle: (category: ModCategory, modId: string) => void
}

const CATEGORY_ORDER: ModCategory[] = ['wheels', 'spoiler', 'bodyKit', 'exhaust', 'roof']

export function ModSidebar({ carId, selectedMods, onToggle }: ModSidebarProps) {
  const available = compatibleModsForCar(carId)
  const byCategory = CATEGORY_ORDER.map((category) => ({
    category,
    options: available.filter((m) => m.category === category),
  })).filter((group) => group.options.length > 0)

  return (
    <aside className="mod-sidebar">
      <h2>Modifications</h2>
      {byCategory.map(({ category, options }) => (
        <div className="mod-category" key={category}>
          <h3>{MOD_CATEGORY_LABELS[category]}</h3>
          <div className="mod-options">
            {options.map((mod) => {
              const active = selectedMods[category] === mod.id
              return (
                <button
                  key={mod.id}
                  type="button"
                  className={`mod-option${active ? ' active' : ''}`}
                  onClick={() => onToggle(category, mod.id)}
                  title={mod.description}
                >
                  <span className="mod-name">{mod.name}</span>
                  {active && <span className="mod-check">✓</span>}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </aside>
  )
}
